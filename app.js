
/* =====================================
   DAILY DASHBOARD - MAIN JAVASCRIPT
   ===================================== */


/* 1. DISPLAY CURRENT DATE */

// Create a new Date object containing today's date and time.
const today = new Date();

// Find the HTML element where we want to display the date.
const dateElement = document.getElementById("currentDate");

// Convert the date into a readable format.
dateElement.textContent = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
});


/* 2. DISPLAY LAST UPDATED TIME */

// Find the last updated HTML element.
const updatedElement = document.getElementById("lastUpdated");

// Create a function to display the current time.
function updateTime() {

    // Get the current date and time.
    const now = new Date();

    // Convert time into Indian format.
    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    // Display the time in the dashboard.
    updatedElement.textContent = time;
}

// Run the function once when the page loads.
updateTime();


/* =====================================
   WEATHER INITIALIZATION
   ===================================== */

// Find the city dropdown.
const cityDropdown = document.getElementById("citySelect");


// Create a function to load weather for a city.
async function updateWeather(city) {

    // Load weather from our weather.js file.
    const success = await loadWeather(city);

    // Update the last updated time only on success.
    if (success) {
        updateTime();
    }
}


// Load Mumbai weather when the page opens.
updateWeather("Mumbai");


// Listen for changes in the city dropdown.
cityDropdown.addEventListener("change", function() {

    // Get the selected city.
    const selectedCity = cityDropdown.value;

    // Load weather for that city.
    updateWeather(selectedCity);

});



/* =====================================
   CURRENCY INITIALIZATION
   ===================================== */

// Load currency rates when the dashboard opens.
loadCurrency();



/* =====================================
   METALS INITIALIZATION
   ===================================== */

// Load gold and silver prices when dashboard opens.
loadMetals();


/* STOCK MARKET INITIALIZATION */
loadStocks();