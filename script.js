async function getWeather() {
    let city = document.getElementById("cityInput").value;
    let apiKey = "425479d9705ae34d4d5e2e4cbbc41bcf";

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod == "404") {
            document.getElementById("result").innerHTML = `
                ❌ City not found! Try again.
            `;
            return;
        }

        let icon = data.weather[0].icon;

        document.getElementById("result").innerHTML = `
            <div class="weather-card">
                <h2>${data.name}</h2>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" class="weather-icon">
                <p>🌡️ Temperature: <b>${data.main.temp}°C</b></p>
                <p>💧 Humidity: <b>${data.main.humidity}%</b></p>
                <p>☁️ Condition: <b>${data.weather[0].description}</b></p>
            </div>
        `;

    } catch (error) {
        document.getElementById("result").innerHTML = `
            ⚠️ Something went wrong. Check your connection.
        `;
    }
}

