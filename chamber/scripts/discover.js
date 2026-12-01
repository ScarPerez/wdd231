import { attractions } from "../data/discover.mjs";

// Select the elements where the content will be displayed
const discoverGrid = document.querySelector("#discover-grid");
const visitMessage = document.querySelector("#visit-message");

// Display the eight attractions
function displayAttractions(items) {
    items.forEach((attraction) => {
        const card = document.createElement("article");
        card.classList.add("discover-card");

        card.innerHTML = `
            <h2>${attraction.name}</h2>

            <figure>
                <img
                    src="${attraction.image}"
                    alt="${attraction.name}"
                    loading="lazy"
                    width="300"
                    height="200"
                >
            </figure>

            <address>${attraction.address}</address>

            <p>${attraction.description}</p>

            <button type="button" class="learn-more">
                Learn more
            </button>
        `;

        const button = card.querySelector(".learn-more");

        button.addEventListener("click", () => {
            const location = encodeURIComponent(
                `${attraction.name}, ${attraction.address}`
            );

            window.open(
                `https://www.google.com/maps/search/?api=1&query=${location}`,
                "_blank",
                "noopener"
            );
        });

        discoverGrid.appendChild(card);
    });
}

// Check the visitor's last visit
function displayVisitMessage() {
    const now = Date.now();
    const lastVisit = localStorage.getItem("lastVisit");

    if (!lastVisit) {
        visitMessage.textContent =
            "Welcome! Let us help you discover Retalhuleu.";
    } else {
        const elapsedTime = now - Number(lastVisit);
        const oneDay = 1000 * 60 * 60 * 24;

        if (elapsedTime < oneDay) {
            visitMessage.textContent =
                "Back so soon! Awesome!";
        } else {
            const days = Math.floor(elapsedTime / oneDay);
            const dayText = days === 1 ? "day" : "days";

            visitMessage.textContent =
                `You last visited ${days} ${dayText} ago.`;
        }
    }

    localStorage.setItem("lastVisit", now);
}

// Run the functions
displayAttractions(attractions);
displayVisitMessage();
