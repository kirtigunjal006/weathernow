console.log("Welcome to WeatherNow!");

const searchForm = document.querySelector(".search-box");
const cityInput = document.querySelector("#city");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cityName = cityInput.value.trim();

    if (cityName === "") {
        alert("Please enter city name!");
    } else {
        alert("You searched for: " + cityName);
    }
});