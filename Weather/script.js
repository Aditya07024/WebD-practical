var API_KEY = "2985a9a41154da7a450724afb0a66417";
var BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

var cityInput = document.getElementById("cityInput");
var searchBtn = document.getElementById("searchBtn");
var errorMessage = document.getElementById("errorMessage");
var weatherContent = document.getElementById("weatherContent");
var loadingSpinner = document.getElementById("loadingSpinner");

var cityNameEl = document.getElementById("cityName");
var dateEl = document.getElementById("date");
var tempEl = document.getElementById("temp");
var weatherIconEl = document.getElementById("weatherIcon");
var weatherDescEl = document.getElementById("weatherDesc");
var feelsLikeEl = document.getElementById("feelsLike");
var humidityEl = document.getElementById("humidity");
var windSpeedEl = document.getElementById("windSpeed");
var pressureEl = document.getElementById("pressure");
var visibilityEl = document.getElementById("visibility");

function formatDate(timestamp) {
  var date = new Date(timestamp * 1000);
  return date.toDateString();
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("d-none");
}

function hideError() {
  errorMessage.classList.add("d-none");
}

function showLoading() {
  loadingSpinner.classList.remove("d-none");
  weatherContent.classList.add("d-none");
  hideError();
}

function hideLoading() {
  loadingSpinner.classList.add("d-none");
}

function showWeather() {
  weatherContent.classList.remove("d-none");
}

function updateUI(data) {
  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  dateEl.textContent = formatDate(data.dt);

  tempEl.textContent = Math.round(data.main.temp - 273.15) + "°C";
  feelsLikeEl.textContent = Math.round(data.main.feels_like - 273.15) + "°C";
  humidityEl.textContent = data.main.humidity + "%";
  windSpeedEl.textContent = (data.wind.speed * 3.6).toFixed(1) + " km/h";
  pressureEl.textContent = data.main.pressure + " hPa";
  visibilityEl.textContent = (data.visibility / 1000).toFixed(1) + " km";

  weatherDescEl.textContent = data.weather[0].description;

  var iconCode = data.weather[0].icon;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function fetchWeather(city) {
  if (!city) {
    showError("Please enter a city name");
    return;
  }

  showLoading();

  fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}`)
    .then((res) => {
      if (!res.ok) throw new Error("City not found");
      return res.json();
    })
    .then((data) => {
      updateUI(data);
      hideLoading();
      showWeather();
    })
    .catch((err) => {
      hideLoading();
      showError(err.message);
    });
}

searchBtn.onclick = () => fetchWeather(cityInput.value.trim());

cityInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") fetchWeather(cityInput.value.trim());
});