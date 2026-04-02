const apiKey = "73c06fd46906bf273c4dac01f32b13f1"; // Replace with your OpenWeatherMap API key

// Add event listener for Enter key on input
document.getElementById("cityInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    showError("Please enter a city name");
    return;
  }
  await fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
}

async function getLocationWeather() {
  if (!navigator.geolocation) {
    showError("Geolocation is not supported by this browser");
    return;
  }
  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords;
    await fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`);
  }, () => {
    showError("Unable to retrieve your location");
  });
}

async function fetchWeather(url) {
  showLoading(true);
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      showError("City not found!");
      return;
    }

    const iconUrl = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    document.getElementById("weatherResult").innerHTML = `
      <div class="weather-card">
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="${iconUrl}" alt="${data.weather[0].description}" class="weather-icon">
        <p>🌡️ Temperature: ${data.main.temp} °C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
        <p>☁️ Condition: ${data.weather[0].description}</p>
      </div>
    `;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    showError("Error fetching data! Please check your connection.");
  } finally {
    showLoading(false);
  }
}

function showLoading(show) {
  const loading = document.getElementById("loading");
  loading.classList.toggle("hidden", !show);
}

function showError(message) {
  document.getElementById("weatherResult").innerHTML = `<div class="error">${message}</div>`;
}