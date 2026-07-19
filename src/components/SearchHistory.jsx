function SearchHistory({ history, onHistoryClick }) {
  // Hide this section until at least one successful search exists.
  if (history.length === 0) {
    return null
  }

  return (
    <div className="search-history" aria-label="Recent searches">
      {/* Each chip reuses the same fetch flow by sending its city back to App.jsx. */}
      {history.map((city) => (
        <button className="history-chip" key={city} type="button" onClick={() => onHistoryClick(city)}>
          {city}
        </button>
      ))}
    </div>
  )
}

export default SearchHistory
