# SkyCast

SkyCast is a responsive React weather forecast app built with Vite, plain CSS, and the OpenWeatherMap Current Weather and 5-day Forecast APIs.

## Project Setup

```bash
npm install
npm run dev
```

Create a `.env` file in the project root:

```bash
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

## API Endpoints Used

Current weather:

```text
https://api.openweathermap.org/data/2.5/weather?q={CITY_NAME}&appid={VITE_WEATHER_API_KEY}&units=metric
```

5-day forecast:

```text
https://api.openweathermap.org/data/2.5/forecast?q={CITY_NAME}&appid={VITE_WEATHER_API_KEY}&units=metric
```

Weather icons:

```text
https://openweathermap.org/img/wn/{ICON_CODE}@2x.png
```

## Folder Structure

```text
src/
  App.jsx
  App.css
  index.css
  main.jsx
  components/
    ErrorMessage.jsx
    ForecastList.jsx
    Loader.jsx
    SearchBar.jsx
    SearchHistory.jsx
    WeatherCard.jsx
```

## Features

- City search with a controlled React input
- Current weather card with temperature, condition, icon, humidity, wind speed, feels-like temperature, and city name
- 5-day forecast rendered with `Array.map()`
- Last five searched cities stored in React state and shown as clickable chips
- Loading spinner while API calls are running
- Error message for missing or invalid city searches
- Responsive layout for mobile, tablet, and desktop
