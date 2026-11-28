const searchbox = document.querySelector(".search");
const searchbtn = document.querySelector(".button");
const weathericon = document.querySelector(".weather-icon");
const weathersection = document.querySelector(".weather");

async function checkweather(city) {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
        alert("Please enter a city name.");
        return;
    }

    searchbtn.disabled = true;

    try {
        const response = await fetch(
            `/api/weather?city=${encodeURIComponent(trimmedCity)}`
        );
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to fetch weather. Please try again.");
        }

        document.querySelector(".city").textContent = data.name;
        document.querySelector(".temp").textContent =
            `${Math.round(data.main.temp)}°C`;
        document.querySelector(".humidity").textContent =
            `${data.main.humidity}%`;
        document.querySelector(".wind-speed").textContent =
            `${data.wind.speed} km/h`;

        const iconCode = data.weather?.[0]?.icon;
        if (iconCode) {
            weathericon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            weathericon.alt = data.weather[0].description || "Weather icon";
        }

        weathersection.style.display = "block";
    } catch (error) {
        alert(error.message || "Something went wrong. Please try again.");
    } finally {
        searchbtn.disabled = false;
    }
}

searchbtn.addEventListener("click", () => {
    checkweather(searchbox.value);
});

searchbox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkweather(searchbox.value);
    }
});
