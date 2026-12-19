
/* =====================================
   CURRENCY MODULE
   API: Frankfurter
   ===================================== */

async function loadCurrency() {

    // Request INR-based rates for USD and EUR.
    const apiURL =
        "https://api.frankfurter.dev/v2/rates?base=INR&quotes=USD,EUR";

    try {

        // Send API request.
        const response = await fetch(apiURL);

        // Check response.
        if (!response.ok) {
            throw new Error("API Error: " + response.status);
        }

        // Convert response into JavaScript data.
        const data = await response.json();

        // Find USD and EUR rates.
        const usdData = data.find(item => item.quote === "USD");
        const eurData = data.find(item => item.quote === "EUR");

        // Check if both rates exist.
        if (!usdData || !eurData) {
            throw new Error("Currency rates not found");
        }

        // Reverse INR-based rates to get INR per 1 USD/EUR.
        const usdRate = 1 / usdData.rate;
        const eurRate = 1 / eurData.rate;

        // Display USD rate.
        document.getElementById("usdRate").textContent =
            "₹" + usdRate.toFixed(2);

        // Display EUR rate.
        document.getElementById("eurRate").textContent =
            "₹" + eurRate.toFixed(2);

        // Show API data date in console.
        console.log("Currency data date:", data[0].date);

        console.log("Currency loaded successfully!");

        return true;

    } catch (error) {

        // Show error details in console.
        console.error("Currency Error:", error);

        // Show error on dashboard.
        document.getElementById("usdRate").textContent =
            "Unavailable";

        document.getElementById("eurRate").textContent =
            "Unavailable";

        return false;
    }
}

console.log("currency model test.");
loadCurrency();