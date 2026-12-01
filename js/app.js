const DATA_URL = "data/vehicles.json";
let allVehicles = [];
let activeFilter = "Todos";

const grid = document.querySelector("#vehicle-grid");
const filtersEl = document.querySelector("#filters");
const searchEl = document.querySelector("#search");
const emptyEl = document.querySelector("#empty-state");

async function loadVehicles() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error("Não foi possível carregar vehicles.json");
    allVehicles = await response.json();
    updateStats();
    buildFilters();
    renderVehicles();
  } catch (error) {
    grid.innerHTML = `<p class="loading">ERRO AO CARREGAR A GARAGEM. CONFIRA O ARQUIVO DATA/VEHICLES.JSON.</p>`;
    console.error(error);
  }
}

function updateStats() {
  document.querySelector("#total-count").textContent = String(allVehicles.length).padStart(2, "0");
  document.querySelector("#owned-count").textContent = String(allVehicles.filter(v => v.status === "Adquirido").length).padStart(2, "0");
  document.querySelector("#category-count").textContent = String(new Set(allVehicles.map(v => v.category)).size).padStart(2, "0");
}

function buildFilters() {
  const categories = ["Todos", ...new Set(allVehicles.map(v => v.category))];
  filtersEl.innerHTML = categories.map(category =>
    `<button class="filter ${category === activeFilter ? "active" : ""}" data-filter="${escapeHtml(category)}">${escapeHtml(category.toUpperCase())}</button>`
  ).join("");
  filtersEl.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      buildFilters();
      renderVehicles();
    });
  });
}

function renderVehicles() {
  const term = searchEl.value.trim().toLocaleLowerCase("pt-BR");
  const filtered = allVehicles.filter(vehicle => {
    const matchesCategory = activeFilter === "Todos" || vehicle.category === activeFilter;
    const haystack = [vehicle.name, vehicle.brand, vehicle.reference, vehicle.owner, vehicle.description].join(" ").toLocaleLowerCase("pt-BR");
    return matchesCategory && haystack.includes(term);
  });
  grid.innerHTML = filtered.map((vehicle, index) => {
    const image = vehicle.images && vehicle.images.length ? vehicle.images[0] : "";
    const wanted = vehicle.status !== "Adquirido";
    return `<a class="vehicle-card" href="vehicle.html?id=${encodeURIComponent(vehicle.id)}">
      <div class="vehicle-photo"><img src="${escapeAttribute(image)}" alt="${escapeAttribute(vehicle.name)}" loading="lazy" onerror="this.src='assets/vehicles/placeholder.svg'">
        <span class="photo-index">VCG / ${String(index + 1).padStart(2, "0")}</span>
        <span class="status ${wanted ? "wanted" : ""}">${escapeHtml(vehicle.status.toUpperCase())}</span>
      </div>
      <div class="vehicle-info">
        <div class="vehicle-meta"><span>${escapeHtml(vehicle.category)}</span><span>${escapeHtml(vehicle.owner)}</span></div>
        <h3>${escapeHtml(vehicle.name)}</h3>
        <p>${escapeHtml(vehicle.description)}</p>
        <div class="vehicle-bottom"><span>${escapeHtml(vehicle.role || "VEÍCULO")}</span><b>↗</b></div>
      </div>
    </a>`;
  }).join("");
  emptyEl.hidden = filtered.length > 0;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function escapeAttribute(value = "") { return escapeHtml(value); }

searchEl.addEventListener("input", renderVehicles);
loadVehicles();
