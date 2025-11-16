// Shopping Cart Management
class ShoppingCart {
  constructor() {
    this.cart = this.loadCart();
    this.updateCartBadge();
  }

  loadCart() {
    const savedCart = localStorage.getItem('comicverse-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  }

  saveCart() {
    localStorage.setItem('comicverse-cart', JSON.stringify(this.cart));
    this.updateCartBadge();
  }

  addItem(comic) {
    const existingItem = this.cart.find(item => item.id === comic.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...comic, quantity: 1 });
    }
    
    this.saveCart();
    this.showToast(`${comic.title} added to cart!`);
  }

  removeItem(comicId) {
    this.cart = this.cart.filter(item => item.id !== comicId);
    this.saveCart();
  }

  updateQuantity(comicId, quantity) {
    if (quantity <= 0) {
      this.removeItem(comicId);
      return;
    }
    
    const item = this.cart.find(item => item.id === comicId);
    if (item) {
      item.quantity = quantity;
      this.saveCart();
    }
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  getTotalItems() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCart() {
    return this.cart;
  }

  updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const totalItems = this.getTotalItems();
    
    badges.forEach(badge => {
      if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.style.display = 'flex';
      } else {
        badge.style.display = 'none';
      }
    });
  }

  showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background-color: var(--color-card);
      border: 1px solid var(--color-primary);
      color: var(--color-foreground);
      padding: 1rem 1.5rem;
      border-radius: var(--radius);
      box-shadow: var(--shadow-lg);
      z-index: 9999;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(toast);

    // Add animation keyframes if not already present
    if (!document.getElementById('toast-animations')) {
      const style = document.createElement('style');
      style.id = 'toast-animations';
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}

// Initialize cart
const cart = new ShoppingCart();
