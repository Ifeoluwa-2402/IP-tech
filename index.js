// Authentication and User Management
let currentUser = null;

// Shopping Cart Management
let shoppingCart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
        shoppingCart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
    updateCartUI();
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = shoppingCart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    renderCartItems();
}

// Format price in Naira
function formatPrice(price) {
    return '₦' + price.toLocaleString('en-NG');
}

// Add item to cart
function addToCart(product) {
    const existingItem = shoppingCart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        shoppingCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            specs: product.specs,
            quantity: 1
        });
    }
    saveCart();
    
    // Show success popup
    showSuccessPopup();
}

// Remove item from cart (make it globally accessible)
window.removeFromCart = function(productId) {
    shoppingCart = shoppingCart.filter(item => item.id !== productId);
    saveCart();
};

// Render cart items
function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (shoppingCart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        if (cartTotal) cartTotal.textContent = '₦0';
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = shoppingCart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-specs">${item.specs || ''}</p>
                    <p class="cart-item-price">${formatPrice(item.price)} x ${item.quantity} = ${formatPrice(itemTotal)}</p>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    }).join('');
    
    if (cartTotal) {
        cartTotal.textContent = formatPrice(total);
    }
}

// Show success popup
function showSuccessPopup() {
    const successPopup = document.getElementById('successPopup');
    if (successPopup) {
        successPopup.classList.add('show');
        setTimeout(() => {
            successPopup.classList.remove('show');
        }, 2000);
    }
}

// Check if user is logged in on page load
function checkAuthStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        updateAuthUI();
    }
}

// Update UI based on authentication status
function updateAuthUI() {
    // Desktop buttons
    const signInBtn = document.getElementById('signInBtn');
    const signUpBtn = document.getElementById('signUpBtn');
    const userInfo = document.getElementById('userInfo');
    const logoutBtn = document.getElementById('logoutBtn');

    // Mobile buttons
    const signInBtnMobile = document.getElementById('signInBtnMobile');
    const signUpBtnMobile = document.getElementById('signUpBtnMobile');
    const userInfoMobile = document.getElementById('userInfoMobile');
    const logoutBtnMobile = document.getElementById('logoutBtnMobile');

    if (currentUser) {
        // Desktop: User is signed in - hide sign in/up buttons, show user info and logout
        if (signInBtn) signInBtn.classList.add('hide');
        if (signUpBtn) signUpBtn.classList.add('hide');
        if (userInfo) {
            userInfo.classList.add('show');
            userInfo.textContent = `Hi, ${currentUser.name}`;
        }
        if (logoutBtn) logoutBtn.classList.add('show');

        // Mobile: User is signed in - hide sign in/up buttons, show user info and logout
        if (signInBtnMobile) {
            signInBtnMobile.classList.add('hide');
            signInBtnMobile.style.display = 'none';
        }
        if (signUpBtnMobile) {
            signUpBtnMobile.classList.add('hide');
            signUpBtnMobile.style.display = 'none';
        }
        if (userInfoMobile) {
            userInfoMobile.textContent = `Hi, ${currentUser.name}`;
            userInfoMobile.classList.add('show');
            userInfoMobile.style.display = 'block';
        }
        if (logoutBtnMobile) {
            logoutBtnMobile.classList.add('show');
            logoutBtnMobile.style.display = 'block';
        }
    } else {
        // Desktop: User is not signed in - show sign in/up buttons, hide user info and logout
        if (signInBtn) signInBtn.classList.remove('hide');
        if (signUpBtn) signUpBtn.classList.remove('hide');
        if (userInfo) {
            userInfo.classList.remove('show');
            userInfo.textContent = '';
        }
        if (logoutBtn) logoutBtn.classList.remove('show');

        // Mobile: User is not signed in - show sign in/up buttons, hide user info and logout
        if (signInBtnMobile) {
            signInBtnMobile.classList.remove('hide');
            signInBtnMobile.style.display = 'block';
        }
        if (signUpBtnMobile) {
            signUpBtnMobile.classList.remove('hide');
            signUpBtnMobile.style.display = 'block';
        }
        if (userInfoMobile) {
            userInfoMobile.classList.remove('show');
            userInfoMobile.style.display = 'none';
            userInfoMobile.textContent = '';
        }
        if (logoutBtnMobile) {
            logoutBtnMobile.classList.remove('show');
            logoutBtnMobile.style.display = 'none';
        }
    }
}

// Modal Management
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function closeAllModals() {
    closeModal('loginModal');
    closeModal('signupModal');
    closeModal('authRequiredModal');
}

// Check if user is authenticated
function isAuthenticated() {
    return currentUser !== null;
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    loadCart();

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Modal Event Listeners
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const authRequiredModal = document.getElementById('authRequiredModal');
    const cartModal = document.getElementById('cartModal');
    const paymentModal = document.getElementById('paymentModal');

    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            closeModal('loginModal');
        }
        if (event.target === signupModal) {
            closeModal('signupModal');
        }
        if (event.target === authRequiredModal) {
            closeModal('authRequiredModal');
        }
        if (event.target === cartModal) {
            closeModal('cartModal');
        }
        if (event.target === paymentModal) {
            closeModal('paymentModal');
        }
    });

    // Close modal buttons
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });

    // Sign In Button (Desktop)
    const signInBtn = document.getElementById('signInBtn');
    if (signInBtn) {
        signInBtn.addEventListener('click', function() {
            openModal('loginModal');
        });
    }

    // Sign In Button (Mobile)
    const signInBtnMobile = document.getElementById('signInBtnMobile');
    if (signInBtnMobile) {
        signInBtnMobile.addEventListener('click', function() {
            openModal('loginModal');
            // Close mobile menu after clicking
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    }

    // Sign Up Button (Desktop)
    const signUpBtn = document.getElementById('signUpBtn');
    if (signUpBtn) {
        signUpBtn.addEventListener('click', function() {
            openModal('signupModal');
        });
    }

    // Sign Up Button (Mobile)
    const signUpBtnMobile = document.getElementById('signUpBtnMobile');
    if (signUpBtnMobile) {
        signUpBtnMobile.addEventListener('click', function() {
            openModal('signupModal');
            // Close mobile menu after clicking
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    }

    // Logout Button (Desktop)
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            updateAuthUI();
            alert('You have been logged out successfully.');
        });
    }

    // Logout Button (Mobile)
    const logoutBtnMobile = document.getElementById('logoutBtnMobile');
    if (logoutBtnMobile) {
        logoutBtnMobile.addEventListener('click', function() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            updateAuthUI();
            // Close mobile menu after clicking
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
            alert('You have been logged out successfully.');
        });
    }

    // Switch between login and signup modals
    const switchToSignup = document.getElementById('switchToSignup');
    if (switchToSignup) {
        switchToSignup.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal('loginModal');
            openModal('signupModal');
        });
    }

    const switchToLogin = document.getElementById('switchToLogin');
    if (switchToLogin) {
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal('signupModal');
            openModal('loginModal');
        });
    }

    // Password Toggle Functionality
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input && input.type === 'password') {
                input.type = 'text';
                this.textContent = '🙈';
            } else if (input && input.type === 'text') {
                input.type = 'password';
                this.textContent = '👁️';
            }
        });
    });

    // Real-time Validation with Checkmarks
    function setupInputValidation(input, toggleButton) {
        input.addEventListener('input', function() {
            const inputWrapper = this.closest('.input-wrapper');
            const successCheck = inputWrapper.querySelector('.success-check');
            
            if (this.validity.valid && this.value.length > 0) {
                this.style.borderColor = '#43e97b';
                if (successCheck) {
                    successCheck.style.opacity = '1';
                    successCheck.style.transform = 'scale(1)';
                }
            } else {
                this.style.borderColor = '#e2e8f0';
                if (successCheck) {
                    successCheck.style.opacity = '0';
                    successCheck.style.transform = 'scale(0)';
                }
            }
        });
    }

    // Setup validation for all inputs
    const allInputs = document.querySelectorAll('.input-wrapper input');
    allInputs.forEach(input => {
        setupInputValidation(input);
        
        // For password fields, check match on confirm password
        if (input.id === 'signupConfirmPassword') {
            input.addEventListener('input', function() {
                const passwordInput = document.getElementById('signupPassword');
                const inputWrapper = this.closest('.input-wrapper');
                const successCheck = inputWrapper.querySelector('.success-check');
                
                if (passwordInput && this.value === passwordInput.value && this.value.length > 0) {
                    this.style.borderColor = '#43e97b';
                    if (successCheck) {
                        successCheck.style.opacity = '1';
                        successCheck.style.transform = 'scale(1)';
                    }
                } else if (this.value.length > 0) {
                    this.style.borderColor = '#f5576c';
                    if (successCheck) {
                        successCheck.style.opacity = '0';
                        successCheck.style.transform = 'scale(0)';
                    }
                } else {
                    this.style.borderColor = '#e2e8f0';
                    if (successCheck) {
                        successCheck.style.opacity = '0';
                        successCheck.style.transform = 'scale(0)';
                    }
                }
            });
        }
    });

    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = document.getElementById('loginEmail');
            const passwordInput = document.getElementById('loginPassword');
            const email = emailInput.value;
            const password = passwordInput.value;

            // Validate form
            if (!loginForm.checkValidity()) {
                loginForm.reportValidity();
                return;
            }

            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Show success checkmarks
                const emailWrapper = emailInput.closest('.input-wrapper');
                const passwordWrapper = passwordInput.closest('.input-wrapper');
                const emailCheck = emailWrapper.querySelector('.success-check');
                const passwordCheck = passwordWrapper.querySelector('.success-check');
                
                if (emailCheck) {
                    emailCheck.style.opacity = '1';
                    emailCheck.style.transform = 'scale(1)';
                }
                if (passwordCheck) {
                    passwordCheck.style.opacity = '1';
                    passwordCheck.style.transform = 'scale(1)';
                }
                
                // Delay to show checkmarks before closing
                setTimeout(() => {
                    currentUser = user;
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    updateAuthUI();
                    closeModal('loginModal');
                    loginForm.reset();
                    
                    // Reset checkmarks
                    if (emailCheck) {
                        emailCheck.style.opacity = '0';
                        emailCheck.style.transform = 'scale(0)';
                    }
                    if (passwordCheck) {
                        passwordCheck.style.opacity = '0';
                        passwordCheck.style.transform = 'scale(0)';
                    }
                    
                    // Show success message
                    alert('Successfully signed in!');
                }, 500);
            } else {
                // Show error
                emailInput.style.borderColor = '#f5576c';
                passwordInput.style.borderColor = '#f5576c';
                alert('Invalid email or password. Please try again.');
            }
        });
    }

    // Signup Form Handler
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = document.getElementById('signupName');
            const emailInput = document.getElementById('signupEmail');
            const passwordInput = document.getElementById('signupPassword');
            const confirmPasswordInput = document.getElementById('signupConfirmPassword');
            
            const name = nameInput.value;
            const email = emailInput.value;
            const password = passwordInput.value;
            const confirmPassword = confirmPasswordInput.value;

            // Validate form
            if (!signupForm.checkValidity()) {
                signupForm.reportValidity();
                return;
            }

            // Validate passwords match
            if (password !== confirmPassword) {
                confirmPasswordInput.style.borderColor = '#f5576c';
                alert('Passwords do not match. Please try again.');
                return;
            }

            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Check if email already exists
            if (users.find(u => u.email === email)) {
                emailInput.style.borderColor = '#f5576c';
                alert('Email already registered. Please sign in instead.');
                return;
            }

            // Show success checkmarks for all fields
            const allInputs = [nameInput, emailInput, passwordInput, confirmPasswordInput];
            const allChecks = allInputs.map(input => {
                const wrapper = input.closest('.input-wrapper');
                return wrapper ? wrapper.querySelector('.success-check') : null;
            });

            allChecks.forEach(check => {
                if (check) {
                    check.style.opacity = '1';
                    check.style.transform = 'scale(1)';
                }
            });

            // Delay to show checkmarks before closing
            setTimeout(() => {
                // Create new user
                const newUser = {
                    id: Date.now(),
                    name: name,
                    email: email,
                    password: password
                };

                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));
                
                // Auto login after signup
                currentUser = newUser;
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                updateAuthUI();
                closeModal('signupModal');
                signupForm.reset();
                
                // Reset checkmarks
                allChecks.forEach(check => {
                    if (check) {
                        check.style.opacity = '0';
                        check.style.transform = 'scale(0)';
                    }
                });
                
                // Reset borders
                allInputs.forEach(input => {
                    input.style.borderColor = '#e2e8f0';
                });
                
                // Show success message
                alert('Account created successfully! You are now signed in.');
            }, 500);
        });
    }

    // Auth Required Modal Handlers
    const authRequiredSignIn = document.getElementById('authRequiredSignIn');
    if (authRequiredSignIn) {
        authRequiredSignIn.addEventListener('click', function() {
            closeModal('authRequiredModal');
            openModal('loginModal');
        });
    }

    const authRequiredSignUp = document.getElementById('authRequiredSignUp');
    if (authRequiredSignUp) {
        authRequiredSignUp.addEventListener('click', function() {
            closeModal('authRequiredModal');
            openModal('signupModal');
        });
    }

    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formMessage = document.getElementById('formMessage');
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation
            if (name && email && message) {
                formMessage.textContent = 'Thank you for your message! We\'ll get back to you soon.';
                formMessage.classList.remove('error');
                formMessage.classList.add('success');
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.classList.remove('success');
                }, 5000);
            } else {
                formMessage.textContent = 'Please fill in all required fields.';
                formMessage.classList.remove('success');
                formMessage.classList.add('error');
            }
        });
    }

    // Product Filtering and Sorting
    const categoryFilter = document.getElementById('category');
    const priceFilter = document.getElementById('price');
    const sortSelect = document.getElementById('sort');
    const productsGrid = document.getElementById('productsGrid');

    if (productsGrid && (categoryFilter || priceFilter || sortSelect)) {
        function filterAndSortProducts() {
            const category = categoryFilter ? categoryFilter.value : 'all';
            const price = priceFilter ? priceFilter.value : 'all';
            const sort = sortSelect ? sortSelect.value : 'default';

            const products = Array.from(productsGrid.children);

            // Filter products
            products.forEach(product => {
                let show = true;
                const productCategory = product.dataset.category || '';
                const productPrice = parseInt(product.dataset.price) || 0;

                // Category filter
                if (category !== 'all' && productCategory !== category) {
                    show = false;
                }

                // Price filter (Naira prices)
                if (price !== 'all') {
                    if (price === 'low' && productPrice >= 500000) {
                        show = false;
                    } else if (price === 'mid' && (productPrice < 500000 || productPrice > 1000000)) {
                        show = false;
                    } else if (price === 'high' && productPrice <= 1000000) {
                        show = false;
                    }
                }

                // Show/hide product
                product.style.display = show ? 'block' : 'none';
            });

            // Sort products
            const visibleProducts = products.filter(p => p.style.display !== 'none');
            visibleProducts.forEach(p => p.remove());

            // Sort based on selected option
            visibleProducts.sort((a, b) => {
                if (sort === 'price-low') {
                    return (parseInt(a.dataset.price) || 0) - (parseInt(b.dataset.price) || 0);
                } else if (sort === 'price-high') {
                    return (parseInt(b.dataset.price) || 0) - (parseInt(a.dataset.price) || 0);
                } else if (sort === 'name') {
                    const nameA = a.querySelector('h3').textContent.trim();
                    const nameB = b.querySelector('h3').textContent.trim();
                    return nameA.localeCompare(nameB);
                }
                return 0;
            });

            // Re-append sorted products
            visibleProducts.forEach(p => productsGrid.appendChild(p));
        }

        // Add event listeners
        if (categoryFilter) {
            categoryFilter.addEventListener('change', filterAndSortProducts);
        }
        if (priceFilter) {
            priceFilter.addEventListener('change', filterAndSortProducts);
        }
        if (sortSelect) {
            sortSelect.addEventListener('change', filterAndSortProducts);
        }
    }

    // Cart Icon Click Handler
    const cartIconBtn = document.getElementById('cartIconBtn');
    if (cartIconBtn) {
        cartIconBtn.addEventListener('click', function() {
            openModal('cartModal');
        });
    }

    // Checkout Button Handler
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (shoppingCart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            closeModal('cartModal');
            openModal('paymentModal');
            updatePaymentAmounts();
        });
    }

    // Payment Method Selection
    const paymentMethodCards = document.querySelectorAll('.payment-method-card');
    paymentMethodCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            paymentMethodCards.forEach(c => c.classList.remove('active'));
            // Add active class to clicked card
            this.classList.add('active');
            
            const paymentType = this.dataset.payment;
            const paymentDetails = document.getElementById('paymentDetails');
            const bankTransferDetails = document.getElementById('bankTransferDetails');
            const paystackDetails = document.getElementById('paystackDetails');
            
            if (paymentDetails) {
                paymentDetails.classList.add('show');
            }
            
            if (paymentType === 'bank') {
                if (bankTransferDetails) {
                    bankTransferDetails.classList.add('show');
                    bankTransferDetails.classList.remove('hide');
                }
                if (paystackDetails) {
                    paystackDetails.classList.remove('show');
                    paystackDetails.classList.add('hide');
                }
            } else if (paymentType === 'paystack') {
                if (bankTransferDetails) {
                    bankTransferDetails.classList.remove('show');
                    bankTransferDetails.classList.add('hide');
                }
                if (paystackDetails) {
                    paystackDetails.classList.add('show');
                    paystackDetails.classList.remove('hide');
                }
            }
            
            updatePaymentAmounts();
        });
    });

    // Update payment amounts
    function updatePaymentAmounts() {
        const total = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const bankAmount = document.getElementById('bankAmount');
        const paystackAmount = document.getElementById('paystackAmount');
        
        if (bankAmount) bankAmount.textContent = formatPrice(total);
        if (paystackAmount) paystackAmount.textContent = formatPrice(total);
    }

    // Confirm Bank Transfer
    const confirmBankTransfer = document.getElementById('confirmBankTransfer');
    if (confirmBankTransfer) {
        confirmBankTransfer.addEventListener('click', function() {
            const total = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            alert(`Payment of ${formatPrice(total)} confirmed! Your order has been received. We will process it once payment is verified.`);
            // Clear cart
            shoppingCart = [];
            saveCart();
            closeModal('paymentModal');
        });
    }

    // Proceed to Paystack
    const proceedToPaystack = document.getElementById('proceedToPaystack');
    if (proceedToPaystack) {
        proceedToPaystack.addEventListener('click', function() {
            const total = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            alert(`Redirecting to Paystack for payment of ${formatPrice(total)}. (This is a demo - in production, this would redirect to actual Paystack payment page)`);
            // In production, redirect to Paystack payment URL
            // window.location.href = 'https://paystack.com/pay/...';
            // Clear cart after successful payment
            shoppingCart = [];
            saveCart();
            closeModal('paymentModal');
        });
    }

    // Add to Cart functionality with authentication check
    function addToCartButtonHandler() {
        const addToCartButtons = document.querySelectorAll('.product-card .btn-secondary, .product-card button');
        addToCartButtons.forEach(button => {
            // Remove existing listeners to prevent duplicates
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);
            
            if (newButton.textContent.trim() === 'Add to Cart') {
                newButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Check if user is authenticated
                    if (!isAuthenticated()) {
                        // Show auth required modal
                        openModal('authRequiredModal');
                        return;
                    }
                    
                    // User is authenticated, proceed with adding to cart
                    const productCard = this.closest('.product-card');
                    const productName = productCard.querySelector('h3').textContent;
                    const productPrice = productCard.querySelector('.product-price').textContent;
                    const productSpecs = productCard.querySelector('.product-specs')?.textContent || '';
                    const productImage = productCard.querySelector('img')?.src || '';
                    
                    // Extract price number (remove ₦ and commas)
                    const priceNumber = parseInt(productPrice.replace(/[₦,]/g, ''));
                    
                    // Use product name as unique identifier (or combine name + price)
                    const productId = productName.toLowerCase().replace(/\s+/g, '-') + '-' + priceNumber;
                    
                    // Create product object
                    const product = {
                        id: productId,
                        name: productName,
                        price: priceNumber,
                        image: productImage,
                        specs: productSpecs
                    };
                    
                    // Add to cart
                    addToCart(product);
                    
                    // Visual feedback
                    const originalText = this.textContent;
                    this.textContent = 'Added!';
                    this.style.background = '#43e97b';
                    this.style.color = '#fff';
                    this.style.borderColor = '#43e97b';
                    
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.style.background = '';
                        this.style.color = '';
                        this.style.borderColor = '';
                    }, 2000);
                });
            }
        });
    }

    // Call add to cart handler on page load
    addToCartButtonHandler();

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Animate on scroll (simple version)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe cards and sections
    document.querySelectorAll('.product-card, .feature-card, .value-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
