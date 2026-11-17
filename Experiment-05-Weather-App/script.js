const apiKey = "dc01bc7ab065bac446793e0ea1fc8011";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("weatherResult");

    if (city === "") {
        result.innerHTML = "Please enter a city name.";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
        result.innerHTML = "Loading...";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found or API request failed.");
        }

        const data = await response.json();

        result.innerHTML = `
            <h2>${data.name}</h2>
            <h3>${data.main.temp} °C</h3>
            <p>${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;
    } catch (error) {
        result.innerHTML = error.message;
    }
}