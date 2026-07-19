function Loader() {
  // role="status" lets assistive technology announce the loading message.
  return (
    <div className="loader" role="status">
      <span className="spinner" aria-hidden="true"></span>
      <p>Loading weather data...</p>
    </div>
  )
}

export default Loader
