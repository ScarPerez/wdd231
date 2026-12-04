/* ========================================
   COCOA BLISS BAKERY
   Shopping Cart and Order Page
======================================== */

import { getDesserts } from './data.js';

// 1. SELECT HTML ELEMENTS

const productGrid = document.querySelector('#order-product-grid');
const productsMessage = document.querySelector('#products-message');
const cartItemsContainer = document.querySelector('#cart-items');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#cart-total');
const orderForm = document.querySelector('#order-form');
const orderMessage = document.querySelector('#order-message');
const pickupDate = document.querySelector('#pickup-date');

const CART_STORAGE_KEY = 'cocoaBlissCart';
let dessertsData = [];
let cart = loadCart();

// 2. LOAD CART FROM LOCAL STORAGE

function loadCart() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        const parsedCart = savedCart ? JSON.parse(savedCart) : [];

        if (!Array.isArray(parsedCart)) {
            return [];
        }

        return parsedCart.filter((item) =>
            item &&
            item.id !== undefined &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    } catch (error) {
        console.error('Could not load the shopping cart:', error);
        return [];
    }
}

// 3. SAVE CART TO LOCAL STORAGE

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error('Could not save the shopping cart:', error);
        if (orderMessage) {
            orderMessage.textContent =
                'Your cart could not be saved. Please check your browser storage settings.';
        }
    }
}

// 4. DISPLAY DESSERT PRODUCTS

function displayProducts(desserts) {
    productGrid.innerHTML = '';

    desserts.forEach((dessert) => {
        const card = document.createElement('article');
        card.classList.add('order-product-card');

        const image = document.createElement('img');
        image.src = dessert.image;
        image.alt = dessert.name;
        image.loading = 'lazy';

        const info = document.createElement('div');
        info.classList.add('order-product-info');

        const category = document.createElement('p');
        category.classList.add('order-product-category');
        category.textContent = dessert.category;

        const name = document.createElement('h3');
        name.textContent = dessert.name;

        const description = document.createElement('p');
        description.classList.add('order-product-description');
        description.textContent = dessert.description;

        const bottom = document.createElement('div');
        bottom.classList.add('order-product-bottom');

        const price = document.createElement('p');
        price.classList.add('order-product-price');
        price.textContent = `Q${dessert.price.toFixed(2)}`;

        const addButton = document.createElement('button');
        addButton.type = 'button';
        addButton.classList.add('add-to-cart');
        addButton.textContent = 'Add to Cart';
        addButton.dataset.productId = dessert.id;
        addButton.setAttribute('aria-label', `Add ${dessert.name} to cart`);

        bottom.append(price, addButton);
        info.append(category, name, description, bottom);
        card.append(image, info);
        productGrid.appendChild(card);
    });
}

// 5. ADD A PRODUCT TO THE CART

function addToCart(productId) {
    const existingItem = cart.find((item) =>
        String(item.id) === String(productId)
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    const product = dessertsData.find((dessert) =>
        String(dessert.id) === String(productId)
    );

    if (orderMessage && product) {
        orderMessage.textContent = `${product.name} added to your cart!`;
    }
}

// 6. CHANGE PRODUCT QUANTITY

function updateQuantity(productId, change) {
    const item = cart.find((cartItem) =>
        String(cartItem.id) === String(productId)
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter((cartItem) =>
            String(cartItem.id) !== String(productId)
        );
    }

    saveCart();
    renderCart();
}

// 7. REMOVE A PRODUCT FROM THE CART

function removeFromCart(productId) {
    cart = cart.filter((item) =>
        String(item.id) !== String(productId)
    );

    saveCart();
    renderCart();
}

// 8. DISPLAY THE SHOPPING CART

function renderCart() {
    cartItemsContainer.innerHTML = '';

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach((item) => {
        const dessert = dessertsData.find((product) =>
            String(product.id) === String(item.id)
        );

        if (!dessert) return;

        const subtotal = dessert.price * item.quantity;
        totalItems += item.quantity;
        totalPrice += subtotal;

        const cartItem = document.createElement('article');
        cartItem.classList.add('cart-item');

        const image = document.createElement('img');
        image.classList.add('cart-item-image');
        image.src = dessert.image;
        image.alt = dessert.name;

        const details = document.createElement('div');
        details.classList.add('cart-item-details');

        const name = document.createElement('h4');
        name.textContent = dessert.name;

        const unitPrice = document.createElement('p');
        unitPrice.textContent = `Q${dessert.price.toFixed(2)} each`;

        const actions = document.createElement('div');
        actions.classList.add('cart-item-actions');

        const decreaseButton = document.createElement('button');
        decreaseButton.type = 'button';
        decreaseButton.classList.add('quantity-button');
        decreaseButton.textContent = '−';
        decreaseButton.dataset.action = 'decrease';
        decreaseButton.dataset.productId = dessert.id;
        decreaseButton.setAttribute('aria-label', `Decrease ${dessert.name} quantity`);

        const quantity = document.createElement('span');
        quantity.classList.add('cart-quantity');
        quantity.textContent = item.quantity;

        const increaseButton = document.createElement('button');
        increaseButton.type = 'button';
        increaseButton.classList.add('quantity-button');
        increaseButton.textContent = '+';
        increaseButton.dataset.action = 'increase';
        increaseButton.dataset.productId = dessert.id;
        increaseButton.setAttribute('aria-label', `Increase ${dessert.name} quantity`);

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.classList.add('remove-item');
        removeButton.textContent = 'Remove';
        removeButton.dataset.action = 'remove';
        removeButton.dataset.productId = dessert.id;
        removeButton.setAttribute('aria-label', `Remove ${dessert.name} from cart`);

        actions.append(
            decreaseButton,
            quantity,
            increaseButton,
            removeButton
        );

        details.append(name, unitPrice, actions);

        const subtotalElement = document.createElement('p');
        subtotalElement.classList.add('cart-item-subtotal');
        subtotalElement.textContent = `Q${subtotal.toFixed(2)}`;

        cartItem.append(image, details, subtotalElement);
        cartItemsContainer.appendChild(cartItem);
    });

    if (totalItems === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.classList.add('empty-cart');
        emptyMessage.textContent =
            'Your cart is empty. Add some delicious treats!';
        cartItemsContainer.appendChild(emptyMessage);
    }

    cartCount.textContent =
        `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;

    cartTotal.textContent = `Q${totalPrice.toFixed(2)}`;
}

// 9. HANDLE CART BUTTON CLICKS

productGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.add-to-cart');

    if (!button) return;

    addToCart(button.dataset.productId);
});

cartItemsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');

    if (!button) return;

    const productId = button.dataset.productId;
    const action = button.dataset.action;

    if (action === 'increase') {
        updateQuantity(productId, 1);
    } else if (action === 'decrease') {
        updateQuantity(productId, -1);
    } else if (action === 'remove') {
        removeFromCart(productId);
    }
});

// 10. SET MINIMUM PICKUP DATE

function setMinimumPickupDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    pickupDate.min = `${year}-${month}-${day}`;
}

// 11. PLACE THE ORDER

function saveOrder(event) {
    event.preventDefault();

    if (!orderForm.reportValidity()) return;

    if (cart.length === 0) {
        orderMessage.textContent =
            'Your cart is empty. Please add at least one dessert before placing your order.';
        document.querySelector('#checkout').scrollIntoView({
            behavior: 'smooth'
        });
        return;
    }

    const formData = new FormData(orderForm);

    const orderItems = cart.map((item) => {
        const dessert = dessertsData.find((product) =>
            String(product.id) === String(item.id)
        );

        return {
            id: dessert.id,
            name: dessert.name,
            unitPrice: dessert.price,
            quantity: item.quantity,
            subtotal: dessert.price * item.quantity
        };
    });

    const total = orderItems.reduce(
        (sum, item) => sum + item.subtotal,
        0
    );

    const order = {
        orderId: `CB-${Date.now()}`,
        customerName: formData.get('customerName'),
        customerEmail: formData.get('customerEmail'),
        customerPhone: formData.get('customerPhone'),
        items: orderItems,
        total: total,
        totalItems: orderItems.reduce(
            (sum, item) => sum + item.quantity,
            0
        ),
        pickupDate: formData.get('pickupDate'),
        specialInstructions: formData.get('specialInstructions'),
        createdAt: new Date().toISOString()
    };

    try {
        localStorage.setItem('cocoaBlissOrder', JSON.stringify(order));
        localStorage.removeItem(CART_STORAGE_KEY);
        window.location.href = 'form-action.html';
    } catch (error) {
        console.error('Could not save the order:', error);
        orderMessage.textContent =
            'Your order could not be saved. Please try again.';
    }
}

// 12. MOBILE NAVIGATION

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

// 13. AUTOMATIC FOOTER YEAR

const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// 14. LOAD PRODUCTS AND START THE PAGE

async function initializeOrderPage() {
    try {
        dessertsData = await getDesserts();

        displayProducts(dessertsData);
        renderCart();
        setMinimumPickupDate();
    } catch (error) {
        console.error('Could not initialize the order page:', error);
        productsMessage.textContent =
            'Sorry, our desserts could not be loaded. Please try again later.';
    }
}

orderForm.addEventListener('submit', saveOrder);

initializeOrderPage();