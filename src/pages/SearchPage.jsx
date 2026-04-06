import SearchForm from "../components/SearchForm";
import ResultsTable from "../components/ResultsTable";
//import ChartPanel from "../components/ChartPanel";
import { useSearch } from "../hooks/useSearch";

export default function SearchPage() {
  const { data, loading, error, runSearch } = useSearch();

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
      <h1>Biblical Greek Semantic Search</h1>

      <SearchForm onSearch={runSearch} loading={loading} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
        <strong>Query:</strong> {data.query || "-"} <br />
        <strong>Resultados:</strong> {data.summary.total_results} <br />
        <strong>Modelo:</strong> {data.summary.model} <br />
        <strong>Tempo:</strong> {data.summary.elapsed_ms} ms
      </p>

      <ResultsTable results={data.results} />
    </div>
  );
}
