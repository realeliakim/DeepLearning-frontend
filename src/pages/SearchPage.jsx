import SearchForm from "../components/SearchForm";
import ResultsTable from "../components/ResultsTable";
import logo from "../assets/logo.png";
import { useSearch, formatElapsed } from "../hooks/useSearch";
import "../assets/styles/SearchPage.css";

export default function SearchPage() {
  const { data, loading, error, runSearch } = useSearch();

  return (
    <div className="search-page">
      <div className="search-page__container">
        <header className="search-page__hero">
          <div className="search-page__hero-text">
            <span className="search-page__badge">
              Semantic Retrieval Interface
            </span>
            <h1 className="search-page__title">Biblical Greek Semantic</h1>
            <p className="search-page__subtitle">
              Search semantic relationships in Biblical Greek with a clean
              research-oriented interface.
            </p>
          </div>
          <div className="search-page__hero-image">
            <img src={logo} alt="Logo" className="logo-image" />
          </div>
        </header>

        <section className="search-page__search-card">
          <SearchForm onSearch={runSearch} loading={loading} />
        </section>

        {error && (
          <div className="search-page__error">
            <strong>Error:</strong> {error}
          </div>
        )}

        <section className="search-page__stats">
          <div className="stat-card">
            <span className="stat-card__label">Query</span>
            <span className="stat-card__value">{data.query || "-"}</span>
          </div>

          <div className="stat-card">
            <span className="stat-card__label">Results</span>
            <span className="stat-card__value">
              {data.summary.total_results}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-card__label">Model</span>
            <span className="stat-card__value">{data.summary.model}</span>
          </div>

          <div className="stat-card">
            <span className="stat-card__label">Time</span>
            <span className="stat-card__value">
              {formatElapsed(data.summary?.elapsed_ms)}{" "}
            </span>
          </div>
        </section>

        <section className="search-page__results-card">
          <div className="search-page__section-header">
            <h2>Ranked Results</h2>
            <p>Returned entries from your backend search API.</p>
          </div>
          <ResultsTable results={data} />
        </section>
      </div>
    </div>
  );
}
