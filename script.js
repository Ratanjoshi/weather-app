//first we will select all the elements from the the html file that we will need to manipulate in the js file
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const cityName = document.getElementById("cityName");
const weatherDescription = document.getElementById("weatherDescription");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

//api key

const apiKey = "bf76c72af877f5c65c0fb23e3a4729ef";

const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
console.log(apiUrl);

//weather function to fecth data from api

// data is fatching from the api
async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  const data = await response.json();

  displayWeather(data);
}

function displayWeather(data) {
  temperature.innerHTML = Math.round(data.main.temp) + "°C";

  cityName.innerHTML = data.name;

  weatherDescription.innerHTML = data.weather[0].description;

  humidity.innerHTML = data.main.humidity + "%";

  windSpeed.innerHTML = data.wind.speed + " km/h";
}
// the connection between your button and your JavaScript code.
searchBtn.addEventListener("click", function () {
  checkWeather(cityInput.value);
});
