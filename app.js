// Application state
let userPreferences = {
    vegetarian: false,
    glutenFree: false,
    organic: 'any',
    diabetic: false,
    lactoseFree: false
};

let cart = [];
let currentSort = 'price-asc';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    showZone('home');
    initializeShop();
});

// Zone navigation
function showZone(zoneName) {
    // Hide all zones
    const zones = document.querySelectorAll('.zone');
    zones.forEach(zone => zone.style.display = 'none');
    
    // Show selected zone
    const selectedZone = document.getElementById(zoneName);
    if (selectedZone) {
        selectedZone.style.display = 'block';
    }
    
    // Update shop display when switching to shop zone
    if (zoneName === 'shop') {
        updateShop();
    }
    
    // Update cart display when switching to cart zone
    if (zoneName === 'cart') {
        updateCartDisplay();
    }
}

// Preferences Management
function updatePreferences() {
    userPreferences.vegetarian = document.getElementById('vegetarian').checked;
    userPreferences.glutenFree = document.getElementById('glutenFree').checked;
    userPreferences.organic = document.querySelector('input[name="organic"]:checked').value;
    userPreferences.diabetic = document.getElementById('diabetic').checked;
    userPreferences.lactoseFree = document.getElementById('lactoseFree').checked;
}

function savePreferences() {
    updatePreferences();
    const status = document.getElementById('preferencesStatus');
    status.textContent = '✓ Preferences saved successfully!';
    status.style.display = 'block';
    setTimeout(() => {
        status.style.display = 'none';
    }, 3000);
}

// Shop functionality
function initializeShop() {
    updateShop();
}

function updateShop() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    
    // Filter products based on preferences
    let filteredProducts = filterProducts(userPreferences);
    
    // Get current sort selection
    const sortSelect = document.querySelector('.filter-options select');
    if (sortSelect) {
        currentSort = sortSelect.value;
    }
    
    // Sort products
    let sortedProducts = sortProducts(filteredProducts, currentSort);
    
    // Display products
    sortedProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
    
    if (sortedProducts.length === 0) {
        container.innerHTML = '<p class="no-products">No products match your preferences.</p>';
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const badges = [];
    if (product.organic) badges.push('🌱 Organic');
    if (product.vegetarian) badges.push('🥬 Vegetarian');
    if (product.glutenFree) badges.push('🌾 Gluten-Free');
    if (product.lactoseFree) badges.push('🥛 Lactose-Free');
    
    card.innerHTML = `
        <div class="product-header">
            <h3>${product.name}</h3>
            <span class="category">${product.category}</span>
        </div>
        <div class="product-badges">
            ${badges.map(badge => `<span class="badge">${badge}</span>`).join('')}
        </div>
        <div class="product-footer">
            <span class="price">$${product.price.toFixed(2)}</span>
            <div class="quantity-control">
                <input type="number" min="1" max="99" value="1" class="quantity-input" id="qty-${product.id}">
                <button class="btn-add" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
    
    return card;
}

// Cart Management
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantityInput = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(quantityInput.value) || 1;
    
    if (quantity <= 0) {
        alert('Please enter a valid quantity');
        return;
    }
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }
    
    // Reset quantity input
    quantityInput.value = 1;
    
    // Show confirmation
    alert(`${product.name} added to cart!`);
}

function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyMessage = document.getElementById('emptyCartMessage');
    const cartContainer = document.getElementById('cart-container');
    
    if (cart.length === 0) {
        cartContainer.style.display = 'none';
        emptyMessage.style.display = 'block';
        return;
    }
    
    cartContainer.style.display = 'block';
    emptyMessage.style.display = 'none';
    cartItemsContainer.innerHTML = '';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>
                <input type="number" min="1" value="${item.quantity}" 
                       onchange="updateQuantity(${item.id}, this.value)" 
                       class="quantity-input">
            </td>
            <td>$${itemTotal.toFixed(2)}</td>
            <td>
                <button class="btn-delete" onclick="removeFromCart(${item.id})">Remove</button>
            </td>
        `;
        cartItemsContainer.appendChild(row);
    });
    
    const tax = subtotal * 0.13;
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

function updateQuantity(productId, newQuantity) {
    const quantity = parseInt(newQuantity);
    
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = quantity;
        updateCartDisplay();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        updateCartDisplay();
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = document.getElementById('total').textContent;
    alert(`Thank you for your purchase! Total: $${total}\n\nYour order has been placed.`);
    cart = [];
    updateCartDisplay();
}
