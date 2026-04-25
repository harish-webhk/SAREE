// ===== PRODUCT DATA (using user's uploaded images) =====
const products = [
    {
        id: 1,
        title: "Royal Green & Pink Silk Saree",
        category: "wedding",
        price: "₹14,999",
        priceNum: 14999,
        rating: "★★★★★",
        reviews: 42,
        image: "images/media__1777131267980.png",
        desc: "A vibrant green and pink silk saree with intricate embroidery. Ideal for wedding ceremonies and grand celebrations.",
        features: ["Pure Silk Fabric", "Handcrafted Embroidery", "Includes Blouse Piece", "Dry Clean Recommended"]
    },
    {
        id: 2,
        title: "Elegant Silver-Grey Drape",
        category: "functions",
        price: "₹8,999",
        priceNum: 8999,
        rating: "★★★★★",
        reviews: 28,
        image: "images/media__1777131297764.png",
        desc: "Sophisticated silver-grey saree with delicate work, perfect for formal functions, receptions, and evening gatherings.",
        features: ["Premium Georgette", "Subtle Sequin Detail", "Lightweight & Easy Drape", "Elegant Party Wear"]
    },
    {
        id: 3,
        title: "Classic Red Bridal Saree",
        category: "wedding",
        price: "₹18,500",
        priceNum: 18500,
        rating: "★★★★★",
        reviews: 56,
        image: "images/media__1777131301641.png",
        desc: "Timeless red bridal saree with rich zari work and traditional motifs. A must-have for every bride's trousseau.",
        features: ["Heavy Silk Fabric", "Rich Zari Border", "Traditional Red Shade", "Bridal Collection"]
    },
    {
        id: 4,
        title: "Traditional Banarasi Saree",
        category: "functions",
        price: "₹16,200",
        priceNum: 16200,
        rating: "★★★★★",
        reviews: 34,
        image: "images/media__1777131303506.png",
        desc: "Exquisite Banarasi-style saree with traditional design. Perfect for pooja ceremonies, festivals, and family gatherings.",
        features: ["Banarasi Weave Style", "Vibrant Color Palette", "Festive & Ceremonial", "Heirloom Quality"]
    },
    {
        id: 5,
        title: "White Elegance Half Saree",
        category: "half-saree",
        price: "₹7,499",
        priceNum: 7499,
        rating: "★★★★☆",
        reviews: 19,
        image: "images/media__1777131324037.png",
        desc: "Graceful white half saree with contrasting border detailing. A modern classic for young women who love understated beauty.",
        features: ["Cotton-Silk Blend", "Contrast Border Work", "Half Saree Style", "Perfect for Functions"]
    },
    {
        id: 6,
        title: "Festive Pink-Green Combo",
        category: "birthday",
        price: "₹6,299",
        priceNum: 6299,
        rating: "★★★★★",
        reviews: 23,
        image: "images/media__1777131267980.png",
        desc: "Bright and cheerful combination saree that's perfect for birthdays, mehendi functions, and casual celebrations.",
        features: ["Soft Fabric", "Vibrant Color Combo", "Comfortable All-Day Wear", "Celebration Ready"]
    },
    {
        id: 7,
        title: "Daily Wear Grey Saree",
        category: "normal",
        price: "₹3,499",
        priceNum: 3499,
        rating: "★★★★☆",
        reviews: 67,
        image: "images/media__1777131297764.png",
        desc: "Elegant yet comfortable everyday saree in a versatile grey tone. Perfect for office wear and casual outings.",
        features: ["Breathable Fabric", "Easy Maintenance", "Wrinkle Resistant", "Versatile Styling"]
    },
    {
        id: 8,
        title: "Red Party Drape",
        category: "birthday",
        price: "₹5,999",
        priceNum: 5999,
        rating: "★★★★★",
        reviews: 31,
        image: "images/media__1777131301641.png",
        desc: "A gorgeous red drape that makes you the center of attention at any birthday or party event.",
        features: ["Rich Red Color", "Party Wear", "Stunning Look", "Easy to Drape"]
    }
];

// ===== ORDER STATE =====
let currentOrderProduct = null;
let currentStep = 1;
let orderLocation = { lat: null, lng: null, mapLink: '', address: '' };

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupFilters();
    setupTheme();
    setupModal();
    setupHamburger();
    setupCategoryCards();
    setupOrderForm();
});

// ===== RENDER PRODUCTS =====
function renderProducts(items) {
    const grid = document.getElementById('products');
    grid.innerHTML = '';
    items.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product';
        card.setAttribute('data-id', p.id);
        card.innerHTML = `
            <img src="${p.image}" alt="${p.title}">
            <div class="product-body">
                <div class="product-tag">${p.category.replace('-', ' ')}</div>
                <div class="product-name">${p.title}</div>
                <div class="product-stars">${p.rating} (${p.reviews})</div>
                <div class="product-price">${p.price}</div>
            </div>
        `;
        card.addEventListener('click', () => openModal(p));
        grid.appendChild(card);
    });
}

// ===== FILTERS =====
function setupFilters() {
    document.getElementById('filters').addEventListener('click', e => {
        if (!e.target.classList.contains('filter')) return;
        document.querySelectorAll('.filter').forEach(f => f.classList.remove('active'));
        e.target.classList.add('active');
        const cat = e.target.dataset.filter;
        renderProducts(cat === 'all' ? products : products.filter(p => p.category === cat));
    });
}

// ===== CATEGORY CARDS =====
function setupCategoryCards() {
    document.querySelectorAll('.cat-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.cat;
            // Update filter pills
            document.querySelectorAll('.filter').forEach(f => f.classList.remove('active'));
            const activePill = document.querySelector(`.filter[data-filter="${cat}"]`);
            if (activePill) activePill.classList.add('active');
            // Filter & scroll
            renderProducts(cat === 'all' ? products : products.filter(p => p.category === cat));
            document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ===== THEME =====
function setupTheme() {
    const btn = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('silkya-theme');
    if (saved === 'green') document.body.classList.add('green');

    btn.addEventListener('click', () => {
        document.body.classList.toggle('green');
        localStorage.setItem('silkya-theme', document.body.classList.contains('green') ? 'green' : 'maroon');
    });
}

// ===== PRODUCT DETAIL MODAL =====
function setupModal() {
    const overlay = document.getElementById('modal');
    document.getElementById('modal-close').addEventListener('click', () => overlay.classList.remove('open'));
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
}

function openModal(p) {
    document.getElementById('modal-content').innerHTML = `
        <img src="${p.image}" alt="${p.title}">
        <div class="modal-info">
            <div class="product-tag">${p.category.replace('-', ' ').toUpperCase()}</div>
            <h2>${p.title}</h2>
            <div class="product-stars">${p.rating} (${p.reviews} reviews)</div>
            <div class="product-price">${p.price}</div>
            <p class="desc">${p.desc}</p>
            <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
            <div class="modal-actions">
                <button class="wa-btn" onclick="openOrderForm(${p.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                    Order via WhatsApp
                </button>
                <button class="btn outline" onclick="document.getElementById('modal').classList.remove('open')">Close</button>
            </div>
        </div>
    `;
    document.getElementById('modal').classList.add('open');
}

// ===== HAMBURGER =====
function setupHamburger() {
    document.getElementById('hamburger').addEventListener('click', () => {
        document.getElementById('nav-menu').classList.toggle('open');
    });
    // Close menu on link click
    document.querySelectorAll('.nav-menu a').forEach(a => {
        a.addEventListener('click', () => document.getElementById('nav-menu').classList.remove('open'));
    });
}

// ===== ORDER FORM =====
function setupOrderForm() {
    // Close order modal
    document.getElementById('order-close').addEventListener('click', closeOrderForm);
    document.getElementById('order-modal').addEventListener('click', e => {
        if (e.target.id === 'order-modal') closeOrderForm();
    });

    // Quantity controls
    document.getElementById('qty-minus').addEventListener('click', () => {
        const input = document.getElementById('order-qty');
        const val = parseInt(input.value);
        if (val > 1) {
            input.value = val - 1;
            updateOrderTotal();
        }
    });
    document.getElementById('qty-plus').addEventListener('click', () => {
        const input = document.getElementById('order-qty');
        const val = parseInt(input.value);
        if (val < 10) {
            input.value = val + 1;
            updateOrderTotal();
        }
    });

    // Google Maps location
    document.getElementById('get-location-btn').addEventListener('click', detectLocation);

    // Payment option toggle + UPI visibility
    document.querySelectorAll('.pay-option input').forEach(radio => {
        radio.addEventListener('change', () => {
            document.querySelectorAll('.pay-option').forEach(o => o.classList.remove('active'));
            radio.closest('.pay-option').classList.add('active');
            document.getElementById('upi-info').style.display = radio.value === 'Online' ? 'block' : 'none';
        });
    });

    // Copy UPI ID
    document.getElementById('copy-upi').addEventListener('click', () => {
        const upiId = document.getElementById('upi-id-text').textContent;
        navigator.clipboard.writeText(upiId).then(() => {
            const btn = document.getElementById('copy-upi');
            btn.textContent = '✅';
            setTimeout(() => { btn.textContent = '📋'; }, 1500);
        });
    });

    // Submit order
    document.getElementById('submit-order').addEventListener('click', submitOrder);
}

function openOrderForm(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentOrderProduct = product;
    currentStep = 1;
    orderLocation = { lat: null, lng: null, mapLink: '', address: '' };

    // Reset form
    document.getElementById('order-qty').value = 1;
    document.getElementById('cust-name').value = '';
    document.getElementById('cust-phone').value = '';
    document.getElementById('cust-email').value = '';
    document.getElementById('cust-address').value = '';
    document.getElementById('cust-city').value = '';
    document.getElementById('cust-state').value = '';
    document.getElementById('cust-pincode').value = '';
    document.getElementById('order-notes').value = '';
    document.getElementById('location-result').style.display = 'none';
    document.querySelector('input[name="payment"][value="COD"]').checked = true;
    document.querySelectorAll('.pay-option').forEach(o => o.classList.remove('active'));
    document.querySelector('.pay-option:first-child').classList.add('active');

    // Clear errors
    document.querySelectorAll('.error, .error-msg').forEach(el => {
        el.classList.remove('error');
        if (el.classList.contains('error-msg')) el.remove();
    });

    // Set product summary
    document.getElementById('order-product-summary').innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <div class="op-info">
            <div class="op-cat">${product.category.replace('-', ' ')}</div>
            <div class="op-title">${product.title}</div>
            <div class="op-rating">${product.rating} (${product.reviews} reviews)</div>
            <div class="op-price">${product.price}</div>
        </div>
    `;

    updateOrderTotal();
    updateStepUI();

    // Close product modal, open order modal
    document.getElementById('modal').classList.remove('open');
    document.getElementById('order-modal').classList.add('open');
}

function closeOrderForm() {
    document.getElementById('order-modal').classList.remove('open');
}

function updateOrderTotal() {
    if (!currentOrderProduct) return;
    const qty = parseInt(document.getElementById('order-qty').value);
    const total = currentOrderProduct.priceNum * qty;
    document.getElementById('order-total-price').textContent = '₹' + total.toLocaleString('en-IN');
}

// ===== STEP NAVIGATION =====
function goToStep(step) {
    // Validate before proceeding forward
    if (step > currentStep) {
        if (!validateStep(currentStep)) return;
    }

    currentStep = step;
    updateStepUI();

    // Build review on step 4
    if (step === 4) buildReview();

    // Scroll modal to top
    document.querySelector('.order-modal').scrollTop = 0;
}

function updateStepUI() {
    // Update pages
    document.querySelectorAll('.order-page').forEach(p => p.classList.remove('active'));
    const activePage = document.getElementById(`order-step-${currentStep}`);
    if (activePage) activePage.classList.add('active');

    // Update step indicators
    document.querySelectorAll('.order-steps .step').forEach(s => {
        const sNum = parseInt(s.dataset.step);
        s.classList.remove('active', 'done');
        if (sNum === currentStep) s.classList.add('active');
        else if (sNum < currentStep) s.classList.add('done');
    });

    // Update step lines
    const lines = document.querySelectorAll('.step-line');
    lines.forEach((line, i) => {
        line.classList.toggle('done', i + 1 < currentStep);
    });
}

// ===== VALIDATION =====
function validateStep(step) {
    clearErrors();

    if (step === 2) {
        let valid = true;
        const name = document.getElementById('cust-name').value.trim();
        const phone = document.getElementById('cust-phone').value.trim();

        if (!name) {
            showError('cust-name', 'Please enter your name');
            valid = false;
        }
        if (!phone || phone.length < 10) {
            showError('cust-phone', 'Please enter a valid 10-digit number');
            valid = false;
        }
        return valid;
    }

    if (step === 3) {
        let valid = true;
        const address = document.getElementById('cust-address').value.trim();
        const city = document.getElementById('cust-city').value.trim();
        const state = document.getElementById('cust-state').value;
        const pincode = document.getElementById('cust-pincode').value.trim();

        if (!address) { showError('cust-address', 'Please enter your address'); valid = false; }
        if (!city) { showError('cust-city', 'Please enter your city'); valid = false; }
        if (!state) { showError('cust-state', 'Please select your state'); valid = false; }
        if (!pincode || pincode.length < 6) { showError('cust-pincode', 'Please enter a valid 6-digit pincode'); valid = false; }
        return valid;
    }

    return true;
}

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    if (input.closest('.phone-input')) {
        input.closest('.phone-input').style.borderColor = '#e74c3c';
    } else {
        input.classList.add('error');
    }
    const msg = document.createElement('span');
    msg.className = 'error-msg';
    msg.textContent = message;
    input.closest('.form-group').appendChild(msg);
}

function clearErrors() {
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.error-msg').forEach(el => el.remove());
    document.querySelectorAll('.phone-input').forEach(el => el.style.borderColor = '');
}

// ===== GOOGLE MAPS LOCATION =====
function detectLocation() {
    const btn = document.getElementById('get-location-btn');
    const result = document.getElementById('location-result');

    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser. Please enter your address manually.');
        return;
    }

    btn.classList.add('loading');
    btn.textContent = ' Detecting...';

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            orderLocation.lat = lat;
            orderLocation.lng = lng;
            orderLocation.mapLink = `https://www.google.com/maps?q=${lat},${lng}`;

            // Reverse geocode using free API
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
                const data = await res.json();
                orderLocation.address = data.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
            } catch {
                orderLocation.address = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
            }

            document.getElementById('location-text').textContent = orderLocation.address.substring(0, 80) + (orderLocation.address.length > 80 ? '...' : '');
            document.getElementById('location-map-link').href = orderLocation.mapLink;
            result.style.display = 'block';

            btn.classList.remove('loading');
            btn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="9"/></svg>
                ✓ Location Detected
            `;
            btn.style.borderColor = '#25D366';
            btn.style.color = '#25D366';
        },
        (error) => {
            btn.classList.remove('loading');
            btn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="9"/></svg>
                Detect My Location
            `;
            if (error.code === 1) {
                alert('Location permission denied. Please allow location access or enter your address manually.');
            } else {
                alert('Unable to detect location. Please try again or enter your address manually.');
            }
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

// ===== BUILD REVIEW =====
function buildReview() {
    const qty = parseInt(document.getElementById('order-qty').value);
    const total = currentOrderProduct.priceNum * qty;
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const city = document.getElementById('cust-city').value.trim();
    const state = document.getElementById('cust-state').value;
    const pincode = document.getElementById('cust-pincode').value.trim();

    let html = `
        <div class="rv-row"><span class="rv-label">Product</span><span class="rv-value">${currentOrderProduct.title}</span></div>
        <div class="rv-row"><span class="rv-label">Category</span><span class="rv-value">${currentOrderProduct.category.replace('-', ' ')}</span></div>
        <div class="rv-row"><span class="rv-label">Unit Price</span><span class="rv-value">${currentOrderProduct.price}</span></div>
        <div class="rv-row"><span class="rv-label">Quantity</span><span class="rv-value">${qty}</span></div>
        <div class="rv-row"><span class="rv-label">Customer</span><span class="rv-value">${name}</span></div>
        <div class="rv-row"><span class="rv-label">Phone</span><span class="rv-value">+91 ${phone}</span></div>
    `;

    if (email) {
        html += `<div class="rv-row"><span class="rv-label">Email</span><span class="rv-value">${email}</span></div>`;
    }

    html += `
        <div class="rv-row"><span class="rv-label">Address</span><span class="rv-value">${address}</span></div>
        <div class="rv-row"><span class="rv-label">City / State</span><span class="rv-value">${city}, ${state}</span></div>
        <div class="rv-row"><span class="rv-label">Pincode</span><span class="rv-value">${pincode}</span></div>
    `;

    if (orderLocation.mapLink) {
        html += `<div class="rv-row"><span class="rv-label">📍 Location</span><span class="rv-value"><a href="${orderLocation.mapLink}" target="_blank" style="color:#4285F4;font-weight:600;">View on Maps ↗</a></span></div>`;
    }

    html += `<div class="rv-row total"><span class="rv-label">Total Amount</span><span class="rv-value">₹${total.toLocaleString('en-IN')}</span></div>`;

    document.getElementById('order-review').innerHTML = html;
}

// ===== SUBMIT ORDER =====
function submitOrder() {
    const qty = parseInt(document.getElementById('order-qty').value);
    const total = currentOrderProduct.priceNum * qty;
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const city = document.getElementById('cust-city').value.trim();
    const state = document.getElementById('cust-state').value;
    const pincode = document.getElementById('cust-pincode').value.trim();
    const notes = document.getElementById('order-notes').value.trim();
    const payment = document.querySelector('input[name="payment"]:checked').value;
    const orderDate = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    const orderTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const orderId = 'SLK' + Date.now().toString(36).toUpperCase();

    // Build detailed WhatsApp message
    let msg = `🛍️ *NEW ORDER — SILKYA*\n`;
    msg += `━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `📋 *Order ID:* ${orderId}\n`;
    msg += `📅 *Date:* ${orderDate} at ${orderTime}\n\n`;
    msg += `🧵 *PRODUCT DETAILS*\n`;
    msg += `▸ *Name:* ${currentOrderProduct.title}\n`;
    msg += `▸ *Category:* ${currentOrderProduct.category.replace('-', ' ')}\n`;
    msg += `▸ *Unit Price:* ${currentOrderProduct.price}\n`;
    msg += `▸ *Quantity:* ${qty}\n`;
    msg += `▸ *Total:* ₹${total.toLocaleString('en-IN')}\n\n`;
    msg += `👤 *CUSTOMER DETAILS*\n`;
    msg += `▸ *Name:* ${name}\n`;
    msg += `▸ *Phone:* +91 ${phone}\n`;
    if (email) msg += `▸ *Email:* ${email}\n`;
    msg += `\n`;
    msg += `📦 *DELIVERY ADDRESS*\n`;
    msg += `▸ ${address}\n`;
    msg += `▸ ${city}, ${state} — ${pincode}\n`;

    if (orderLocation.mapLink) {
        msg += `▸ 📍 *Google Maps:* ${orderLocation.mapLink}\n`;
    }

    msg += `\n💳 *Payment:* ${payment === 'COD' ? 'Cash on Delivery 💰' : 'Online Payment 📱'}\n`;
    if (payment === 'Online') {
        msg += `▸ *UPI ID:* silkya@ybl\n`;
        msg += `▸ _Please share payment screenshot for verification_ 📸\n`;
    }

    if (notes) {
        msg += `\n📝 *Special Notes:*\n${notes}\n`;
    }

    msg += `\n━━━━━━━━━━━━━━━━━━\n`;
    msg += `_Sent from Silkya Website_ ✨`;

    const encodedMsg = encodeURIComponent(msg);
    const waURL = `https://wa.me/919940417366?text=${encodedMsg}`;

    window.open(waURL, '_blank');
    closeOrderForm();
}
