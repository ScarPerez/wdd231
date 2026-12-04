
/* ========================================
   COCOA BLISS BAKERY
   Order Confirmation JavaScript
======================================== */

// 1. SELECT HTML ELEMENTS

const orderSummary = document.querySelector('#order-summary');

// 2. FORMAT PRICE

function formatPrice(price) {
    const validPrice = Number(price);

    if (!Number.isFinite(validPrice)) {
        return 'Q0.00';
    }

    return `Q${validPrice.toFixed(2)}`;
}

// 3. FORMAT PICKUP DATE

function formatDate(dateString) {
    if (!dateString) return 'Not provided';

    const [year, month, day] = dateString.split('-');

    const date = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    );

    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// 4. DISPLAY ORDER INFORMATION

function displayOrder() {

    const savedOrder = localStorage.getItem('cocoaBlissOrder');

    if (!savedOrder) {
        orderSummary.textContent =
            'No order information was found. Please place a new order.';
        return;
    }

    let order;

    try {
        order = JSON.parse(savedOrder);
    } catch (error) {
        console.error('Could not read order information:', error);

        orderSummary.textContent =
            'There was a problem reading your order. Please place a new order.';

        return;
    }

    // Check that the order contains valid information

    if (!order || typeof order !== 'object') {
        orderSummary.textContent =
            'Your order information is incomplete. Please place a new order.';
        return;
    }

    // Create the order summary container

    const summary = document.createElement('div');
    summary.classList.add('order-summary-card');

    // Order heading

    const heading = document.createElement('h2');
    heading.textContent = 'Order Summary';

    // Customer information

    const orderNumber = document.createElement('p');
    orderNumber.textContent =
        `Order Number: ${order.orderId || 'Not available'}`;

    const customer = document.createElement('p');
    customer.textContent =
        `Customer: ${order.customerName || 'Not provided'}`;

    const email = document.createElement('p');
    email.textContent =
        `Email: ${order.customerEmail || 'Not provided'}`;

    const phone = document.createElement('p');
    phone.textContent =
        `Phone: ${order.customerPhone || 'Not provided'}`;

    const pickupDate = document.createElement('p');
    pickupDate.textContent =
        `Pickup Date: ${formatDate(order.pickupDate)}`;

    summary.append(
        heading,
        orderNumber,
        customer,
        email,
        phone,
        pickupDate
    );

    // Display all products in the cart

    const itemsHeading = document.createElement('h3');
    itemsHeading.textContent = 'Your Items';

    summary.appendChild(itemsHeading);

    let calculatedTotal = 0;

    if (Array.isArray(order.items) && order.items.length > 0) {

        order.items.forEach((item) => {

            const quantity = Number(item.quantity);
            const unitPrice = Number(item.unitPrice);

            const subtotal = Number.isFinite(Number(item.subtotal))
                ? Number(item.subtotal)
                : unitPrice * quantity;

            const itemRow = document.createElement('div');
            itemRow.classList.add('summary-item');

            const description = document.createElement('span');
            description.textContent =
                `${item.name || 'Dessert'} × ${quantity}`;

            const price = document.createElement('strong');
            price.textContent = formatPrice(subtotal);

            itemRow.append(description, price);
            summary.appendChild(itemRow);

            calculatedTotal += Number.isFinite(subtotal) ? subtotal : 0;
        });

    } else if (order.dessert) {

        // Support orders created with the previous single-product system

        const quantity = Number(order.quantity) || 1;
        const unitPrice = Number(order.unitPrice) || 0;
        const subtotal = Number(order.total) || unitPrice * quantity;

        const itemRow = document.createElement('div');
        itemRow.classList.add('summary-item');

        const description = document.createElement('span');
        description.textContent = `${order.dessert} × ${quantity}`;

        const price = document.createElement('strong');
        price.textContent = formatPrice(subtotal);

        itemRow.append(description, price);
        summary.appendChild(itemRow);

        calculatedTotal = subtotal;

    } else {

        orderSummary.textContent =
            'No products were found in this order. Please place a new order.';
        return;
    }

    // Display order total

    const total = document.createElement('p');
    total.classList.add('summary-total');

    const savedTotal = Number(order.total);

    total.textContent = `Total: ${formatPrice(
        Number.isFinite(savedTotal) ? savedTotal : calculatedTotal
    )}`;

    summary.appendChild(total);

    // Display special instructions

    if (order.specialInstructions) {

        const instructions = document.createElement('p');

        instructions.textContent =
            `Special Instructions: ${order.specialInstructions}`;

        summary.appendChild(instructions);
    }

    // Show the completed order

    orderSummary.innerHTML = '';
    orderSummary.appendChild(summary);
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

// 7. START CONFIRMATION PAGE

displayOrder();