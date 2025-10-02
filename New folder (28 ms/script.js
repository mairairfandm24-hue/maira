// Versace Perfume Website - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    initializeNavigation();
    initializeProductFilters();
    initializeProductDetails();
    initializeScrollEffects();
});

// Navigation functionality
function initializeNavigation() {
    const header = document.querySelector('header');
    
    // Add scroll event for sticky header
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Product filtering functionality
function initializeProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter products
            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Product detail view functionality
function initializeProductDetails() {
    const viewDetailsButtons = document.querySelectorAll('.secondary-btn');
    const productDetailSection = document.getElementById('product-detail');
    
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get product information from parent card
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            const productImage = productCard.querySelector('img').src;
            
            // Update product detail section
            document.querySelector('.product-name').textContent = productName;
            document.querySelector('.product-price').textContent = productPrice;
            document.querySelector('.product-detail-image img').src = productImage;
            
            // Show product detail section
            productDetailSection.classList.remove('hidden');
            
            // Scroll to product detail section
            window.scrollTo({
                top: productDetailSection.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
    
    // Generate related products
    generateRelatedProducts();
}

// Generate related products in product detail page
function generateRelatedProducts() {
    const relatedProductsContainer = document.querySelector('.related-products-container');
    const products = document.querySelectorAll('.product-card');
    
    // Clear existing related products
    relatedProductsContainer.innerHTML = '';
    
    // Get 3 random products
    const randomProducts = Array.from(products).sort(() => 0.5 - Math.random()).slice(0, 3);
    
    // Add related products to container
    randomProducts.forEach(product => {
        const productClone = product.cloneNode(true);
        productClone.classList.add('related-product');
        relatedProductsContainer.appendChild(productClone);
    });
}

// Scroll effects and animations
function initializeScrollEffects() {
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.about-content, .product-card, .contact-content');
    
    function revealOnScroll() {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('revealed');
            }
        });
    }
    
    // Initial check
    revealOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);
}

// Form validation
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            let isValid = true;
            
            if (nameInput.value.trim() === '') {
                isValid = false;
                nameInput.classList.add('error');
            } else {
                nameInput.classList.remove('error');
            }
            
            if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value)) {
                isValid = false;
                emailInput.classList.add('error');
            } else {
                emailInput.classList.remove('error');
            }
            
            if (messageInput.value.trim() === '') {
                isValid = false;
                messageInput.classList.add('error');
            } else {
                messageInput.classList.remove('error');
            }
            
            if (isValid) {
                // In a real application, you would send the form data to a server
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            
            if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value)) {
                emailInput.classList.add('error');
            } else {
                emailInput.classList.remove('error');
                alert('Thank you for subscribing to our newsletter!');
                newsletterForm.reset();
            }
        });
    }
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add to cart functionality (simplified)
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.primary-btn');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real application, you would add the product to a cart
            alert('Product added to cart!');
        });
    });
});