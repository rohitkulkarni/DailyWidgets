
/* =====================================
   STOCK MARKET MODULE
   Data: Historical daily closing prices
   Indices: Nifty 50 and BSE Sensex
   ===================================== */

// Load historical stock market data.
async function loadStocks() {

    // Today's date in YYYY-MM-DD format.
    const today = new Date().toISOString().slice(0, 10);

    // Fetch approximately the last 30 days of data.
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    const start = startDate.toISOString().slice(0, 10);

    // API URL for both indices.
    const apiURL =
        "https://yfin-h.tigzig.com/v1/get-adj-close/" +
        "?tickers=%5ENSEI%2C%5EBSESN" +
        "&start_date=" + start +
        "&end_date=" + today;

    try {

        // Request data from the API.
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Stock API Error: " + response.status);
        }

        // Convert JSON response into JavaScript data.
        const data = await response.json();

        // Get all available trading dates.
        const dates = Object.keys(data).sort();

        if (dates.length === 0) {
            throw new Error("No stock data available");
        }

        // Find the latest available trading date.
        const latestDate = dates[dates.length - 1];
        // Convert date into a readable Indian format.
const formattedDate = new Date(
    latestDate + "T00:00:00"
).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
});

// Display the market data date.
document.getElementById("marketDate").textContent =
    "Market data: " + formattedDate + " (Closing prices)";

        // Get the latest closing values.
        const latestData = data[latestDate];

        const niftyValue = latestData["^NSEI"];
        const sensexValue = latestData["^BSESN"];

        // Check whether both values are valid numbers.
        if (
            !Number.isFinite(niftyValue) ||
            !Number.isFinite(sensexValue)
        ) {
            throw new Error("Index values are missing");
        }

        // Display Nifty value.
        document.getElementById("nifty").textContent =
            niftyValue.toLocaleString("en-IN", {
                maximumFractionDigits: 2
            });

        // Display Sensex value.
        document.getElementById("sensex").textContent =
            sensexValue.toLocaleString("en-IN", {
                maximumFractionDigits: 2
            });

        // Display the date of the latest market data.
        console.log("Latest market date:", latestDate);

        console.log("Nifty:", niftyValue);
        console.log("Sensex:", sensexValue);

        console.log("Stock data loaded successfully!");

        return true;

    } catch (error) {

        // Show an error instead of displaying fake values.
        console.error("Stock Error:", error);

        document.getElementById("nifty").textContent =
            "Unavailable";

        document.getElementById("sensex").textContent =
            "Unavailable";

        return false;
    }
}
