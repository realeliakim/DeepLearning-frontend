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

  const searchResult = results?.results;
  const explanation = searchResult?.explanation;

  const visualizationUrl = useMemo(() => {
    const url = searchResult?.visualization?.url;
    console.log(url);
    if (!url) return null;
    return apiBaseUrl ? `${apiBaseUrl}${url}` : url;
  }, [searchResult, apiBaseUrl]);

  if (!searchResult || typeof searchResult !== "object") {
    return <p>No results founded.</p>;
  }

  const hasAnyData =
    searchResult.semantic_core?.length ||
    searchResult.associated_concepts?.length ||
    searchResult.context_terms?.length ||
    searchResult.top_verses?.length;

  if (!hasAnyData) {
    return <p>No results founded.</p>;
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <section style={cardStyle}>
        <h2 style={{ marginTop: 0 }}>Search Result</h2>
        <p>
          <strong>Query:</strong> {searchResult.query || "—"}
        </p>
        <p>
          <strong>Normalized:</strong>{" "}
          {searchResult.query_concept?.normalized || "—"}
        </p>

        {searchResult.visualization && (
          <div style={{ marginTop: 16 }}>
            <p style={{ marginBottom: 8 }}>
              <strong>Visualization:</strong> {searchResult.visualization.type}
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

            {/*Array.isArray(searchResult.visualization.missing_embeddings) &&
              searchResult.visualization.missing_embeddings.length > 0 && (
                <p style={{ marginTop: 10 }}>
                  <strong>Missing embeddings:</strong>{" "}
                  {results.visualization.missing_embeddings.join(", ")}
                </p>
              )*/}
          </div>
        )}
      </section>

      <SectionTable title="Semantic Core" rows={searchResult.semantic_core} />
      <SectionTable
        title="Associated Concepts"
        rows={searchResult.associated_concepts}
      />
      {/*<SectionTable title="Context Terms" rows={searchResult.context_terms} />*/}
      <VersesTable verses={searchResult.top_verses} />

      <VisualizationModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        src={visualizationUrl}
        title={`Visualization: ${results.visualization?.type || "plot"}`}
      />

      <section style={cardStyle}>
        <h2>Visão Geral</h2>
        <p style={textStyle}>{searchResult.explanation.summary}</p>

        <h2>Núcleo Semântico</h2>
        {/*<p style={textStyle}>
          {searchResult.explanation.semantic_core_analysis}
        </p>*/}
        <ul style={textStyle}>
          {searchResult.explanation.semantic_core_analysis.map(
            (observation, index) => (
              <li style={textStyle} key={index}>
                {observation}
              </li>
            ),
          )}
        </ul>
        <h2>Conceitos Relacionados</h2>
        {/*<p style={textStyle}>
          {searchResult.explanation.related_concepts_analysis}
        </p>*/}
        <ul style={textStyle}>
          {searchResult.explanation.related_concepts_analysis.map(
            (observation, index) => (
              <li style={textStyle} key={index}>
                {observation}
              </li>
            ),
          )}
        </ul>
        <h2>Observações Teológicas</h2>
        <ul style={textStyle}>
          {searchResult.explanation.theological_observations.map(
            (observation, index) => (
              <li style={textStyle} key={index}>
                {observation}
              </li>
            ),
          )}
        </ul>
        <h2>Questões Exegeticas</h2>
        <ol>
          {searchResult.explanation.exegetical_questions.map(
            (observation, index) => (
              <li style={textStyle} key={index}>
                {observation}
              </li>
            ),
          )}
        </ol>
        <h2>Aplicações</h2>
        {/*<p style={textStyle}>{searchResult.explanation.applications}</p>*/}
        <ul>
          {searchResult.explanation.applications.map((observation, index) => (
            <li style={textStyle} key={index}>
              {observation}
            </li>
          ))}
        </ul>
        <h2>Limitações</h2>
        {/*<p style={textStyle}>{searchResult.explanation.limitation}</p>*/}
        <ul>
          {searchResult.explanation.limitation.map((observation, index) => (
            <li style={textStyle} key={index}>
              {observation}
            </li>
          ))}
        </ul>
      </section>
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
  textAlign: "left",
};

const cardStyle = {
  border: "1px solid #e5e5e5",
  borderRadius: 12,
  padding: 16,
  background: "#fff",
};

const textStyle = {
  textAlign: "justify",
  lineHeight: 1.3,
  fontSize: 18,
  paddingBottom: 15,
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
