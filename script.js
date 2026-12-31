console.log("Welcome to WeatherNow!");

const sampleWeather = {
    current: {
        city: "Sangamner",
        temperature: 30,
        condition: "sunny",
        humidity: 45,
        wind: 12
    },

    daily: [
        { date: "2026-12-31", temperature: 30, condition: "sunny" },
        { date: "2027-01-01", temperature: 28, condition: "cloudy" },
        { date: "2027-01-02", temperature: 27, condition: "rain" },
        { date: "2027-01-03", temperature: 29, condition: "sunny" },
        { date: "2027-01-04", temperature: 31, condition: "sunny" },
        { date: "2027-01-05", temperature: 26, condition: "cloudy" },
        { date: "2027-01-06", temperature: 28, condition: "rain" }
    ]
};

let unit = "C";

function toFahrenheit(c) {
    return Math.round((c * 9 / 5) + 32);
}
function getWeatherEmoji(condition) {
    if (condition === "sunny") return "☀️";
    if (condition === "cloudy") return "☁️";
    if (condition === "rain") return "🌧️";
    return "🌤️";
}

function displayTemperature(c) {
    return unit === "C" ? Math.round(c) + "°C" : toFahrenheit(c) + "°F";
}
function renderCurrent(data) {
    const currentCard = document.querySelector(".current-weather");

    if (!currentCard) {
        console.log("Current weather card not found!");
        return;
    }

    currentCard.innerHTML = `
        <h2>Current Weather</h2>
        <h3>${data.city}</h3>
        <div class="weather-icon">
            ${getWeatherEmoji(data.condition)}
        </div>
        <h1 class="current-temp">
            ${displayTemperature(data.temperature)}
        </h1>
        <p>${data.condition}</p>

        <div class="details">
            <p>Wind Speed: ${data.wind} km/h</p>
            <p>Humidity: ${data.humidity}%</p>
        </div>

        <button id="unit-toggle" type="button">
            Switch to ${unit === "C" ? "°F" : "°C"}
        </button>
    `;

    const unitButton = document.querySelector("#unit-toggle");

    unitButton.addEventListener("click", function() {
        unit = unit === "C" ? "F" : "C";
        renderCurrent(sampleWeather.current);
        renderForecast(sampleWeather.daily);
    });
}

renderCurrent(sampleWeather.current);
function renderForecast(days) {
    const forecastContainer = document.querySelector(".forecast-container");

    if (!forecastContainer) {
        console.log("Forecast container not found!");
        return;
    }
    forecastContainer.innerHTML = "";

    days.forEach(day => {
        const dayName = new Date(day.date).toLocaleDateString(
            "en-IN",
            { weekday: "short" }
        );

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${dayName}</h3>
            <h2>${getWeatherEmoji(day.condition)}</h2>
            <p>${displayTemperature(day.temperature)}</p>
        `;

        forecastContainer.appendChild(card);
    });
}

renderForecast(sampleWeather.daily);
const unitButton = document.querySelector("#unit-toggle");

if (unitButton) {
    unitButton.addEventListener("click", function() {

        unit = unit === "C" ? "F" : "C";

        renderCurrent(sampleWeather.current);
        renderForecast(sampleWeather.daily);

        unitButton.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";

    });
}
const searchForm = document.querySelector(".search-box");
const cityInput = document.querySelector("#city");

if (searchForm && cityInput) {

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const cityName = cityInput.value.trim();

        if (cityName === "") {
            alert("Please enter city name!");
            return;
        }

        sampleWeather.current.city = cityName;

        renderCurrent(sampleWeather.current);

        cityInput.value = "";

    });
}