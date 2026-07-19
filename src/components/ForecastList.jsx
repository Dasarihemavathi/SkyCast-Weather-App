function ForecastList({ forecast }) {
  // Convert the API timestamp into a short weekday label like Mon, Tue, or Wed.
  const formatDay = (timestamp) =>
    new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(new Date(timestamp * 1000))

  function getWeatherEmoji(condition) {
    const emojiMap = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Fog: '🌫️',
      Haze: '🌫️',
    }

    return emojiMap[condition] || '🌤️'
  }

  return (
    <section className="forecast-section" aria-labelledby="forecast-title">
      <h2 id="forecast-title">5-Day Forecast</h2>

      <div className="forecast-list">
        {/* Render one forecast card for each day using Array.map(). */}
        {forecast.map((item) => {
          const weatherInfo = item.weather[0]

          return (
            <article className="forecast-card" key={item.dt}>
              <p>{formatDay(item.dt)}</p>
              <span className="forecast-emoji" aria-label={weatherInfo.description} role="img">
                {getWeatherEmoji(weatherInfo.main)}
              </span>
              <strong>{Math.round(item.main.temp)}&deg;C</strong>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ForecastList
