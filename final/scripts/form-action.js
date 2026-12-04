
/* ========================================
   COCOA BLISS BAKERY
   Order Confirmation JavaScript
======================================== */

// 1. SELECT HTML ELEMENTS

const orderSummary = document.querySelector('#order-summary');

// 2. DISPLAY ORDER INFORMATION

function displayOrder() {

    // Retrieve saved order from Local Storage
    const savedOrder = localStorage.getItem('cocoaBlissOrder');

    if (!savedOrder) {
        orderSummary.textContent =
            'No order information was found. Please place a new order.';

        return;
    }

    // Convert saved text into a JavaScript object
    const order = JSON.parse(savedOrder);

    // Create order summary elements
    const summary = document.createElement('div');
    summary.classList.add('order-summary-card');

    const orderNumber = document.createElement('p');
    orderNumber.textContent = `Order Number: ${order.orderId}`;

    const customer = document.createElement('p');
    customer.textContent = `Customer: ${order.customerName}`;

    const dessert = document.createElement('p');
    dessert.textContent = `Dessert: ${order.dessert}`;

    const quantity = document.createElement('p');
    quantity.textContent = `Quantity: ${order.quantity}`;

    const unitPrice = document.createElement('p');
    unitPrice.textContent =
        `Unit Price: Q${order.unitPrice.toFixed(2)}`;

    const total = document.createElement('p');
    total.classList.add('summary-total');
    total.textContent = `Total: Q${order.total.toFixed(2)}`;

    const pickupDate = document.createElement('p');
    pickupDate.textContent = `Pickup Date: ${order.pickupDate}`;

    const email = document.createElement('p');
    email.textContent = `Email: ${order.customerEmail}`;

    const phone = document.createElement('p');
    phone.textContent = `Phone: ${order.customerPhone}`;

    summary.append(
        orderNumber,
        customer,
        dessert,
        quantity,
        unitPrice,
        total,
        pickupDate,
        email,
        phone
    );

    // Add special instructions only when provided
    if (order.specialInstructions) {

        const instructions = document.createElement('p');

        instructions.textContent =
            `Special Instructions: ${order.specialInstructions}`;

        summary.appendChild(instructions);
    }

    orderSummary.innerHTML = '';
    orderSummary.appendChild(summary);
}

// 3. MOBILE NAVIGATION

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

// 4. AUTOMATIC FOOTER YEAR

const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// 5. START CONFIRMATION PAGE

displayOrder();