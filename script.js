

const apikey = "eadd74edb490f583f3bc3e80427ffc5c";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbox = document.querySelector(".search");
const searchbtn = document.querySelector(".button");
const weathericon = document.querySelector(".weather-icon");

async function checkweather(city) {

    if (city.trim() === "") {
        alert("Please enter a city name.");
        return;
    }

    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    const data = await response.json();

    console.log(data);

    if (data.cod != 200) {
        alert(data.message);
        return;
    }

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML =
        data.main.humidity + "%";
    document.querySelector(".wind-speed").innerHTML =
        data.wind.speed + " km/h";

    // Set weather icon
    const iconCode = data.weather[0].icon;
    weathericon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // Show weather section (if hidden in CSS)
    document.querySelector(".weather").style.display = "block";
}

// Search button
searchbtn.addEventListener("click", () => {
    checkweather(searchbox.value);
});

// Search on Enter key
searchbox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkweather(searchbox.value);
    }
});