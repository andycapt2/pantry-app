const RECIPES = [
  // ================= MAINS & COMFORT CLASSICS =================
  {
    id: "m1",
    category: "Mains & Comfort Classics",
    title: "Chicken Cutlets",
    prepTime: "25 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Breadcrumbs", keyword: "breadcrumb", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Olive Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Pound chicken thin, dredge in flour, dip in beaten eggs, coat in breadcrumbs, and pan-fry in hot oil until golden and crisp."
  },
  {
    id: "m2",
    category: "Mains & Comfort Classics",
    title: "Stuffed Bell Peppers",
    prepTime: "50 min",
    items: [
      { name: "Bell Peppers", keyword: "bell pepper", qty: 4, unit: "count", location: "Fridge", required: true },
      { name: "Ground Beef", keyword: "ground beef", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Rice", keyword: "rice", qty: 1, unit: "lbs", location: "Pantry", required: true },
      { name: "Marinara Sauce", keyword: "marinara", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Shredded Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Halve and seed bell peppers, stuff with browned beef, cooked rice, and marinara, top with cheese, and bake until tender."
  },
  {
    id: "m3",
    category: "Mains & Comfort Classics",
    title: "Baked Feta Pasta",
    prepTime: "35 min",
    items: [
      { name: "Pasta", keyword: "pasta", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Feta Cheese", keyword: "feta", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Cherry Tomatoes", keyword: "tomato", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Bake feta block and cherry tomatoes drizzled with olive oil until burst and creamy, mash together, and toss with hot pasta."
  },
  {
    id: "m4",
    category: "Mains & Comfort Classics",
    title: "Baked Pork Chops",
    prepTime: "30 min",
    items: [
      { name: "Pork Chops", keyword: "pork chop", qty: 4, unit: "count", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Garlic Powder", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Paprika", keyword: "paprika", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Rub pork chops with oil and pantry spices, then bake at 400°F until tender and cooked through."
  },
  {
    id: "m5",
    category: "Mains & Comfort Classics",
    title: "Meatballs",
    prepTime: "35 min",
    items: [
      { name: "Ground Beef", keyword: "ground beef", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Breadcrumbs", keyword: "breadcrumb", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Marinara Sauce", keyword: "marinara", qty: 1, unit: "can", location: "Pantry", required: false },
      { name: "Parmesan Cheese", keyword: "parmesan", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Mix ground meat, breadcrumbs, egg, and seasonings into balls, bake or brown in a skillet, and simmer in marinara."
  },
  {
    id: "m6",
    category: "Mains & Comfort Classics",
    title: "Chicken Fried Steak",
    prepTime: "35 min",
    items: [
      { name: "Cube Steak", keyword: "steak", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Cooking Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Dredge tenderized steaks in seasoned flour, egg-milk wash, and flour again; pan-fry crisp and serve with pan milk gravy."
  },
  {
    id: "m7",
    category: "Mains & Comfort Classics",
    title: "Chicken Enchiladas",
    prepTime: "40 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Tortillas", keyword: "tortilla", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Enchilada Sauce", keyword: "enchilada", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Shredded Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Roll shredded cooked chicken and cheese inside tortillas, place in a baking dish, cover with enchilada sauce and cheese, and bake."
  },
  {
    id: "m8",
    category: "Mains & Comfort Classics",
    title: "Eggplant Parmesan",
    prepTime: "50 min",
    items: [
      { name: "Eggplant", keyword: "eggplant", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Breadcrumbs", keyword: "breadcrumb", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Marinara Sauce", keyword: "marinara", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Mozzarella Cheese", keyword: "mozzarella", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Bread and bake or pan-fry sliced eggplant, layer with marinara and mozzarella, and bake until bubbling."
  },
  {
    id: "m9",
    category: "Mains & Comfort Classics",
    title: "Chicken Fettuccine Alfredo",
    prepTime: "30 min",
    items: [
      { name: "Fettuccine Pasta", keyword: "fettuccine", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Chicken Breast", keyword: "chicken", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Heavy Cream", keyword: "cream", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Parmesan Cheese", keyword: "parmesan", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Sear sliced chicken, simmer butter and heavy cream with grated parmesan, and toss with cooked fettuccine."
  },
  {
    id: "m10",
    category: "Mains & Comfort Classics",
    title: "Grilled Steak",
    prepTime: "20 min",
    items: [
      { name: "Steak", keyword: "steak", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Season steak generously, sear over high heat on the grill to desired doneness, and rest topped with herb butter."
  },
  {
    id: "m11",
    category: "Mains & Comfort Classics",
    title: "Air Fryer Wings",
    prepTime: "25 min",
    items: [
      { name: "Chicken Wings", keyword: "wing", qty: 2, unit: "lbs", location: "Fridge", required: true },
      { name: "Baking Powder", keyword: "baking powder", qty: 1, unit: "can", location: "Pantry", required: false },
      { name: "Wing Sauce", keyword: "sauce", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Pat wings dry, season lightly, air-fry at 380°F flipping halfway until crispy, and toss in your favorite sauce."
  },
  {
    id: "m12",
    category: "Mains & Comfort Classics",
    title: "Coq au Vin",
    prepTime: "65 min",
    items: [
      { name: "Chicken Thighs", keyword: "chicken", qty: 2, unit: "lbs", location: "Fridge", required: true },
      { name: "Red Wine", keyword: "wine", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Mushrooms", keyword: "mushroom", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Bacon", keyword: "bacon", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Render bacon, brown chicken, sauté mushrooms and onions, and braise slowly in red wine and broth until tender."
  },
  {
    id: "m13",
    category: "Mains & Comfort Classics",
    title: "Chicken Francese",
    prepTime: "30 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Lemon", keyword: "lemon", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Flour and egg-dip thin chicken cutlets, pan-sear golden, and simmer briefly in a bright lemon-butter pan sauce."
  },
  {
    id: "m14",
    category: "Mains & Comfort Classics",
    title: "Greek Salad",
    prepTime: "15 min",
    items: [
      { name: "Cucumber", keyword: "cucumber", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Tomatoes", keyword: "tomato", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Feta Cheese", keyword: "feta", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Kalamata Olives", keyword: "olive", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Red Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Toss chopped cucumber, tomatoes, olives, red onion, and feta with olive oil, vinegar or lemon, and oregano."
  },
  {
    id: "m15",
    category: "Mains & Comfort Classics",
    title: "Baked Salmon",
    prepTime: "20 min",
    items: [
      { name: "Salmon Fillets", keyword: "salmon", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: false },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Brush salmon fillets with olive oil, garlic, and lemon juice, then roast at 400°F for 12–15 minutes until flaky."
  },
  {
    id: "m16",
    category: "Mains & Comfort Classics",
    title: "Pan-Fried Salmon",
    prepTime: "15 min",
    items: [
      { name: "Salmon Fillets", keyword: "salmon", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Sear salmon skin-side down in hot oil until crisp, flip briefly to finish, and baste with butter and lemon."
  },
  {
    id: "m17",
    category: "Mains & Comfort Classics",
    title: "Pulled Pork",
    prepTime: "4 hrs",
    items: [
      { name: "Pork Shoulder", keyword: "pork", qty: 3, unit: "lbs", location: "Fridge", required: true },
      { name: "Barbecue Sauce", keyword: "barbecue", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Burger Buns", keyword: "bun", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Season pork shoulder and slow-cook until fork-tender, shred with forks, and toss with barbecue sauce or pan juices."
  },
  {
    id: "m18",
    category: "Mains & Comfort Classics",
    title: "Pizza Dough",
    prepTime: "90 min",
    items: [
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Active Dry Yeast", keyword: "yeast", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Dissolve yeast in warm water, knead with flour, salt, and olive oil, let rise until doubled, and stretch for pizza."
  },
  {
    id: "m19",
    category: "Mains & Comfort Classics",
    title: "Pot Roast",
    prepTime: "3.5 hrs",
    items: [
      { name: "Beef Chuck Roast", keyword: "beef", qty: 3, unit: "lbs", location: "Fridge", required: true },
      { name: "Potatoes", keyword: "potato", qty: 2, unit: "lbs", location: "Pantry", required: true },
      { name: "Carrots", keyword: "carrot", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Beef Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Sear chuck roast, add broth, onions, carrots, and potatoes, and braise covered until melt-in-your-mouth tender."
  },
  {
    id: "m20",
    category: "Mains & Comfort Classics",
    title: "Spaghetti with Oil and Garlic",
    prepTime: "20 min",
    items: [
      { name: "Spaghetti", keyword: "spaghetti", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Parmesan Cheese", keyword: "parmesan", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Sizzle sliced garlic gently in olive oil with chili flakes, toss with al dente spaghetti and pasta water, and finish with parmesan."
  },
  {
    id: "m21",
    category: "Mains & Comfort Classics",
    title: "Grilled Pork Chops",
    prepTime: "20 min",
    items: [
      { name: "Pork Chops", keyword: "pork chop", qty: 4, unit: "count", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Brown Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Coat pork chops in a sweet-savory spice rub and grill over medium-high heat until nicely charred and juicy."
  },
  {
    id: "m22",
    category: "Mains & Comfort Classics",
    title: "Chicken Broccoli Casserole",
    prepTime: "40 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Broccoli", keyword: "broccoli", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Cream of Chicken Soup", keyword: "soup", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Combine cooked diced chicken, broccoli, creamy soup, and cheese in a baking dish, top with crumbs, and bake until bubbly."
  },
  {
    id: "m23",
    category: "Mains & Comfort Classics",
    title: "Chili",
    prepTime: "45 min",
    items: [
      { name: "Ground Beef", keyword: "ground beef", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Kidney Beans", keyword: "bean", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Diced Tomatoes", keyword: "tomato", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Chili Powder", keyword: "chili", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Brown beef with onions, stir in tomatoes, beans, chili powder, and cumin, and simmer until thick and rich."
  },
  {
    id: "m24",
    category: "Mains & Comfort Classics",
    title: "Shrimp and Grits",
    prepTime: "30 min",
    items: [
      { name: "Shrimp", keyword: "shrimp", qty: 1, unit: "lbs", location: "Freezer", required: true },
      { name: "Grits", keyword: "grits", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: false },
      { name: "Bacon", keyword: "bacon", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Simmer creamy cheese grits, sauté seasoned shrimp with garlic and butter, and spoon shrimp over warm grits."
  },
  {
    id: "m25",
    category: "Mains & Comfort Classics",
    title: "Baked Ziti",
    prepTime: "45 min",
    items: [
      { name: "Ziti Pasta", keyword: "ziti", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Marinara Sauce", keyword: "marinara", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Ricotta Cheese", keyword: "ricotta", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Mozzarella Cheese", keyword: "mozzarella", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Toss cooked ziti with marinara and dollops of ricotta, top with mozzarella, and bake until golden and bubbly."
  },
  {
    id: "m26",
    category: "Mains & Comfort Classics",
    title: "Lemon Chicken Breasts",
    prepTime: "25 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Lemon", keyword: "lemon", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Pan-sear seasoned chicken breasts, deglaze with lemon juice and broth, and swirl in butter for a bright pan sauce."
  },
  {
    id: "m27",
    category: "Mains & Comfort Classics",
    title: "Barbecue Ribs",
    prepTime: "3 hrs",
    items: [
      { name: "Pork Ribs", keyword: "rib", qty: 2.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Barbecue Sauce", keyword: "barbecue", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Season ribs, bake covered low and slow until tender, brush with barbecue sauce, and broil briefly to caramelize."
  },
  {
    id: "m28",
    category: "Mains & Comfort Classics",
    title: "Sausage Gravy",
    prepTime: "20 min",
    items: [
      { name: "Breakfast Sausage", keyword: "sausage", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Brown crumbled sausage, whisk in flour for 1 minute, gradually stir in milk, and simmer with black pepper until thick."
  },
  {
    id: "m29",
    category: "Mains & Comfort Classics",
    title: "Chicken and Rice",
    prepTime: "40 min",
    items: [
      { name: "Chicken Thighs", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Rice", keyword: "rice", qty: 1, unit: "lbs", location: "Pantry", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Brown seasoned chicken, add rice and broth to the same pan, cover, and simmer or bake until rice absorbs the liquid."
  },
  {
    id: "m30",
    category: "Mains & Comfort Classics",
    title: "Prime Rib Roast",
    prepTime: "2.5 hrs",
    items: [
      { name: "Standing Rib Roast", keyword: "rib", qty: 4, unit: "lbs", location: "Fridge", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Coat rib roast with garlic herb butter, roast until desired internal temperature, and rest 20 minutes before slicing."
  },
  {
    id: "m31",
    category: "Mains & Comfort Classics",
    title: "Chicken Marsala",
    prepTime: "30 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Mushrooms", keyword: "mushroom", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Marsala Wine", keyword: "marsala", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Dredge chicken in flour, brown in butter, sauté mushrooms, and simmer in Marsala wine and broth until glossy."
  },
  {
    id: "m32",
    category: "Mains & Comfort Classics",
    title: "Air Fryer Steak",
    prepTime: "15 min",
    items: [
      { name: "Steak", keyword: "steak", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Brush steak with oil and seasoning, air-fry at 400°F flipping halfway until browned outside and tender inside."
  },
  {
    id: "m33",
    category: "Mains & Comfort Classics",
    title: "Shrimp Scampi",
    prepTime: "20 min",
    items: [
      { name: "Shrimp", keyword: "shrimp", qty: 1, unit: "lbs", location: "Freezer", required: true },
      { name: "Spaghetti", keyword: "pasta", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Sauté shrimp in butter and garlic, add lemon juice and white wine or broth, and toss over cooked pasta."
  },
  {
    id: "m34",
    category: "Mains & Comfort Classics",
    title: "Chicken Spaghetti",
    prepTime: "45 min",
    items: [
      { name: "Spaghetti", keyword: "spaghetti", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Cream of Mushroom Soup", keyword: "soup", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Combine cooked spaghetti, shredded chicken, creamy soup, and cheddar cheese in a baking dish and bake until bubbly."
  },
  {
    id: "m35",
    category: "Mains & Comfort Classics",
    title: "Meatloaf",
    prepTime: "60 min",
    items: [
      { name: "Ground Beef", keyword: "ground beef", qty: 2, unit: "lbs", location: "Fridge", required: true },
      { name: "Breadcrumbs", keyword: "breadcrumb", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Ketchup", keyword: "ketchup", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Mix ground beef, breadcrumbs, eggs, onion, and seasonings into a loaf, brush with ketchup glaze, and bake until cooked through."
  },
  {
    id: "m36",
    category: "Mains & Comfort Classics",
    title: "Beef Stroganoff",
    prepTime: "35 min",
    items: [
      { name: "Beef Sirloin", keyword: "beef", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Mushrooms", keyword: "mushroom", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Sour Cream", keyword: "sour cream", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Egg Noodles", keyword: "noodle", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Beef Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true }
    ],
    instructions: "Sear sliced beef, sauté mushrooms, simmer in beef broth, stir in sour cream off heat, and serve over egg noodles."
  },
  {
    id: "m37",
    category: "Mains & Comfort Classics",
    title: "Roast Chicken",
    prepTime: "75 min",
    items: [
      { name: "Whole Chicken", keyword: "chicken", qty: 4, unit: "lbs", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: false },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Rub whole chicken with butter and salt, stuff cavity with lemon and garlic, and roast at 425°F until golden and juicy."
  },
  {
    id: "m38",
    category: "Mains & Comfort Classics",
    title: "Beef Bourguignon",
    prepTime: "2.5 hrs",
    items: [
      { name: "Beef Chuck Roast", keyword: "beef", qty: 2.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Red Wine", keyword: "wine", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Mushrooms", keyword: "mushroom", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Carrots", keyword: "carrot", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Bacon", keyword: "bacon", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Brown cubed beef and bacon, add red wine, broth, carrots, onions, and mushrooms, and braise slowly until rich and tender."
  },
  {
    id: "m39",
    category: "Mains & Comfort Classics",
    title: "Spaghetti alla Carbonara",
    prepTime: "25 min",
    items: [
      { name: "Spaghetti", keyword: "spaghetti", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 4, unit: "count", location: "Fridge", required: true },
      { name: "Bacon", keyword: "bacon", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Parmesan Cheese", keyword: "parmesan", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Crisp chopped bacon, toss hot spaghetti with bacon fat, and quickly stir in beaten eggs, grated cheese, and black pepper off heat."
  },
  {
    id: "m40",
    category: "Mains & Comfort Classics",
    title: "Pan Fried Pork Chops",
    prepTime: "20 min",
    items: [
      { name: "Pork Chops", keyword: "pork chop", qty: 4, unit: "count", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Season pork chops and sear in a hot skillet with oil until golden brown on both sides and cooked through."
  },
  {
    id: "m41",
    category: "Mains & Comfort Classics",
    title: "Kalbi (Korean Short Ribs)",
    prepTime: "30 min",
    items: [
      { name: "Beef Short Ribs", keyword: "rib", qty: 2, unit: "lbs", location: "Fridge", required: true },
      { name: "Soy Sauce", keyword: "soy sauce", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Brown Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Marinate flanken-cut beef short ribs in soy sauce, brown sugar, garlic, and sesame oil, then grill or sear hot and fast."
  },
  {
    id: "m42",
    category: "Mains & Comfort Classics",
    title: "Tuna Salad",
    prepTime: "10 min",
    items: [
      { name: "Canned Tuna", keyword: "tuna", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Mayonnaise", keyword: "mayo", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Celery", keyword: "celery", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Drain canned tuna and mix with mayonnaise, diced celery, salt, and pepper for sandwiches or crackers."
  },
  {
    id: "m43",
    category: "Mains & Comfort Classics",
    title: "Roasted Pork Shoulder",
    prepTime: "3.5 hrs",
    items: [
      { name: "Pork Shoulder", keyword: "pork", qty: 4, unit: "lbs", location: "Fridge", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Olive Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Score and season pork shoulder generously, roast low and slow until tender, and rest before slicing or pulling."
  },
  {
    id: "m44",
    category: "Mains & Comfort Classics",
    title: "Salisbury Steak",
    prepTime: "35 min",
    items: [
      { name: "Ground Beef", keyword: "ground beef", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Breadcrumbs", keyword: "breadcrumb", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Beef Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Mushrooms", keyword: "mushroom", qty: 1, unit: "carton", location: "Fridge", required: false },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Form seasoned beef patties, brown in a skillet, and simmer in savory onion-mushroom brown gravy."
  },
  {
    id: "m45",
    category: "Mains & Comfort Classics",
    title: "Penne alla Vodka",
    prepTime: "30 min",
    items: [
      { name: "Penne Pasta", keyword: "penne", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Marinara Sauce", keyword: "marinara", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Heavy Cream", keyword: "cream", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Parmesan Cheese", keyword: "parmesan", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Simmer tomato sauce with a splash of vodka, stir in heavy cream and parmesan, and toss with cooked penne."
  },
  {
    id: "m46",
    category: "Mains & Comfort Classics",
    title: "Beef Wellington",
    prepTime: "90 min",
    items: [
      { name: "Beef Tenderloin", keyword: "beef", qty: 2, unit: "lbs", location: "Fridge", required: true },
      { name: "Puff Pastry", keyword: "pastry", qty: 1, unit: "box", location: "Freezer", required: true },
      { name: "Mushrooms", keyword: "mushroom", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Eggs", keyword: "egg", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Sear beef tenderloin, coat in finely cooked mushroom duxelles, wrap in puff pastry brushed with egg wash, and bake golden."
  },
  {
    id: "m47",
    category: "Mains & Comfort Classics",
    title: "Sheet Pan Chicken Fajitas",
    prepTime: "30 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Bell Peppers", keyword: "bell pepper", qty: 3, unit: "count", location: "Fridge", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Tortillas", keyword: "tortilla", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Toss sliced chicken, bell peppers, and onions with oil and fajita seasoning on a sheet pan and roast at 425°F."
  },
  {
    id: "m48",
    category: "Mains & Comfort Classics",
    title: "Roast Turkey",
    prepTime: "3.5 hrs",
    items: [
      { name: "Whole Turkey", keyword: "turkey", qty: 12, unit: "lbs", location: "Freezer", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: false }
    ],
    instructions: "Rub thawed turkey with herb butter, roast until breast reaches 165°F, and rest 30 minutes before carving."
  },
  {
    id: "m49",
    category: "Mains & Comfort Classics",
    title: "Marry Me Chicken",
    prepTime: "30 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Heavy Cream", keyword: "cream", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Sun-Dried Tomatoes", keyword: "tomato", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Parmesan Cheese", keyword: "parmesan", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Sear chicken cutlets, then simmer in a creamy garlic, parmesan, and sun-dried tomato pan sauce."
  },
  {
    id: "m50",
    category: "Mains & Comfort Classics",
    title: "Gochujang Buttered Noodles",
    prepTime: "15 min",
    items: [
      { name: "Noodles", keyword: "noodle", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Gochujang", keyword: "gochujang", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Melt butter with garlic, gochujang, and a splash of soy or honey, then toss with hot noodles and pasta water."
  },
  {
    id: "m51",
    category: "Mains & Comfort Classics",
    title: "Creamy White Chili",
    prepTime: "40 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "White Beans", keyword: "bean", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Green Chiles", keyword: "chile", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Cream Cheese", keyword: "cream cheese", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Simmer shredded chicken, white beans, green chiles, cumin, and broth, then melt in cream cheese until velvety."
  },
  {
    id: "m52",
    category: "Mains & Comfort Classics",
    title: "Chicken Potpie",
    prepTime: "55 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Pie Crust", keyword: "crust", qty: 1, unit: "box", location: "Fridge", required: true },
      { name: "Mixed Vegetables", keyword: "vegetable", qty: 1, unit: "bag", location: "Freezer", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: false }
    ],
    instructions: "Make a creamy chicken and vegetable filling, spoon into a pie dish, top with crust, and bake until golden brown."
  },
  {
    id: "m53",
    category: "Mains & Comfort Classics",
    title: "Chicken Fajitas",
    prepTime: "25 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Bell Peppers", keyword: "bell pepper", qty: 3, unit: "count", location: "Fridge", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Tortillas", keyword: "tortilla", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Sear spiced chicken strips in a hot skillet with sliced peppers and onions until charred at the edges."
  },
  {
    id: "m54",
    category: "Mains & Comfort Classics",
    title: "Best Lasagna",
    prepTime: "75 min",
    items: [
      { name: "Lasagna Noodles", keyword: "lasagna", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Ground Beef", keyword: "ground beef", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Marinara Sauce", keyword: "marinara", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Ricotta Cheese", keyword: "ricotta", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Mozzarella Cheese", keyword: "mozzarella", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Layer meat sauce, lasagna noodles, ricotta mixture, and mozzarella, then bake covered and uncover to brown."
  },
  {
    id: "m55",
    category: "Mains & Comfort Classics",
    title: "Cheesy Meat Loaf",
    prepTime: "60 min",
    items: [
      { name: "Ground Beef", keyword: "ground beef", qty: 2, unit: "lbs", location: "Fridge", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Breadcrumbs", keyword: "breadcrumb", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Mix seasoned beef, breadcrumbs, eggs, and cheddar cheese, shape into a loaf, and bake topped with extra melted cheese."
  },
  {
    id: "m56",
    category: "Mains & Comfort Classics",
    title: "Baked Spaghetti with Cream of Mushroom Soup",
    prepTime: "45 min",
    items: [
      { name: "Spaghetti", keyword: "spaghetti", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Cream of Mushroom Soup", keyword: "mushroom", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Ground Beef", keyword: "ground beef", qty: 1, unit: "lbs", location: "Fridge", required: false },
      { name: "Shredded Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Toss cooked spaghetti with cream of mushroom soup, optional browned beef, and cheese, then bake until bubbling."
  },

  // ================= SOUPS & STEWS =================
  {
    id: "s1",
    category: "Soups & Stews",
    title: "Chicken Soup",
    prepTime: "45 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 2, unit: "carton", location: "Pantry", required: true },
      { name: "Carrots", keyword: "carrot", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Celery", keyword: "celery", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Egg Noodles", keyword: "noodle", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Simmer chicken, carrots, celery, and onion in broth until tender, shred chicken, and cook noodles or rice right in the pot."
  },
  {
    id: "s2",
    category: "Soups & Stews",
    title: "French Onion Soup",
    prepTime: "60 min",
    items: [
      { name: "Yellow Onions", keyword: "onion", qty: 3, unit: "lbs", location: "Pantry", required: true },
      { name: "Beef Broth", keyword: "broth", qty: 2, unit: "carton", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "French Bread", keyword: "bread", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Gruyere or Swiss Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Caramelize sliced onions slowly in butter, simmer in beef broth, ladle into bowls, and broil with bread and melted cheese."
  },
  {
    id: "s3",
    category: "Soups & Stews",
    title: "Chicken Tortilla Soup",
    prepTime: "35 min",
    items: [
      { name: "Chicken Breast", keyword: "chicken", qty: 1.5, unit: "lbs", location: "Fridge", required: true },
      { name: "Diced Tomatoes", keyword: "tomato", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Black Beans", keyword: "bean", qty: 1, unit: "can", location: "Pantry", required: false },
      { name: "Tortilla Chips", keyword: "tortilla", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Simmer shredded chicken, tomatoes, beans, broth, and taco spices; serve topped with tortilla strips and cheese."
  },
  {
    id: "s4",
    category: "Soups & Stews",
    title: "Minestrone Soup",
    prepTime: "40 min",
    items: [
      { name: "Diced Tomatoes", keyword: "tomato", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Cannellini or Kidney Beans", keyword: "bean", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Vegetable Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Carrots", keyword: "carrot", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Small Pasta", keyword: "pasta", qty: 1, unit: "box", location: "Pantry", required: false }
    ],
    instructions: "Simmer diced vegetables, beans, tomatoes, and broth, then stir in small pasta until tender."
  },
  {
    id: "s5",
    category: "Soups & Stews",
    title: "Zuppa Toscana",
    prepTime: "35 min",
    items: [
      { name: "Italian Sausage", keyword: "sausage", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Potatoes", keyword: "potato", qty: 1.5, unit: "lbs", location: "Pantry", required: true },
      { name: "Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Kale or Spinach", keyword: "kale", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Heavy Cream", keyword: "cream", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Brown Italian sausage, simmer sliced potatoes in broth until tender, and stir in kale and heavy cream."
  },
  {
    id: "s6",
    category: "Soups & Stews",
    title: "Tomato Basil Soup",
    prepTime: "30 min",
    items: [
      { name: "Crushed Tomatoes", keyword: "tomato", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Vegetable or Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Fresh Basil", keyword: "basil", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Heavy Cream", keyword: "cream", qty: 1, unit: "carton", location: "Fridge", required: false }
    ],
    instructions: "Simmer crushed tomatoes with sautéed garlic and broth, blend smooth with fresh basil, and swirl in cream if desired."
  },
  {
    id: "s7",
    category: "Soups & Stews",
    title: "Old-Fashioned Beef Stew",
    prepTime: "2 hrs",
    items: [
      { name: "Beef Stew Meat", keyword: "beef", qty: 2, unit: "lbs", location: "Fridge", required: true },
      { name: "Potatoes", keyword: "potato", qty: 1.5, unit: "lbs", location: "Pantry", required: true },
      { name: "Carrots", keyword: "carrot", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Beef Broth", keyword: "broth", qty: 2, unit: "carton", location: "Pantry", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Brown beef cubes, simmer in beef broth with herbs until tender, then add potatoes and carrots until cooked through."
  },
  {
    id: "s8",
    category: "Soups & Stews",
    title: "Red Lentil Soup",
    prepTime: "30 min",
    items: [
      { name: "Red Lentils", keyword: "lentil", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Vegetable or Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Carrots", keyword: "carrot", qty: 1, unit: "bag", location: "Fridge", required: false },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Sauté aromatics with cumin, add rinsed red lentils and broth, simmer 20 minutes until soft, and brighten with lemon."
  },
  {
    id: "s9",
    category: "Soups & Stews",
    title: "Roasted Tomato and White Bean Stew",
    prepTime: "35 min",
    items: [
      { name: "Cannellini Beans", keyword: "bean", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Tomatoes", keyword: "tomato", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Vegetable Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Roast tomatoes and garlic until blistered, then simmer with white beans and broth into a hearty stew."
  },
  {
    id: "s10",
    category: "Soups & Stews",
    title: "Lemony Shrimp and Bean Stew",
    prepTime: "25 min",
    items: [
      { name: "Shrimp", keyword: "shrimp", qty: 1, unit: "lbs", location: "Freezer", required: true },
      { name: "White Beans", keyword: "bean", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Chicken or Seafood Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true }
    ],
    instructions: "Simmer white beans in garlic broth, add shrimp for 3–4 minutes until pink, and finish with fresh lemon juice."
  },
  {
    id: "s11",
    category: "Soups & Stews",
    title: "Coconut-Miso Salmon Curry",
    prepTime: "25 min",
    items: [
      { name: "Salmon Fillets", keyword: "salmon", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Coconut Milk", keyword: "coconut milk", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Miso Paste", keyword: "miso", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Spinach", keyword: "spinach", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Simmer coconut milk with whisked miso paste and aromatics, poach salmon chunks gently, and wilt in spinach."
  },
  {
    id: "s12",
    category: "Soups & Stews",
    title: "Cheeseburger Soup",
    prepTime: "35 min",
    items: [
      { name: "Ground Beef", keyword: "ground beef", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Potatoes", keyword: "potato", qty: 1, unit: "lbs", location: "Pantry", required: true },
      { name: "Chicken or Beef Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Brown beef, simmer diced potatoes in broth until tender, and stir in milk and shredded cheddar until smooth."
  },
  {
    id: "s13",
    category: "Soups & Stews",
    title: "Cauliflower Soup",
    prepTime: "35 min",
    items: [
      { name: "Cauliflower", keyword: "cauliflower", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Vegetable or Chicken Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Onion", keyword: "onion", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Heavy Cream", keyword: "cream", qty: 1, unit: "carton", location: "Fridge", required: false }
    ],
    instructions: "Simmer cauliflower florets and sautéed onion in broth until tender, then blend until velvety smooth."
  },
  {
    id: "s14",
    category: "Soups & Stews",
    title: "Tortellini Soup",
    prepTime: "25 min",
    items: [
      { name: "Cheese Tortellini", keyword: "tortellini", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Chicken or Vegetable Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true },
      { name: "Diced Tomatoes", keyword: "tomato", qty: 1, unit: "can", location: "Pantry", required: false },
      { name: "Spinach", keyword: "spinach", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Bring broth and tomatoes to a simmer, boil cheese tortellini for 4–5 minutes, and stir in spinach until wilted."
  },
  {
    id: "s15",
    category: "Soups & Stews",
    title: "Stuffed Pepper Soup",
    prepTime: "40 min",
    items: [
      { name: "Ground Beef", keyword: "ground beef", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Bell Peppers", keyword: "bell pepper", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Diced Tomatoes", keyword: "tomato", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Rice", keyword: "rice", qty: 1, unit: "lbs", location: "Pantry", required: true },
      { name: "Beef Broth", keyword: "broth", qty: 1, unit: "carton", location: "Pantry", required: true }
    ],
    instructions: "Brown beef with chopped bell peppers, add tomatoes, broth, and rice, and simmer until rice is tender."
  },

  // ================= SIDES, BREAKFAST & BREADS =================
  {
    id: "sb1",
    category: "Sides, Breakfast & Breads",
    title: "Garlic Roasted Potatoes",
    prepTime: "35 min",
    items: [
      { name: "Potatoes", keyword: "potato", qty: 2, unit: "lbs", location: "Pantry", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Toss cubed potatoes with olive oil, minced garlic, salt, and pepper, and roast at 425°F until crisp."
  },
  {
    id: "sb2",
    category: "Sides, Breakfast & Breads",
    title: "Twice-Baked Potatoes",
    prepTime: "75 min",
    items: [
      { name: "Russet Potatoes", keyword: "potato", qty: 4, unit: "count", location: "Pantry", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Sour Cream", keyword: "sour cream", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Bacon", keyword: "bacon", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Bake potatoes, scoop out centers, mash with butter, sour cream, cheese, and bacon, refill skins, and bake again."
  },
  {
    id: "sb3",
    category: "Sides, Breakfast & Breads",
    title: "Potato Salad",
    prepTime: "30 min",
    items: [
      { name: "Potatoes", keyword: "potato", qty: 2, unit: "lbs", location: "Pantry", required: true },
      { name: "Mayonnaise", keyword: "mayo", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Eggs", keyword: "egg", qty: 3, unit: "count", location: "Fridge", required: false },
      { name: "Celery", keyword: "celery", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Boil cubed potatoes until fork-tender, cool, and toss with mayonnaise, mustard, diced celery, and chopped boiled eggs."
  },
  {
    id: "sb4",
    category: "Sides, Breakfast & Breads",
    title: "Roasted Sweet Potatoes",
    prepTime: "30 min",
    items: [
      { name: "Sweet Potatoes", keyword: "sweet potato", qty: 2, unit: "lbs", location: "Pantry", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Toss cubed sweet potatoes with olive oil and salt, then roast at 425°F until caramelized at the edges."
  },
  {
    id: "sb5",
    category: "Sides, Breakfast & Breads",
    title: "Air Fryer Fries",
    prepTime: "20 min",
    items: [
      { name: "Russet Potatoes", keyword: "potato", qty: 2, unit: "lbs", location: "Pantry", required: true },
      { name: "Cooking Oil", keyword: "oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Cut potatoes into strips, toss lightly with oil and salt, and air-fry at 380°F shaking halfway until crisp."
  },
  {
    id: "sb6",
    category: "Sides, Breakfast & Breads",
    title: "Baked Macaroni and Cheese",
    prepTime: "40 min",
    items: [
      { name: "Elbow Macaroni", keyword: "macaroni", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true }
    ],
    instructions: "Make a butter-flour-milk cheese sauce, stir in cooked macaroni, transfer to a dish, and bake until golden."
  },
  {
    id: "sb7",
    category: "Sides, Breakfast & Breads",
    title: "Grilled Corn",
    prepTime: "15 min",
    items: [
      { name: "Corn on the Cob", keyword: "corn", qty: 4, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Brush shucked corn with butter or oil and grill turning occasionally until lightly charred and tender."
  },
  {
    id: "sb8",
    category: "Sides, Breakfast & Breads",
    title: "Broccoli Salad",
    prepTime: "15 min",
    items: [
      { name: "Broccoli", keyword: "broccoli", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Mayonnaise", keyword: "mayo", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Bacon", keyword: "bacon", qty: 1, unit: "bag", location: "Fridge", required: false },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: false }
    ],
    instructions: "Toss bite-size raw broccoli florets with crisp crumbled bacon, cheddar, and a sweet-tangy mayo dressing."
  },
  {
    id: "sb9",
    category: "Sides, Breakfast & Breads",
    title: "Roasted Brussels Sprouts",
    prepTime: "25 min",
    items: [
      { name: "Brussels Sprouts", keyword: "brussels", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Halve Brussels sprouts, toss with olive oil and salt, and roast cut-side down at 425°F until crispy."
  },
  {
    id: "sb10",
    category: "Sides, Breakfast & Breads",
    title: "Skillet Corn Bread",
    prepTime: "30 min",
    items: [
      { name: "Cornmeal", keyword: "cornmeal", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Eggs", keyword: "egg", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Whisk cornmeal, flour, baking powder, milk, egg, and melted butter, pour into a hot greased skillet, and bake golden."
  },
  {
    id: "sb11",
    category: "Sides, Breakfast & Breads",
    title: "Garlic Sauteed Spinach",
    prepTime: "10 min",
    items: [
      { name: "Spinach", keyword: "spinach", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Garlic", keyword: "garlic", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Sauté sliced garlic in olive oil for 30 seconds, add spinach, and toss 2 minutes until bright green and wilted."
  },
  {
    id: "sb12",
    category: "Sides, Breakfast & Breads",
    title: "Sweet Potato Casserole",
    prepTime: "45 min",
    items: [
      { name: "Sweet Potatoes", keyword: "sweet potato", qty: 2.5, unit: "lbs", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Brown Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Pecans or Marshmallows", keyword: "pecan", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Mash cooked sweet potatoes with butter and brown sugar, spread in a dish, add topping, and bake until warm."
  },
  {
    id: "sb13",
    category: "Sides, Breakfast & Breads",
    title: "Roasted Baby Potatoes",
    prepTime: "30 min",
    items: [
      { name: "Baby Potatoes", keyword: "potato", qty: 1.5, unit: "lbs", location: "Pantry", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Toss halved baby potatoes with olive oil, salt, pepper, and herbs, then roast at 425°F until golden."
  },
  {
    id: "sb14",
    category: "Sides, Breakfast & Breads",
    title: "Roasted Asparagus",
    prepTime: "15 min",
    items: [
      { name: "Asparagus", keyword: "asparagus", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Trim asparagus spears, toss with olive oil and salt, roast at 425°F for 10–12 minutes, and finish with lemon."
  },
  {
    id: "sb15",
    category: "Sides, Breakfast & Breads",
    title: "Roasted Carrots",
    prepTime: "25 min",
    items: [
      { name: "Carrots", keyword: "carrot", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Olive Oil", keyword: "olive oil", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Toss peeled carrot sticks with olive oil, salt, and pepper, and roast at 425°F until tender and sweet."
  },
  {
    id: "sb16",
    category: "Sides, Breakfast & Breads",
    title: "French Toast",
    prepTime: "15 min",
    items: [
      { name: "Bread", keyword: "bread", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 3, unit: "count", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Dip bread slices in whisked eggs, milk, and cinnamon, then griddle in butter until golden brown on both sides."
  },
  {
    id: "sb17",
    category: "Sides, Breakfast & Breads",
    title: "Tater Tot Breakfast Casserole",
    prepTime: "45 min",
    items: [
      { name: "Tater Tots", keyword: "tater tot", qty: 1, unit: "bag", location: "Freezer", required: true },
      { name: "Eggs", keyword: "egg", qty: 8, unit: "count", location: "Fridge", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Breakfast Sausage or Bacon", keyword: "sausage", qty: 1, unit: "lbs", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: false }
    ],
    instructions: "Layer cooked breakfast meat, cheese, and frozen tater tots in a pan, pour whisked eggs over top, and bake until set."
  },
  {
    id: "sb18",
    category: "Sides, Breakfast & Breads",
    title: "Cinnamon Baked French Toast",
    prepTime: "45 min",
    items: [
      { name: "Bread", keyword: "bread", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 6, unit: "count", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Brown Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true }
    ],
    instructions: "Cube bread into a baking dish, pour cinnamon-egg-milk custard over it, and bake until puffed and golden."
  },
  {
    id: "sb19",
    category: "Sides, Breakfast & Breads",
    title: "Parker House Rolls",
    prepTime: "90 min",
    items: [
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Active Dry Yeast", keyword: "yeast", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Knead enriched yeast dough, fold buttered rounds in half, let rise until puffy, and bake golden."
  },
  {
    id: "sb20",
    category: "Sides, Breakfast & Breads",
    title: "Overnight Oats",
    prepTime: "5 min",
    items: [
      { name: "Rolled Oats", keyword: "oat", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Yogurt", keyword: "yogurt", qty: 1, unit: "count", location: "Fridge", required: false },
      { name: "Bananas or Berries", keyword: "banana", qty: 1, unit: "bag", location: "Pantry", required: false }
    ],
    instructions: "Stir oats with milk and optional yogurt in a jar, refrigerate overnight, and top with fruit in the morning."
  },
  {
    id: "sb21",
    category: "Sides, Breakfast & Breads",
    title: "Amish Breakfast Casserole",
    prepTime: "50 min",
    items: [
      { name: "Hash Browns", keyword: "hash brown", qty: 1, unit: "bag", location: "Freezer", required: true },
      { name: "Eggs", keyword: "egg", qty: 6, unit: "count", location: "Fridge", required: true },
      { name: "Bacon", keyword: "bacon", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Shredded Cheddar Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Combine crisp bacon, thawed hash browns, beaten eggs, and shredded cheese in a baking dish and bake until golden."
  },
  {
    id: "sb22",
    category: "Sides, Breakfast & Breads",
    title: "Homemade Bread Recipe",
    prepTime: "2 hrs",
    items: [
      { name: "All-Purpose or Bread Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Active Dry Yeast", keyword: "yeast", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Butter or Oil", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Mix flour, warm water, yeast, salt, and fat, knead until smooth, let rise twice, and bake in a loaf pan."
  },

  // ================= DIPS, SAUCES, DRINKS & DESSERTS =================
  {
    id: "dd1",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Deviled Eggs",
    prepTime: "25 min",
    items: [
      { name: "Eggs", keyword: "egg", qty: 6, unit: "count", location: "Fridge", required: true },
      { name: "Mayonnaise", keyword: "mayo", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Mustard", keyword: "mustard", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Hard-boil and halve eggs, mash yolks with mayonnaise, mustard, salt, and pepper, and spoon back into whites."
  },
  {
    id: "dd2",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Pina Colada",
    prepTime: "5 min",
    items: [
      { name: "Frozen Pineapple", keyword: "pineapple", qty: 1, unit: "bag", location: "Freezer", required: true },
      { name: "Cream of Coconut or Coconut Milk", keyword: "coconut", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Rum", keyword: "rum", qty: 1, unit: "count", location: "Pantry", required: false }
    ],
    instructions: "Blend frozen pineapple, coconut cream, and optional rum with ice until thick and frosty."
  },
  {
    id: "dd3",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Cocktail Sauce",
    prepTime: "5 min",
    items: [
      { name: "Ketchup", keyword: "ketchup", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Prepared Horseradish", keyword: "horseradish", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Stir ketchup with prepared horseradish, lemon juice, and a dash of Worcestershire sauce."
  },
  {
    id: "dd4",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Hollandaise Sauce",
    prepTime: "10 min",
    items: [
      { name: "Eggs", keyword: "egg", qty: 3, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Lemon", keyword: "lemon", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Whisk egg yolks and lemon juice gently over warm water while slowly streaming in melted butter until glossy."
  },
  {
    id: "dd5",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Baked Brie",
    prepTime: "20 min",
    items: [
      { name: "Brie Cheese Wheel", keyword: "brie", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Fruit Jam or Honey", keyword: "jam", qty: 1, unit: "count", location: "Pantry", required: false },
      { name: "Crackers or Baguette", keyword: "cracker", qty: 1, unit: "box", location: "Pantry", required: false }
    ],
    instructions: "Bake Brie wheel at 350°F for 12–15 minutes until gooey inside, top with jam or nuts, and serve with crackers."
  },
  {
    id: "dd6",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Spinach Artichoke Dip",
    prepTime: "30 min",
    items: [
      { name: "Spinach", keyword: "spinach", qty: 1, unit: "bag", location: "Fridge", required: true },
      { name: "Artichoke Hearts", keyword: "artichoke", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Cream Cheese", keyword: "cream cheese", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Mozzarella or Parmesan Cheese", keyword: "cheese", qty: 1, unit: "bag", location: "Fridge", required: true }
    ],
    instructions: "Mix softened cream cheese, chopped spinach, artichokes, garlic, and shredded cheese, then bake until bubbling."
  },
  {
    id: "dd7",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Vanilla Buttercream Frosting",
    prepTime: "10 min",
    items: [
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Powdered Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: false },
      { name: "Vanilla Extract", keyword: "vanilla", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Beat softened butter until creamy, gradually whip in powdered sugar, vanilla, and a splash of milk until fluffy."
  },
  {
    id: "dd8",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Frozen Fruit Smoothies",
    prepTime: "5 min",
    items: [
      { name: "Frozen Berries or Fruit", keyword: "frozen", qty: 1, unit: "bag", location: "Freezer", required: true },
      { name: "Milk or Juice", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Bananas", keyword: "banana", qty: 1, unit: "bag", location: "Pantry", required: false },
      { name: "Yogurt", keyword: "yogurt", qty: 1, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Blend frozen fruit, banana, yogurt, and milk or juice until completely smooth."
  },
  {
    id: "dd9",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Chocolate Cake",
    prepTime: "50 min",
    items: [
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Cocoa Powder", keyword: "cocoa", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Whisk dry ingredients with cocoa, mix in eggs, milk, oil, and warm water, and bake at 350°F until a toothpick comes out clean."
  },
  {
    id: "dd10",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Banana Bread",
    prepTime: "65 min",
    items: [
      { name: "Bananas", keyword: "banana", qty: 3, unit: "count", location: "Pantry", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Mash ripe bananas with melted butter, sugar, and egg, fold in flour and baking soda, and bake in a loaf pan."
  },
  {
    id: "dd11",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Chocolate Cake in a Mug",
    prepTime: "5 min",
    items: [
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Cocoa Powder", keyword: "cocoa", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Whisk flour, sugar, cocoa, baking powder, milk, and a splash of oil in a microwave-safe mug and microwave 60–75 seconds."
  },
  {
    id: "dd12",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Banana Pudding",
    prepTime: "20 min",
    items: [
      { name: "Bananas", keyword: "banana", qty: 4, unit: "count", location: "Pantry", required: true },
      { name: "Vanilla Pudding Mix", keyword: "pudding", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true },
      { name: "Vanilla Wafers", keyword: "wafer", qty: 1, unit: "box", location: "Pantry", required: true }
    ],
    instructions: "Whisk pudding mix with cold milk until thick, layer with vanilla wafers and sliced bananas, and chill."
  },
  {
    id: "dd13",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Dump Cakes",
    prepTime: "45 min",
    items: [
      { name: "Canned Fruit Pie Filling", keyword: "pie filling", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "Yellow Cake Mix", keyword: "cake mix", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Spread fruit filling in a baking dish, sprinkle dry cake mix evenly over top, dot with sliced butter, and bake golden."
  },
  {
    id: "dd14",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "No-Bake Cookies",
    prepTime: "15 min",
    items: [
      { name: "Rolled Oats", keyword: "oat", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Peanut Butter", keyword: "peanut butter", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Cocoa Powder", keyword: "cocoa", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Boil butter, sugar, milk, and cocoa for 1 minute, stir in peanut butter and oats, and drop spoonfuls onto wax paper to set."
  },
  {
    id: "dd15",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Chocolate Chip Cookies",
    prepTime: "25 min",
    items: [
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Chocolate Chips", keyword: "chocolate chip", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Brown Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Cream butter and sugars, beat in egg and vanilla, fold in flour and chocolate chips, and bake at 350°F until golden."
  },
  {
    id: "dd16",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Pumpkin Bread",
    prepTime: "65 min",
    items: [
      { name: "Canned Pumpkin Puree", keyword: "pumpkin", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Whisk pumpkin puree, eggs, oil, sugar, and warm spices, fold in flour and baking soda, and bake in a loaf pan."
  },
  {
    id: "dd17",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Lemon Bars",
    prepTime: "45 min",
    items: [
      { name: "Lemon", keyword: "lemon", qty: 3, unit: "count", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 3, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Bake a buttery shortbread base, pour whisked lemon-egg-sugar filling on top, and bake until set."
  },
  {
    id: "dd18",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Red Velvet Cake",
    prepTime: "50 min",
    items: [
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Cocoa Powder", keyword: "cocoa", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Cream Cheese", keyword: "cream cheese", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Bake tender cocoa-buttermilk cake layers and frost with whipped cream cheese frosting."
  },
  {
    id: "dd19",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Shortbread Cookies",
    prepTime: "30 min",
    items: [
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true }
    ],
    instructions: "Cream butter and sugar, mix in flour and a pinch of salt, press or cut into shapes, and bake until lightly golden."
  },
  {
    id: "dd20",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Coconut Macaroons",
    prepTime: "25 min",
    items: [
      { name: "Shredded Coconut", keyword: "coconut", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Sweetened Condensed Milk", keyword: "milk", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: false }
    ],
    instructions: "Fold shredded coconut with sweetened condensed milk and whipped egg whites, scoop mounds, and bake until toasted."
  },
  {
    id: "dd21",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Apple Crumb Pie",
    prepTime: "65 min",
    items: [
      { name: "Apples", keyword: "apple", qty: 5, unit: "count", location: "Fridge", required: true },
      { name: "Pie Crust", keyword: "crust", qty: 1, unit: "box", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Brown Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true }
    ],
    instructions: "Fill pie crust with cinnamon-spiced sliced apples, cover with butter-flour-brown-sugar streusel, and bake."
  },
  {
    id: "dd22",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Chocolate Peanut Butter Pie",
    prepTime: "25 min",
    items: [
      { name: "Peanut Butter", keyword: "peanut butter", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Cream Cheese", keyword: "cream cheese", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Chocolate Graham Cracker Crust", keyword: "crust", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Heavy Cream or Whipped Topping", keyword: "cream", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Whip cream cheese, peanut butter, and powdered sugar with whipped cream, spoon into crust, and chill."
  },
  {
    id: "dd23",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Peach Cobbler",
    prepTime: "45 min",
    items: [
      { name: "Peaches", keyword: "peach", qty: 2, unit: "can", location: "Pantry", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Milk", keyword: "milk", qty: 1, unit: "carton", location: "Fridge", required: true }
    ],
    instructions: "Pour batter over melted butter in a baking dish, spoon sweetened peaches on top, and bake until golden."
  },
  {
    id: "dd24",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Key Lime Pie",
    prepTime: "30 min",
    items: [
      { name: "Lime Juice", keyword: "lime", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Sweetened Condensed Milk", keyword: "milk", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Graham Cracker Crust", keyword: "crust", qty: 1, unit: "count", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 3, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Whisk egg yolks, sweetened condensed milk, and lime juice, pour into graham crust, bake 15 minutes, and chill."
  },
  {
    id: "dd25",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Original Plum Torte",
    prepTime: "55 min",
    items: [
      { name: "Plums", keyword: "plum", qty: 8, unit: "count", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Spread simple butter cake batter in a pan, nestle halved plums skin-side up, sprinkle with cinnamon sugar, and bake."
  },
  {
    id: "dd26",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Best Ever Banana Bread",
    prepTime: "65 min",
    items: [
      { name: "Bananas", keyword: "banana", qty: 4, unit: "count", location: "Pantry", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Brown Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Cream butter and brown sugar, beat in eggs and mashed overripe bananas, fold in flour, and bake until golden."
  },
  {
    id: "dd27",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Pumpkin Cupcakes",
    prepTime: "30 min",
    items: [
      { name: "Canned Pumpkin Puree", keyword: "pumpkin", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Mix spiced pumpkin batter, divide into lined cupcake tins, and bake at 350°F for 18–20 minutes."
  },
  {
    id: "dd28",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Apple Pie",
    prepTime: "75 min",
    items: [
      { name: "Apples", keyword: "apple", qty: 6, unit: "count", location: "Fridge", required: true },
      { name: "Pie Crust", keyword: "crust", qty: 1, unit: "box", location: "Fridge", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Toss sliced apples with sugar, flour, and cinnamon, mound into bottom crust, cover with top crust, and bake golden."
  },
  {
    id: "dd29",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Zucchini Cupcakes",
    prepTime: "30 min",
    items: [
      { name: "Zucchini", keyword: "zucchini", qty: 2, unit: "count", location: "Fridge", required: true },
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Fold finely grated zucchini into spiced cupcake batter and bake until springy and golden."
  },
  {
    id: "dd30",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Key Lime Yogurt Pie",
    prepTime: "20 min",
    items: [
      { name: "Greek Yogurt", keyword: "yogurt", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Sweetened Condensed Milk", keyword: "milk", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Lime Juice", keyword: "lime", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Graham Cracker Crust", keyword: "crust", qty: 1, unit: "count", location: "Pantry", required: true }
    ],
    instructions: "Whisk Greek yogurt, sweetened condensed milk, and lime juice until thick, pour into graham crust, and chill."
  },
  {
    id: "dd31",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Chocolate Cake with Vanilla Frosting",
    prepTime: "55 min",
    items: [
      { name: "All-Purpose Flour", keyword: "flour", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Cocoa Powder", keyword: "cocoa", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Butter", keyword: "butter", qty: 1, unit: "count", location: "Fridge", required: true },
      { name: "Powdered Sugar", keyword: "sugar", qty: 1, unit: "bag", location: "Pantry", required: true },
      { name: "Eggs", keyword: "egg", qty: 2, unit: "count", location: "Fridge", required: true }
    ],
    instructions: "Bake moist chocolate cake layers, cool completely, and frost generously with fluffy vanilla buttercream."
  },
  {
    id: "dd32",
    category: "Dips, Sauces, Drinks & Desserts",
    title: "Pig Pickin' Cake",
    prepTime: "45 min",
    items: [
      { name: "Yellow Cake Mix", keyword: "cake mix", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Mandarin Oranges", keyword: "orange", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Crushed Pineapple", keyword: "pineapple", qty: 1, unit: "can", location: "Pantry", required: true },
      { name: "Vanilla Pudding Mix", keyword: "pudding", qty: 1, unit: "box", location: "Pantry", required: true },
      { name: "Whipped Topping", keyword: "whipped", qty: 1, unit: "count", location: "Freezer", required: true }
    ],
    instructions: "Bake yellow cake with mandarin oranges, cool, and frost with a chilled blend of crushed pineapple, vanilla pudding, and whipped topping."
  }
];

function matchRecipesToInventory(inventory = [], categoryFilter = "ALL") {
  const inventoryNames = inventory
    .map((item) => String(item?.name || "").toLowerCase().trim())
    .filter(Boolean);

  return RECIPES.filter((recipe) =>
    categoryFilter === "ALL" ? true : recipe.category === categoryFilter
  )
    .map((recipe) => {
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
        category: recipe.category,
        title: recipe.title,
        prepTime: recipe.prepTime,
        items: detailedItems,
        haveRequired,
        missingRequired,
        canMakeNow: missingRequired.length === 0,
        instructions: recipe.instructions
      };
    })
    .sort((a, b) => {
      if (a.missingRequired.length !== b.missingRequired.length) {
        return a.missingRequired.length - b.missingRequired.length;
      }
      return b.haveRequired.length - a.haveRequired.length;
    });
}

window.PantryRecipes = { RECIPES, matchRecipesToInventory };
