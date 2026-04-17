export function scriptsSection() {
  return `
  <section class="section" id="scripts">
    <div class="section-tag">Scripts FiveM</div>
    <div class="section-title">Built to perform.</div>
    <p class="section-desc">Every script is crafted with clean Lua, smooth animations, and full server optimization.</p>

    <div class="tabs">
      <button class="tab active" data-filter="all">All</button>
      <button class="tab" data-filter="esx">ESX</button>
      <button class="tab" data-filter="qb">QBCore</button>
      <button class="tab" data-filter="standalone">Standalone</button>
    </div>

    <div class="cards-grid" id="scripts-grid">
      <article class="card card-featured" data-tags="esx qb standalone" data-product="c-pausemenu">
        <div class="card-media">
          <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="C-PauseMenu Demo" allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;justify-content:center;padding:40px;">
          <span class="card-badge badge-new">New</span>
          <div class="card-tags" style="margin-top:16px;">
            <span class="tag tag-esx">ESX</span>
            <span class="tag tag-qb">QBCore</span>
            <span class="tag tag-standalone">Standalone</span>
          </div>
          <h3 style="font-size:28px;margin-top:8px;">C-PauseMenu</h3>
          <p style="font-size:16px;">A fully redesigned pause menu with smooth parallax, glassmorphism UI, custom player card, and server-side integration. Replaces the default GTA menu entirely.</p>
          <div class="card-footer">
            <div class="price">$15<span>USD</span></div>
            <button class="btn-card" data-open-modal="c-pausemenu">View Script →</button>
          </div>
        </div>
      </article>

      <article class="card" data-tags="esx qb" data-product="drug-system">
        <div class="card-media">
          <span class="card-badge badge-hot">Hot</span>
          <img src="https://images.unsplash.com/photo-1614850715649-1d0106293bd1?w=600&q=80" alt="Drug System" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-tags">
            <span class="tag tag-esx">ESX</span>
            <span class="tag tag-qb">QBCore</span>
          </div>
          <h3>Drug System</h3>
          <p>Complete drug economy with labs, meth, weed, coke — animated planting, harvesting, and dealing UI.</p>
          <div class="card-footer">
            <div class="price">$22<span>USD</span></div>
            <button class="btn-card" data-open-modal="drug-system">View →</button>
          </div>
        </div>
      </article>

      <article class="card" data-tags="standalone" data-product="s-hud">
        <div class="card-media">
          <span class="card-badge badge-sale">Sale</span>
          <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&q=80" alt="HUD" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-tags">
            <span class="tag tag-standalone">Standalone</span>
          </div>
          <h3>S-HUD</h3>
          <p>Minimalist animated HUD with health, armor, hunger and thirst bars. Apple-inspired transitions.</p>
          <div class="card-footer">
            <div class="price">$10<span>USD</span></div>
            <button class="btn-card" data-open-modal="s-hud">View →</button>
          </div>
        </div>
      </article>

      <article class="card" data-tags="esx" data-product="heist-bank-system">
        <div class="card-media">
          <img src="https://images.unsplash.com/photo-1580894906475-403276a3b138?w=600&q=80" alt="Bank" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-tags">
            <span class="tag tag-esx">ESX</span>
          </div>
          <h3>Heist Bank System</h3>
          <p>Multi-stage bank heist with thermite, thermal drill, police lockdown, and loot screen UI.</p>
          <div class="card-footer">
            <div class="price">$35<span>USD</span></div>
            <button class="btn-card" data-open-modal="heist-bank-system">View →</button>
          </div>
        </div>
      </article>

      <article class="card" data-tags="qb standalone" data-product="s-phone">
        <div class="card-media">
          <span class="card-badge badge-new">New</span>
          <img src="https://images.unsplash.com/photo-1601225998165-a77614f7c851?w=600&q=80" alt="Phone" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-tags">
            <span class="tag tag-qb">QBCore</span>
            <span class="tag tag-standalone">Standalone</span>
          </div>
          <h3>S-Phone</h3>
          <p>Modern phone UI with contacts, messages, camera, and app system — fully custom React frontend.</p>
          <div class="card-footer">
            <div class="price">$28<span>USD</span></div>
            <button class="btn-card" data-open-modal="s-phone">View →</button>
          </div>
        </div>
      </article>
    </div>
  </section>
  <div class="divider"></div>`;
}
