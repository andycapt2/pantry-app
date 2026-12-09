export const RECIPES = [
  {
    id: "r1",
    title: "Chicken & Rice Skillet",
    ingredients: ["chicken", "rice"],
    optional: ["olive oil", "garlic", "onion", "broccoli"],
    instructions:
      "Cook rice according to package directions. Season chicken, sear in a skillet over medium-high heat until cooked through, and serve over rice with any available oil or vegetables."
  },
  {
    id: "r2",
    title: "Scrambled Eggs & Toast",
    ingredients: ["eggs"],
    optional: ["milk", "butter", "cheese", "bread"],
    instructions:
      "Whisk eggs with a pinch of salt and pepper. Cook gently over medium-low heat until soft curds form, and serve with toast or cheese if available."
  },
  {
    id: "r3",
    title: "Pantry Fried Rice",
    ingredients: ["rice", "eggs"],
    optional: ["chicken", "peas", "carrots", "soy sauce", "oil"],
    instructions:
      "Heat a little oil in a skillet, scramble beaten eggs and set aside, then toss in rice and any available vegetables or cooked meat until hot."
  },
  {
    id: "r4",
    title: "Pan-Seared Chicken & Greens",
    ingredients: ["chicken"],
    optional: ["olive oil", "spinach", "garlic", "lemon"],
    instructions:
      "Sear chicken in a skillet until golden and cooked through, then briefly wilt greens in the pan with seasoning before serving."
  },
  {
    id: "r5",
    title: "Banana Oat Breakfast Bowl",
    ingredients: ["bananas"],
    optional: ["milk", "oats", "peanut butter", "cinnamon"],
    instructions:
      "Slice bananas over oats or cereal, add milk or a spoonful of nut butter if on hand, and top with cinnamon."
  }
];

export function matchRecipesToInventory(inventory = []) {
  const inventoryNames = inventory
    .map((item) => String(item?.name || "").toLowerCase().trim())
    .filter(Boolean);

  return RECIPES.map((recipe) => {
    const usedIngredients = recipe.ingredients.filter((req) =>
      inventoryNames.some((invName) => invName.includes(req.toLowerCase()))
    );
    const missingIngredients = recipe.ingredients.filter(
      (req) => !inventoryNames.some((invName) => invName.includes(req.toLowerCase()))
    );

    return {
      id: recipe.id,
      title: recipe.title,
      usedIngredients,
      missingIngredients,
      canMakeNow: missingIngredients.length === 0,
      instructions: recipe.instructions
    };
  }).sort((a, b) => a.missingIngredients.length - b.missingIngredients.length);
}