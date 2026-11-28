# 🌦️ Weather App

A responsive weather application built with **HTML, CSS, JavaScript, Vercel Serverless Functions, and the OpenWeatherMap API**.

## Live Demo

https://weather-app-ten-pi-53.vercel.app/

## Features

- Search current weather by city
- Temperature in Celsius
- Humidity and wind speed
- Dynamic weather icons
- Search using the button or Enter key
- Handles empty input, unknown cities, and API errors
- Keeps the OpenWeatherMap API key on the server

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Vercel Serverless Functions
- OpenWeatherMap API

## Environment variable

The backend reads the API key from a Vercel environment variable named `API_KEY`.

1. Open the Vercel project connected to this repository.
2. Go to **Settings → Environment Variables**.
3. Add `API_KEY` with your newly generated OpenWeatherMap API key.
4. Enable it for the environments you use (Production, Preview, and/or Development).
5. Redeploy the project so the function receives the variable.

**Never put the API key in frontend JavaScript or commit it to Git.**

## Run locally

This project uses a Vercel serverless function under `/api`. To test it locally, install the Vercel CLI and run:

```bash
npm install -g vercel
vercel dev
```

Set `API_KEY` in your local environment before starting the dev server.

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
