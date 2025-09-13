async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherDiv = document.getElementById("weatherResult");

  if (!city) {
    weatherDiv.innerHTML = "⚠️ Please enter a city name!";
    return;
  }

  try {
    // Step 1: Get city coordinates using Open-Meteo geocoding API
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      weatherDiv.innerHTML = "❌ City not found!";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Fetch weather data
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherResponse.json();

    const weather = weatherData.current_weather;

    weatherDiv.innerHTML = `
      <h3>${name}, ${country}</h3>
      🌡 Temperature: ${weather.temperature}°C <br>
      💨 Wind Speed: ${weather.windspeed} km/h <br>
      ⏱ Time: ${weather.time}
    `;
  } catch (error) {
    weatherDiv.innerHTML = "⚠️ Error fetching weather data!";
    console.error(error);
  }
}
