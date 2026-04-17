export function botsSection() {
  return `
  <section class="section" id="bots">
    <div class="section-tag">Discord Bots</div>
    <div class="section-title">Automate everything.</div>
    <p class="section-desc">Custom bots built with discord.js. From moderation to whitelist management.</p>

    <div class="cards-grid">
      <article class="card" data-tags="bot" data-product="moderation-bot">
        <div class="card-media">
          <img src="https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=600&q=80" alt="Moderation" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-tags"><span class="tag">discord.js</span><span class="tag">Auto-mod</span></div>
          <h3>Moderation Bot</h3>
          <p>Full moderation suite: mute, ban, warn log, anti-spam, auto-roles, and embed announcements.</p>
          <div class="card-footer">
            <div class="price">$18<span>USD</span></div>
            <button class="btn-card" data-open-modal="moderation-bot">View →</button>
          </div>
        </div>
      </article>

      <article class="card" data-tags="bot" data-product="whitelist-bot">
        <div class="card-media">
          <span class="card-badge badge-new">New</span>
          <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80" alt="Whitelist" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-tags"><span class="tag">Whitelist</span><span class="tag">FiveM</span></div>
          <h3>Whitelist Bot</h3>
          <p>Auto whitelist system linked to your FiveM server. Forms, approval, and role management.</p>
          <div class="card-footer">
            <div class="price">$25<span>USD</span></div>
            <button class="btn-card" data-open-modal="whitelist-bot">View →</button>
          </div>
        </div>
      </article>

      <article class="card" data-tags="bot" data-product="server-stats-bot">
        <div class="card-media">
          <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80" alt="Stats" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-tags"><span class="tag">Stats</span><span class="tag">Dashboard</span></div>
          <h3>Server Stats Bot</h3>
          <p>Live player count, reports, leaderboards, and embeds. Full dashboard inside Discord.</p>
          <div class="card-footer">
            <div class="price">$20<span>USD</span></div>
            <button class="btn-card" data-open-modal="server-stats-bot">View →</button>
          </div>
        </div>
      </article>
    </div>
  </section>
  <div class="divider"></div>`;
}
