const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3333";

export async function searchConcept(query) {
  const response = await fetch(`${API_BASE_URL}/api/search/full`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: query,
      limit: 10,
      concept_pos: "na",
      plot: "umap",
    }),
  });

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      const data = await response.json();
      message = data.detail || data.message || message;
    } catch {
      // mantém fallback
    }
    throw new Error(message);
  }

  return await response.json();
}

export async function fetchSuggestions(query) {
  const response = await fetch(`${API_BASE_URL}/api/lemmas/suggest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query,
      limit: 10,
    }),
  });

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      const data = await response.json();
      message = data.detail || data.message || message;
    } catch {
      // fallback
    }
    throw new Error(message);
  }

  const data = await response.json();
  return data.results || [];
}
