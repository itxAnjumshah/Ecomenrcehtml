// ===== TECHSTORE E-COMMERCE JAVASCRIPT =====

// Global Variables
let products = [];
let cart = [];
let orders = [];
let currentCategory = 'all';
let displayedProducts = 8;
let currentUser = null;
let stripe = null;
let cardElement = null;
let currentStep = 1;
let orderData = {};

// Stripe Configuration (Demo - Replace with your actual publishable key)
const STRIPE_PUBLISHABLE_KEY = 'pk_test_demo_key'; // Replace with your actual key

// Sample Product Data
const sampleProducts = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        price: 1199.99,
        category: "smartphones",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400",
        rating: 4.8,
        reviews: 245,
        description: "The latest iPhone with A17 Pro chip, titanium design, and advanced camera system.",
        features: ["A17 Pro chip", "Titanium design", "48MP camera", "5G connectivity"]
    },
    {
        id: 2,
        name: "MacBook Pro 16-inch",
        price: 2499.99,
        category: "laptops",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
        rating: 4.9,
        reviews: 189,
        description: "Powerful laptop with M3 Pro chip, perfect for professionals and creatives.",
        features: ["M3 Pro chip", "16-inch display", "Up to 22 hours battery", "Magic Keyboard"]
    },
    {
        id: 3,
        name: "Sony WH-1000XM5 Headphones",
        price: 399.99,
        category: "audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        rating: 4.7,
        reviews: 567,
        description: "Industry-leading noise canceling wireless headphones with premium sound.",
        features: ["Noise canceling", "30-hour battery", "Touch controls", "Quick charge"]
    },
    {
        id: 4,
        name: "iPad Air",
        price: 599.99,
        category: "smartphones",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
        rating: 4.6,
        reviews: 423,
        description: "Powerful and versatile iPad with M2 chip and stunning 10.9-inch display.",
        features: ["M2 chip", "10.9-inch display", "All-day battery", "Apple Pencil support"]
    },
    {
        id: 5,
        name: "Samsung Galaxy S24 Ultra",
        price: 1299.99,
        category: "smartphones",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
        rating: 4.5,
        reviews: 331,
        description: "Premium Android smartphone with S Pen, advanced cameras, and AI features.",
        features: ["S Pen included", "200MP camera", "Galaxy AI", "5000mAh battery"]
    },
    {
        id: 6,
        name: "Dell XPS 13",
        price: 999.99,
        category: "laptops",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400",
        rating: 4.4,
        reviews: 278,
        description: "Ultra-portable laptop with stunning InfinityEdge display and premium build.",
        features: ["13.4-inch InfinityEdge", "11th Gen Intel", "All-day battery", "Premium materials"]
    },
    {
        id: 7,
        name: "AirPods Pro (3rd Gen)",
        price: 249.99,
        category: "audio",
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        rating: 4.6,
        reviews: 892,
        description: "Wireless earbuds with active noise cancellation and spatial audio.",
        features: ["Active noise cancellation", "Spatial audio", "6 hours playback", "MagSafe charging"]
    },
    {
        id: 8,
        name: "Magic Mouse",
        price: 79.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
        rating: 4.2,
        reviews: 156,
        description: "Wireless mouse with multi-touch surface and rechargeable battery.",
        features: ["Multi-touch surface", "Rechargeable", "Wireless", "Ergonomic design"]
    },
    {
        id: 9,
        name: "Nintendo Switch OLED",
        price: 349.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400",
        rating: 4.7,
        reviews: 445,
        description: "Gaming console with vibrant OLED screen for home and portable gaming.",
        features: ["7-inch OLED screen", "64GB storage", "Enhanced audio", "Adjustable stand"]
    },
    {
        id: 10,
        name: "Microsoft Surface Pro 9",
        price: 999.99,
        category: "laptops",
        image: "https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=400",
        rating: 4.3,
        reviews: 234,
        description: "2-in-1 laptop and tablet with Intel processors and premium design.",
        features: ["2-in-1 design", "Intel Evo platform", "13-inch touchscreen", "All-day battery"]
    },
    {
        id: 11,
        name: "Bose QuietComfort Earbuds",
        price: 279.99,
        category: "audio",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
        rating: 4.4,
        reviews: 389,
        description: "True wireless earbuds with world-class noise cancellation.",
        features: ["Noise cancellation", "6 hours battery", "IPX4 water resistant", "Touch controls"]
    },
    {
        id: 12,
        name: "Logitech MX Master 3S",
        price: 99.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
        rating: 4.8,
        reviews: 623,
        description: "Advanced wireless mouse designed for creatives and productivity enthusiasts.",
        features: ["MagSpeed scrolling", "70-day battery", "Multi-device", "Ergonomic design"]
    }
];

// DOM Elements
const productsContainer = document.getElementById('productsContainer');
const categoryButtons = document.querySelectorAll('.category-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const cartBtn = document.getElementById('cartBtn');
const ordersBtn = document.getElementById('ordersBtn');
const cartCount = document.getElementById('cartCount');
const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
const ordersModal = new bootstrap.Modal(document.getElementById('ordersModal'));
const orderConfirmationModal = new bootstrap.Modal(document.getElementById('orderConfirmationModal'));
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartSubtotal = document.getElementById('cartSubtotal');
const shippingCost = document.getElementById('shippingCost');
const checkoutBtn = document.getElementById('checkoutBtn');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const productModal = new bootstrap.Modal(document.getElementById('productModal'));
const contactForm = document.getElementById('contactForm');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    products = [...sampleProducts];
    loadCartFromStorage();
    loadOrdersFromStorage();
    displayProducts();
    updateCartDisplay();
    setupEventListeners();
    initializeAnimations();
    initializeStripe();
}

// Event Listeners Setup
function setupEventListeners() {
    // Category filter buttons
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            filterProducts(category);
            updateActiveCategory(this);
        });
    });

    // Load more products
    loadMoreBtn.addEventListener('click', loadMoreProducts);

    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Cart modal
    cartBtn.addEventListener('click', () => cartModal.show());

    // Orders modal
    ordersBtn.addEventListener('click', () => {
        displayOrders();
        ordersModal.show();
    });

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        cartModal.hide();
        setTimeout(() => {
            initializeCheckout();
            checkoutModal.show();
        }, 300);
    });

    // Place order button
    placeOrderBtn.addEventListener('click', processOrder);

    // Forms
    contactForm.addEventListener('submit', handleContactForm);
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    // Navigation smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Product Display Functions
function displayProducts(productsToShow = null) {
    const currentProducts = productsToShow || products.slice(0, displayedProducts);
    
    if (currentProducts.length === 0) {
        productsContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 class="text-muted">No products found</h4>
                <p class="text-muted">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    productsContainer.innerHTML = currentProducts.map(product => `
        <div class="col-lg-3 col-md-6 col-sm-6 mb-4 product-item" data-category="${product.category}">
            <div class="card product-card h-100">
                <img src="${product.image}" alt="${product.name}" class="card-img-top product-image">
                <div class="card-body d-flex flex-column">
                    <h5 class="product-title">${product.name}</h5>
                    <div class="product-rating mb-2">
                        <span class="rating-stars">${generateStars(product.rating)}</span>
                        <span class="rating-count">(${product.reviews} reviews)</span>
                    </div>
                    <p class="card-text text-muted small mb-3">${product.description.substring(0, 80)}...</p>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="product-price">$${product.price.toFixed(2)}</span>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="btn btn-primary btn-add-to-cart" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus me-2"></i>Add to Cart
                            </button>
                            <button class="btn btn-outline-secondary btn-quick-view" onclick="showProductDetails(${product.id})">
                                <i class="fas fa-eye me-2"></i>Quick View
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add animation
    setTimeout(() => {
        document.querySelectorAll('.product-item').forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('fade-in-up');
            }, index * 100);
        });
    }, 100);
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Filter and Search Functions
function filterProducts(category) {
    currentCategory = category;
    displayedProducts = 8;
    
    let filteredProducts = products;
    if (category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    displayProducts(filteredProducts.slice(0, displayedProducts));
    updateLoadMoreButton(filteredProducts.length);
}

function updateActiveCategory(activeBtn) {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filterProducts(currentCategory);
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(filteredProducts);
    updateLoadMoreButton(filteredProducts.length);
    
    // Show search results message
    if (filteredProducts.length > 0) {
        showNotification(`Found ${filteredProducts.length} product(s) for "${searchTerm}"`, 'info');
    } else {
        showNotification(`No products found for "${searchTerm}"`, 'error');
    }
}

function loadMoreProducts() {
    displayedProducts += 8;
    let filteredProducts = products;
    
    if (currentCategory !== 'all') {
        filteredProducts = products.filter(product => product.category === currentCategory);
    }
    
    displayProducts(filteredProducts.slice(0, displayedProducts));
    updateLoadMoreButton(filteredProducts.length);
}

function updateLoadMoreButton(totalProducts) {
    if (displayedProducts >= totalProducts) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
        loadMoreBtn.innerHTML = `
            <i class="fas fa-plus-circle me-2"></i>
            Load More Products (${totalProducts - displayedProducts} remaining)
        `;
    }
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartDisplay();
    saveCartToStorage();
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Add button animation
    event.target.classList.add('btn-loading');
    setTimeout(() => {
        event.target.classList.remove('btn-loading');
    }, 500);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    saveCartToStorage();
    displayCartItems();
    showNotification('Item removed from cart', 'info');
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartDisplay();
        saveCartToStorage();
        displayCartItems();
    }
}

function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = subtotal + shipping;
    
    cartCount.textContent = totalItems;
    if (cartSubtotal) cartSubtotal.textContent = subtotal.toFixed(2);
    if (shippingCost) shippingCost.textContent = shipping.toFixed(2);
    if (cartTotal) cartTotal.textContent = total.toFixed(2);
    
    if (totalItems === 0) {
        cartCount.style.display = 'none';
    } else {
        cartCount.style.display = 'block';
    }
}

function displayCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-4">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <p class="text-muted">Your cart is empty</p>
                <button class="btn btn-primary" data-bs-dismiss="modal" onclick="scrollToSection('products')">
                    Continue Shopping
                </button>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="row align-items-center">
                <div class="col-3">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                </div>
                <div class="col-6">
                    <div class="cart-item-details">
                        <h6>${item.name}</h6>
                        <p class="cart-item-price mb-1">$${item.price.toFixed(2)}</p>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" class="quantity-input" value="${item.quantity}" 
                                   onchange="updateQuantity(${item.id}, parseInt(this.value))" min="1">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="col-3 text-end">
                    <p class="fw-bold mb-2">$${(item.price * item.quantity).toFixed(2)}</p>
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Product Details Modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('productModalTitle').textContent = product.name;
    document.getElementById('productModalBody').innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${product.image}" alt="${product.name}" class="img-fluid rounded">
            </div>
            <div class="col-md-6">
                <div class="product-rating mb-3">
                    <span class="rating-stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <p class="lead text-primary fw-bold">$${product.price.toFixed(2)}</p>
                <p class="mb-3">${product.description}</p>
                <h6>Key Features:</h6>
                <ul class="list-unstyled mb-4">
                    ${product.features.map(feature => `<li><i class="fas fa-check text-success me-2"></i>${feature}</li>`).join('')}
                </ul>
                <div class="d-grid gap-2">
                    <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}); productModal.hide();">
                        <i class="fas fa-cart-plus me-2"></i>Add to Cart
                    </button>
                    <button class="btn btn-outline-secondary" onclick="addToWishlist(${product.id})">
                        <i class="fas fa-heart me-2"></i>Add to Wishlist
                    </button>
                </div>
            </div>
        </div>
    `;
    
    productModal.show();
}

// Form Handlers
function handleContactForm(e) {
    e.preventDefault();
    
    // Add loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="loading me-2"></div>Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        e.target.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate login
    setTimeout(() => {
        currentUser = { email: email, name: email.split('@')[0] };
        showNotification(`Welcome back, ${currentUser.name}!`, 'success');
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
        updateUserInterface();
    }, 1000);
}

function handleRegister(e) {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate registration
    setTimeout(() => {
        currentUser = { email: email, name: name };
        showNotification(`Welcome to TechStore, ${currentUser.name}!`, 'success');
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
        updateUserInterface();
    }, 1000);
}

function updateUserInterface() {
    const loginBtn = document.querySelector('[data-bs-target="#loginModal"]');
    if (currentUser) {
        loginBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name}`;
        loginBtn.setAttribute('data-bs-toggle', 'dropdown');
        loginBtn.removeAttribute('data-bs-target');
        
        // Add dropdown menu (simplified)
        loginBtn.addEventListener('click', () => {
            showNotification('User menu functionality can be expanded here', 'info');
        });
    }
}

// Checkout Process
function processCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Add loading state
    checkoutBtn.innerHTML = '<div class="loading me-2"></div>Processing...';
    checkoutBtn.disabled = true;
    
    // Simulate checkout process
    setTimeout(() => {
        const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        showNotification(`Order placed successfully! Total: $${orderTotal.toFixed(2)}`, 'success');
        
        // Clear cart
        cart = [];
        updateCartDisplay();
        saveCartToStorage();
        cartModal.hide();
        
        // Reset button
        checkoutBtn.innerHTML = 'Checkout';
        checkoutBtn.disabled = false;
    }, 3000);
}

// Initialize Stripe
function initializeStripe() {
    try {
        // For demo purposes, we'll simulate Stripe
        console.log('Stripe initialized (Demo Mode)');
        // In production, use: stripe = Stripe(STRIPE_PUBLISHABLE_KEY);
    } catch (error) {
        console.log('Stripe not available in demo mode');
    }
}

// Initialize Checkout Process
function initializeCheckout() {
    currentStep = 1;
    showStep(1);
    updateCheckoutSummary();
    setupStripeElements();
}

// Checkout Step Navigation
function nextStep(step) {
    if (validateCurrentStep()) {
        currentStep = step;
        showStep(step);
        if (step === 3) {
            updateOrderReview();
        }
    }
}

function prevStep(step) {
    currentStep = step;
    showStep(step);
}

function showStep(step) {
    // Hide all steps
    document.querySelectorAll('.step-card').forEach(card => {
        card.classList.remove('active');
    });
    
    // Show current step
    document.getElementById(`step${step}`).classList.add('active');
}

function validateCurrentStep() {
    if (currentStep === 1) {
        const form = document.getElementById('shippingForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return false;
        }
        
        // Save shipping data
        const formData = new FormData(form);
        orderData.shipping = Object.fromEntries(formData);
        return true;
    }
    
    if (currentStep === 2) {
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
        orderData.paymentMethod = paymentMethod;
        
        if (paymentMethod === 'card' && !cardElement) {
            showNotification('Please enter valid card details', 'error');
            return false;
        }
        
        return true;
    }
    
    return true;
}

// Setup Stripe Elements
function setupStripeElements() {
    // Simulate Stripe Elements for demo
    const cardElementContainer = document.getElementById('card-element');
    cardElementContainer.innerHTML = `
        <div style="padding: 1rem; border: 1px solid #ced4da; border-radius: 8px; background: white;">
            <div class="row">
                <div class="col-12 mb-3">
                    <label class="form-label">Card Number</label>
                    <input type="text" class="form-control" placeholder="1234 5678 9012 3456" maxlength="19" id="cardNumber">
                </div>
                <div class="col-6 mb-3">
                    <label class="form-label">Expiry Date</label>
                    <input type="text" class="form-control" placeholder="MM/YY" maxlength="5" id="cardExpiry">
                </div>
                <div class="col-6 mb-3">
                    <label class="form-label">CVC</label>
                    <input type="text" class="form-control" placeholder="123" maxlength="4" id="cardCvc">
                </div>
            </div>
        </div>
    `;
    
    // Add input formatting
    const cardNumberInput = document.getElementById('cardNumber');
    cardNumberInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
    
    const cardExpiryInput = document.getElementById('cardExpiry');
    cardExpiryInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });
}

// Update Checkout Summary
function updateCheckoutSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    document.getElementById('checkoutSubtotal').textContent = subtotal.toFixed(2);
    document.getElementById('checkoutShipping').textContent = shipping.toFixed(2);
    document.getElementById('checkoutTax').textContent = tax.toFixed(2);
    document.getElementById('checkoutTotal').textContent = total.toFixed(2);
    
    // Update order summary
    const summaryContainer = document.getElementById('checkoutOrderSummary');
    summaryContainer.innerHTML = cart.map(item => `
        <div class="d-flex justify-content-between align-items-center mb-2">
            <div class="d-flex align-items-center">
                <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; margin-right: 0.5rem;">
                <div>
                    <small class="d-block">${item.name}</small>
                    <small class="text-muted">Qty: ${item.quantity}</small>
                </div>
            </div>
            <small class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</small>
        </div>
    `).join('');
}

// Update Order Review
function updateOrderReview() {
    const reviewContainer = document.getElementById('orderReview');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    reviewContainer.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <h6>Shipping Address</h6>
                <address>
                    ${orderData.shipping?.firstName} ${orderData.shipping?.lastName}<br>
                    ${orderData.shipping?.address}<br>
                    ${orderData.shipping?.city}, ${orderData.shipping?.state} ${orderData.shipping?.zipCode}<br>
                    Phone: ${orderData.shipping?.phone}<br>
                    Email: ${orderData.shipping?.email}
                </address>
            </div>
            <div class="col-md-6">
                <h6>Payment Method</h6>
                <p>
                    <i class="fas fa-credit-card me-2"></i>
                    ${orderData.paymentMethod === 'card' ? 'Credit/Debit Card' : 'PayPal'}
                </p>
            </div>
        </div>
        
        <h6 class="mt-4">Order Items</h6>
        <div class="order-items">
            ${cart.map(item => `
                <div class="order-item">
                    <img src="${item.image}" alt="${item.name}" class="order-item-image">
                    <div class="order-item-details">
                        <h6>${item.name}</h6>
                        <p>Quantity: ${item.quantity}</p>
                        <p>Price: $${item.price.toFixed(2)} each</p>
                    </div>
                    <div class="order-item-price">
                        $${(item.price * item.quantity).toFixed(2)}
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="order-totals mt-4 p-3" style="background: #f8f9fa; border-radius: 8px;">
            <div class="d-flex justify-content-between">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between">
                <span>Shipping:</span>
                <span>$${shipping.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between">
                <span>Tax:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between fw-bold fs-5">
                <span>Total:</span>
                <span class="text-primary">$${total.toFixed(2)}</span>
            </div>
        </div>
    `;
}

// Process Order
function processOrder() {
    if (!validateCurrentStep()) {
        return;
    }
    
    // Show loading
    placeOrderBtn.innerHTML = '<div class="loading me-2"></div>Processing Order...';
    placeOrderBtn.disabled = true;
    
    // Simulate order processing
    setTimeout(() => {
        const orderNumber = 'ORD-' + Date.now();
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 50 ? 0 : 5.99;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;
        
        const order = {
            id: orderNumber,
            date: new Date().toISOString(),
            status: 'pending',
            items: [...cart],
            shipping: { ...orderData.shipping },
            paymentMethod: orderData.paymentMethod,
            subtotal: subtotal,
            shipping: shipping,
            tax: tax,
            total: total,
            estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        };
        
        // Save order
        orders.push(order);
        saveOrdersToStorage();
        
        // Clear cart
        cart = [];
        updateCartDisplay();
        saveCartToStorage();
        
        // Hide checkout modal and show confirmation
        checkoutModal.hide();
        
        setTimeout(() => {
            showOrderConfirmation(order);
        }, 500);
        
    }, 3000);
}

// Show Order Confirmation
function showOrderConfirmation(order) {
    const confirmationDetails = document.getElementById('orderConfirmationDetails');
    confirmationDetails.innerHTML = `
        <div class="order-confirmation-details">
            <div class="confirmation-item">
                <span>Order Number:</span>
                <span class="fw-bold">${order.id}</span>
            </div>
            <div class="confirmation-item">
                <span>Order Date:</span>
                <span>${new Date(order.date).toLocaleDateString()}</span>
            </div>
            <div class="confirmation-item">
                <span>Total Amount:</span>
                <span class="fw-bold">$${order.total.toFixed(2)}</span>
            </div>
            <div class="confirmation-item">
                <span>Estimated Delivery:</span>
                <span>${new Date(order.estimatedDelivery).toLocaleDateString()}</span>
            </div>
            <div class="confirmation-item">
                <span>Status:</span>
                <span class="order-status pending">Pending</span>
            </div>
        </div>
        
        <div class="mt-4">
            <p class="mb-2"><strong>Order Items:</strong></p>
            ${order.items.map(item => `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <div class="d-flex align-items-center">
                        <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; margin-right: 1rem;">
                        <div>
                            <div class="fw-bold">${item.name}</div>
                            <small class="text-muted">Quantity: ${item.quantity}</small>
                        </div>
                    </div>
                    <div class="text-end">
                        <div class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    orderConfirmationModal.show();
    showNotification(`Order ${order.id} placed successfully!`, 'success');
}

// Display Orders
function displayOrders() {
    const ordersContainer = document.getElementById('ordersContainer');
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-receipt fa-3x text-muted mb-3"></i>
                <h5 class="text-muted">No orders found</h5>
                <p class="text-muted">Start shopping to see your orders here!</p>
                <button class="btn btn-primary" data-bs-dismiss="modal" onclick="scrollToSection('products')">
                    Start Shopping
                </button>
            </div>
        `;
        return;
    }
    
    ordersContainer.innerHTML = orders.reverse().map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-number">Order ${order.id}</div>
                    <small class="text-muted">Placed on ${new Date(order.date).toLocaleDateString()}</small>
                </div>
                <div class="text-end">
                    <span class="order-status ${order.status}">${order.status}</span>
                    <div class="order-total mt-1">$${order.total.toFixed(2)}</div>
                </div>
            </div>
            
            <div class="order-items-preview">
                ${order.items.slice(0, 3).map(item => `
                    <div class="order-item-preview">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <div class="fw-bold">${item.name}</div>
                            <small>Qty: ${item.quantity}</small>
                        </div>
                    </div>
                `).join('')}
                ${order.items.length > 3 ? `<div class="text-muted">+${order.items.length - 3} more items</div>` : ''}
            </div>
            
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <small class="text-muted">
                        <i class="fas fa-truck me-1"></i>
                        Estimated delivery: ${new Date(order.estimatedDelivery).toLocaleDateString()}
                    </small>
                </div>
                <div>
                    <button class="btn btn-sm btn-outline-primary me-2" onclick="viewOrderDetails('${order.id}')">
                        View Details
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="trackOrder('${order.id}')">
                        Track Order
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// View Order Details
function viewOrderDetails(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    // For now, show order details in the confirmation modal
    showOrderConfirmation(order);
    ordersModal.hide();
}

// Track Order
function trackOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    showNotification(`Tracking info for order ${orderId} will be sent via email`, 'info');
}

// View Order (from confirmation modal)
function viewOrder() {
    orderConfirmationModal.hide();
    setTimeout(() => {
        displayOrders();
        ordersModal.show();
    }, 300);
}

// Local Storage Functions
function saveCartToStorage() {
    localStorage.setItem('techstore_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('techstore_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function saveOrdersToStorage() {
    localStorage.setItem('techstore_orders', JSON.stringify(orders));
}

function loadOrdersFromStorage() {
    const savedOrders = localStorage.getItem('techstore_orders');
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    }
}

// Utility Functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="d-flex justify-content-between align-items-center">
            <span>${message}</span>
            <button class="btn btn-sm btn-link text-white p-0 ms-2" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function addToWishlist(productId) {
    // Placeholder for wishlist functionality
    showNotification('Wishlist functionality coming soon!', 'info');
}

// Initialize animations and interactions
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.card, .feature-icon').forEach(el => {
        observer.observe(el);
    });
}

// Cart modal event listener
document.getElementById('cartModal').addEventListener('show.bs.modal', displayCartItems);

// Additional utility functions for enhanced UX
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced search with debouncing
const debouncedSearch = debounce(() => {
    performSearch();
}, 300);

// Update search input to use debounced search
searchInput.addEventListener('input', debouncedSearch);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    // ESC key closes modals
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal.show');
        openModals.forEach(modal => {
            bootstrap.Modal.getInstance(modal)?.hide();
        });
    }
    
    // Ctrl+K opens search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Progressive Web App features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration would go here
        console.log('TechStore: Ready for PWA features');
    });
}

// Print functionality
function printPage() {
    window.print();
}

// Export cart data
function exportCart() {
    if (cart.length === 0) {
        showNotification('Cart is empty!', 'error');
        return;
    }
    
    const cartData = {
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(cartData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `techstore_cart_${new Date().getTime()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('Cart exported successfully!', 'success');
}

// Initialize everything when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}