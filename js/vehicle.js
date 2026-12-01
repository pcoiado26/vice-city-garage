const params = new URLSearchParams(location.search);
const vehicleId = params.get("id");
const root = document.querySelector("#vehicle-detail");

async function loadVehicle() {
  try {
    const response = await fetch("data/vehicles.json");
    if (!response.ok) throw new Error("Erro ao carregar dados");
    const vehicles = await response.json();
    const vehicle = vehicles.find(item => item.id === vehicleId);
    if (!vehicle) {
      root.innerHTML = `<div class="detail-not-found"><h1>VEÍCULO NÃO ENCONTRADO</h1><a class="hero-cta" href="index.html">VOLTAR À GARAGEM</a></div>`;
      return;
    }
    document.title = `${vehicle.name} — Vice City Garage`;
    const image = vehicle.images?.[0] || "assets/vehicles/placeholder.svg";
    const specs = Object.entries(vehicle.specs || {}).map(([label, value]) =>
      `<div class="spec-item"><span>${escapeHtml(label.toUpperCase())}</span><b>${escapeHtml(value)}</b></div>`
    ).join("");
    const mods = (vehicle.modifications || []).length
      ? vehicle.modifications.map(item => `<span>${escapeHtml(item)}</span>`).join("")
      : `<span>Nenhuma modificação cadastrada</span>`;
    root.innerHTML = `
      <div class="detail-top"><p class="eyebrow">04 — VEHICLE PROFILE</p><span class="status ${vehicle.status === "Adquirido" ? "" : "wanted"}">${escapeHtml(vehicle.status.toUpperCase())}</span></div>
      <h1 class="detail-title">${escapeHtml(vehicle.name)}</h1>
      <p class="detail-subtitle">${escapeHtml(vehicle.brand)} · ${escapeHtml(vehicle.reference)} · ${escapeHtml(vehicle.category)}</p>
      <div class="detail-hero"><img src="${escapeAttribute(image)}" alt="${escapeAttribute(vehicle.name)}" onerror="this.src='assets/vehicles/placeholder.svg'"></div>
      <div class="detail-content">
        <div>
          <section class="detail-section"><h2>OVERVIEW</h2><p>${escapeHtml(vehicle.description)}</p></section>
          <section class="detail-section"><h2>THE STORY</h2><p>${escapeHtml(vehicle.story || "História ainda não cadastrada.")}</p></section>
          <section class="detail-section"><h2>MODIFICATIONS</h2><div class="tag-list">${mods}</div></section>
        </div>
        <aside>
          <section class="detail-section"><h2>VEHICLE DETAILS</h2><div class="spec-list">${specs}</div></section>
          <section class="detail-section"><h2>COLLECTION</h2><div class="spec-list">
            <div class="spec-item"><span>RESPONSÁVEL</span><b>${escapeHtml(vehicle.owner)}</b></div>
            <div class="spec-item"><span>CATEGORIA</span><b>${escapeHtml(vehicle.category)}</b></div>
            <div class="spec-item"><span>FUNÇÃO</span><b>${escapeHtml(vehicle.role || "—")}</b></div>
            <div class="spec-item"><span>STATUS</span><b>${escapeHtml(vehicle.status)}</b></div>
          </div></section>
        </aside>
      </div>`;
  } catch (error) {
    root.innerHTML = `<p class="detail-not-found">Não foi possível carregar os dados do veículo.</p>`;
    console.error(error);
  }
}
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function escapeAttribute(value = "") { return escapeHtml(value); }
loadVehicle();
