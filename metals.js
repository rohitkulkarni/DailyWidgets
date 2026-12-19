
/* =====================================
   GOLD & SILVER MODULE
   API: XAUS
   Currency: INR
   ===================================== */

// One troy ounce = 31.1034768 grams.
const TROY_OUNCE_GRAMS = 31.1034768;


// Main function to load metal prices.
async function loadMetals() {

    // Request prices in Indian rupees per gram.
    const apiURL =
        "https://xaus.com/api/v1/spot?currency=INR&unit=gram&compact=1";

    try {

        // Send request to XAUS API.
        const response = await fetch(apiURL);

        // Check API response.
        if (!response.ok) {
            throw new Error("Metals API Error: " + response.status);
        }

        // Convert response into JavaScript data.
        const data = await response.json();

        // Check whether actual prices are available.
        if (!data.xau || !Number.isFinite(data.xau.price) ||
            !Number.isFinite(data.silver_usd_oz) ||
            !Number.isFinite(data.fx_rate)) {
            throw new Error("Metal prices are unavailable");
        }

        // Get gold price per gram in INR.
        const goldPerGram = data.xau.price;

        // Calculate gold price for 10 grams.
        const goldPer10g = goldPerGram * 10;

        // Convert silver price from USD per troy ounce
        // into INR per gram.
        const silverPerGram =
            (data.silver_usd_oz * data.fx_rate) /
            TROY_OUNCE_GRAMS;

        // Calculate silver price for 1 kilogram.
        const silverPerKg = silverPerGram * 1000;

        // Format prices using Indian number formatting.
        const goldFormatted = goldPer10g.toLocaleString("en-IN", {
            maximumFractionDigits: 0
        });

        const silverFormatted = silverPerKg.toLocaleString("en-IN", {
            maximumFractionDigits: 0
        });

        // Display gold price.
        document.getElementById("goldPrice").textContent =
            "₹" + goldFormatted;

        // Display silver price.
        document.getElementById("silverPrice").textContent =
            "₹" + silverFormatted;

        // Display source freshness information in console.
        console.log("Metal data state:", data.data_state);
        console.log("Metal price date:", data.price_as_of);

        console.log("Gold and silver loaded successfully!");

        return true;

    } catch (error) {

        // Print error details for debugging.
        console.error("Metals Error:", error);

        // Show an error instead of fake prices.
        document.getElementById("goldPrice").textContent =
            "Unavailable";

        document.getElementById("silverPrice").textContent =
            "Unavailable";

        return false;
    }
}
