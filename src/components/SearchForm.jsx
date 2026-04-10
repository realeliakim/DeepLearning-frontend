import { useEffect, useRef, useState } from "react";
import GreekKeyboard from "./GreekKeyboard";
import { fetchSuggestions } from "../services/api";

export default function SearchForm({ onSearch, loading }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed || trimmed.length < 1) {
      setSuggestions([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        const results = await fetchSuggestions(trimmed.normalize("NFC"));
        setSuggestions(results || []);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setSuggestions([]);
      }
    }, 250);

    return () => clearTimeout(timeout);
  }, [query]);

  const insertAtCursor = (valueToInsert) => {
    const input = inputRef.current;
    if (!input) {
      setQuery((prev) => prev + valueToInsert);
      return;
    }

    const start = input.selectionStart ?? query.length;
    const end = input.selectionEnd ?? query.length;

    const newValue = query.slice(0, start) + valueToInsert + query.slice(end);

    setQuery(newValue);

    requestAnimationFrame(() => {
      input.focus();
      const newCursorPosition = start + valueToInsert.length;
      input.setSelectionRange(newCursorPosition, newCursorPosition);
    });
  };

  const handleBackspace = () => {
    const input = inputRef.current;
    if (!input) {
      setQuery((prev) => prev.slice(0, -1));
      return;
    }

    const start = input.selectionStart ?? query.length;
    const end = input.selectionEnd ?? query.length;

    if (start !== end) {
      const newValue = query.slice(0, start) + query.slice(end);
      setQuery(newValue);

      requestAnimationFrame(() => {
        input.focus();
        input.setSelectionRange(start, start);
      });
      return;
    }

    if (start === 0) return;

    const newValue = query.slice(0, start - 1) + query.slice(end);
    setQuery(newValue);

    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(start - 1, start - 1);
    });
  };

  const handleSpace = () => insertAtCursor(" ");
  const handleClear = () => {
    setQuery("");
    setSuggestions([]);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    const normalized = trimmed.normalize("NFC");
    if (!trimmed) return;
    setSuggestions([]);
    onSearch(normalized);
  }

  return (
    <div className="search-form">
      <form onSubmit={handleSubmit} className="search-form__form">
        <div className="search-form__top-row">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex.: νόμος, πίστις, ζωή αἰώνιος"
          />

          <button
            type="button"
            onClick={() => setShowKeyboard((prev) => !prev)}
            className={`search-box__toggle ${showKeyboard ? "danger" : ""}`}
          >
            {showKeyboard ? "Close Keyboard" : "Greek Keyboard"}
            {/*showKeyboard ? "Close Keyboard" : "⌨ Greek Keyboard"*/}
          </button>

          <button
            type="submit"
            className="search-button greek-keyboard__action--wide"
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {suggestions.length > 0 && (
          <ul className="search-suggestions">
            {suggestions.map((item, index) => (
              <li
                key={`${item.lemma}-${index}`}
                className="search-suggestions__item"
                onClick={() => {
                  setQuery(item.lemma);
                  setSuggestions([]);
                  requestAnimationFrame(() => inputRef.current?.focus());
                }}
              >
                {item.lemma}
              </li>
            ))}
          </ul>
        )}
      </form>

      {showKeyboard && (
        <GreekKeyboard
          onInsert={insertAtCursor}
          onBackspace={handleBackspace}
          onSpace={handleSpace}
          onClear={handleClear}
        />
      )}
    </div>
  );
}
