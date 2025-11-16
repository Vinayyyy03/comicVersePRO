// Main JavaScript file for ComicVerse Hub

// Mobile Menu Toggle
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.nav');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
}

// Format price to USD
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Create comic card HTML
function createComicCard(comic) {
  return `
    <a href="comic-detail.html?id=${comic.id}" class="comic-card">
      <div class="comic-cover">
        <img src="${comic.cover}" alt="${comic.title}" loading="lazy">
      </div>
      <div class="comic-info">
        <div class="comic-publisher">${comic.publisher}</div>
        <h3 class="comic-title">${comic.title}</h3>
        <div class="comic-genres">
          ${comic.genre.slice(0, 2).map(genre => `<span class="genre-badge">${genre}</span>`).join('')}
        </div>
        <div class="comic-footer">
          <span class="comic-price">${formatPrice(comic.price)}</span>
          <button class="btn btn-primary btn-sm" onclick="event.preventDefault(); cart.addItem(${JSON.stringify(comic).replace(/"/g, '&quot;')})">
            🛒 Add
          </button>
        </div>
      </div>
    </a>
  `;
}

// Render comics grid
function renderComicsGrid(comicsToRender, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (comicsToRender.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1;">
        <div class="empty-icon">📚</div>
        <h2>No comics found</h2>
        <p class="text-muted">Try adjusting your filters</p>
      </div>
    `;
    return;
  }

  container.innerHTML = comicsToRender.map(comic => createComicCard(comic)).join('');
}

// Get URL parameter
function getUrlParameter(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// Set URL parameter
function setUrlParameter(name, value) {
  const url = new URL(window.location);
  url.searchParams.set(name, value);
  window.history.pushState({}, '', url);
}

// Initialize page based on current page
function initPage() {
  initMobileMenu();
  
  const path = window.location.pathname;
  
  if (path.includes('index.html') || path.endsWith('/') || path.endsWith('/comicVerse')) {
    initHomePage();
  } else if (path.includes('browse.html')) {
    initBrowsePage();
  } else if (path.includes('comic-detail.html')) {
    initDetailPage();
  } else if (path.includes('cart.html')) {
    initCartPage();
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initPage);
