/* ========================================
   COCOA BLISS BAKERY
   Menu Page JavaScript
======================================== */

import { getDesserts } from './data.js';

// 1. SELECT HTML ELEMENTS

const menuGrid = document.querySelector('#menu-grid');
const menuMessage = document.querySelector('#menu-message');
const categoryFilters = document.querySelector('#category-filters');

const dessertDialog = document.querySelector('#dessert-dialog');
const dialogClose = document.querySelector('#dialog-close');
const dialogImage = document.querySelector('#dialog-image');
const dialogCategory = document.querySelector('#dialog-category');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDescription = document.querySelector('#dialog-description');
const dialogPrice = document.querySelector('#dialog-price');

let allDesserts = [];

// 2. DISPLAY DESSERTS

function displayDesserts(desserts) {

    menuGrid.innerHTML = '';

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

        const detailsButton = document.createElement('button');
        detailsButton.type = 'button';
        detailsButton.classList.add('details-button');
        detailsButton.textContent = 'View Details';
        detailsButton.setAttribute(
            'aria-label',
            `View details for ${dessert.name}`
        );
        detailsButton.dataset.dessertId = dessert.id;

        info.append(
            category,
            name,
            description,
            price,
            detailsButton
        );

        card.append(image, info);
        menuGrid.appendChild(card);
    });
}

// 3. OPEN DESSERT DETAILS MODAL

function openDessertDialog(dessertId) {

    const dessert = allDesserts.find(
        (item) => String(item.id) === String(dessertId)
    );

    if (!dessert) {
        return;
    }

    dialogImage.src = dessert.image;
    dialogImage.alt = dessert.name;

    dialogCategory.textContent = dessert.category;
    dialogTitle.textContent = dessert.name;
    dialogDescription.textContent = dessert.description;
    dialogPrice.textContent = `Q${dessert.price.toFixed(2)}`;

    dessertDialog.showModal();
}

// Listen for clicks on dynamically generated buttons

menuGrid.addEventListener('click', (event) => {

    const detailsButton = event.target.closest('.details-button');

    if (detailsButton) {
        openDessertDialog(detailsButton.dataset.dessertId);
    }
});

// 4. CLOSE MODAL

dialogClose.addEventListener('click', () => {
    dessertDialog.close();
});

// Close when clicking outside the modal content

dessertDialog.addEventListener('click', (event) => {

    if (event.target === dessertDialog) {
        dessertDialog.close();
    }
});

// The Escape key is handled automatically by the dialog element.

// 5. CREATE CATEGORY FILTERS

function createFilters(desserts) {

    const categories = [
        'All',
        ...new Set(desserts.map((dessert) => dessert.category))
    ];

    categoryFilters.innerHTML = '';

    categories.forEach((category) => {

        const button = document.createElement('button');

        button.type = 'button';
        button.textContent = category;
        button.classList.add('filter-button');

        if (category === 'All') {
            button.classList.add('active');
        }

        button.setAttribute('aria-pressed', category === 'All');

        button.addEventListener('click', () => {

            const filteredDesserts = category === 'All'
                ? desserts
                : desserts.filter((dessert) =>
                    dessert.category === category
                );

            displayDesserts(filteredDesserts);

            menuMessage.textContent =
                `Showing ${filteredDesserts.length} desserts.`;

            categoryFilters.querySelectorAll('button').forEach((filter) => {

                const isActive = filter.textContent === category;

                filter.classList.toggle('active', isActive);
                filter.setAttribute('aria-pressed', isActive);
            });
        });

        categoryFilters.appendChild(button);
    });
}

// 6. LOAD DESSERTS

async function loadDesserts() {

    try {

        menuMessage.textContent = 'Loading our delicious desserts...';

        allDesserts = await getDesserts();

        createFilters(allDesserts);
        displayDesserts(allDesserts);

        menuMessage.textContent =
            `Discover our ${allDesserts.length} homemade treats!`;

    } catch (error) {

        console.error('Error loading menu:', error);

        menuMessage.textContent =
            'Sorry, our desserts could not be loaded. Please try again later.';
    }
}

// 7. MOBILE NAVIGATION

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

// 8. AUTOMATIC FOOTER YEAR

const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// 9. START THE MENU

loadDesserts();