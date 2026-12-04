
/* ========================================
   COCOA BLISS BAKERY
   Order Page JavaScript
======================================== */

import { getDesserts } from './data.js';

// 1. SELECT HTML ELEMENTS

const dessertSelect = document.querySelector('#dessert-select');
const pickupDate = document.querySelector('#pickup-date');
const orderForm = document.querySelector('#order-form');

let dessertsData = [];

// 2. LOAD DESSERT OPTIONS

async function loadDessertOptions() {

    try {
        dessertsData = await getDesserts();

        dessertsData.forEach((dessert) => {

            const option = document.createElement('option');

            option.value = dessert.id;
            option.textContent =
                `${dessert.name} - Q${dessert.price.toFixed(2)}`;

            dessertSelect.appendChild(option);
        });

    } catch (error) {
        console.error('Error loading dessert options:', error);

        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'Desserts are currently unavailable';
        option.disabled = true;

        dessertSelect.appendChild(option);
    }
}

// 3. SET MINIMUM PICKUP DATE

function setMinimumPickupDate() {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    const localDate = `${year}-${month}-${day}`;

    if (pickupDate) {
        pickupDate.min = localDate;
    }
}

// 4. SAVE ORDER

function saveOrder(event) {

    event.preventDefault();

    // Check that the form is valid
    if (!orderForm.reportValidity()) {
        return;
    }

    // Get form information
    const formData = new FormData(orderForm);

    // Find selected dessert
    const selectedDessert = dessertsData.find((dessert) =>
        String(dessert.id) === formData.get('dessert')
    );

    if (!selectedDessert) {
        document.querySelector('#order-message').textContent =
            'Please select a valid dessert.';

        return;
    }

    // Calculate order total
    const quantity = Number(formData.get('quantity'));
    const total = selectedDessert.price * quantity;

    // Create order object
    const order = {
        orderId: `CB-${Date.now()}`,
        customerName: formData.get('customerName'),
        customerEmail: formData.get('customerEmail'),
        customerPhone: formData.get('customerPhone'),
        dessert: selectedDessert.name,
        dessertId: selectedDessert.id,
        unitPrice: selectedDessert.price,
        quantity: quantity,
        total: total,
        pickupDate: formData.get('pickupDate'),
        specialInstructions: formData.get('specialInstructions'),
        createdAt: new Date().toISOString()
    };

    try {

        // Save order in Local Storage
        localStorage.setItem(
            'cocoaBlissOrder',
            JSON.stringify(order)
        );

        // Redirect to confirmation page
        window.location.href = 'form-action.html';

    } catch (error) {

        console.error('Error saving order:', error);

        document.querySelector('#order-message').textContent =
            'Your order could not be saved. Please try again.';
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

// 7. START ORDER PAGE

if (dessertSelect) {
    loadDessertOptions();
}

setMinimumPickupDate();

if (orderForm) {
    orderForm.addEventListener('submit', saveOrder);
}