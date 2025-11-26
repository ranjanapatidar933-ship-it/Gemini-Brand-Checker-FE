import React, { useState } from "react";

export default function BrandForm({ onRun, loading }) {
  const [prompt, setPrompt] = useState("");
  const [brand, setBrand] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim() || !brand.trim()) return;

    onRun({ prompt: prompt.trim(), brand: brand.trim() });
  };

  return (
    <>
      {/* Fullscreen Loader */}
      {loading && (
        <div className="fullscreen-loader">
          <div className="spinner"></div>
          <p>Processing your request...</p>
        </div>
      )}

      <section className="card">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label htmlFor="prompt">Prompt</label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='e.g. "Give a list of best marketing analytics tools"'
              rows={3}
            />
          </div>

          <div className="form-field">
            <label htmlFor="brand">Brand name</label>
            <input
              id="brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder='e.g. "Matomo" or "mailchimp"'
            />
          </div>

          <div className="form-actions">
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? "Running..." : "Run"}
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
