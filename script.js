const searchbox = document.querySelector(".search");
const searchbtn = document.querySelector(".button");
const weathericon = document.querySelector(".weather-icon");
const weathersection = document.querySelector(".weather");
const errorMessage = document.querySelector(".error-message");

function formatLocalTime(timestamp, timezoneOffset) {
    // OpenWeatherMap provides a UTC offset in seconds for the searched city.
    const localDate = new Date((timestamp + timezoneOffset) * 1000);
    return localDate.toISOString().slice(11, 16);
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
