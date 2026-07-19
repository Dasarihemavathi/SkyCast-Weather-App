function WeatherCard({ weather }) {
  const weatherInfo = weather.weather[0]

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
    <article className="weather-card">
      <div className="weather-main">
        <div>
          <p className="city-name">{weather.name}</p>
          <p className="condition">{weatherInfo.description}</p>
        </div>
        <span className="weather-emoji" aria-label={weatherInfo.description} role="img">
          {getWeatherEmoji(weatherInfo.main)}
        </span>
      </div>

      <p className="temperature">{Math.round(weather.main.temp)}&deg;C</p>

      <div className="weather-stats">
        <div>
          <span>Feels like</span>
          <strong>{Math.round(weather.main.feels_like)}&deg;C</strong>
        </div>
        <div>
          <span>Humidity</span>
          <strong>{weather.main.humidity}%</strong>
        </div>
        <div>
          <span>Wind</span>
          <strong>{Math.round(weather.wind.speed * 3.6)} km/h</strong>
        </div>
      </div>
    </article>
  )
}

export default WeatherCard
