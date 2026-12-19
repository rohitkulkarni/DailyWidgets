
/* =====================================
   WEATHER MODULE
   API: Open-Meteo
   ===================================== */

// Mumbai geographical coordinates.
// Latitude = North/South position.
// Longitude = East/West position.

const weatherCities = {
    Mumbai: {
        latitude: 19.0760,
        longitude: 72.8777
    }
};


// Convert weather codes into readable descriptions.
function getWeatherDescription(code) {

    const weatherConditions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Heavy Drizzle",
        61: "Light Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Light Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Showers",
        82: "Heavy Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Heavy Thunderstorm"
    };

    // Return the matching description.
    // If the code is unknown, show a default message.
    return weatherConditions[code] || "Weather Unavailable";
}


// Main function to get weather information.
async function loadWeather(city) {

    // Get coordinates for the selected city.
    const location = weatherCities[city];

    // Stop if city coordinates are not available.
    if (!location) {
        console.error("City not found:", city);
        return false;
    }

    // Build the API URL.
    const apiURL =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${location.latitude}` +
        `&longitude=${location.longitude}` +
        `&current=temperature_2m,weather_code` +
        `&daily=temperature_2m_max,temperature_2m_min` +
        `&timezone=Asia%2FKolkata` +
        `&forecast_days=1`;

    try {

        // Send a request to the weather API.
        const response = await fetch(apiURL);

        // Check whether the request was successful.
        if (!response.ok) {
            throw new Error("Weather API request failed");
        }

        // Convert the API response into JavaScript data.
        const data = await response.json();

        // Extract current weather information.
        const current = data.current;

        // Extract today's maximum and minimum temperatures.
        const daily = data.daily;

        // Display current temperature.
        document.getElementById("temperature").textContent =
            Math.round(current.temperature_2m) + "°C";

        // Display weather description.
        document.getElementById("weatherDescription").textContent =
            getWeatherDescription(current.weather_code);

        // Display maximum temperature.
        document.getElementById("maxTemp").textContent =
            Math.round(daily.temperature_2m_max[0]) + "°C";

        // Display minimum temperature.
        document.getElementById("minTemp").textContent =
            Math.round(daily.temperature_2m_min[0]) + "°C";

        // Return true when weather loads successfully.
        return true;

    } catch (error) {

        // Display an error in the browser console.
        console.error("Weather Error:", error);

        // Show an error message on the dashboard.
        document.getElementById("weatherDescription").textContent =
            "Unable to load weather";

        return false;
    }
}
