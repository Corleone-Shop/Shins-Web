import { navbar } from './components/navbar.js';
import { hero } from './components/hero.js';
import { stats } from './components/stats.js';
import { marquee } from './components/marquee.js';
import { scriptsSection } from './components/scripts-section.js';
import { botsSection } from './components/bots-section.js';
import { featuresSection } from './components/features-section.js';
import { reviewsSection } from './components/reviews-section.js';
import { ctaSection } from './components/cta-section.js';
import { footer } from './components/footer.js';

const products = {
  'c-pausemenu': {
    title: 'C-PauseMenu',
    price: '$15 USD',
    type: 'FiveM Script',
    compatibility: ['ESX', 'QBCore', 'Standalone'],
    description: 'Modern pause menu replacement with premium UI, smooth motion, player card and server integration.',
    features: ['Glassmorphism UI', 'Smooth transitions', 'Player profile block', 'Server shortcuts', 'Framework ready'],
    demo: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  'drug-system': {
    title: 'Drug System',
    price: '$22 USD',
    type: 'FiveM Script',
    compatibility: ['ESX', 'QBCore'],
    description: 'Complete drug economy system with process flow, planting, harvest and sell loops.',
    features: ['Labs and routes', 'Animated actions', 'Expandable config', 'Economy-ready', 'Optimized events'],
    demo: '#scripts'
  },
  's-hud': {
    title: 'S-HUD',
    price: '$10 USD',
    type: 'FiveM Script',
    compatibility: ['Standalone'],
    description: 'Minimal HUD with clean layout and smooth Apple-like motion.',
    features: ['Animated bars', 'Minimal layout', 'Responsive design', 'Low performance impact', 'Easy integration'],
    demo: '#scripts'
  },
  'heist-bank-system': {
    title: 'Heist Bank System',
    price: '$35 USD',
    type: 'FiveM Script',
    compatibility: ['ESX'],
    description: 'Bank robbery flow with staged gameplay, police pressure and loot interactions.',
    features: ['Multi-stage heist', 'Police lockdown', 'Thermite flow', 'Loot screen UI', 'RP/PvP friendly'],
    demo: '#scripts'
  },
  's-phone': {
    title: 'S-Phone',
    price: '$28 USD',
    type: 'FiveM Script',
    compatibility: ['QBCore', 'Standalone'],
    description: 'Modern in-game phone with custom app system and premium frontend feel.',
    features: ['Custom apps', 'Messages and contacts', 'Camera-ready layout', 'React frontend concept', 'Modern UI'],
    demo: '#scripts'
  },
  'moderation-bot': {
    title: 'Moderation Bot',
    price: '$18 USD',
    type: 'Discord Bot',
    compatibility: ['discord.js'],
    description: 'Automation for bans, mutes, warns, anti-spam and moderator workflows.',
    features: ['Auto moderation', 'Warn system', 'Logs', 'Role automation', 'Embeds and alerts'],
    demo: '#bots'
  },
  'whitelist-bot': {
    title: 'Whitelist Bot',
    price: '$25 USD',
    type: 'Discord Bot',
    compatibility: ['Discord', 'FiveM'],
    description: 'Whitelist approval flow connected to your server community.',
    features: ['Forms and review', 'Role sync', 'Approval flow', 'Community onboarding', 'Server linked'],
    demo: '#bots'
  },
  'server-stats-bot': {
    title: 'Server Stats Bot',
    price: '$20 USD',
    type: 'Discord Bot',
    compatibility: ['Discord Dashboard'],
    description: 'Stats, reports, live counters and leaderboard style reporting inside Discord.',
    features: ['Live player counts', 'Dashboard embeds', 'Reports', 'Leaderboards', 'Community metrics'],
    demo: '#bots'
  }
};

const app = document.getElementById('app');

app.innerHTML = `
  ${navbar()}
  ${hero()}
  ${stats()}
  ${marquee()}
  ${scriptsSection()}
  ${botsSection()}
  ${featuresSection()}
  ${reviewsSection()}
  ${ctaSection()}
  ${footer()}

  <div class="modal-backdrop" id="productModal" aria-hidden="true">
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <button class="modal-close" id="modalClose" aria-label="Close">✕</button>
      <div class="modal-eyebrow" id="modalType"></div>
      <h3 class="modal-title" id="modalTitle"></h3>
      <div class="modal-price" id="modalPrice"></div>
      <p class="modal-text" id="modalDescription"></p>
      <div class="modal-tags" id="modalTags"></div>
      <div class="modal-features">
        <h4>Highlights</h4>
        <ul id="modalFeatures"></ul>
      </div>
      <div class="modal-actions">
        <button class="btn-hero btn-hero-primary" data-scroll-target="scripts">Browse More</button>
        <a class="btn-hero btn-hero-secondary modal-link" id="modalDemoLink" href="#" target="_blank" rel="noopener">Open Demo ↗</a>
      </div>
    </div>
  </div>
`;

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .stat, .bento-cell, .testi').forEach(el => observer.observe(el));

document.querySelectorAll('.card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 60}ms`;
});

function scrollToTarget(id) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  nav.style.background = window.scrollY > 20
    ? 'rgba(0,0,0,0.88)'
    : 'rgba(0,0,0,0.72)';
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = 'inicio';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const tag = tab.dataset.filter;
    document.querySelectorAll('#scripts-grid .card').forEach(card => {
      const tags = card.dataset.tags || '';
      const show = tag === 'all' || tags.includes(tag);
      card.classList.toggle('is-hidden', !show);
    });
  });
});

const modal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalType = document.getElementById('modalType');
const modalPrice = document.getElementById('modalPrice');
const modalDescription = document.getElementById('modalDescription');
const modalTags = document.getElementById('modalTags');
const modalFeatures = document.getElementById('modalFeatures');
const modalDemoLink = document.getElementById('modalDemoLink');

function openProductModal(key) {
  const item = products[key];
  if (!item) return;

  modalTitle.textContent = item.title;
  modalType.textContent = item.type;
  modalPrice.textContent = item.price;
  modalDescription.textContent = item.description;
  modalTags.innerHTML = item.compatibility.map(tag => `<span class="tag">${tag}</span>`).join('');
  modalFeatures.innerHTML = item.features.map(feature => `<li>${feature}</li>`).join('');
  modalDemoLink.href = item.demo;
  modalDemoLink.textContent = item.demo.startsWith('http') ? 'Open Demo ↗' : 'Go to Section ↗';

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

document.addEventListener('click', (event) => {
  const scrollButton = event.target.closest('[data-scroll-target]');
  if (scrollButton) {
    scrollToTarget(scrollButton.dataset.scrollTarget);
    const navLinksEl = document.getElementById('navLinks');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    navLinksEl?.classList.remove('open');
    mobileBtn?.setAttribute('aria-expanded', 'false');
  }

  const openButton = event.target.closest('[data-open-modal]');
  if (openButton) {
    event.preventDefault();
    openProductModal(openButton.dataset.openModal);
    return;
  }

  const card = event.target.closest('.card[data-product]');
  if (card && !event.target.closest('iframe, a, button')) {
    openProductModal(card.dataset.product);
  }
});

modalDemoLink.addEventListener('click', (event) => {
  const href = modalDemoLink.getAttribute('href');
  if (href && href.startsWith('#')) {
    event.preventDefault();
    closeModal();
    scrollToTarget(href.replace('#', ''));
  }
});

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinksContainer = document.getElementById('navLinks');

if (mobileMenuBtn && navLinksContainer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}
