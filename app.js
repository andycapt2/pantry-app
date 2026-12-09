(() => {
  const { RECIPES = [], matchRecipesToInventory = () => [] } = window.PantryRecipes || {};

  const STORAGE_KEY = "pantry_git_pages_v9";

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
        { id: uid(), name: "Bananas", qty: 1, unit: "bag", isStaple: true }
      ],
      inventory: [
        { id: uid(), name: "Eggs", qty: 12, unit: "count", isStaple: true },
        { id: uid(), name: "Chicken Breast", qty: 2, unit: "lbs", isStaple: false },
        { id: uid(), name: "Rice", qty: 2, unit: "lbs", isStaple: true },
        { id: uid(), name: "Olive Oil", qty: 1, unit: "count", isStaple: true }
      ],
      staples: [
        { id: uid(), name: "Eggs", qty: 12, unit: "count" },
        { id: uid(), name: "Milk", qty: 1, unit: "count" },
        { id: uid(), name: "Coffee", qty: 1, unit: "bag" },
        { id: uid(), name: "Olive Oil", qty: 1, unit: "count" }
      ],
      pinnedRecipeIds: [],
      mealsCooked: 0,
      theme: "blue"
    };
  }

  function loadState() {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem("pantry_git_pages_v8") ||
        localStorage.getItem("pantry_git_pages_v7") ||
        localStorage.getItem("pantry_git_pages_v6") ||
        localStorage.getItem("pantry_git_pages_v5");
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      return {
        shop: Array.isArray(parsed.shop) ? parsed.shop : [],
        inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
        staples: Array.isArray(parsed.staples) ? parsed.staples : [],
        pinnedRecipeIds: Array.isArray(parsed.pinnedRecipeIds) ? parsed.pinnedRecipeIds : [],
        mealsCooked: Number(parsed.mealsCooked) || 0,
        theme: parsed.theme || "blue"
      };
    } catch {
      return getDefaultState();
    }
  }

  let state = loadState();
  let previousSnapshot = null;
  let undoTimer = null;
  let pendingReceiptItems = [];
  let expandedRecipeIds = new Set();
  let recipeCategoryFilter = "ALL";
  let recipeReadinessFilter = "ALL";
  let recipeSearchQuery = "";
  
  const STORE_AISLE_ORDER = [
    "Produce",
    "Meat & Seafood",
    "Dairy & Eggs",
    "Bakery & Bread",
    "Frozen",
    "Pantry & Dry Goods",
    "Canned & Jarred",
    "Beverages & Snacks",
    "Spices, Oils & Baking",
    "Other / General"
  ];

  function getStoreAisle(item) {
    const name = String(item?.name || "").toLowerCase();

    // 1. Frozen (check before produce/desserts so "frozen berries" or "ice cream" lands in Frozen)
    if (/\b(frozen|ice cream|tater tots?|hash browns?|puff pastry|whipped topping|waffles?|dumplings?|fries|popsicle|sorbet|gelato)\b/.test(name)) {
      return "Frozen";
    }
    // 2. Produce (fruits, vegetables, fresh herbs)
    if (/\b(bananas?|apples?|plums?|peaches?|berries|berry|strawberr|blueberr|raspberr|blackberr|lemons?|limes?|oranges?|grapes?|avocados?|tomatoes?|tomato|potatoes?|potato|sweet potatoes?|sweet potato|onions?|garlic|carrots?|celery|broccoli|spinach|kale|lettuce|cucumbers?|bell peppers?|jalapeno|mushrooms?|asparagus|brussels|zucchini|cauliflower|eggplant|basil|cilantro|parsley|rosemary|thyme|mint|ginger|corn on the cob|produce|fruits?|veggies?|vegetables?|salad greens|coleslaw)\b/.test(name)) {
      return "Produce";
    }
    // 3. Meat & Seafood (chicken, beef, pork, fish, shrimp, bacon, sausage)
    if (/\b(chicken|beef|steak|pork|turkey|bacon|sausage|ribs?|shrimp|salmon|fish|cod|tilapia|crab|lobster|meat|meatballs?|wings?|roast|tenderloin|ham|prosciutto|pepperoni|salami|hot dogs?|ground turkey|lamb)\b/.test(name)) {
      return "Meat & Seafood";
    }
    // 4. Dairy & Eggs (milk, eggs, cheese, butter, yogurt, cream)
    if (/\b(milk|eggs?|cheese|butter|yogurt|cream|sour cream|half and half|feta|ricotta|mozzarella|parmesan|cheddar|swiss|provolone|brie|gruyere|cream cheese|cottage cheese|ghee)\b/.test(name)) {
      return "Dairy & Eggs";
    }
    // 5. Bakery & Bread (bread, tortillas, buns, rolls, crackers)
    if (/\b(bread|tortillas?|buns?|rolls?|baguettes?|croissants?|pie crusts?|graham cracker crust|crackers?|wafers?|muffins?|bagels?|pita|naan|english muffins?|biscuits?)\b/.test(name)) {
      return "Bakery & Bread";
    }
    // 6. Canned & Jarred (beans, broth, marinara, soups, canned tomatoes, olives, jams)
    if (/\b(can|canned|beans?|marinara|soups?|broth|stock|enchilada|artichokes?|olives?|jams?|jelly|preserves|pie filling|pumpkin puree|condensed milk|evaporated milk|coconut milk|diced tomatoes|crushed tomatoes|tomato paste|tomato sauce|tuna|salsa|pickles?|relish|applesauce)\b/.test(name)) {
      return "Canned & Jarred";
    }
    // 7. Beverages & Snacks (coffee, juice, wine, chips, nuts)
    if (/\b(coffee|tea|juice|soda|sparkling water|water|wine|marsala|rum|beer|drinks?|chips?|tortilla chips|snacks?|popcorn|pretzels?|nuts?|pecans?|almonds?|walnuts?|cashews?|peanuts?|trail mix|granola bars?)\b/.test(name)) {
      return "Beverages & Snacks";
    }
    // 8. Spices, Oils & Baking (oils, flour, sugar, condiments, spices, peanut butter)
    if (/\b(oils?|olive oil|vegetable oil|canola oil|sesame oil|vinegar|flour|sugar|brown sugar|powdered sugar|cocoa|chocolate chips?|vanilla|yeast|baking powder|baking soda|cornstarch|chili powder|paprika|cumin|cinnamon|oregano|salt|pepper|spices?|seasoning|miso|gochujang|soy sauce|worcestershire|ketchup|mayo|mayonnaise|mustard|horseradish|barbecue|bbq|hot sauce|wing sauce|dressing|honey|maple syrup|peanut butter|almond butter)\b/.test(name)) {
      return "Spices, Oils & Baking";
    }
    // 9. Pantry & Dry Goods (pasta, rice, oats, breadcrumbs, baking mixes)
    if (/\b(pasta|spaghetti|fettuccine|ziti|penne|macaroni|lasagna|tortellini|noodles?|rice|quinoa|couscous|oats?|oatmeal|grits|cornmeal|lentils?|breadcrumbs?|panko|pudding|cake mix|brownie mix|pancake mix|cereal|granola|shredded coconut|marshmallows?)\b/.test(name)) {
      return "Pantry & Dry Goods";
    }
    // 10. Other / General (anything else)
    return "Other / General";
  }

  let lastGeneratedShare = { title: "Grocery Shopping List", text: "", url: "" };

  function applyTheme(themeName) {
    const valid = ["blue", "forest", "terracotta", "dark"].includes(themeName) ? themeName : "blue";
    document.body.setAttribute("data-theme", valid);
    const select = document.getElementById("themeSelect");
    if (select) select.value = valid;
  }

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

  function captureUndo(message) {
    previousSnapshot = JSON.parse(JSON.stringify(state));
    const toast = document.getElementById("undoToast");
    const textEl = document.getElementById("undoToastText");
    if (!toast || !textEl) return;

    textEl.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => {
      toast.classList.add("hidden");
      previousSnapshot = null;
    }, 5500);
  }

  function performUndo() {
    if (!previousSnapshot) return;
    state = previousSnapshot;
    previousSnapshot = null;
    document.getElementById("undoToast")?.classList.add("hidden");
    saveState("Undone");
  }

  function resetState() {
    captureUndo("Reset to default demo pantry");
    const currentTheme = state.theme;
    state = getDefaultState();
    state.theme = currentTheme;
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
      shop: state.shop.map(({ name, qty, unit, isStaple }) => ({
        name,
        qty,
        unit,
        isStaple: Boolean(isStaple)
      })),
      staples: includeStaples
        ? state.staples.map(({ name, qty, unit }) => ({
            name,
            qty,
            unit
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
    const byAisle = {};
    for (const aisle of STORE_AISLE_ORDER) byAisle[aisle] = [];
    for (const item of state.shop) {
      const aisle = getStoreAisle(item);
      byAisle[aisle].push(`- [ ] ${item.name} (${item.qty} ${item.unit})`);
    }

    const sections = STORE_AISLE_ORDER
      .filter((aisle) => byAisle[aisle].length > 0)
      .map((aisle) => `${aisle.toUpperCase()}:\n${byAisle[aisle].join("\n")}`);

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
          }). Host on GitHub Pages to share with family phones!`,
          7000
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
      showInfo("Plain-text grocery list copied!");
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
      // Cancelled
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
            isStaple: Boolean(item.isStaple)
          }))
          .filter((i) => i.name);

        if (incomingStaples.length) {
          state.staples = incomingStaples
            .map((s) => ({
              id: uid(),
              name: String(s.name || "").trim(),
              qty: Number(s.qty) || 1,
              unit: s.unit || "count"
            }))
            .filter((s) => s.name);
        }
      } else {
        for (const item of incomingShop) {
          queueItemOnShop({
            name: item.name,
            qty: item.qty,
            unit: item.unit,
            isStaple: Boolean(item.isStaple)
          });
        }
        for (const s of incomingStaples) {
          addOrUpdateStaple({
            name: s.name,
            qty: s.qty,
            unit: s.unit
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
        staples: Array.isArray(parsed.staples) ? parsed.staples : [],
        pinnedRecipeIds: Array.isArray(parsed.pinnedRecipeIds) ? parsed.pinnedRecipeIds : [],
        mealsCooked: Number(parsed.mealsCooked) || 0,
        theme: parsed.theme || state.theme || "blue"
      };
      applyTheme(state.theme);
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
    if (!name) return;

    queueItemOnShop({ name, qty, unit, isStaple: false });
    e.target.reset();
    document.getElementById("shopQty").value = 1;
    saveState();
  }

  function handleQuickChip(chipData) {
    const [name, qtyStr, unit] = chipData.split("|");
    const qty = parseFloat(qtyStr) || 1;
    const existing = state.shop.find((s) => s.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      existing.qty = Number((existing.qty + qty).toFixed(2));
      saveState(`+ ${name}`);
      return;
    }
    queueItemOnShop({ name, qty, unit, isStaple: false });
    saveState(`Added ${name}`);
  }

  function queueItemOnShop({ name, qty = 1, unit = "count", isStaple = false }) {
    const cleanName = String(name).trim();
    if (!cleanName) return false;
    const exists = state.shop.some((s) => s.name.toLowerCase() === cleanName.toLowerCase());
    if (exists) return false;

    state.shop.push({
      id: uid(),
      name: cleanName,
      qty: Number(qty) || 1,
      unit: unit || "count",
      isStaple: Boolean(isStaple)
    });
    return true;
  }

  function stepShopQty(id, delta) {
    const item = state.shop.find((i) => i.id === id);
    if (!item) return;
    const step = item.unit === "lbs" ? 0.5 : 1;
    const next = Number((item.qty + delta * step).toFixed(2));
    if (next <= 0) {
      deleteShopItem(id);
      return;
    }
    item.qty = next;
    saveState();
  }

  function buyShopItem(id) {
    const idx = state.shop.findIndex((i) => i.id === id);
    if (idx === -1) return;
    const itemName = state.shop[idx].name;
    captureUndo(`Moved "${itemName}" to Inventory`);
    const [item] = state.shop.splice(idx, 1);

    const match = state.inventory.find(
      (inv) => inv.name.toLowerCase() === item.name.toLowerCase()
    );
    if (match) {
      match.qty = Number((match.qty + item.qty).toFixed(2));
    } else {
      state.inventory.push({
        id: uid(),
        name: item.name,
        qty: item.qty,
        unit: item.unit,
        isStaple: Boolean(item.isStaple)
      });
    }
    saveState();
  }

  function deleteShopItem(id) {
    const target = state.shop.find((i) => i.id === id);
    if (!target) return;
    captureUndo(`Removed "${target.name}" from Shop`);
    state.shop = state.shop.filter((i) => i.id !== id);
    saveState();
  }

  // --- INVENTORY ---
  function addInventoryItem(e) {
    e.preventDefault();
    const name = document.getElementById("invName").value.trim();
    const qty = parseFloat(document.getElementById("invQty").value) || 1;
    const unit = document.getElementById("invUnit").value;
    if (!name) return;

    const match = state.inventory.find((inv) => inv.name.toLowerCase() === name.toLowerCase());
    if (match) {
      match.qty = Number((match.qty + qty).toFixed(2));
    } else {
      state.inventory.push({ id: uid(), name, qty, unit, isStaple: false });
    }
    e.target.reset();
    document.getElementById("invQty").value = 1;
    saveState();
  }

  function stepInventoryQty(id, delta) {
    const item = state.inventory.find((i) => i.id === id);
    if (!item) return;
    const step = item.unit === "lbs" ? 0.5 : 1;
    const next = Number((item.qty + delta * step).toFixed(2));
    if (next <= 0) {
      useInventoryItem(id, false);
      return;
    }
    item.qty = next;
    saveState();
  }

  function useInventoryItem(id, restock = false) {
    const item = state.inventory.find((i) => i.id === id);
    if (!item) return;

    captureUndo(
      restock
        ? `Used "${item.name}" & added to Shop`
        : `Marked "${item.name}" as Used`
    );

    if (restock) {
      queueItemOnShop({
        name: item.name,
        qty: item.qty || 1,
        unit: item.unit,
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
      unit: item.unit || "count"
    });
    item.isStaple = true;
    saveState(added ? `Saved ${item.name} to Staples` : "Already in Staples");
    if (added) {
      showInfo(`Added "${item.name}" to Usual Staples.`);
    }
  }

  // --- STAPLES ---
  function addOrUpdateStaple({ name, qty = 1, unit = "count" }) {
    const cleanName = String(name || "").trim();
    if (!cleanName) return false;
    const exists = state.staples.some((s) => s.name.toLowerCase() === cleanName.toLowerCase());
    if (exists) return false;

    state.staples.push({
      id: uid(),
      name: cleanName,
      qty: Number(qty) || 1,
      unit: unit || "count"
    });
    return true;
  }

  function addStapleItem(e) {
    e.preventDefault();
    const name = document.getElementById("stapleName").value.trim();
    const qty = parseFloat(document.getElementById("stapleQty").value) || 1;
    const unit = document.getElementById("stapleUnit")?.value || "count";
    if (!name) return;

    addOrUpdateStaple({ name, qty, unit });
    e.target.reset();
    document.getElementById("stapleQty").value = 1;
    saveState();
  }

  function stepStapleQty(id, delta) {
    const staple = state.staples.find((s) => s.id === id);
    if (!staple) return;
    const step = staple.unit === "lbs" ? 0.5 : 1;
    const next = Number((staple.qty + delta * step).toFixed(2));
    if (next < 0.5) return;
    staple.qty = next;
    saveState();
  }

  function pushStapleToShop(id) {
    const staple = state.staples.find((s) => s.id === id);
    if (!staple) return;

    queueItemOnShop({
      name: staple.name,
      qty: staple.qty,
      unit: staple.unit,
      isStaple: true
    });
    saveState();
  }

  function restockAllMissingStaples() {
    let added = 0;
    for (const staple of state.staples) {
      const inStock = state.inventory.some(
        (inv) => inv.name.toLowerCase() === staple.name.toLowerCase() && inv.qty > 0
      );
      if (!inStock) {
        if (
          queueItemOnShop({
            name: staple.name,
            qty: staple.qty,
            unit: staple.unit,
            isStaple: true
          })
        ) {
          added++;
        }
      }
    }
    saveState(added > 0 ? `Queued ${added} Staples` : "All Staples In Stock");
    showInfo(
      added > 0
        ? `Added ${added} missing staple${added === 1 ? "" : "s"} to your Shopping List.`
        : "All saved staples are already in your Inventory or Shopping List!"
    );
  }

  function deleteStaple(id) {
    const target = state.staples.find((s) => s.id === id);
    if (!target) return;
    captureUndo(`Deleted staple "${target.name}"`);
    state.staples = state.staples.filter((s) => s.id !== id);
    saveState();
  }

  // --- RECEIPT PARSING ---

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
        unit: "count"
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
          <input type="number" step="0.1" value="${item.qty || 1}" style="max-width:74px" data-receipt-qty="${idx}" />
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
        const qty = parseFloat(item.qty) || 1;
        const existing = state.inventory.find(
          (inv) => inv.name.toLowerCase() === name.toLowerCase()
        );
        if (existing) {
          existing.qty = Number((existing.qty + qty).toFixed(2));
        } else {
          state.inventory.push({
            id: uid(),
            name,
            qty,
            unit: item.unit || "count",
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

  // --- INTERACTIVE RECIPES & MEAL PLANNING ---
  function toggleRecipeCard(recipeId) {
    if (expandedRecipeIds.has(recipeId)) {
      expandedRecipeIds.delete(recipeId);
    } else {
      expandedRecipeIds.add(recipeId);
    }
    renderRecipes();
  }

  function togglePinRecipe(recipeId) {
    const idx = state.pinnedRecipeIds.indexOf(recipeId);
    if (idx === -1) {
      if (state.pinnedRecipeIds.length >= 5) {
        showInfo("You can pin up to 5 recipes for Tonight / This Week.");
        return;
      }
      state.pinnedRecipeIds.push(recipeId);
      saveState("Pinned to Menu");
    } else {
      state.pinnedRecipeIds.splice(idx, 1);
      saveState("Unpinned");
    }
  }

  function markRecipeCooked(recipeId) {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    state.mealsCooked = (Number(state.mealsCooked) || 0) + 1;
    state.pinnedRecipeIds = state.pinnedRecipeIds.filter((id) => id !== recipeId);
    saveState("Meal Logged!");
    showInfo(`Logged "${recipe?.title || "Meal"}"! Streak: ${state.mealsCooked} meal${state.mealsCooked === 1 ? "" : "s"} cooked.`);
  }

  function pickSurpriseRecipe() {
    const allMatched = matchRecipesToInventory(state.inventory, "ALL");
    const candidates = allMatched.filter((r) => r.missingRequired.length <= 2);
    const pool = candidates.length ? candidates : allMatched;
    if (!pool.length) return;

    const chosen = pool[Math.floor(Math.random() * pool.length)];
    recipeCategoryFilter = "ALL";
    recipeReadinessFilter = "ALL";
    recipeSearchQuery = chosen.title;

    document.getElementById("recipeCategorySelect").value = "ALL";
    document.getElementById("recipeSearchInput").value = chosen.title;
    document.querySelectorAll("[data-recipe-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.recipeFilter === "ALL");
    });

    expandedRecipeIds.clear();
    expandedRecipeIds.add(chosen.id);
    renderRecipes();
    showInfo(`Tonight's pick: "${chosen.title}" (${chosen.canMakeNow ? "Ready now!" : `Missing ${chosen.missingRequired.length}`})`);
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
      isStaple: false
    });
    saveState(added ? `Added ${item.name}` : "Already on Shop");
  }

  function renderPinnedMenu() {
    const card = document.getElementById("pinnedMenuCard");
    const list = document.getElementById("pinnedMenuList");
    if (!card || !list) return;

    const allMatched = matchRecipesToInventory(state.inventory, "ALL");
    const pinned = state.pinnedRecipeIds
      .map((id) => allMatched.find((r) => r.id === id))
      .filter(Boolean);

    if (!pinned.length) {
      card.classList.add("hidden");
      return;
    }

    card.classList.remove("hidden");
    list.innerHTML = pinned
      .map(
        (r) => `
        <div class="item-row">
          <div>
            <strong>${escapeHtml(r.title)}</strong>
            <span class="badge ${r.canMakeNow ? "ok" : "warn"}">
              ${r.canMakeNow ? "Ready Now" : `Missing ${r.missingRequired.length}`}
            </span>
          </div>
          <div class="row" style="gap:6px;">
            <button type="button" class="success small" data-cook-recipe="${r.id}">Made It</button>
            <button type="button" class="ghost small" data-pin-recipe="${r.id}">Unpin</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderRecipes() {
    renderPinnedMenu();

    const container = document.getElementById("recipesContainer");
    const summary = document.getElementById("recipeSummary");

    let recipes = matchRecipesToInventory(state.inventory, recipeCategoryFilter);

    if (recipeReadinessFilter === "READY") {
      recipes = recipes.filter((r) => r.canMakeNow);
    } else if (recipeReadinessFilter === "ALMOST") {
      recipes = recipes.filter((r) => r.missingRequired.length >= 1 && r.missingRequired.length <= 2);
    }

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
        const isPinned = state.pinnedRecipeIds.includes(r.id);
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
                  <div class="item-meta">${ing.qty} ${escapeHtml(ing.unit)} • ${escapeHtml(getStoreAisle(ing))}</div>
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
                  ${isPinned ? `<span class="badge ok">Pinned</span>` : ""}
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
                      <button type="button" class="secondary small" data-pin-recipe="${r.id}">
                        ${isPinned ? "Unpin from Menu" : "Pin to Tonight's Menu"}
                      </button>
                      <button type="button" class="success small" data-cook-recipe="${r.id}">Made It (+1 Streak)</button>
                      ${
                        anyNotInStock
                          ? `<button type="button" class="ghost small" data-recipe-bulk="${r.id}:missing">Add Missing to Shop</button>`
                          : ""
                      }
                      <button type="button" class="ghost small" data-recipe-bulk="${r.id}:all">Add All to Shop</button>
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
    const streakBadge = document.getElementById("cookedStreakBadge");
    if (streakBadge) {
      const count = Number(state.mealsCooked) || 0;
      streakBadge.textContent = `${count} Meal${count === 1 ? "" : "s"} Cooked`;
    }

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

  function renderShopRow(item) {
    const aisle = getStoreAisle(item);
    return `
      <div class="item-row">
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          ${item.isStaple ? `<span class="badge">Staple</span>` : ""}
          <div class="item-meta">${escapeHtml(item.unit)} • ${escapeHtml(aisle)}</div>
        </div>
        <div class="row" style="gap:6px;">
          <div class="stepper">
            <button type="button" data-shop-step="${item.id}:-1" aria-label="Decrease">−</button>
            <span>${item.qty}</span>
            <button type="button" data-shop-step="${item.id}:1" aria-label="Increase">+</button>
          </div>
          <button class="success small" data-buy-shop="${item.id}" type="button">Bought</button>
          <button class="ghost small" data-del-shop="${item.id}" type="button">Remove</button>
        </div>
      </div>
    `;
  }

  function renderShop() {
    const el = document.getElementById("shopListContainer");
    const countLabel = document.getElementById("shopCountLabel");
    if (countLabel) {
      countLabel.textContent = `${state.shop.length} item${state.shop.length === 1 ? "" : "s"} to buy`;
    }

    if (!state.shop.length) {
      el.innerHTML = `<div class="card item-meta">Shopping list is empty. Add items above, tap a Quick-Add chip, or pick from Recipes.</div>`;
      return;
    }

    el.innerHTML = STORE_AISLE_ORDER
      .map((aisle) => {
        const items = state.shop.filter((i) => getStoreAisle(i) === aisle);
        if (!items.length) return "";
        return `
          <div class="section-title">${escapeHtml(aisle)} (${items.length})</div>
          <div class="card">
            ${items.map(renderShopRow).join("")}
          </div>
        `;
      })
      .join("");
  }

  function renderInventory() {
    const spotlightCard = document.getElementById("useItUpCard");
    const spotlightChips = document.getElementById("useItUpChips");
    const onHandItems = state.inventory.filter((i) => i.qty > 0).slice(0, 5);

    if (spotlightCard && spotlightChips) {
      if (onHandItems.length) {
        spotlightCard.classList.remove("hidden");
        spotlightChips.innerHTML = onHandItems
          .map(
            (i) =>
              `<button type="button" class="chip-btn" data-find-ingredient="${escapeHtml(i.name)}">Cook with ${escapeHtml(i.name)}</button>`
          )
          .join("");
      } else {
        spotlightCard.classList.add("hidden");
      }
    }

    const el = document.getElementById("inventoryContainer");
    if (!state.inventory.length) {
      el.innerHTML = `<div class="card item-meta">Inventory is empty. Mark items as Bought in Shop or scan a receipt.</div>`;
      return;
    }

    el.innerHTML = `
      <div class="section-title">In Stock (${state.inventory.length})</div>
      <div class="card">
        ${state.inventory
          .map((item) => {
            const alreadyStaple = state.staples.some(
              (s) => s.name.toLowerCase() === item.name.toLowerCase()
            );
            const isLow = item.qty <= 1;
            return `
            <div class="item-row">
              <div>
                <strong>${escapeHtml(item.name)}</strong>
                ${alreadyStaple ? `<span class="badge ok">Staple</span>` : ""}
                ${isLow ? `<span class="badge warn">Low</span>` : ""}
                <div class="item-meta">${escapeHtml(item.unit)}</div>
              </div>
              <div class="row" style="gap:6px;">
                <div class="stepper">
                  <button type="button" data-inv-step="${item.id}:-1" aria-label="Decrease">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-inv-step="${item.id}:1" aria-label="Increase">+</button>
                </div>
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
        const invMatch = state.inventory.find(
          (inv) => inv.name.toLowerCase() === item.name.toLowerCase() && inv.qty > 0
        );
        return `
          <div class="item-row">
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              ${
                invMatch
                  ? `<span class="badge ok">In Stock (${invMatch.qty})</span>`
                  : `<span class="badge warn">Out of Stock</span>`
              }
              <div class="item-meta">Default: ${item.qty} ${escapeHtml(item.unit)}</div>
            </div>
            <div class="row" style="gap:6px;">
              <div class="stepper">
                <button type="button" data-staple-step="${item.id}:-1" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button type="button" data-staple-step="${item.id}:1" aria-label="Increase">+</button>
              </div>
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
  document.getElementById("themeSelect").addEventListener("change", (e) => {
    state.theme = e.target.value;
    applyTheme(state.theme);
    saveState("Theme Saved");
  });

  document.getElementById("shopForm").addEventListener("submit", addShopItem);
  document.getElementById("invForm").addEventListener("submit", addInventoryItem);
  document.getElementById("stapleForm").addEventListener("submit", addStapleItem);
  document.getElementById("restockMissingStaplesBtn").addEventListener("click", restockAllMissingStaples);
  document.getElementById("copyFamilyLinkBtn").addEventListener("click", copyFamilyLink);
  document.getElementById("copyPlainTextBtn").addEventListener("click", copyPlainTextList);
  document.getElementById("nativeShareBtn").addEventListener("click", triggerNativeShare);
  document.getElementById("undoActionBtn").addEventListener("click", performUndo);
  document.getElementById("surpriseRecipeBtn").addEventListener("click", pickSurpriseRecipe);
  document.getElementById("clearPinsBtn").addEventListener("click", () => {
    state.pinnedRecipeIds = [];
    saveState("Pins Cleared");
  });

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

    const quickChip = target.closest("[data-quick-chip]");
    if (quickChip) return handleQuickChip(quickChip.dataset.quickChip);

    const rFilterBtn = target.closest("[data-recipe-filter]");
    if (rFilterBtn) {
      recipeReadinessFilter = rFilterBtn.dataset.recipeFilter;
      document.querySelectorAll("[data-recipe-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.recipeFilter === recipeReadinessFilter);
      });
      return renderRecipes();
    }

    const findIngBtn = target.closest("[data-find-ingredient]");
    if (findIngBtn) {
      const ing = findIngBtn.dataset.findIngredient;
      recipeCategoryFilter = "ALL";
      recipeReadinessFilter = "ALL";
      recipeSearchQuery = ing;
      document.getElementById("recipeCategorySelect").value = "ALL";
      document.getElementById("recipeSearchInput").value = ing;
      document.querySelectorAll("[data-recipe-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.recipeFilter === "ALL");
      });
      switchTab("recipes");
      return;
    }

    const shopStep = target.closest("[data-shop-step]");
    if (shopStep) {
      const [id, d] = shopStep.dataset.shopStep.split(":");
      return stepShopQty(id, Number(d));
    }

    const invStep = target.closest("[data-inv-step]");
    if (invStep) {
      const [id, d] = invStep.dataset.invStep.split(":");
      return stepInventoryQty(id, Number(d));
    }

    const stapleStep = target.closest("[data-staple-step]");
    if (stapleStep) {
      const [id, d] = stapleStep.dataset.stapleStep.split(":");
      return stepStapleQty(id, Number(d));
    }

    const toggleHeader = target.closest("[data-toggle-recipe]");
    if (toggleHeader) {
      toggleRecipeCard(toggleHeader.dataset.toggleRecipe);
      return;
    }

    const pinBtn = target.closest("[data-pin-recipe]");
    if (pinBtn) return togglePinRecipe(pinBtn.dataset.pinRecipe);

    const cookBtn = target.closest("[data-cook-recipe]");
    if (cookBtn) return markRecipeCooked(cookBtn.dataset.cookRecipe);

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

    if (t.dataset.receiptCheck !== undefined) {
      pendingReceiptItems[Number(t.dataset.receiptCheck)].selected = t.checked;
    }
    if (t.dataset.receiptName !== undefined) {
      pendingReceiptItems[Number(t.dataset.receiptName)].name = t.value;
    }
    if (t.dataset.receiptQty !== undefined) {
      pendingReceiptItems[Number(t.dataset.receiptQty)].qty = parseFloat(t.value) || 1;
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

  applyTheme(state.theme);
  setStatus("Saved");
  renderAll();
  applySharedHash(window.location.hash);
})();
