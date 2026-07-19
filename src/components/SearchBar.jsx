function SearchBar({ city, onCityChange, onSubmit, disabled }) {
  // This controlled form sends the city value back to App.jsx on every change.
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="city-search">
        Search city
      </label>
      <input
        id="city-search"
        type="text"
        value={city}
        onChange={(event) => onCityChange(event.target.value)}
        placeholder="Enter city name"
        disabled={disabled}
      />
      <button className="search-button" type="submit" disabled={disabled}>
        Search
      </button>
    </form>
  )
}

export default SearchBar
