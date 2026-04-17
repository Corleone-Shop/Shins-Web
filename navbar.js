export function navbar() {
  return `
  <nav id="navbar">
    <div class="nav-logo">Shin Scripts</div>

    <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open menu" aria-expanded="false">☰</button>

    <ul class="nav-links" id="navLinks">
      <li><a href="#inicio" class="active">Inicio</a></li>
      <li><a href="#scripts">Scripts</a></li>
      <li><a href="#bots">Discord Bots</a></li>
      <li><a href="#features">Features</a></li>
      <li><a href="#reviews">Reviews</a></li>
    </ul>
    <div class="nav-cta">
      <button class="btn-ghost" data-scroll-target="reviews">Reviews</button>
      <button class="btn-primary" data-scroll-target="scripts">Get Scripts</button>
    </div>
  </nav>`;
}
