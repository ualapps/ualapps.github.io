const grid = document.getElementById("app-grid");
const filters = document.querySelectorAll(".filter");
const apps = window.UAL_APPS || [];

function renderApps(filter = "all") {
  const visible = apps.filter(app => filter === "all" || app.status === filter);
  document.getElementById("app-count").textContent = `${String(visible.length).padStart(2, "0")} PROJE`;
  grid.innerHTML = visible.map(app => {
    const available = app.status === "available" && app.downloadUrl;
    const status = available ? "İndirilebilir" : "Geliştiriliyor";
    const action = available
      ? `<a class="download-link" href="${escapeAttr(app.downloadUrl)}" target="_blank" rel="noopener">APK indir <span>↓</span></a>`
      : `<span class="disabled-link">Henüz yayında değil</span>`;
    return `<article class="app-card" data-detail="${escapeAttr(detailUrl(app))}">
  <div class="card-top">${app.image
    ? `<img class="app-icon-image" src="${escapeAttr(app.image)}" alt="${escapeAttr(app.name)} simgesi">`
    : `<div class="app-icon-small ${escapeAttr(app.color)}">${escapeHtml(app.icon)}</div>`}<span class="status ${available ? "status-live" : ""}"><i></i>${status}</span></div>
  <div class="app-category">${escapeHtml(app.category)}</div>
  <h3><a class="card-detail-link" href="${escapeAttr(detailUrl(app))}" style="color: inherit; text-decoration: none;">${escapeHtml(app.name)}</a></h3>
  <p>${escapeHtml(app.description)}</p>
  <div class="card-bottom">
  <span class="version">${escapeHtml(app.version)}</span>
  <span class="update-date">Güncelleme: ${escapeHtml(app.updateDate)}</span>
  ${action}
</div>
</article>`;
  }).join("");
  if (!visible.length) grid.innerHTML = `<p class="empty-state">Bu kategoride henüz uygulama bulunmuyor.</p>`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function escapeAttr(value) { return escapeHtml(value); }
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.toggle("active", item === button));
  renderApps(button.dataset.filter);
}));
document.getElementById("year").textContent = new Date().getFullYear();
const selectedId = new URLSearchParams(window.location.search).get("app");
const selectedApp = apps.find(app => app.id === selectedId);
if (selectedApp && selectedApp.id !== "galex") {
  renderDetail(selectedApp);
} else {
  grid.addEventListener("click", event => {
    if (event.target.closest("a, button")) return;
    const card = event.target.closest("[data-detail]");
    if (card) window.location.href = card.dataset.detail;
  });
  renderApps();
}

function detailUrl(app) { return app.id === 'galex' ? 'galex.html' : 'index.html?app=' + encodeURIComponent(app.id); }
function renderDetail(app) {
  const galleries = {
    kartlarim: ['kartlarim', 9],
    portfoyum: ['portfoyum', 7],
    yazboz: ['skor-yazboz', 8],
    'personel-takip': ['personel-takip', 8],
    notdefteri: ['notdefteri', 12]
  };
  const gallery = galleries[app.id];
  const images = gallery ? Array.from({length: gallery[1]}, (_, i) => `assets/screenshots/${gallery[0]}/${String(i + 1).padStart(2, '0')}.jpg`) : [];
  document.title = `${app.name} | UAL-Apps`;
  document.body.className = 'detail-mode';
  const style = document.createElement('style');
  style.textContent = `
    body.detail-mode{margin:0;min-height:100vh;display:block;background:#11111b;color:#f5f3ff;font-family:Arial,sans-serif}
    .detail-page{box-sizing:border-box;max-width:1000px;margin:auto;padding:32px 20px 60px}
    .detail-page *{box-sizing:border-box}
    .detail-back{display:inline-block;color:#c4b5fd;margin-bottom:28px;text-decoration:none}
    .detail-intro{padding:28px;border:1px solid #39354e;border-radius:24px;background:#1a192b}
    .detail-logo{width:76px;height:76px;object-fit:contain;border-radius:16px;background:#fff}
    .detail-page h1{font-size:clamp(2rem,6vw,3.5rem);margin:16px 0 8px;color:#fff}
    .detail-category{color:#a78bfa;font-weight:bold}.detail-description{color:#d4d1e2;line-height:1.7;font-size:1.05rem}
    .detail-meta{display:flex;align-items:center;gap:16px;flex-wrap:wrap;color:#c4b5fd}
    .detail-download{background:#a78bfa;color:#171124;border-radius:10px;padding:10px 16px;text-decoration:none;font-weight:bold}
    .detail-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:14px}
    .detail-shot{display:block;border:1px solid #39354e;border-radius:14px;overflow:hidden;background:#201e30;cursor:zoom-in}
    .detail-shot img{display:block;width:100%;height:240px;object-fit:contain}
    .detail-dialog{max-width:94vw;max-height:94vh;background:#171522;color:#fff;border:1px solid #51486a;border-radius:16px;padding:12px}
    .detail-dialog::backdrop{background:rgba(0,0,0,.8)}.detail-dialog img{display:block;max-width:85vw;max-height:76vh;object-fit:contain;margin:auto}
    .detail-controls{display:flex;gap:12px;justify-content:center;align-items:center;margin-top:10px}
    .detail-controls button{background:#302b45;color:white;border:0;border-radius:8px;padding:9px 12px;cursor:pointer}
    @media(max-width:520px){.detail-page{padding:20px 14px 40px}.detail-intro{padding:20px}.detail-shot img{height:200px}}
  `;
  document.head.appendChild(style);
  document.body.innerHTML = `<main class="detail-page">
    <a class="detail-back" href="index.html">← Ana sayfaya dön</a>
    <section class="detail-intro">
      ${app.image ? `<img class="detail-logo" src="${escapeAttr(app.image)}" alt="${escapeAttr(app.name)} logosu">` : ''}
      <h1>${escapeHtml(app.name)}</h1><div class="detail-category">${escapeHtml(app.category)}</div>
      <p class="detail-description">${escapeHtml(app.description)}</p>
      <div class="detail-meta"><span>${escapeHtml(app.version)}</span><span>Güncelleme: ${escapeHtml(app.updateDate)}</span>
      ${app.status === 'available' && app.downloadUrl ? `<a class="detail-download" href="${escapeAttr(app.downloadUrl)}">APK indir ↓</a>` : ''}</div>
    </section>
    ${images.length ? `<section><h2>Ekran görüntüleri</h2><div class="detail-gallery">${images.map((src, i) => `<a class="detail-shot" href="${escapeAttr(src)}" data-shot="${i}"><img loading="lazy" src="${escapeAttr(src)}" alt="${escapeAttr(app.name)} ekran görüntüsü ${i + 1}"></a>`).join('')}</div></section>` : ''}
    <dialog class="detail-dialog"><img alt=""><div class="detail-controls"><button type="button" data-prev>← Önceki</button><span data-count></span><button type="button" data-next>Sonraki →</button><button type="button" data-close>Kapat</button></div></dialog>
  </main>`;
  const dialog = document.querySelector('.detail-dialog');
  let current = 0;
  function showImage(index) {
    current = (index + images.length) % images.length;
    const image = dialog.querySelector('img');
    image.src = images[current];
    image.alt = `${app.name} ekran görüntüsü ${current + 1}`;
    dialog.querySelector('[data-count]').textContent = `${current + 1} / ${images.length}`;
  }
  document.querySelectorAll('[data-shot]').forEach(link => link.addEventListener('click', event => {
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault(); showImage(Number(link.dataset.shot)); dialog.showModal();
  }));
  dialog.querySelector('[data-prev]').addEventListener('click', () => showImage(current - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => showImage(current + 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showImage(current - 1);
    if (event.key === 'ArrowRight') showImage(current + 1);
  });
}
