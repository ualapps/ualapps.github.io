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
    const cardStart = `<article class="app-card">`;
  ? `<a class="app-card" href="galex.html">`
  : `<article class="app-card">`;
const cardEnd = `</article>`;
    return `${cardStart}
      <div class="card-top">${app.image
  ? `<img class="app-icon-image" src="${escapeAttr(app.image)}" alt="${escapeAttr(app.name)} simgesi">`
  : `<div class="app-icon-small ${escapeAttr(app.color)}">${escapeHtml(app.icon)}</div>`}<span class="status ${available ? "status-live" : ""}"><i></i>${status}</span></div>
      <div class="app-category">${escapeHtml(app.category)}</div>
      <h3>${app.id === "galex" ? `<a href="galex.html" style="color: inherit; text-decoration: none;">${escapeHtml(app.name)}</a>` : escapeHtml(app.name)}</h3>
      <p>${escapeHtml(app.description)}</p>
      <div class="card-bottom"><span class="version">${escapeHtml(app.version)}</span>${action}</div>
   ${cardEnd}`;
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
renderApps();
