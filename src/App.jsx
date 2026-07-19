import { useState } from 'react'
import './App.css'
import ErrorMessage from './components/ErrorMessage'
import ForecastList from './components/ForecastList'
import Loader from './components/Loader'
import SearchBar from './components/SearchBar'
import SearchHistory from './components/SearchHistory'
import WeatherCard from './components/WeatherCard'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const CURRENT_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather'
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast'

function App() {
  // Search input value typed by the user.
  const [city, setCity] = useState('')

  // API response for the current weather card.
  const [weatherData, setWeatherData] = useState(null)

  // Filtered forecast items, one item for each of the next five days.
  const [forecastData, setForecastData] = useState([])

  // UI state used for conditional rendering.
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Last five searched cities, displayed as clickable chips.
  const [searchHistory, setSearchHistory] = useState([])

  const buildWeatherUrl = (cityName) =>
    `${CURRENT_WEATHER_URL}?q=${encodeURIComponent(
      cityName,
    )}&appid=${API_KEY}&units=metric`

  const buildForecastUrl = (cityName) =>
    `${FORECAST_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`

  const getFiveDayForecast = (forecastList) => {
    const dailyForecast = []
    const seenDates = new Set()
    const today = new Date().toISOString().slice(0, 10)

    // The forecast API returns data every 3 hours. Prefer the item around noon
    // for each future day so the card represents that day's daytime weather.
    forecastList.forEach((item) => {
      const [date, time] = item.dt_txt.split(' ')

      if (date !== today && time === '12:00:00' && !seenDates.has(date)) {
        seenDates.add(date)
        dailyForecast.push(item)
      }
    })

    return dailyForecast.slice(0, 5)
  }

  const updateSearchHistory = (cityName) => {
    setSearchHistory((previousHistory) => {
      const normalizedCity = cityName.trim()
      const filteredHistory = previousHistory.filter(
        (historyCity) => historyCity.toLowerCase() !== normalizedCity.toLowerCase(),
      )

      return [normalizedCity, ...filteredHistory].slice(0, 5)
    })
  }

  const fetchWeather = async (cityName) => {
    const trimmedCity = cityName.trim()

    if (!trimmedCity) {
      setError('Please enter a city name.')
      return
    }

    if (!API_KEY) {
      setError('Missing OpenWeatherMap API key. Add VITE_WEATHER_API_KEY to .env.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const [weatherResponse, forecastResponse] = await Promise.all([
        fetch(buildWeatherUrl(trimmedCity)),
        fetch(buildForecastUrl(trimmedCity)),
      ])

      if (!weatherResponse.ok || !forecastResponse.ok) {
        throw new Error('City not found')
      }

      const weatherResult = await weatherResponse.json()
      const forecastResult = await forecastResponse.json()

      setWeatherData(weatherResult)
      setForecastData(getFiveDayForecast(forecastResult.list))
      setCity('')
      updateSearchHistory(weatherResult.name)
    } catch {
      setWeatherData(null)
      setForecastData([])
      setError('City not found')
    } finally {
      setLoading(false)
    }
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    fetchWeather(city)
  }

  const handleHistoryClick = (historyCity) => {
    setCity(historyCity)
    fetchWeather(historyCity)
  }

  return (
    <main className="app-shell">
      <section className="hero-section" aria-labelledby="app-title">
        <p className="eyebrow">OpenWeatherMap Forecast</p>
        <h1 id="app-title">SkyCast</h1>
        <p className="subtitle">Search any city for current conditions and a five-day outlook.</p>

        <SearchBar
          city={city}
          onCityChange={setCity}
          onSubmit={handleSearchSubmit}
          disabled={loading}
        />

        <SearchHistory history={searchHistory} onHistoryClick={handleHistoryClick} />
      </section>

      <section className="weather-section" aria-live="polite">
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : weatherData ? (
          <>
            <WeatherCard weather={weatherData} />
            <ForecastList forecast={forecastData} />
          </>
        ) : (
          <div className="empty-state">
            <p>Search for a city to see the weather.</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default App
