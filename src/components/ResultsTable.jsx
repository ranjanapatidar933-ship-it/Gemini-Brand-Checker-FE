import React from "react";

export default function ResultsTable({ results }) {
  if (!results.length) {
    return (
      <div className="empty-state">
        No results yet. Run a prompt to see brand mentions.
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="results-table">
        <thead>
          <tr>
            <th>Prompt</th>
            <th>Brand</th>
            <th>Mentioned</th>
            <th>Position</th>
            <th>Fallback?</th>
          </tr>
        </thead>
        <tbody>
          {results.map((row) => (
            <tr key={row.id}>
              <td className="prompt-cell">{row.prompt}</td>
              <td>{row.brand}</td>
              <td className={row.mentioned ? "yes" : "no"}>
                {row.mentioned ? "Yes" : "No"}
              </td>
              <td>{row.position ?? "-"}</td>
              <td>{row.fallback ? "Yes (canned)" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
