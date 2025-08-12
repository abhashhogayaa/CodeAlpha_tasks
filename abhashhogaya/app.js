// E-Commerce Application JavaScript
class ECommerceApp {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'home';
        this.products = [];
        this.cart = [];
        this.currentProduct = null;
        
        this.init();
    }

    init() {
        this.initializeData();
        this.setupEventListeners();
        this.checkAuthentication();
        this.showPage('home');
        this.loadProducts();
        this.updateCartCount();
    }

    // Initialize seed data and localStorage structure
    initializeData() {
        // Initialize products if not exists
        if (!localStorage.getItem('products')) {
            const seedProducts = [
                {
                    id: 1,
                    name: "Classic T-Shirt",
                    price: 19.99,
                    image: "img/shirt.jpg",
                    description: "100% cotton tee in multiple colors. Comfortable fit for everyday wear."
                },
                {
                    id: 2,
                    name: "Comfy Hoodie",
                    price: 39.99,
                    image: "img/hoodie.jpg",
                    description: "Fleece-lined unisex hoodie. Perfect for cooler weather and casual outings."
                },
                {
                    id: 3,
                    name: "Baseball Cap",
                    price: 14.50,
                    image: "img/cap.jpg",
                    description: "Adjustable strap, embroidered logo. One size fits most."
                }
            ];
            localStorage.setItem('products', JSON.stringify(seedProducts));
        }

        // Initialize users array if not exists
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([]));
        }

        // Initialize orders if not exists
        if (!localStorage.getItem('orders')) {
            localStorage.setItem('orders', JSON.stringify([]));
        }
    }

    // Setup all event listeners
    setupEventListeners() {
        // Navigation
        document.getElementById('homeBtn').addEventListener('click', () => this.showPage('home'));
        document.getElementById('cartBtn').addEventListener('click', () => this.showPage('cart'));
        document.getElementById('loginBtn').addEventListener('click', () => this.showPage('login'));
        document.getElementById('registerBtn').addEventListener('click', () => this.showPage('register'));
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());

        // Auth form switches
        document.getElementById('switchToRegister').addEventListener('click', (e) => {
            e.preventDefault();
            this.showPage('register');
        });
        document.getElementById('switchToLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.showPage('login');
        });

        // Forms
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));

        // Product and cart actions
        document.getElementById('addToCartBtn').addEventListener('click', () => this.addToCart());
        document.getElementById('checkoutBtn').addEventListener('click', () => this.checkout());
        document.getElementById('continueShopping').addEventListener('click', () => this.showPage('home'));
        document.getElementById('backToHomeBtn').addEventListener('click', () => this.showPage('home'));
    }

    // Authentication management
    checkAuthentication() {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('currentUser');
        
        if (token && userData) {
            this.currentUser = JSON.parse(userData);
            this.updateAuthUI();
        }
    }

    updateAuthUI() {
        const authButtons = document.getElementById('authButtons');
        const userMenu = document.getElementById('userMenu');
        const userName = document.getElementById('userName');

        if (this.currentUser) {
            authButtons.classList.add('hidden');
            userMenu.classList.remove('hidden');
            userName.textContent = `Hello, ${this.currentUser.name}`;
        } else {
            authButtons.classList.remove('hidden');
            userMenu.classList.add('hidden');
        }
    }

    // Handle user registration
    async handleRegister(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        try {
            const users = JSON.parse(localStorage.getItem('users'));
            
            // Check if user already exists
            if (users.find(user => user.email === email)) {
                this.showAlert('User with this email already exists', 'error');
                return;
            }

            // Create new user
            const newUser = {
                id: Date.now(),
                name,
                email,
                password: this.hashPassword(password) // Simple hash simulation
            };

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            // Auto login after registration
            const authToken = this.generateToken();
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify({ id: newUser.id, name, email }));
            
            this.currentUser = { id: newUser.id, name, email };
            this.updateAuthUI();
            this.showAlert('Registration successful!', 'success');
            this.showPage('home');
            
        } catch (error) {
            this.showAlert('Registration failed. Please try again.', 'error');
        }
    }

    // Handle user login
    async handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            const users = JSON.parse(localStorage.getItem('users'));
            const user = users.find(u => u.email === email && u.password === this.hashPassword(password));

            if (user) {
                const authToken = this.generateToken();
                localStorage.setItem('authToken', authToken);
                localStorage.setItem('currentUser', JSON.stringify({ id: user.id, name: user.name, email: user.email }));
                
                this.currentUser = { id: user.id, name: user.name, email: user.email };
                this.updateAuthUI();
                this.showAlert('Login successful!', 'success');
                this.showPage('home');
            } else {
                this.showAlert('Invalid email or password', 'error');
            }
        } catch (error) {
            this.showAlert('Login failed. Please try again.', 'error');
        }
    }

    // Logout user
    logout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        this.updateAuthUI();
        this.showAlert('Logged out successfully', 'info');
        this.showPage('home');
    }

    // Load and display products
    loadProducts() {
        this.products = JSON.parse(localStorage.getItem('products'));
        this.renderProducts();
    }

    renderProducts() {
        const grid = document.getElementById('productsGrid');
        grid.innerHTML = '';

        this.products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card fade-in';
            productCard.innerHTML = `
                <div class="product-card__image">
                    <span>Product Image</span>
                </div>
                <div class="product-card__content">
                    <h3 class="product-card__title">${product.name}</h3>
                    <p class="product-card__price">$${product.price.toFixed(2)}</p>
                    <p class="product-card__description">${product.description}</p>
                    <div class="product-card__actions">
                        <button class="btn btn--outline" onclick="app.viewProduct(${product.id})">View Details</button>
                        <button class="btn btn--primary" onclick="app.quickAddToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            `;
            grid.appendChild(productCard);
        });
    }

    // View product details
    viewProduct(productId) {
        this.currentProduct = this.products.find(p => p.id === productId);
        if (this.currentProduct) {
            document.getElementById('productName').textContent = this.currentProduct.name;
            document.getElementById('productPrice').textContent = `$${this.currentProduct.price.toFixed(2)}`;
            document.getElementById('productDescription').textContent = this.currentProduct.description;
            document.getElementById('productQuantity').value = 1;
            this.showPage('product');
        }
    }

    // Quick add to cart from product grid
    quickAddToCart(productId) {
        if (!this.currentUser) {
            this.showAlert('Please login to add items to cart', 'error');
            return;
        }

        const product = this.products.find(p => p.id === productId);
        this.addProductToCart(product, 1);
        this.showAlert(`${product.name} added to cart!`, 'success');
    }

    // Add to cart from product details page
    addToCart() {
        if (!this.currentUser) {
            this.showAlert('Please login to add items to cart', 'error');
            return;
        }

        const quantity = parseInt(document.getElementById('productQuantity').value);
        this.addProductToCart(this.currentProduct, quantity);
        this.showAlert(`${this.currentProduct.name} added to cart!`, 'success');
    }

    // Add product to cart logic
    addProductToCart(product, quantity) {
        const cartKey = `cart_${this.currentUser.id}`;
        let userCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        
        const existingItem = userCart.find(item => item.productId === product.id);
        
        if (existingItem) {
            existingItem.quantity = quantity; // Replace quantity as per requirements
        } else {
            userCart.push({
                productId: product.id,
                quantity: quantity,
                product: product
            });
        }
        
        localStorage.setItem(cartKey, JSON.stringify(userCart));
        this.updateCartCount();
    }

    // Update cart count in navbar
    updateCartCount() {
        if (!this.currentUser) {
            document.getElementById('cartCount').textContent = '0';
            return;
        }

        const cartKey = `cart_${this.currentUser.id}`;
        const userCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        const totalItems = userCart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = totalItems.toString();
    }

    // Load and display cart
    loadCart() {
        if (!this.currentUser) {
            document.getElementById('cartContent').classList.add('hidden');
            document.getElementById('emptyCart').classList.remove('hidden');
            return;
        }

        const cartKey = `cart_${this.currentUser.id}`;
        const userCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        
        if (userCart.length === 0) {
            document.getElementById('cartContent').classList.add('hidden');
            document.getElementById('emptyCart').classList.remove('hidden');
            return;
        }

        document.getElementById('cartContent').classList.remove('hidden');
        document.getElementById('emptyCart').classList.add('hidden');
        
        this.renderCartItems(userCart);
    }

    renderCartItems(cartItems) {
        const container = document.getElementById('cartItems');
        container.innerHTML = '';
        
        let subtotal = 0;

        cartItems.forEach(item => {
            const itemTotal = item.product.price * item.quantity;
            subtotal += itemTotal;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item__content">
                    <div class="cart-item__image">
                        <span>IMG</span>
                    </div>
                    <div class="cart-item__details">
                        <h4>${item.product.name}</h4>
                        <p>$${item.product.price.toFixed(2)} each</p>
                    </div>
                    <div class="cart-item__quantity">
                        <label>Qty:</label>
                        <input type="number" value="${item.quantity}" min="1" max="10" 
                               onchange="app.updateCartItemQuantity(${item.productId}, this.value)">
                    </div>
                    <div class="cart-item__actions">
                        <div class="cart-item__price">$${itemTotal.toFixed(2)}</div>
                        <button class="btn btn--outline btn--sm" onclick="app.removeFromCart(${item.productId})">Remove</button>
                    </div>
                </div>
            `;
            container.appendChild(cartItem);
        });

        document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    }

    // Update cart item quantity
    updateCartItemQuantity(productId, newQuantity) {
        const quantity = parseInt(newQuantity);
        if (quantity < 1) return;

        const cartKey = `cart_${this.currentUser.id}`;
        let userCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        
        const item = userCart.find(item => item.productId === productId);
        if (item) {
            item.quantity = quantity;
            localStorage.setItem(cartKey, JSON.stringify(userCart));
            this.updateCartCount();
            this.loadCart(); // Refresh cart display
        }
    }

    // Remove item from cart
    removeFromCart(productId) {
        const cartKey = `cart_${this.currentUser.id}`;
        let userCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        
        userCart = userCart.filter(item => item.productId !== productId);
        localStorage.setItem(cartKey, JSON.stringify(userCart));
        
        this.updateCartCount();
        this.loadCart();
        this.showAlert('Item removed from cart', 'info');
    }

    // Checkout process
    checkout() {
        if (!this.currentUser) {
            this.showAlert('Please login to checkout', 'error');
            return;
        }

        const cartKey = `cart_${this.currentUser.id}`;
        const userCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        
        if (userCart.length === 0) {
            this.showAlert('Your cart is empty', 'error');
            return;
        }

        // Calculate total
        const total = userCart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        
        // Create order
        const orderId = Date.now();
        const order = {
            id: orderId,
            userId: this.currentUser.id,
            items: userCart,
            total: total,
            createdAt: new Date().toISOString()
        };

        // Save order
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));

        // Clear cart
        localStorage.removeItem(cartKey);
        this.updateCartCount();

        // Show confirmation
        document.getElementById('orderNumber').textContent = `#${orderId}`;
        this.showPage('checkout');
        this.showAlert('Order placed successfully!', 'success');
    }

    // Page navigation
    showPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.add('hidden');
        });

        // Show selected page
        const targetPage = document.getElementById(`${pageName}Page`);
        if (targetPage) {
            targetPage.classList.remove('hidden');
            this.currentPage = pageName;

            // Load page-specific data
            if (pageName === 'cart') {
                this.loadCart();
            }
        }
    }

    // Alert system
    showAlert(message, type = 'info') {
        const alertContainer = document.getElementById('alertContainer');
        const alert = document.createElement('div');
        alert.className = `alert alert--${type}`;
        alert.textContent = message;
        
        alertContainer.appendChild(alert);
        
        // Trigger animation
        setTimeout(() => alert.classList.add('show'), 10);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            alert.classList.remove('show');
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.parentNode.removeChild(alert);
                }
            }, 250);
        }, 3000);
    }

    // Utility functions
    hashPassword(password) {
        // Simple hash simulation (in real app, use bcrypt on server)
        return btoa(password + 'salt');
    }

    generateToken() {
        // Simple token generation (in real app, use JWT)
        return btoa(Date.now() + Math.random());
    }
}

// Initialize the application
const app = new ECommerceApp();