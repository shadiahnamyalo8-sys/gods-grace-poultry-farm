
// CONTACT FORM FUNCTIONALITY - WHATSAPP

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const farmNumber = "256749983844";

        const whatsappMessage =
            "Hello God's Grace Poultry Farm!" +
            "\n\nCustomer Name: " + name +
            "\nEmail Address: " + email +
            "\nSubject: " + subject +
            "\nMessage: " + message;

        const whatsappURL =
            "https://wa.me/" + farmNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

}


// DYNAMIC WELCOME MESSAGE

const welcomeMessage = document.getElementById("welcomeMessage");

if (welcomeMessage) {

    const currentHour = new Date().getHours();

    if (currentHour < 12) {

        welcomeMessage.textContent =
            "Good Morning! Welcome to God's Grace Poultry Farm.";

    } else if (currentHour < 18) {

        welcomeMessage.textContent =
            "Good Afternoon! Welcome to God's Grace Poultry Farm.";

    } else {

        welcomeMessage.textContent =
            "Good Evening! Welcome to God's Grace Poultry Farm.";

    }

}


// POULTRY PRODUCT FINDER FEATURE
// AI assistance: OpenAI ChatGPT

function findProduct(product) {

    let recommendation = "";

    if (product === "eggs") {

        recommendation = "Fresh Eggs: Choose our fresh farm eggs for your home and family.";

    } else if (product === "layers") {

        recommendation = "Mature Layers: Choose our healthy mature laying hens for egg production.";

    } else if (product === "broilers") {

        recommendation = "Broiler Chickens: Choose our broiler chickens for quality poultry meat.";

    } else if (product === "manure") {

        recommendation = "Organic Chicken Manure: Choose our manure to support healthy soil.";

    } else {

        recommendation = "Please select one of our available products.";

    }

    const productRecommendation = document.getElementById("productRecommendation");

    if (productRecommendation) {
        productRecommendation.textContent = recommendation;
    }

}


// WHY CHOOSE OUR FARM FEATURE
// AI assistance: OpenAI ChatGPT

function showReason(reason) {

    let message = "";

    if (reason === "quality") {

        message = "We provide quality poultry products to meet our customers' needs.";

    } else if (reason === "affordable") {

        message = "Our poultry products are offered at affordable prices.";

    } else if (reason === "advice") {

        message = "We provide poultry farming advice to help other farmers.";

    } else if (reason === "support") {

        message = "We offer customer support to assist our customers.";

    } else {

        message = "Please select a reason.";

    }

    const reasonMessage = document.getElementById("reasonMessage");

    if (reasonMessage) {
        reasonMessage.textContent = message;
    }

}
