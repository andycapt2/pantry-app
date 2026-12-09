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
let expandedRecipeIds = new Set();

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

  queueItemOnShop({ name, qty, unit, location, isStaple: false });
  e.target.reset();
  document.getElementById("shopQty").value = 1;
  saveState();
}

function queueItemOnShop({ name, qty = 1, unit = "count", location = "Pantry", isStaple = false }) {
  const cleanName = String(name).trim();
  if (!cleanName) return false;
  const exists = state.shop.some((s) => s.name.toLowerCase() === cleanName.toLowerCase());
  if (exists) return false;

  state.shop.push({
    id: uid(),
    name: cleanName,
    qty: Number(qty) || 1,
    unit: unit || "count",
    location: location || "Pantry",
    isStaple: Boolean(isStaple)
  });
  return true;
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
    queueItemOnShop({
      name: item.name,
      qty: item.qty || 1,
      unit: item.unit,
      location: item.location,
      isStaple: Boolean(item.isStaple)
    });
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

  queueItemOnShop({
    name: staple.name,
    qty: staple.qty,
    unit: staple.unit,
    location: staple.location,
    isStaple: true
  });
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

// --- INTERACTIVE RECIPES ---
function toggleRecipeCard(recipeId) {
  if (expandedRecipeIds.has(recipeId)) {
    expandedRecipeIds.delete(recipeId);
  } else {
    expandedRecipeIds.add(recipeId);
  }
  renderRecipes();
}

function addRecipeIngredientsToShop(recipeId, mode = "missing") {
  const recipes = matchRecipesToInventory(state.inventory);
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) return;

  const targets =
    mode === "all"
      ? recipe.items
      : recipe.items.filter((item) => !item.inStock);

  let addedCount = 0;
  for (const item of targets) {
    if (
      queueItemOnShop({
        name: item.name,
        qty: item.qty,
        unit: item.unit,
        location: item.location,
        isStaple: false
      })
    ) {
      addedCount++;
    }
  }

  saveState(addedCount > 0 ? `Added ${addedCount} to Shop` : "Already on Shop");
}

function addSingleRecipeIngredient(recipeId, itemIndex) {
  const recipes = matchRecipesToInventory(state.inventory);
  const recipe = recipes.find((r) => r.id === recipeId);
  const item = recipe?.items?.[itemIndex];
  if (!item) return;

  const added = queueItemOnShop({
    name: item.name,
    qty: item.qty,
    unit: item.unit,
    location: item.location,
    isStaple: false
  });
  saveState(added ? `Added ${item.name}` : "Already on Shop");
}

function renderRecipes() {
  const container = document.getElementById("recipesContainer");
  const summary = document.getElementById("recipeSummary");

  summary.textContent = state.inventory.length
    ? `Tap any recipe to view ingredients & add to shopping list (${state.inventory.length} items in stock)`
    : "Tap any recipe to add its ingredients to your shopping list";

  const recipes = matchRecipesToInventory(state.inventory);

  container.innerHTML = recipes
    .map((r) => {
      const isOpen = expandedRecipeIds.has(r.id);
      const missingCount = r.missingRequired.length;
      const anyNotInStock = r.items.some((i) => !i.inStock);

      const ingredientRows = r.items
        .map((ing, idx) => {
          const onShop = state.shop.some(
            (s) => s.name.toLowerCase() === ing.name.toLowerCase()
          );

          let statusBadge = `<span class="badge">Optional</span>`;
          if (ing.inStock) {
            statusBadge = `<span class="badge" style="background:#dcfce7; color:#15803d;">In Stock</span>`;
          } else if (ing.required) {
            statusBadge = `<span class="badge" style="background:#fee2e2; color:#b91c1c;">Missing</span>`;
          }

          return `
            <div class="item-row">
              <div>
                <strong>${escapeHtml(ing.name)}</strong>
                ${statusBadge}
                <div class="item-meta">${ing.qty} ${escapeHtml(ing.unit)} • ${escapeHtml(ing.location)}</div>
              </div>
              <div>
                ${
                  onShop
                    ? `<span class="badge">On Shop List</span>`
                    : `<button type="button" class="secondary small" data-recipe-item="${r.id}:${idx}">+ Shop</button>`
                }
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="card recipe-card">
          <div class="recipe-header" data-toggle-recipe="${r.id}" style="cursor:pointer;">
            <div class="row" style="justify-content:space-between;">
              <div>
                <h3>${escapeHtml(r.title)}</h3>
                <div class="item-meta">${escapeHtml(r.prepTime || "")} • ${isOpen ? "Tap to collapse" : "Tap to view ingredients & add to list"}</div>
              </div>
              <div class="row" style="gap:6px;">
                <span class="badge" style="${r.canMakeNow ? "background:#dcfce7; color:#15803d;" : ""}">
                  ${r.canMakeNow ? "Ready to make" : `Missing ${missingCount}`}
                </span>
                <span class="item-meta" style="font-weight:700;">${isOpen ? "▲" : "▼"}</span>
              </div>
            </div>
          </div>

          ${
            isOpen
              ? `
                <div style="margin-top:12px; padding-top:12px; border-top:1px solid var(--border);">
                  <div class="section-title" style="margin-top:0;">Ingredients</div>
                  ${ingredientRows}

                  <div class="section-title">Instructions</div>
                  <p style="margin:6px 0 12px; font-size:0.92rem; line-height:1.45;">${escapeHtml(r.instructions || "")}</p>

                  <div class="row">
                    ${
                      anyNotInStock
                        ? `<button type="button" class="success small" data-recipe-bulk="${r.id}:missing">Add Missing Items to Shop</button>`
                        : ""
                    }
                    <button type="button" class="secondary small" data-recipe-bulk="${r.id}:all">Add All Recipe Items to Shop</button>
                  </div>
                </div>
              `
              : ""
          }
        </div>
      `;
    })
    .join("");
}

// --- RENDERING ---
function renderAll() {
  renderShop();
  renderInventory();
  renderStaples();
  if (!document.getElementById("receiptReview").classList.contains("hidden")) {
    renderReceiptReview();
  }
  if (!document.getElementById("tab-recipes").classList.contains("hidden")) {
    renderRecipes();
  }
}

function renderShop() {
  const el = document.getElementById("shopListContainer");
  if (!state.shop.length) {
    el.innerHTML = `<div class="item-meta">Shopping list is empty. Add items above, pick from Staples, or tap a Recipe.</div>`;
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
  const target = e.target;
  const toggleHeader = target.closest("[data-toggle-recipe]");
  if (toggleHeader) {
    toggleRecipeCard(toggleHeader.dataset.toggleRecipe);
    return;
  }

  if (target.dataset.buyShop) buyShopItem(target.dataset.buyShop);
  if (target.dataset.delShop) deleteShopItem(target.dataset.delShop);
  if (target.dataset.invRestock) useInventoryItem(target.dataset.invRestock, true);
  if (target.dataset.invUsed) useInventoryItem(target.dataset.invUsed, false);
  if (target.dataset.stapleNeed) pushStapleToShop(target.dataset.stapleNeed);
  if (target.dataset.stapleDel) deleteStaple(target.dataset.stapleDel);

  if (target.dataset.recipeBulk) {
    const [recipeId, mode] = target.dataset.recipeBulk.split(":");
    addRecipeIngredientsToShop(recipeId, mode);
  }

  if (target.dataset.recipeItem) {
    const [recipeId, idxStr] = target.dataset.recipeItem.split(":");
    addSingleRecipeIngredient(recipeId, Number(idxStr));
  }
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