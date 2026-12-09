(() => {
  const { RECIPES = [], matchRecipesToInventory = () => [] } = window.PantryRecipes || {};

  const STORAGE_KEY = "pantry_git_pages_v7";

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
    frz: "Frozen",
    twls: "Paper Towels",
    ppr: "Paper",
    trsh: "Trash",
    bgs: "Bags",
    det: "Detergent"
  };

  const NON_ITEM_PATTERN =
    /\b(subtotal|sub\s*total|total|balance|tax|change|tender|cash|visa|mastercard|amex|discover|debit|credit|auth|approval|chip|aid|tc|tvr|iad|arc|cashier|register|lane|trans|transaction|terminal|thank\s*you|welcome|receipt|store\s*#|tel|phone|www\.|http|\.com|survey|points|rewards|member|loyalty|savings|you\s*saved|coupon|discount|mgr|manager|void|refund|return|qty|weight|net\s*wt|tare|@|lb\s*@|for\s*\$)\b/i;

  function showError(msg) {
    const banner = document.getElementById("errorBanner");
    if (!banner) return;
    banner.textContent = msg;
    banner.style.display = "block";
  }

  function showInfo(msg, timeoutMs = 4500) {
    const banner = document.getElementById("infoBanner");
    if (!banner) return;
    banner.textContent = msg;
    banner.style.display = "block";
    if (timeoutMs > 0) {
      clearTimeout(banner._timer);
      banner._timer = setTimeout(() => {
        banner.style.display = "none";
      }, timeoutMs);
    }
  }

  window.addEventListener("error", (e) => {
    showError(`Script error: ${e.message || "Unknown error"}`);
  });

  window.addEventListener("unhandledrejection", (e) => {
    const reason = e.reason?.message || String(e.reason || "Unhandled promise rejection");
    showError(`Async error: ${reason}`);
  });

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
      const raw =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem("pantry_git_pages_v6") ||
        localStorage.getItem("pantry_git_pages_v5") ||
        localStorage.getItem("pantry_git_pages_v4");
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
  let recipeCategoryFilter = "ALL";
  let recipeSearchQuery = "";
  let lastGeneratedShare = { title: "Grocery Shopping List", text: "", url: "" };

  function setStatus(label) {
    const el = document.getElementById("saveStatus");
    if (el) el.textContent = label;
  }

  function saveState(label = "Saved") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showError("Could not write to localStorage.");
    }
    setStatus(label);
    renderAll();
  }

  function resetState() {
    state = getDefaultState();
    saveState("Reset & Saved");
  }

  // --- UTF-8 SAFE BASE64URL ENCODING FOR SHAREABLE FAMILY LINKS ---
  function encodePayloadToHash(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodePayloadFromHash(encoded) {
    let b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  function copyTextReliably(text) {
    let copied = false;

    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.width = "2em";
      ta.style.height = "2em";
      ta.style.padding = "0";
      ta.style.border = "none";
      ta.style.outline = "none";
      ta.style.boxShadow = "none";
      ta.style.background = "transparent";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      copied = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch {
      copied = false;
    }

    if (!copied && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).catch(() => {});
    }

    return copied;
  }

  function showSharePreview(label, content) {
    const box = document.getElementById("sharePreviewBox");
    const labelEl = document.getElementById("sharePreviewLabel");
    const textEl = document.getElementById("sharePreviewText");
    if (!box || !labelEl || !textEl) return;

    labelEl.textContent = label;
    textEl.value = content;
    box.classList.remove("hidden");
  }

  function buildFamilyShareUrl() {
    const includeStaples = document.getElementById("includeStaplesInLink")?.checked ?? true;
    const payload = {
      v: 1,
      shop: state.shop.map(({ name, qty, unit, location, isStaple }) => ({
        name,
        qty,
        unit,
        location,
        isStaple: Boolean(isStaple)
      })),
      staples: includeStaples
        ? state.staples.map(({ name, qty, unit, location }) => ({
            name,
            qty,
            unit,
            location
          }))
        : []
    };

    const encoded = encodePayloadToHash(payload);
    const cleanHref = window.location.href.split("#")[0];
    return {
      shareUrl: `${cleanHref}#list=${encoded}`,
      shopCount: payload.shop.length,
      stapleCount: payload.staples.length,
      includeStaples
    };
  }

  function buildPlainTextGroceryList() {
    const byLoc = { Fridge: [], Freezer: [], Pantry: [] };
    for (const item of state.shop) {
      const loc = byLoc[item.location] ? item.location : "Pantry";
      byLoc[loc].push(`- [ ] ${item.name} (${item.qty} ${item.unit})`);
    }

    const sections = Object.entries(byLoc)
      .filter(([, lines]) => lines.length > 0)
      .map(([loc, lines]) => `${loc.toUpperCase()}:\n${lines.join("\n")}`);

    return `Grocery Shopping List:\n\n${sections.join("\n\n")}`;
  }

  function copyFamilyLink() {
    try {
      const { shareUrl, shopCount, stapleCount, includeStaples } = buildFamilyShareUrl();
      const isLocalFile = window.location.protocol === "file:";

      lastGeneratedShare = {
        title: "Family Grocery List",
        text: "Open this link to load our shared grocery list:",
        url: shareUrl
      };

      const copied = copyTextReliably(shareUrl);
      showSharePreview(
        copied ? "Family Link Copied to Clipboard:" : "Family Link (tap Select All & Copy):",
        shareUrl
      );

      setStatus(copied ? "Link Copied" : "Link Ready");

      if (isLocalFile) {
        showInfo(
          `Family Link generated (${shopCount} shop item${shopCount === 1 ? "" : "s"}${
            includeStaples ? ` + ${stapleCount} staples` : ""
          }). Note: because you're opening a local file:// path, send this link after hosting on GitHub Pages so family phones can open it!`,
          7500
        );
      } else {
        showInfo(
          `Copied Family Link (${shopCount} shop item${shopCount === 1 ? "" : "s"}${
            includeStaples ? ` + ${stapleCount} staples` : ""
          })!`
        );
      }
    } catch (err) {
      showError(`Could not generate family link: ${err?.message || "Unknown error"}`);
    }
  }

  function copyPlainTextList() {
    if (!state.shop.length) {
      showInfo("Shopping list is empty—add an item first.");
      return;
    }

    try {
      const text = buildPlainTextGroceryList();
      lastGeneratedShare = {
        title: "Grocery Shopping List",
        text,
        url: ""
      };

      const copied = copyTextReliably(text);
      showSharePreview(
        copied ? "Plain-Text List Copied to Clipboard:" : "Plain-Text List (tap Select All & Copy):",
        text
      );

      setStatus(copied ? "Text Copied" : "Text Ready");
      showInfo("Plain-text grocery list copied! Paste it into your family group chat.");
    } catch (err) {
      showError(`Could not copy plain-text list: ${err?.message || "Unknown error"}`);
    }
  }

  async function triggerNativeShare() {
    if (!navigator.share) return;
    try {
      if (lastGeneratedShare.url) {
        await navigator.share({
          title: lastGeneratedShare.title,
          text: lastGeneratedShare.text,
          url: lastGeneratedShare.url
        });
      } else {
        const text = lastGeneratedShare.text || buildPlainTextGroceryList();
        await navigator.share({
          title: "Grocery Shopping List",
          text
        });
      }
    } catch {
      // User cancelled share sheet
    }
  }

  function applySharedHash(hashString) {
    if (!hashString || !hashString.startsWith("#list=")) return;
    const encoded = hashString.slice("#list=".length).trim();
    if (!encoded) return;

    try {
      const payload = decodePayloadFromHash(encoded);
      const incomingShop = Array.isArray(payload.shop) ? payload.shop : [];
      const incomingStaples = Array.isArray(payload.staples) ? payload.staples : [];

      if (!incomingShop.length && !incomingStaples.length) return;

      const replaceAll = confirm(
        `Shared Family List detected (${incomingShop.length} shopping item${incomingShop.length === 1 ? "" : "s"}` +
          (incomingStaples.length ? `, ${incomingStaples.length} staple${incomingStaples.length === 1 ? "" : "s"}` : "") +
          `).\n\nClick OK to REPLACE your current shopping list with this shared list, or Cancel to MERGE new items into your list.`
      );

      if (replaceAll) {
        state.shop = incomingShop
          .map((item) => ({
            id: uid(),
            name: String(item.name || "").trim(),
            qty: Number(item.qty) || 1,
            unit: item.unit || "count",
            location: item.location || "Pantry",
            isStaple: Boolean(item.isStaple)
          }))
          .filter((i) => i.name);

        if (incomingStaples.length) {
          state.staples = incomingStaples
            .map((s) => ({
              id: uid(),
              name: String(s.name || "").trim(),
              qty: Number(s.qty) || 1,
              unit: s.unit || "count",
              location: s.location || "Pantry"
            }))
            .filter((s) => s.name);
        }
      } else {
        for (const item of incomingShop) {
          queueItemOnShop({
            name: item.name,
            qty: item.qty,
            unit: item.unit,
            location: item.location,
            isStaple: Boolean(item.isStaple)
          });
        }
        for (const s of incomingStaples) {
          addOrUpdateStaple({
            name: s.name,
            qty: s.qty,
            unit: s.unit,
            location: s.location
          });
        }
      }

      try {
        history.replaceState(null, "", window.location.href.split("#")[0]);
      } catch {
        window.location.hash = "";
      }

      saveState("Shared List Loaded");
      showInfo("Loaded shared family list into this device!");
    } catch {
      showError("That shared family link appears invalid or truncated.");
    }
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
    document.getElementById("headerTitle").textContent = titles[tab] || "Pantry";
    document.querySelectorAll("main > section").forEach((sec) => sec.classList.add("hidden"));
    document.getElementById(`tab-${tab}`)?.classList.remove("hidden");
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

  function saveInventoryItemToStaples(id) {
    const item = state.inventory.find((i) => i.id === id);
    if (!item) return;

    const added = addOrUpdateStaple({
      name: item.name,
      qty: item.qty > 0 ? item.qty : 1,
      unit: item.unit || "count",
      location: item.location || "Pantry"
    });
    item.isStaple = true;
    saveState(added ? `Saved ${item.name} to Staples` : "Already in Staples");
    if (added) {
      showInfo(`Added "${item.name}" to Usual Staples.`);
    }
  }

  // --- STAPLES ---
  function addOrUpdateStaple({ name, qty = 1, unit = "count", location = "Pantry" }) {
    const cleanName = String(name || "").trim();
    if (!cleanName) return false;
    const exists = state.staples.some((s) => s.name.toLowerCase() === cleanName.toLowerCase());
    if (exists) return false;

    state.staples.push({
      id: uid(),
      name: cleanName,
      qty: Number(qty) || 1,
      unit: unit || "count",
      location: location || "Pantry"
    });
    return true;
  }

  function addStapleItem(e) {
    e.preventDefault();
    const name = document.getElementById("stapleName").value.trim();
    const qty = parseFloat(document.getElementById("stapleQty").value) || 1;
    const unit = document.getElementById("stapleUnit")?.value || "count";
    const location = document.getElementById("stapleLoc").value;
    if (!name) return;

    addOrUpdateStaple({ name, qty, unit, location });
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

  // --- RECEIPT PARSING ---
  function guessLocation(name) {
    const lower = name.toLowerCase();
    if (
      /\b(milk|egg|eggs|yogurt|cheese|butter|chicken|beef|pork|turkey|salmon|fish|spinach|lettuce|berries|berry|cream|bacon|sausage|brie|feta|ricotta|mozzarella)\b/.test(
        lower
      )
    ) {
      return "Fridge";
    }
    if (/\b(frozen|ice cream|pizza|peas|corn|waffle|dumpling|fries|tater tot|hash brown)\b/.test(lower)) {
      return "Freezer";
    }
    return "Pantry";
  }

  function extractCleanGroceryName(rawLine) {
    let line = String(rawLine || "").trim();
    if (!line) return null;

    if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/.test(line)) return null;
    if (/^\d{1,2}:\d{2}/.test(line)) return null;
    if (NON_ITEM_PATTERN.test(line)) return null;

    line = line.replace(/^\b\d{5,}\b\s*/g, "");
    line = line.replace(/^[A-Z]\s+(?=[A-Z]{2,})/g, "");

    line = line.replace(/-?\$?\s*\d+\.\d{2}\s*[A-Za-z0-9]{0,2}$/g, "");
    line = line.replace(/\b\d{5,}\b/g, " ");
    line = line.replace(/\b\d+(\.\d+)?\s*(oz|lb|lbs|ct|pk|fl\s*oz)\b/gi, " ");
    line = line.replace(/[^a-zA-Z\s&-]/g, " ");
    line = line.replace(/\s+/g, " ").trim();

    if (line.length < 3 || !/[a-zA-Z]{3,}/.test(line)) return null;

    const tokens = line
      .split(" ")
      .filter((tok) => tok.length > 1 || tok === "&")
      .map((tok) => {
        if (tok === "&") return "&";
        const mapped = ABBREVIATIONS[tok.toLowerCase()];
        if (mapped) return mapped;
        return tok.charAt(0).toUpperCase() + tok.slice(1).toLowerCase();
      });

    const cleanName = tokens.join(" ").trim();
    if (cleanName.length < 3 || NON_ITEM_PATTERN.test(cleanName)) return null;
    return cleanName;
  }

  function parseReceiptLines(rawText = "") {
    const lines = String(rawText).split(/\r?\n/);
    const items = [];
    const seen = new Set();

    for (const rawLine of lines) {
      const name = extractCleanGroceryName(rawLine);
      if (!name) continue;

      const key = name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      items.push({
        selected: true,
        name,
        qty: 1,
        unit: "count",
        location: guessLocation(name)
      });

      if (items.length >= 40) break;
    }

    return items;
  }

  async function handleReceiptUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const statusEl = document.getElementById("ocrStatus");
    const rawBox = document.getElementById("rawOcrOutput");
    if (!window.Tesseract) {
      statusEl.textContent = "OCR library is still loading or blocked. Check internet connection and try again.";
      event.target.value = "";
      return;
    }

    statusEl.textContent = "Scanning receipt image...";

    try {
      const { data } = await window.Tesseract.recognize(file, "eng");
      const text = data.text || "";
      rawBox.textContent = text;
      pendingReceiptItems = parseReceiptLines(text);
      statusEl.textContent = pendingReceiptItems.length
        ? `Found ${pendingReceiptItems.length} grocery item(s). Review before saving:`
        : "No grocery items detected automatically. Check Raw OCR Text below.";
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
    const recipes = matchRecipesToInventory(state.inventory, "ALL");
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
    const recipes = matchRecipesToInventory(state.inventory, "ALL");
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

    let recipes = matchRecipesToInventory(state.inventory, recipeCategoryFilter);
    if (recipeSearchQuery.trim()) {
      const q = recipeSearchQuery.toLowerCase().trim();
      recipes = recipes.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.items.some((i) => i.name.toLowerCase().includes(q))
      );
    }

    const readyCount = recipes.filter((r) => r.canMakeNow).length;
    summary.textContent = `Showing ${recipes.length} of ${RECIPES.length} recipes (${readyCount} ready with current inventory)`;

    if (!recipes.length) {
      container.innerHTML = `<div class="card item-meta">No recipes match that filter or search term.</div>`;
      return;
    }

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
              statusBadge = `<span class="badge ok">In Stock</span>`;
            } else if (ing.required) {
              statusBadge = `<span class="badge missing">Missing</span>`;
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
                  <div class="item-meta">${escapeHtml(r.category)} • ${escapeHtml(r.prepTime || "")}</div>
                </div>
                <div class="row" style="gap:6px;">
                  <span class="badge ${r.canMakeNow ? "ok" : ""}">
                    ${r.canMakeNow ? "Ready to make" : `Missing ${missingCount}`}
                  </span>
                  <span class="item-meta" style="font-weight:700;">${isOpen ? "▲" : "▼"}</span>
                </div>
              </div>
            </div>

            ${
              isOpen
                ? `
                  <div class="recipe-body">
                    <div class="section-title" style="margin-top:0;">Ingredients</div>
                    ${ingredientRows}

                    <div class="section-title">Instructions</div>
                    <p class="recipe-instructions">${escapeHtml(r.instructions || "")}</p>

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
            <button class="success small" data-buy-shop="${item.id}" type="button">Bought</button>
            <button class="ghost small" data-del-shop="${item.id}" type="button">Remove</button>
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
              .map((item) => {
                const alreadyStaple = state.staples.some(
                  (s) => s.name.toLowerCase() === item.name.toLowerCase()
                );
                return `
                <div class="item-row">
                  <div>
                    <strong>${escapeHtml(item.name)}</strong>
                    ${alreadyStaple ? `<span class="badge ok">Staple</span>` : ""}
                    <div class="item-meta">${escapeHtml(item.unit)}</div>
                  </div>
                  <div class="row" style="gap:6px;">
                    <input type="number" step="0.1" value="${item.qty}" style="max-width:72px; padding:6px 8px;" data-inv-qty="${item.id}" />
                    ${
                      alreadyStaple
                        ? ""
                        : `<button class="ghost small" data-inv-staple="${item.id}" type="button">+ Staple</button>`
                    }
                    <button class="secondary small" data-inv-restock="${item.id}" type="button">Restock</button>
                    <button class="ghost small" data-inv-used="${item.id}" type="button">Used</button>
                  </div>
                </div>
              `;
              })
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
      el.innerHTML = `<div class="item-meta">No staples saved yet. Add your usual items above or click "+ Staple" on any item in Inventory.</div>`;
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
                  : `<button class="small" data-staple-need="${item.id}" type="button">Need It</button>`
              }
              <button class="ghost small" data-staple-del="${item.id}" type="button">Delete</button>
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
  document.getElementById("copyFamilyLinkBtn").addEventListener("click", copyFamilyLink);
  document.getElementById("copyPlainTextBtn").addEventListener("click", copyPlainTextList);
  document.getElementById("nativeShareBtn").addEventListener("click", triggerNativeShare);
  document.getElementById("selectAllShareBtn").addEventListener("click", () => {
    const ta = document.getElementById("sharePreviewText");
    if (!ta) return;
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    copyTextReliably(ta.value);
    showInfo("Selected and copied!");
  });
  document.getElementById("closeSharePreviewBtn").addEventListener("click", () => {
    document.getElementById("sharePreviewBox")?.classList.add("hidden");
  });
  document.getElementById("receiptInput").addEventListener("change", handleReceiptUpload);
  document.getElementById("confirmReceiptBtn").addEventListener("click", confirmReceiptItems);
  document.getElementById("dismissReceiptBtn").addEventListener("click", clearReceiptReview);
  document.getElementById("saveNowBtn").addEventListener("click", () => saveState("Saved"));
  document.getElementById("exportJsonBtn").addEventListener("click", exportJsonBackup);
  document.getElementById("importJsonInput").addEventListener("change", importJsonFile);
  document.getElementById("resetBtn").addEventListener("click", resetState);
  document.getElementById("recipeCategorySelect").addEventListener("change", (e) => {
    recipeCategoryFilter = e.target.value;
    renderRecipes();
  });
  document.getElementById("recipeSearchInput").addEventListener("input", (e) => {
    recipeSearchQuery = e.target.value;
    renderRecipes();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const toggleHeader = target.closest("[data-toggle-recipe]");
    if (toggleHeader) {
      toggleRecipeCard(toggleHeader.dataset.toggleRecipe);
      return;
    }

    const buyBtn = target.closest("[data-buy-shop]");
    if (buyBtn) return buyShopItem(buyBtn.dataset.buyShop);

    const delShopBtn = target.closest("[data-del-shop]");
    if (delShopBtn) return deleteShopItem(delShopBtn.dataset.delShop);

    const invStapleBtn = target.closest("[data-inv-staple]");
    if (invStapleBtn) return saveInventoryItemToStaples(invStapleBtn.dataset.invStaple);

    const restockBtn = target.closest("[data-inv-restock]");
    if (restockBtn) return useInventoryItem(restockBtn.dataset.invRestock, true);

    const usedBtn = target.closest("[data-inv-used]");
    if (usedBtn) return useInventoryItem(usedBtn.dataset.invUsed, false);

    const needStapleBtn = target.closest("[data-staple-need]");
    if (needStapleBtn) return pushStapleToShop(needStapleBtn.dataset.stapleNeed);

    const delStapleBtn = target.closest("[data-staple-del]");
    if (delStapleBtn) return deleteStaple(delStapleBtn.dataset.stapleDel);

    const bulkBtn = target.closest("[data-recipe-bulk]");
    if (bulkBtn) {
      const [recipeId, mode] = bulkBtn.dataset.recipeBulk.split(":");
      return addRecipeIngredientsToShop(recipeId, mode);
    }

    const itemBtn = target.closest("[data-recipe-item]");
    if (itemBtn) {
      const [recipeId, idxStr] = itemBtn.dataset.recipeItem.split(":");
      return addSingleRecipeIngredient(recipeId, Number(idxStr));
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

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

  window.addEventListener("hashchange", () => {
    applySharedHash(window.location.hash);
  });

  if (navigator.share) {
    document.getElementById("nativeShareBtn")?.classList.remove("hidden");
  }

  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  setStatus("Saved");
  renderAll();
  applySharedHash(window.location.hash);
})();
