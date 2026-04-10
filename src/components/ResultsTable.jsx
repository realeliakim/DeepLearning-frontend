import { useMemo, useState } from "react";

function formatNumber(value, digits = 3) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "—";
  }
  return Number(value).toFixed(digits);
}

function SectionTable({ title, rows = [] }) {
  if (!rows.length) return null;

  return (
    <section style={{ marginBottom: 24 }}>
      <h3 style={{ marginBottom: 12 }}>{title}</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Lemma</th>
              <th style={thStyle}>Forma</th>
              <th style={thStyle}>Norm.</th>
              <th style={thStyle}>Score</th>
              <th style={thStyle}>Sem</th>
              <th style={thStyle}>Ctx</th>
              <th style={thStyle}>Verses</th>
              <th style={thStyle}>DF</th>
              <th style={thStyle}>Forms</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={`${row.normalized_lemma}-${index}`}>
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}>{row.lemma || "—"}</td>
                <td style={tdStyle}>{row.display_form || "—"}</td>
                <td style={tdStyle}>{row.normalized_lemma || "—"}</td>
                <td style={tdStyle}>{formatNumber(row.score)}</td>
                <td style={tdStyle}>{formatNumber(row.sem)}</td>
                <td style={tdStyle}>{formatNumber(row.ctx)}</td>
                <td style={tdStyle}>{row.verses ?? "—"}</td>
                <td style={tdStyle}>{row.df ?? "—"}</td>
                <td style={tdStyle}>
                  {Array.isArray(row.forms) && row.forms.length
                    ? row.forms.join(", ")
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function VersesTable({ verses = [] }) {
  if (!verses.length) return null;

  return (
    <section style={{ marginBottom: 24 }}>
      <h3 style={{ marginBottom: 12 }}>Top Verses</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Reference</th>
              <th style={thStyle}>Text</th>
              <th style={thStyle}>Fused</th>
              <th style={thStyle}>Sem</th>
              <th style={thStyle}>Lex</th>
            </tr>
          </thead>
          <tbody>
            {verses.map((row, index) => (
              <tr key={`${row.reference}-${index}`}>
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}>{row.reference || "—"}</td>
                <td style={{ ...tdStyle, minWidth: 420 }}>{row.text || "—"}</td>
                <td style={tdStyle}>{formatNumber(row.fused)}</td>
                <td style={tdStyle}>{formatNumber(row.sem)}</td>
                <td style={tdStyle}>{formatNumber(row.lex)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function VisualizationModal({ open, onClose, src, title }) {
  if (!open) return null;

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={buttonStyle}>
            Close
          </button>
        </div>

        <div style={{ textAlign: "center" }}>
          <img
            src={src}
            alt={title}
            style={{
              maxWidth: "100%",
              maxHeight: "75vh",
              borderRadius: 8,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ResultsTable({ results, apiBaseUrl = "" }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const visualizationUrl = useMemo(() => {
    const url = results.results?.visualization?.url;
    console.log(url);
    if (!url) return null;
    return apiBaseUrl ? `${apiBaseUrl}${url}` : url;
  }, [results, apiBaseUrl]);

  if (!results || typeof results !== "object") {
    return <p>No results founded.</p>;
  }

  const hasAnyData =
    results.results.semantic_core?.length ||
    results.results.associated_concepts?.length ||
    results.results.context_terms?.length ||
    results.results.top_verses?.length;

  if (!hasAnyData) {
    return <p>No results founded.</p>;
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <section style={cardStyle}>
        <h2 style={{ marginTop: 0 }}>Search Result</h2>
        <p>
          <strong>Query:</strong> {results.query || "—"}
        </p>
        <p>
          <strong>Normalized:</strong>{" "}
          {results.results.query_concept?.normalized || "—"}
        </p>

        {results.results.visualization && (
          <div style={{ marginTop: 16 }}>
            <p style={{ marginBottom: 8 }}>
              <strong>Visualization:</strong>{" "}
              {results.results.visualization.type}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                style={buttonStyle}
                onClick={() => setIsModalOpen(true)}
                disabled={!visualizationUrl}
              >
                View chart
              </button>

              {visualizationUrl && (
                <a
                  href={visualizationUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={linkButtonStyle}
                >
                  Open in new tab
                </a>
              )}
            </div>

            {/*Array.isArray(results.results.visualization.missing_embeddings) &&
              results.results.visualization.missing_embeddings.length > 0 && (
                <p style={{ marginTop: 10 }}>
                  <strong>Missing embeddings:</strong>{" "}
                  {results.visualization.missing_embeddings.join(", ")}
                </p>
              )*/}
          </div>
        )}
      </section>

      <SectionTable
        title="Semantic Core"
        rows={results.results.semantic_core}
      />
      <SectionTable
        title="Associated Concepts"
        rows={results.results.associated_concepts}
      />
      <SectionTable
        title="Context Terms"
        rows={results.results.context_terms}
      />
      <VersesTable verses={results.results.top_verses} />

      <VisualizationModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        src={visualizationUrl}
        title={`Visualization: ${results.visualization?.type || "plot"}`}
      />
    </div>
  );
}

const thStyle = {
  textAlign: "left",
  padding: "10px 12px",
  borderBottom: "1px solid #ddd",
  background: "#f7f7f7",
  whiteSpace: "nowrap",
};

const tdStyle = {
  padding: "10px 12px",
  borderBottom: "1px solid #eee",
  verticalAlign: "top",
  textAlign: "center",
};

const cardStyle = {
  border: "1px solid #e5e5e5",
  borderRadius: 12,
  padding: 16,
  background: "#fff",
};

const buttonStyle = {
  border: "none",
  borderRadius: 8,
  padding: "10px 14px",
  cursor: "pointer",
  background: "rgba(38,135,35,0.9)",
  color: "rgba(255,255,255,0.9)",
  fontSize: 15,
};

const linkButtonStyle = {
  display: "inline-block",
  textDecoration: "none",
  borderRadius: 8,
  padding: "10px 14px",
  background: "#e5e7eb",
  color: "#111827",
  fontSize: 15,
};

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  zIndex: 9999,
};

const modalStyle = {
  width: "min(1000px, 95vw)",
  background: "#fff",
  borderRadius: 16,
  padding: 20,
  boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
};
