import { matchRecipesToInventory } from "./recipes.js";

const STORAGE_KEY = "pantry_git_pages_v1";

const ABBREVIATIONS = {
  org: "Organic",
  bnls: "Boneless",
  sknls: "Skinless",
  chkn: "Chicken",
  brst: "Breast",
  thgh: "Thighs",
  grnd: "Ground",
  bf: "Beef",
  mlk: "Milk",
  chz: "Cheese",
  ygt: "Yogurt",
  btr: "Butter",
  brd: "Bread",
  ban: "Bananas",
  apl: "Apples",
  veg: "Veggies",
  frz: "Frozen"
};

const NOISE_PATTERN =
  /\b(subtotal|total|tax|change|tender|cash|visa|mastercard|amex|discover|debit|credit|auth|approval|balance|cashier|thank you|welcome|receipt|store\s*#|tel|phone)\b/i;

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function getDefaultState() {
  return {
    shop: [
      { id: uid(), name: "Bananas", qty: 1, unit: "bag", location: "Pantry", isStaple: true }
    ],
    inventory: [
      { id: uid(), name: "Eggs", qty: 12, unit: "count", location: "Fridge", isStaple: true },
      { id: uid(), name: "Chicken Breast", qty: 2, unit: "lbs", location: "Fridge", isStaple: false },
      { id: uid(), name: "Rice", qty: 2, unit: "lbs", location: "Pantry", isStaple: true },
      { id: uid(), name: "Olive Oil", qty: 1, unit: "count", location: "Pantry", isStaple: true }
    ],
    staples: [
      { id: uid(), name: "Eggs", qty: 12, unit: "count", location: "Fridge" },
      { id: uid(), name: "Milk", qty: 1, unit: "count", location: "Fridge" },
      { id: uid(), name: "Coffee", qty: 1, unit: "bag", location: "Pantry" },
      { id: uid(), name: "Olive Oil", qty: 1, unit: "count", location: "Pantry" }
    ]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      shop: Array.isArray(parsed.shop) ? parsed.shop : [],
      inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
      staples: Array.isArray(parsed.staples) ? parsed.staples : []
    };
  } catch {
    return getDefaultState();
  }
}

let state = loadState();
let pendingReceiptItems = [];

function setStatus(label) {
  const el = document.getElementById("saveStatus");
  if (el) el.textContent = label;
}

function saveState(label = "Saved") {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  setStatus(label);
  renderAll();
}

function resetState() {
  state = getDefaultState();
  saveState("Reset & Saved");
}

function exportJsonBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pantry-inventory-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}

async function importJsonFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed.inventory)) throw new Error("Invalid format");
    state = {
      shop: Array.isArray(parsed.shop) ? parsed.shop : [],
      inventory: parsed.inventory,
      staples: Array.isArray(parsed.staples) ? parsed.staples : []
    };
    saveState("Imported");
  } catch {
    alert("Could not import that JSON backup file.");
  } finally {
    event.target.value = "";
  }
}

function switchTab(tab) {
  const titles = {
    shop: "Shopping List",
    inventory: "Inventory",
    staples: "Usual Staples",
    recipes: "Recipes"
  };
  document.getElementById("headerTitle").textContent = titles[tab];
  document.querySelectorAll("main > section").forEach((sec) => sec.classList.add("hidden"));
  document.getElementById(`tab-${tab}`).classList.remove("hidden");
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
  if (tab === "recipes") renderRecipes();
}

// --- SHOPPING LIST ---
function addShopItem(e) {
  e.preventDefault();
  const name = document.getElementById("shopName").value.trim();
  const qty = parseFloat(document.getElementById("shopQty").value) || 1;
  const unit = document.getElementById("shopUnit").value;
  const location = document.getElementById("shopLoc").value;
  if (!name) return;

  state.shop.push({ id: uid(), name, qty, unit, location, isStaple: false });
  e.target.reset();
  document.getElementById("shopQty").value = 1;
  saveState();
}

function buyShopItem(id) {
  const idx = state.shop.findIndex((i) => i.id === id);
  if (idx === -1) return;
  const [item] = state.shop.splice(idx, 1);

  const match = state.inventory.find(
    (inv) => inv.name.toLowerCase() === item.name.toLowerCase() && inv.location === item.location
  );
  if (match) {
    match.qty = Number((match.qty + item.qty).toFixed(2));
  } else {
    state.inventory.push({
      id: uid(),
      name: item.name,
      qty: item.qty,
      unit: item.unit,
      location: item.location,
      isStaple: Boolean(item.isStaple)
    });
  }
  saveState();
}

function deleteShopItem(id) {
  state.shop = state.shop.filter((i) => i.id !== id);
  saveState();
}

// --- INVENTORY ---
function addInventoryItem(e) {
  e.preventDefault();
  const name = document.getElementById("invName").value.trim();
  const qty = parseFloat(document.getElementById("invQty").value) || 1;
  const unit = document.getElementById("invUnit").value;
  const location = document.getElementById("invLoc").value;
  if (!name) return;

  state.inventory.push({ id: uid(), name, qty, unit, location, isStaple: false });
  e.target.reset();
  document.getElementById("invQty").value = 1;
  saveState();
}

function updateInventoryQty(id, value) {
  const item = state.inventory.find((i) => i.id === id);
  if (!item) return;
  const num = parseFloat(value);
  if (Number.isNaN(num) || num < 0) return;
  item.qty = num;
  saveState();
}

function useInventoryItem(id, restock = false) {
  const item = state.inventory.find((i) => i.id === id);
  if (!item) return;

  if (restock) {
    const existsOnShop = state.shop.some((s) => s.name.toLowerCase() === item.name.toLowerCase());
    if (!existsOnShop) {
      state.shop.push({
        id: uid(),
        name: item.name,
        qty: item.qty || 1,
        unit: item.unit,
        location: item.location,
        isStaple: Boolean(item.isStaple)
      });
    }
  }
  state.inventory = state.inventory.filter((i) => i.id !== id);
  saveState();
}

// --- STAPLES ---
function addStapleItem(e) {
  e.preventDefault();
  const name = document.getElementById("stapleName").value.trim();
  const qty = parseFloat(document.getElementById("stapleQty").value) || 1;
  const location = document.getElementById("stapleLoc").value;
  if (!name) return;

  state.staples.push({ id: uid(), name, qty, unit: "count", location });
  e.target.reset();
  document.getElementById("stapleQty").value = 1;
  saveState();
}

function pushStapleToShop(id) {
  const staple = state.staples.find((s) => s.id === id);
  if (!staple) return;

  const alreadyQueued = state.shop.some((s) => s.name.toLowerCase() === staple.name.toLowerCase());
  if (!alreadyQueued) {
    state.shop.push({
      id: uid(),
      name: staple.name,
      qty: staple.qty,
      unit: staple.unit,
      location: staple.location,
      isStaple: true
    });
  }
  saveState();
}

function deleteStaple(id) {
  state.staples = state.staples.filter((s) => s.id !== id);
  saveState();
}

// --- RECEIPT PARSING & OCR ---
function guessLocation(name) {
  const lower = name.toLowerCase();
  if (
    /\b(milk|egg|eggs|yogurt|cheese|butter|chicken|beef|pork|turkey|salmon|fish|spinach|lettuce|berries|berry|cream)\b/.test(
      lower
    )
  ) {
    return "Fridge";
  }
  if (/\b(frozen|ice cream|pizza|peas|corn|waffle|dumpling|fries)\b/.test(lower)) {
    return "Freezer";
  }
  return "Pantry";
}

function parseReceiptLines(rawText = "") {
  const lines = String(rawText).split(/\r?\n/);
  const items = [];

  for (const rawLine of lines) {
    const withoutPrice = rawLine
      .replace(/\$?\d+\.\d{2}\s*[A-Za-z]?$/g, "")
      .replace(/[^a-zA-Z0-9\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (
      withoutPrice.length < 3 ||
      NOISE_PATTERN.test(withoutPrice) ||
      !/[a-zA-Z]{2,}/.test(withoutPrice)
    ) {
      continue;
    }

    const name = withoutPrice
      .split(" ")
      .map((token) => {
        const mapped = ABBREVIATIONS[token.toLowerCase()];
        if (mapped) return mapped;
        if (/^\d+$/.test(token)) return token;
        return token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
      })
      .join(" ")
      .trim();

    if (name) {
      items.push({
        selected: true,
        name,
        qty: 1,
        unit: "count",
        location: guessLocation(name)
      });
    }
    if (items.length >= 30) break;
  }

  return items;
}

async function handleReceiptUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const statusEl = document.getElementById("ocrStatus");
  const rawBox = document.getElementById("rawOcrOutput");
  statusEl.textContent = "Scanning receipt image...";

  try {
    const { data } = await window.Tesseract.recognize(file, "eng");
    const text = data.text || "";
    rawBox.textContent = text;
    pendingReceiptItems = parseReceiptLines(text);
    statusEl.textContent = "Review detected items below:";
    renderReceiptReview();
  } catch {
    statusEl.textContent = "Could not read receipt image. Try clearer lighting.";
  } finally {
    event.target.value = "";
  }
}

function renderReceiptReview() {
  const container = document.getElementById("parsedReceiptList");
  document.getElementById("receiptReview").classList.remove("hidden");

  if (!pendingReceiptItems.length) {
    container.innerHTML = `<div class="item-meta">No grocery lines detected automatically.</div>`;
    return;
  }

  container.innerHTML = pendingReceiptItems
    .map(
      (item, idx) => `
      <div class="item-row">
        <input type="checkbox" ${item.selected !== false ? "checked" : ""} data-receipt-check="${idx}" style="flex:0; width:18px; height:18px;" />
        <input value="${escapeHtml(item.name || "")}" data-receipt-name="${idx}" />
        <input type="number" step="0.1" value="${item.qty || 1}" style="max-width:66px" data-receipt-qty="${idx}" />
        <select style="max-width:96px" data-receipt-loc="${idx}">
          <option value="Fridge" ${item.location === "Fridge" ? "selected" : ""}>Fridge</option>
          <option value="Freezer" ${item.location === "Freezer" ? "selected" : ""}>Freezer</option>
          <option value="Pantry" ${item.location === "Pantry" ? "selected" : ""}>Pantry</option>
        </select>
      </div>
    `
    )
    .join("");
}

function confirmReceiptItems() {
  pendingReceiptItems
    .filter((i) => i.selected !== false && String(i.name || "").trim())
    .forEach((item) => {
      const name = item.name.trim();
      const location = item.location || "Pantry";
      const qty = parseFloat(item.qty) || 1;
      const existing = state.inventory.find(
        (inv) => inv.name.toLowerCase() === name.toLowerCase() && inv.location === location
      );
      if (existing) {
        existing.qty = Number((existing.qty + qty).toFixed(2));
      } else {
        state.inventory.push({
          id: uid(),
          name,
          qty,
          unit: item.unit || "count",
          location,
          isStaple: false
        });
      }
    });
  clearReceiptReview();
  saveState("Receipt Saved");
}

function clearReceiptReview() {
  pendingReceiptItems = [];
  document.getElementById("receiptReview").classList.add("hidden");
  document.getElementById("ocrStatus").textContent = "";
}

// --- RECIPES ---
function renderRecipes() {
  const container = document.getElementById("recipesContainer");
  const summary = document.getElementById("recipeSummary");

  if (!state.inventory.length) {
    summary.textContent = "Add items to Inventory to see matching recipes";
    container.innerHTML = `<div class="card item-meta">No inventory items available yet.</div>`;
    return;
  }

  summary.textContent = `Checking ${state.inventory.length} saved inventory item(s)`;
  const recipes = matchRecipesToInventory(state.inventory);

  container.innerHTML = recipes
    .map((r) => {
      const missing = r.missingIngredients || [];
      const missingButtons = missing
        .map(
          (m) =>
            `<button class="secondary small" data-add-missing="${escapeHtml(m)}">+ ${escapeHtml(m)} to Shop</button>`
        )
        .join(" ");

      return `
        <div class="card recipe-card">
          <div class="row" style="justify-content:space-between;">
            <h3>${escapeHtml(r.title)}</h3>
            <span class="badge">${r.canMakeNow ? "Ready to make" : `Missing ${missing.length}`}</span>
          </div>
          <div class="item-meta">Have: ${(r.usedIngredients || []).join(", ") || "None matched"}</div>
          <p style="margin:8px 0; font-size:0.92rem;">${escapeHtml(r.instructions || "")}</p>
          ${missingButtons ? `<div class="row" style="margin-top:8px;">${missingButtons}</div>` : ""}
        </div>
      `;
    })
    .join("");
}

function addMissingToShop(name) {
  const clean = String(name).trim();
  if (!clean) return;
  if (!state.shop.some((s) => s.name.toLowerCase() === clean.toLowerCase())) {
    state.shop.push({ id: uid(), name: clean, qty: 1, unit: "count", location: "Pantry", isStaple: false });
    saveState();
  }
}

// --- RENDERING ---
function renderAll() {
  renderShop();
  renderInventory();
  renderStaples();
  if (!document.getElementById("receiptReview").classList.contains("hidden")) {
    renderReceiptReview();
  }
}

function renderShop() {
  const el = document.getElementById("shopListContainer");
  if (!state.shop.length) {
    el.innerHTML = `<div class="item-meta">Shopping list is empty. Add items above or tap Need It in Staples.</div>`;
    return;
  }
  el.innerHTML = state.shop
    .map(
      (item) => `
      <div class="item-row">
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          ${item.isStaple ? `<span class="badge">Staple</span>` : ""}
          <div class="item-meta">${item.qty} ${escapeHtml(item.unit)} • ${escapeHtml(item.location)}</div>
        </div>
        <div class="row">
          <button class="success small" data-buy-shop="${item.id}">Bought</button>
          <button class="ghost small" data-del-shop="${item.id}">Remove</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderInventory() {
  const el = document.getElementById("inventoryContainer");
  const locations = ["Fridge", "Freezer", "Pantry"];

  const html = locations
    .map((loc) => {
      const items = state.inventory.filter((i) => i.location === loc);
      if (!items.length) return "";
      return `
        <div class="section-title">${loc}</div>
        <div class="card">
          ${items
            .map(
              (item) => `
              <div class="item-row">
                <div>
                  <strong>${escapeHtml(item.name)}</strong>
                  <div class="item-meta">${escapeHtml(item.unit)}</div>
                </div>
                <div class="row" style="gap:6px;">
                  <input type="number" step="0.1" value="${item.qty}" style="max-width:72px; padding:6px 8px;" data-inv-qty="${item.id}" />
                  <button class="secondary small" data-inv-restock="${item.id}">Restock</button>
                  <button class="ghost small" data-inv-used="${item.id}">Used</button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    })
    .join("");

  el.innerHTML =
    html || `<div class="card item-meta">Inventory is empty. Mark items as Bought in Shop or scan a receipt.</div>`;
}

function renderStaples() {
  const el = document.getElementById("staplesContainer");
  if (!state.staples.length) {
    el.innerHTML = `<div class="item-meta">No staples saved yet. Add your usual items above.</div>`;
    return;
  }
  el.innerHTML = state.staples
    .map((item) => {
      const onShop = state.shop.some((s) => s.name.toLowerCase() === item.name.toLowerCase());
      return `
        <div class="item-row">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <div class="item-meta">${item.qty} ${escapeHtml(item.unit)} • ${escapeHtml(item.location)}</div>
          </div>
          <div class="row">
            ${
              onShop
                ? `<span class="badge">On Shop List</span>`
                : `<button class="small" data-staple-need="${item.id}">Need It</button>`
            }
            <button class="ghost small" data-staple-del="${item.id}">Delete</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

// --- EVENT WIRING ---
document.getElementById("shopForm").addEventListener("submit", addShopItem);
document.getElementById("invForm").addEventListener("submit", addInventoryItem);
document.getElementById("stapleForm").addEventListener("submit", addStapleItem);
document.getElementById("receiptInput").addEventListener("change", handleReceiptUpload);
document.getElementById("confirmReceiptBtn").addEventListener("click", confirmReceiptItems);
document.getElementById("dismissReceiptBtn").addEventListener("click", clearReceiptReview);
document.getElementById("saveNowBtn").addEventListener("click", () => saveState("Saved"));
document.getElementById("exportJsonBtn").addEventListener("click", exportJsonBackup);
document.getElementById("importJsonInput").addEventListener("change", importJsonFile);
document.getElementById("resetBtn").addEventListener("click", resetState);
document.getElementById("refreshRecipesBtn").addEventListener("click", renderRecipes);

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset.buyShop) buyShopItem(t.dataset.buyShop);
  if (t.dataset.delShop) deleteShopItem(t.dataset.delShop);
  if (t.dataset.invRestock) useInventoryItem(t.dataset.invRestock, true);
  if (t.dataset.invUsed) useInventoryItem(t.dataset.invUsed, false);
  if (t.dataset.stapleNeed) pushStapleToShop(t.dataset.stapleNeed);
  if (t.dataset.stapleDel) deleteStaple(t.dataset.stapleDel);
  if (t.dataset.addMissing) addMissingToShop(t.dataset.addMissing);
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.invQty) updateInventoryQty(t.dataset.invQty, t.value);
  if (t.dataset.receiptCheck !== undefined) {
    pendingReceiptItems[Number(t.dataset.receiptCheck)].selected = t.checked;
  }
  if (t.dataset.receiptName !== undefined) {
    pendingReceiptItems[Number(t.dataset.receiptName)].name = t.value;
  }
  if (t.dataset.receiptQty !== undefined) {
    pendingReceiptItems[Number(t.dataset.receiptQty)].qty = parseFloat(t.value) || 1;
  }
  if (t.dataset.receiptLoc !== undefined) {
    pendingReceiptItems[Number(t.dataset.receiptLoc)].location = t.value;
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

setStatus("Saved");
renderAll();