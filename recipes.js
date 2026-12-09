export const RECIPES = [
  {
    id: "r1",
    title: "Chicken & Rice Skillet",
    prepTime: "25 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Rice", keyword: "rice", qty: 1, unit: "lbs", location: "Pantry", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Broccoli", keyword: "broccoli", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions:
      "Cook rice according to package directions. Season chicken, sear in a skillet over medium-high heat until cooked through, and serve over rice with any available oil or vegetables."
  },
  {
    id: "r2",
    title: "Scrambled Eggs & Toast",
    prepTime: "10 min",
    items: [
      { name: "Eggs", keyword: "eggs", qty: 12, unit: "count", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: false },
      { name: "Bread", keyword: "bread", qty: 1, unit: "bag", location: "Pantry", required: false },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions:
      "Whisk eggs with a pinch of salt and pepper. Cook gently over medium-low heat until soft curds form, and serve with toast or butter if available."
  },
  {
    id: "r3",
    title: "Pantry Fried Rice",
    prepTime: "20 min",
    items: [
      { name: "Rice", keyword: "rice", qty: 1, unit: "lbs", location: "Pantry", required: true },
      { name: "Eggs", keyword: "eggs", qty: 12, unit: "count", location: "Fridge", required: true },
      { name: "Chicken Breast", keyword: "chicken", qty: 1, unit: "lbs", location: "Fridge", required: false },
      { name: "Frozen Peas", keyword: "peas", qty: 1, unit: "bag", location: "Freezer", required: false }
    ],
    instructions:
      "Heat a little oil in a skillet, scramble beaten eggs and set aside, then toss in rice and any available vegetables or cooked meat until hot."
  },
  {
    id: "r4",
    title: "Pan-Seared Chicken & Greens",
    prepTime: "20 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Spinach", keyword: "spinach", qty: 1, unit: "bag", location: "Fridge", required: false },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions:
      "Sear chicken in a skillet until golden and cooked through, then briefly wilt greens in the pan with seasoning before serving."
  },
  {
    id: "r5",
    title: "Banana Oat Breakfast Bowl",
    prepTime: "5 min",
    items: [
      { name: "Bananas", keyword: "bananas", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: false },
      { name: "Oats", keyword: "oats", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions:
      "Slice bananas over oats or cereal, add milk if on hand, and serve warm or chilled."
  }
];

export function matchRecipesToInventory(inventory = []) {
  const inventoryNames = inventory
    .map((item) => String(item?.name || "").toLowerCase().trim())
    .filter(Boolean);

  return RECIPES.map((recipe) => {
    const detailedItems = recipe.items.map((ing) => {
      const inStock = inventoryNames.some((invName) =>
        invName.includes(ing.keyword.toLowerCase())
      );
      return { ...ing, inStock };
    });

    const missingRequired = detailedItems.filter((i) => i.required && !i.inStock);
    const haveRequired = detailedItems.filter((i) => i.required && i.inStock);

    return {
      id: recipe.id,
      title: recipe.title,
      prepTime: recipe.prepTime,
      items: detailedItems,
      haveRequired,
      missingRequired,
      canMakeNow: missingRequired.length === 0,
      instructions: recipe.instructions
    };
  }).sort((a, b) => a.missingRequired.length - b.missingRequired.length);
}