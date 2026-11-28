const searchbox = document.querySelector(".search");
const searchbtn = document.querySelector(".button");
const weathericon = document.querySelector(".weather-icon");
const weathersection = document.querySelector(".weather");
const errorMessage = document.querySelector(".error-message");
const forecastGrid = document.querySelector(".forecast-grid");
const forecastMessage = document.querySelector(".forecast-message");

function formatLocalTime(timestamp, timezoneOffset) {
    // OpenWeatherMap provides a UTC offset in seconds for the searched city.
    const localDate = new Date((timestamp + timezoneOffset) * 1000);
    return localDate.toISOString().slice(11, 16);
}

function getForecastDays(forecastData) {
    const timezoneOffset = forecastData.city?.timezone || 0;
    const groups = new Map();

    forecastData.list.forEach((item) => {
        const localDate = new Date((item.dt + timezoneOffset) * 1000);
        const dateKey = localDate.toISOString().slice(0, 10);

        if (!groups.has(dateKey)) groups.set(dateKey, []);
        groups.get(dateKey).push({ ...item, localDate });
    });

    const todayKey = new Date(Date.now() + timezoneOffset * 1000)
        .toISOString()
        .slice(0, 10);

    return [...groups.entries()].slice(0, 5).map(([dateKey, entries]) => {
        // Use the forecast closest to noon to represent each day.
        const representative = entries.reduce((best, item) => {
            const hour = item.localDate.getUTCHours();
            return Math.abs(hour - 12) < Math.abs(best.localDate.getUTCHours() - 12)
                ? item
                : best;
        });

        const dayLabel = dateKey === todayKey
            ? "Today"
            : new Intl.DateTimeFormat("en", {
                weekday: "short",
                timeZone: "UTC"
            }).format(entries[0].localDate);

        return {
            day: dayLabel,
            condition: representative.weather?.[0]?.description || "Forecast",
            icon: representative.weather?.[0]?.icon,
            high: Math.round(Math.max(...entries.map(item => item.main.temp_max))),
            low: Math.round(Math.min(...entries.map(item => item.main.temp_min)))
        };
    });
}

function renderForecast(days) {
    forecastGrid.replaceChildren();

    days.forEach((day) => {
        const card = document.createElement("article");
        card.className = "forecast-card";

        const dayName = document.createElement("p");
        dayName.className = "forecast-day";
        dayName.textContent = day.day;

        const icon = document.createElement("img");
        icon.className = "forecast-icon";
        icon.alt = day.condition;
        icon.loading = "lazy";
        if (day.icon) {
            icon.src = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;
        }

        const condition = document.createElement("p");
        condition.className = "forecast-condition";
        condition.textContent = day.condition;

        const temperatures = document.createElement("div");
        temperatures.className = "forecast-temps";

        const high = document.createElement("span");
        high.textContent = `${day.high}°`;

        const low = document.createElement("span");
        low.className = "forecast-low";
        low.textContent = `${day.low}°`;

        temperatures.append(high, low);
        card.append(dayName, icon, condition, temperatures);
        forecastGrid.append(card);
    });

    forecastMessage.textContent = "Daily estimates · Updated with each search";
}

async function loadForecast(city) {
    forecastMessage.textContent = "Loading 5-day forecast…";
    forecastGrid.replaceChildren();

    try {
        const response = await fetch(
            `/api/forecast?city=${encodeURIComponent(city)}`
        );
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Forecast is temporarily unavailable.");
        }

        const days = getForecastDays(data);
        if (!days.length) throw new Error("No forecast data was returned for this city.");

        renderForecast(days);
    } catch (error) {
        forecastMessage.textContent = error.message || "Unable to load the forecast.";
    }
}

async function checkweather(city) {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
        errorMessage.textContent = "Please enter a city name to search.";
        errorMessage.hidden = false;
        return;
    }

    searchbtn.disabled = true;
    searchbtn.innerHTML = "Loading <span aria-hidden=\"true\">…</span>";
    errorMessage.hidden = true;

    try {
        const response = await fetch(
            `/api/weather?city=${encodeURIComponent(trimmedCity)}`
        );
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to fetch weather. Please try again.");
        }

        document.querySelector(".city").textContent = `${data.name}, ${data.sys.country}`;
        document.querySelector(".temp").textContent = `${Math.round(data.main.temp)}°`;
        document.querySelector(".condition").textContent = data.weather?.[0]?.description || "Current conditions";
        document.querySelector(".feels-like").textContent = `${Math.round(data.main.feels_like)}°C`;
        document.querySelector(".humidity").innerHTML = `${data.main.humidity}<small>%</small>`;
        document.querySelector(".wind-speed").innerHTML = `${data.wind.speed}<small> m/s</small>`;
        document.querySelector(".pressure").innerHTML = `${data.main.pressure}<small> hPa</small>`;

        const timezoneOffset = data.timezone || 0;
        document.querySelector(".sunrise").textContent =
            formatLocalTime(data.sys.sunrise, timezoneOffset);
        document.querySelector(".sunset").textContent =
            formatLocalTime(data.sys.sunset, timezoneOffset);

        const iconCode = data.weather?.[0]?.icon;
        if (iconCode) {
            weathericon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
            weathericon.alt = data.weather[0].description || "Weather icon";
        }

        document.querySelector(".weather-date").textContent =
            `Updated for ${data.name}`;
        weathersection.hidden = false;

        // Forecast failures are shown inside the forecast panel and do not hide current weather.
        await loadForecast(trimmedCity);
    } catch (error) {
        errorMessage.textContent = error.message || "Something went wrong. Please try again.";
        errorMessage.hidden = false;
    } finally {
        searchbtn.disabled = false;
        searchbtn.innerHTML = 'Search <span aria-hidden="true">→</span>';
    }
}

searchbtn.addEventListener("click", () => checkweather(searchbox.value));

searchbox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") checkweather(searchbox.value);
});
