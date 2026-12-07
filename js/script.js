// =========================================================
// GOD'S GRACE POULTRY FARM - INTERACTIVE FEATURES
// Note: Basic JavaScript structure assisted by AI (ChatGPT/Gemini)
// =========================================================

// 1. DYNAMIC TIME-BASED WELCOME MESSAGE (Runs on index.html)
const welcomeMessage = document.getElementById("welcomeMessage");

if (welcomeMessage) {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
        welcomeMessage.textContent = "Good Morning! Welcome to God's Grace Poultry Farm.";
    } else if (currentHour < 18) {
        welcomeMessage.textContent = "Good Afternoon! Welcome to God's Grace Poultry Farm.";
    } else {
        welcomeMessage.textContent = "Good Evening! Welcome to God's Grace Poultry Farm.";
    }
}


// 2. WHY CHOOSE OUR FARM FEATURE (Runs on index.html)
function showReason(reason) {
    let message = "";

    if (reason === "quality") {
        message = "Farm-Fresh Quality: Eggs are collected every morning and birds are raised on balanced feeds.";
    } else if (reason === "affordable") {
        message = "Fair Farm-Gate Prices: Buy directly from our Nasuuti farm with discounts on bulk tray orders.";
    } else if (reason === "advice") {
        message = "Free Farmer Guidance: We share practical tips on feeding, vaccination, and coop hygiene.";
    } else if (reason === "support") {
        message = "Fast Customer Support: Call or WhatsApp us anytime to check stock or book ahead.";
    } else {
        message = "Please click a button above to learn more.";
    }

    const reasonMessage = document.getElementById("reasonMessage");

    if (reasonMessage) {
        reasonMessage.textContent = message;
    }
}


// 3. POULTRY PRODUCT FINDER & BUYING GUIDE (Runs on products.html)
function findProduct(product) {
    let recommendation = "";

    if (product === "eggs") {
        recommendation = "Fresh Eggs: Best for households, shops, and bakeries. Ask about bulk tray discounts!";
    } else if (product === "layers") {
        recommendation = "Mature Layers: Vaccinated laying hens ready for steady daily egg production.";
    } else if (product === "broilers") {
        recommendation = "Broiler Chickens: Fast-growing, healthy birds ideal for events, restaurants, and home meals.";
    } else if (product === "manure") {
        recommendation = "Organic Chicken Manure: Nutrient-rich natural fertilizer to boost banana, vegetable, and maize yields.";
    } else {
        recommendation = "Please select one of our available products above.";
    }

    const productRecommendation = document.getElementById("productRecommendation");

    if (productRecommendation) {
        productRecommendation.textContent = recommendation;
    }
}
