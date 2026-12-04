
/* ========================================
   COCOA BLISS BAKERY
   Menu Page JavaScript
======================================== */

import { getDesserts } from './data.js';

// 1. SELECT HTML ELEMENTS

const menuGrid = document.querySelector('#menu-grid');
const menuMessage = document.querySelector('#menu-message');
const categoryFilters = document.querySelector('#category-filters');

// 2. DISPLAY DESSERTS

function displayDesserts(desserts) {

    // Clear previous content
    menuGrid.innerHTML = '';

    // Create a card for every dessert
    desserts.forEach((dessert) => {

        const card = document.createElement('article');
        card.classList.add('menu-card');

        const image = document.createElement('img');
        image.src = dessert.image;
        image.alt = dessert.name;
        image.loading = 'lazy';

        const info = document.createElement('div');
        info.classList.add('menu-card-info');

        const category = document.createElement('p');
        category.classList.add('eyebrow');
        category.textContent = dessert.category;

        const name = document.createElement('h3');
        name.textContent = dessert.name;

        const description = document.createElement('p');
        description.textContent = dessert.description;

        const price = document.createElement('p');
        price.classList.add('menu-card-price');
        price.textContent = `Q${dessert.price.toFixed(2)}`;

        // Add elements to the card
        info.append(category, name, description, price);
        card.append(image, info);

        // Add card to the menu grid
        menuGrid.appendChild(card);
    });
}

// 3. CREATE CATEGORY FILTERS

function createFilters(desserts) {

    // Get unique categories from the dessert data
    const categories = [
        'All',
        ...new Set(desserts.map((dessert) => dessert.category))
    ];

    categoryFilters.innerHTML = '';

    // Create a button for every category
    categories.forEach((category) => {

        const button = document.createElement('button');

        button.type = 'button';
        button.textContent = category;
        button.classList.add('filter-button');

        if (category === 'All') {
            button.classList.add('active');
        }

        button.setAttribute('aria-pressed', category === 'All');

        // Filter desserts when a button is clicked
        button.addEventListener('click', () => {

            const filteredDesserts = category === 'All'
                ? desserts
                : desserts.filter((dessert) =>
                    dessert.category === category
                );

            displayDesserts(filteredDesserts);

            menuMessage.textContent =
                `Showing ${filteredDesserts.length} desserts.`;

            // Update active button
            categoryFilters.querySelectorAll('button').forEach((filter) => {

                const isActive = filter.textContent === category;

                filter.classList.toggle('active', isActive);
                filter.setAttribute('aria-pressed', isActive);
            });
        });

        categoryFilters.appendChild(button);
    });
}

// 4. LOAD DESSERTS

async function loadDesserts() {

    try {
        menuMessage.textContent = 'Loading our delicious desserts...';

        const desserts = await getDesserts();

        // Create filters and display all desserts
        createFilters(desserts);
        displayDesserts(desserts);

        menuMessage.textContent =
            `Discover our ${desserts.length} homemade treats!`;

    } catch (error) {
        console.error('Error loading menu:', error);

        menuMessage.textContent =
            'Sorry, our desserts could not be loaded. Please try again later.';
    }
}

// 5. MOBILE NAVIGATION

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (menuToggle && navigation) {

    menuToggle.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', isOpen);

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    });
}

// 6. AUTOMATIC FOOTER YEAR

const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// 7. START THE MENU

loadDesserts();