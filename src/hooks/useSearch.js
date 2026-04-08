import { useState } from "react";
import { searchConcept } from "../services/api";

function mapTermsToRows(items = [], group) {
  return items.map((item, index) => ({
    rank: index + 1,
    lemma: item.lemma || "-",
    form: item.display_form || "-",
    reference: "-",
    context: `verses=${item.verses ?? "-"} | df=${item.df ?? "-"} | ctx=${item.ctx ?? "-"}`,
    final_score: item.score ?? 0,
    semantic_score: item.sem ?? 0,
    lexical_score: null,
    group,
  }));
}

function mapVersesToRows(items = [], startRank = 1) {
  return items.map((item, index) => ({
    rank: startRank + index,
    lemma: item.reference || "-",
    form: item.reference || "-",
    reference: item.reference || "-",
    context: item.text || "-",
    final_score: item.fused ?? 0,
    semantic_score: item.sem ?? 0,
    lexical_score: item.lex ?? 0,
    group: "top_verses",
  }));
}

export function formatElapsed(ms) {
  if (!ms || ms < 0) return "—";

  if (ms < 1000) {
    return `${ms} ms`;
  }

  if (ms < 60000) {
    return `${(ms / 1000).toFixed(2)} s`;
  }

  return `${(ms / 60000).toFixed(2)} min`;
}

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

      const semanticCore = mapTermsToRows(
        response.semantic_core,
        "semantic_core",
      );
      const associatedConcepts = mapTermsToRows(
        response.associated_concepts,
        "associated",
      );
      const contextTerms = mapTermsToRows(
        response.context_terms,
        "context_terms",
      );
      const topVerses = mapVersesToRows(
        response.top_verses,
        semanticCore.length +
          associatedConcepts.length +
          contextTerms.length +
          1,
      );

      const mergedResults = [
        ...semanticCore,
        ...associatedConcepts,
        ...contextTerms,
        ...topVerses,
      ];

      setData({
        query: response?.query || query,
        summary: {
          total_results: mergedResults.length,
          model: response?.summary?.model || "hybrid",
          elapsed_ms: response?.summary?.elapsed_ms || 0,
        },
        results: response,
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
