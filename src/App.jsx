import React, { useState } from "react";
import BrandForm from "./components/BrandForm.jsx";
import ResultsTable from "./components/ResultsTable.jsx";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export default function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRun = async ({ prompt, brand }) => {
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/check`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({    prompt: prompt,
        brandName: brand, })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      const row = {
        id: Date.now(),
        prompt: data.prompt,
        brand: data.brandName,
        mentioned: data.mentioned,
        position: data.position,
        fallback: data.fallback,
        model: data.model,
        temperature: data.temperature
      };

      setResults((prev) => [row, ...prev]);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCsv = () => {
  if (!results.length) return;

  const headers = ["Prompt", "Brand", "Mentioned", "Position", "Fallback"];

  const rows = results.map((r) => [
    `"${(r.prompt || "").replace(/"/g, '""')}"`,
    `"${(r.brand || "").replace(/"/g, '""')}"`,
    r.mentioned ? "Yes" : "No",
    r.position ?? "",
    r.fallback ? "Yes" : "No"
  ]);

  const csvContent =
    headers.join(",") + "\n" + rows.map((r) => r.join(",")).join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "brand-mentions.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};


  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Gemini Brand Checker</h1>
        <p className="subtitle">
          Enter a prompt and brand name.
        </p>
      </header>

      <main>
        <BrandForm onRun={handleRun} loading={loading} />
        {error && <div className="error-banner">{error}</div>}

        <section className="results-section">
          <div className="results-header">
            <h2>Results</h2>
            <button
              className="btn-secondary"
              type="button"
              onClick={handleDownloadCsv}
              disabled={!results.length}
            >
              Download CSV
            </button>
          </div>

          <ResultsTable results={results} />
        </section>
      </main>

    </div>
  );
}
