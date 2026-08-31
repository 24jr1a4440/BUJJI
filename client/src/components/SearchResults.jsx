import React from 'react';
import '../styles/SearchResults.css';

function SearchResults({ id, results, isLoading, hasSearched, onSelectResult, onClear }) {
  const showNoResults = hasSearched && !isLoading && results.length === 0;

  if (!isLoading && !showNoResults && results.length === 0) {
    return null;
  }

  return (
    <div className="search-results-overlay" onMouseDown={onClear}>
      <ul id={id} className="search-results-list" role="listbox" onClick={(e) => e.stopPropagation()}>
        {isLoading && (
          <li className="search-results-loading" role="status" aria-live="polite">
            <div className="search-results-spinner" aria-label="Loading search results"></div>
          </li>
        )}
        {!isLoading && results.length > 0 && (
          results.map((result) => (
            <li key={result.place_id} role="option">
              <button onClick={() => onSelectResult(result)}>
                {result.display_name}
              </button>
            </li>
          ))
        )}
        {showNoResults && (
          <li className="search-results-message" role="status">No results found</li>
        )}
      </ul>
    </div>
  );
}

export default SearchResults;