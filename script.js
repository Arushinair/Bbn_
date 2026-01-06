// Authentication functions
function isUserLoggedIn() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user && user.email && user.email.length > 0;
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
}

function setCurrentUser(userData) {
    localStorage.setItem('user', JSON.stringify(userData));
}

function logout() {
    localStorage.removeItem('user');
}

function handleBuyNow() {
    if (!isUserLoggedIn()) {
        // Store the current page URL to redirect back after signup
        const currentUrl = window.location.href;
        localStorage.setItem('redirectAfterSignup', currentUrl);
        window.location.href = 'signup.html';
        return false;
    }
    // User is logged in - add product to cart and proceed to checkout
    // First, add the product to cart
    const productName = document.querySelector('h1')?.textContent?.trim() || 'Product';
    const priceElement = document.querySelector('p[style*="font-size: 1.25rem; font-weight: 600"]');
    const priceText = priceElement?.textContent || '0';
    // Extract price number from text like "MRP ₹680.00" or "₹680.00"
    const priceMatch = priceText.match(/₹\s*([\d,]+\.?\d*)/);
    const price = priceMatch ? parseFloat(priceMatch[1].replace(/,/g, '')) : 0;
    
    const quantitySpan = document.querySelector('.quantity-display');
    const quantity = quantitySpan ? parseInt(quantitySpan.textContent.trim()) || 1 : 1;
    
    const imageElement = document.querySelector('.product-image[style*="background-image"]');
    const imageUrl = imageElement ? 
        imageElement.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1') : 
        '';
    
    const sizeButton = document.querySelector('.size-button.selected');
    const size = sizeButton ? sizeButton.textContent.trim() : '';
    
    // Add to cart
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartItem = {
        name: productName,
        price: price,
        quantity: quantity,
        image: imageUrl,
        size: size
    };
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    // Redirect to checkout
    window.location.href = 'checkout.html';
    return true;
}

// Cart functions
function addToCart() {
    const productName = document.querySelector('h1')?.textContent?.trim() || 'Product';
    const priceElement = document.querySelector('p[style*="font-size: 1.25rem; font-weight: 600"]');
    const priceText = priceElement?.textContent || '0';
    // Extract price number from text like "MRP ₹680.00" or "₹680.00"
    const priceMatch = priceText.match(/₹\s*([\d,]+\.?\d*)/);
    const price = priceMatch ? parseFloat(priceMatch[1].replace(/,/g, '')) : 0;
    
    const quantitySpan = document.querySelector('.quantity-display');
    const quantity = quantitySpan ? parseInt(quantitySpan.textContent.trim()) || 1 : 1;
    
    const imageElement = document.querySelector('.product-image[style*="background-image"]');
    const imageUrl = imageElement ? 
        imageElement.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1') : 
        '';
    
    const sizeButton = document.querySelector('.size-button.selected');
    const size = sizeButton ? sizeButton.textContent.trim() : '';
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const cartItem = {
        name: productName,
        price: price,
        quantity: quantity,
        image: imageUrl,
        size: size
    };
    
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    console.log('Added to cart:', cartItem);
    updateCartBadge();
}

function addToWishlist() {
    const productName = document.querySelector('h1')?.textContent?.trim() || 'Product';
    const priceElement = document.querySelector('p[style*="font-size: 1.25rem; font-weight: 600"]');
    const priceText = priceElement?.textContent || '0';
    // Extract price number from text like "MRP ₹680.00" or "₹680.00"
    const priceMatch = priceText.match(/₹\s*([\d,]+\.?\d*)/);
    const price = priceMatch ? parseFloat(priceMatch[1].replace(/,/g, '')) : 0;
    
    const imageElement = document.querySelector('.product-image[style*="background-image"]');
    const imageUrl = imageElement ? 
        imageElement.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1') : 
        '';
    
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    
    // Check if already in wishlist
    if (wishlist.some(item => item.name === productName)) {
        if (typeof showWishlistNotification === 'function') {
            showWishlistNotification('Product already in wishlist');
        } else {
            alert('Product already in wishlist');
        }
        return;
    }
    
    const wishlistItem = {
        name: productName,
        price: price,
        image: imageUrl
    };
    
    wishlist.push(wishlistItem);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    if (typeof showWishlistNotification === 'function') {
        showWishlistNotification('Product added to wishlist');
    } else {
        alert('Product added to wishlist');
    }
    
    console.log('Added to wishlist:', wishlistItem);
    updateWishlistBadge();
}

function showWishlistNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.wishlist-notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'wishlist-notification';
    notification.textContent = message || 'Product added to wishlist';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #22c55e;
        color: #ffffff;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        font-size: 0.95rem;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS animations if not already present
if (!document.querySelector('#wishlist-notification-styles')) {
    const style = document.createElement('style');
    style.id = 'wishlist-notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Badge update functions
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const count = cart.length;
        badge.textContent = count;
        if (count > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

function updateWishlistBadge() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const badge = document.getElementById('wishlist-badge');
    if (badge) {
        const count = wishlist.length;
        badge.textContent = count;
        if (count > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

// Update badges on page load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        updateCartBadge();
        updateWishlistBadge();
    });
    
    // Also update immediately if DOM is already loaded
    if (document.readyState === 'loading') {
        // DOM is still loading, wait for DOMContentLoaded
    } else {
        // DOM is already loaded
        updateCartBadge();
        updateWishlistBadge();
    }
}
