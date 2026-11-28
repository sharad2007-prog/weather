# Atmos — Weather Dashboard 🌤️

A modern, responsive weather dashboard built with **HTML, CSS, JavaScript, Vercel Serverless Functions, and the OpenWeatherMap API**. Search for a city to see its current weather and useful atmospheric details in a clean dark interface.

## Live Demo

[View the live application](https://weather-app-ten-pi-53.vercel.app/)

## Preview

The interface features a dark navy palette, mint accents, responsive weather cards, and a focused city-search experience.

## Features

- Search current weather by city name
- Current temperature in Celsius
- Weather condition and dynamic weather icon
- Feels-like temperature
- Humidity, wind speed, and atmospheric pressure
- City-local sunrise and sunset times
- Search using the button or Enter key
- Loading state and clear error messages
- Responsive layout for desktop and mobile screens
- API key kept on the server using a Vercel environment variable

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive layout and styling |
| JavaScript | Search interaction and weather updates |
| Vercel Serverless Functions | Secure backend API requests |
| OpenWeatherMap API | Live weather data |

## How it works

1. Enter a city name in the search field.
2. The frontend sends a request to the application's `/api/weather` endpoint.
3. The Vercel serverless function reads the API key from the server environment.
4. The backend requests weather data from OpenWeatherMap and returns the response.
5. The frontend displays the current conditions and weather highlights.

## Environment variable setup

The backend expects an environment variable named `API_KEY`.

1. Open the Vercel project connected to this repository.
2. Go to **Settings → Environment Variables**.
3. Add `API_KEY` with your OpenWeatherMap API key.
4. Enable it for the environments you use (Production, Preview, and/or Development).
5. Redeploy the project so the serverless function receives the variable.

For local development, set `API_KEY` in your local environment before starting the development server.

**Security note:** Never place your API key in frontend JavaScript or commit it to Git. If a key has ever been exposed, revoke it and generate a new one.

## Run locally

This project uses a Vercel serverless function under `/api`. Install the Vercel CLI and start the local development server:

```bash
npm install -g vercel
vercel dev
```

Make sure `API_KEY` is available in your local environment before running the app.

## Project structure

```
weather/
├── api/
│   └── weather.js
├── index.html
├── script.js
├── style.css
└── README.md
```

## Future improvements

- Five-day weather forecast
- Recent city searches
- More detailed weather insights

---

Made with HTML, CSS, JavaScript, and OpenWeatherMap.
