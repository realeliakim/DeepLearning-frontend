import { useState } from "react";
import { searchConcept } from "../services/api";

export function useSearch() {
  const [data, setData] = useState({
    query: "",
    summary: { total_results: 0, model: "-", elapsed_ms: 0 },
    results: [],
    chart_points: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function runSearch(query) {
    setLoading(true);
    setError("");

    try {
      const response = await searchConcept(query);
      setData({
        query: response?.query || query,
        summary: {
          total_results:
            response?.summary?.total_results || response?.results?.length || 0,
          model: response?.summary?.model || "hybrid",
          elapsed_ms: response?.summary?.elapsed_ms || 0,
        },
        results: Array.isArray(response?.results) ? response.results : [],
        chart_points: Array.isArray(response?.chart_points)
          ? response.chart_points
          : [],
      });
    } catch (err) {
      setError(err.message || "Erro ao consultar a API");
      setData({
        query: "",
        summary: { total_results: 0, model: "-", elapsed_ms: 0 },
        results: [],
        chart_points: [],
      });
    } finally {
      setLoading(false);
    }
  }

  return { data, loading, error, runSearch };
}
