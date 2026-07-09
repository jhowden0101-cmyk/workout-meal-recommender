const meals = [
  {
    name: "Chicken Rice Recovery Bowl",
    description: "Lean chicken, jasmine rice, peppers, spinach, and yoghurt herb sauce.",
    diets: ["omnivore"],
    restrictions: [],
    types: ["strength", "hypertrophy", "hiit", "sport"],
    goals: ["muscle", "maintenance", "recovery"],
    timing: ["post", "training-day"],
    sizes: ["quick", "full", "prep"],
    prep: 20,
    ingredients: ["chicken", "rice", "peppers", "spinach", "yoghurt"],
    instructions: [
      "Cook the rice and warm the chicken.",
      "Add peppers and spinach to the bowl.",
      "Spoon over yoghurt herb sauce and serve.",
    ],
    macros: { calories: 620, protein: 42, carbs: 74, fat: 16 },
    tags: ["high protein", "post-workout", "balanced carbs"],
  },
  {
    name: "Tofu Noodle Power Bowl",
    description: "Crisp tofu, rice noodles, edamame, cucumber, herbs, and lime dressing.",
    diets: ["vegan", "vegetarian", "omnivore"],
    restrictions: ["dairy", "eggs"],
    types: ["hiit", "endurance", "sport"],
    goals: ["endurance", "maintenance", "recovery"],
    timing: ["post", "training-day"],
    sizes: ["quick", "full", "prep"],
    prep: 25,
    ingredients: ["tofu", "rice noodles", "edamame", "cucumber", "lime"],
    instructions: [
      "Cook the noodles and crisp the tofu.",
      "Add edamame, cucumber, and herbs.",
      "Dress with lime and toss well.",
    ],
    macros: { calories: 570, protein: 29, carbs: 82, fat: 14 },
    tags: ["vegan", "higher carb", "dairy-free"],
  },
  {
    name: "Greek Yoghurt Berry Crunch",
    description: "Greek yoghurt, berries, oats, honey, and seeds for a fast protein snack.",
    diets: ["vegetarian", "omnivore"],
    restrictions: ["eggs"],
    types: ["strength", "hypertrophy", "recovery"],
    goals: ["muscle", "fat-loss", "recovery"],
    timing: ["pre", "post"],
    sizes: ["snack", "quick"],
    prep: 5,
    ingredients: ["greek yoghurt", "berries", "oats", "honey", "seeds"],
    instructions: [
      "Spoon yoghurt into a bowl.",
      "Top with berries, oats, and seeds.",
      "Drizzle with honey before eating.",
    ],
    macros: { calories: 360, protein: 28, carbs: 42, fat: 8 },
    tags: ["fast", "protein snack", "vegetarian"],
  },
  {
    name: "Banana Oat Pre-Workout Bowl",
    description: "Oats, banana, maple syrup, cinnamon, and a scoop of plant protein.",
    diets: ["vegan", "vegetarian", "omnivore"],
    restrictions: ["dairy", "eggs", "nuts"],
    types: ["endurance", "hiit", "sport"],
    goals: ["endurance", "maintenance"],
    timing: ["pre"],
    sizes: ["snack", "quick"],
    prep: 8,
    ingredients: ["oats", "banana", "maple syrup", "cinnamon", "plant protein"],
    instructions: [
      "Mix oats with hot water or milk.",
      "Stir in plant protein and cinnamon.",
      "Top with banana and maple syrup.",
    ],
    macros: { calories: 410, protein: 22, carbs: 68, fat: 7 },
    tags: ["pre-workout", "easy digesting", "dairy-free"],
  },
  {
    name: "Salmon Potato Plate",
    description: "Baked salmon, potatoes, green beans, lemon, and olive oil.",
    diets: ["pescatarian", "omnivore"],
    restrictions: ["dairy", "gluten", "nuts", "eggs"],
    types: ["strength", "endurance", "recovery"],
    goals: ["recovery", "maintenance", "muscle"],
    timing: ["post", "training-day"],
    sizes: ["full", "prep"],
    prep: 35,
    ingredients: ["salmon", "potatoes", "green beans", "lemon", "olive oil"],
    instructions: [
      "Roast potatoes until tender.",
      "Bake salmon and steam green beans.",
      "Finish with lemon and olive oil.",
    ],
    macros: { calories: 680, protein: 44, carbs: 58, fat: 28 },
    tags: ["omega-3", "gluten-free", "full meal"],
  },
  {
    name: "Turkey Avocado Wrap",
    description: "Turkey, avocado, salad leaves, tomato, and a wholegrain wrap.",
    diets: ["omnivore"],
    restrictions: ["dairy", "nuts", "eggs"],
    types: ["strength", "sport", "hiit"],
    goals: ["fat-loss", "maintenance", "muscle"],
    timing: ["post", "training-day"],
    sizes: ["quick", "full"],
    prep: 10,
    ingredients: ["turkey", "avocado", "salad leaves", "tomato", "wholegrain wrap"],
    instructions: [
      "Lay turkey and salad on the wrap.",
      "Add tomato and sliced avocado.",
      "Roll tightly and slice in half.",
    ],
    macros: { calories: 520, protein: 37, carbs: 48, fat: 19 },
    tags: ["quick", "high protein", "portable"],
  },
  {
    name: "Lentil Sweet Potato Stew",
    description: "Lentils, sweet potato, tomato, spinach, and warming spices.",
    diets: ["vegan", "vegetarian", "omnivore"],
    restrictions: ["dairy", "gluten", "nuts", "eggs"],
    types: ["endurance", "recovery", "sport"],
    goals: ["fat-loss", "endurance", "recovery"],
    timing: ["post", "training-day"],
    sizes: ["full", "prep"],
    prep: 40,
    ingredients: ["lentils", "sweet potato", "tomato", "spinach", "spices"],
    instructions: [
      "Simmer lentils, sweet potato, and tomato.",
      "Add spices and cook until soft.",
      "Stir through spinach before serving.",
    ],
    macros: { calories: 500, protein: 24, carbs: 78, fat: 9 },
    tags: ["high fibre", "meal prep", "vegan"],
  },
  {
    name: "Egg and Rice Breakfast Skillet",
    description: "Eggs, leftover rice, mushrooms, spinach, salsa, and herbs.",
    diets: ["vegetarian", "omnivore"],
    restrictions: ["dairy", "gluten", "nuts"],
    types: ["strength", "hypertrophy", "recovery"],
    goals: ["muscle", "maintenance", "fat-loss"],
    timing: ["post", "training-day"],
    sizes: ["quick", "full"],
    prep: 15,
    ingredients: ["eggs", "rice", "mushrooms", "spinach", "salsa"],
    instructions: [
      "Fry mushrooms and spinach briefly.",
      "Add rice and warm through.",
      "Top with eggs and salsa.",
    ],
    macros: { calories: 470, protein: 27, carbs: 46, fat: 18 },
    tags: ["breakfast", "gluten-free", "recovery"],
  },
  {
    name: "Tuna Pasta Recovery Box",
    description: "Tuna, pasta, tomatoes, sweetcorn, rocket, and lemon olive oil dressing.",
    diets: ["pescatarian", "omnivore"],
    restrictions: ["dairy", "nuts", "eggs"],
    types: ["endurance", "hiit", "sport"],
    goals: ["endurance", "maintenance", "recovery"],
    timing: ["post", "training-day"],
    sizes: ["full", "prep"],
    prep: 20,
    ingredients: ["tuna", "pasta", "tomatoes", "sweetcorn", "rocket", "lemon"],
    instructions: [
      "Cook pasta and drain well.",
      "Mix with tuna, tomatoes, and sweetcorn.",
      "Add rocket, lemon, and olive oil.",
    ],
    macros: { calories: 650, protein: 39, carbs: 88, fat: 14 },
    tags: ["higher carb", "meal prep", "post-workout"],
  },
  {
    name: "Cottage Cheese Apple Plate",
    description: "Cottage cheese, apple slices, oatcakes, cinnamon, and pumpkin seeds.",
    diets: ["vegetarian", "omnivore"],
    restrictions: ["eggs"],
    types: ["strength", "recovery", "hypertrophy"],
    goals: ["fat-loss", "muscle", "recovery"],
    timing: ["pre", "post"],
    sizes: ["snack", "quick"],
    prep: 5,
    ingredients: ["cottage cheese", "apple", "oatcakes", "cinnamon", "pumpkin seeds"],
    instructions: [
      "Spoon cottage cheese onto a plate.",
      "Add apple slices and oatcakes.",
      "Finish with cinnamon and pumpkin seeds.",
    ],
    macros: { calories: 330, protein: 30, carbs: 34, fat: 8 },
    tags: ["snack", "high protein", "low prep"],
  },
];

const form = document.querySelector("#recommendation-form");
const inputWindow = document.querySelector("#input-window");
const resultsWindow = document.querySelector("#results-window");
const results = document.querySelector("#meal-results");
const matchCount = document.querySelector("#match-count");
const insight = document.querySelector("#insight");
const workoutSummary = document.querySelector("#workout-summary");
const missingShoppingList = document.querySelector("#missing-shopping-list");
const resetButton = document.querySelector("#reset-button");
const editButton = document.querySelector("#edit-button");
const shoppingListInput = document.querySelector("#shoppingList");
const shoppingStatus = document.querySelector("#shopping-status");
const themeToggle = document.querySelector("#themeToggle");

let shoppingListItems = [];
let activeWindow = "input";
let lastMissingItems = [];
const servingMultipliers = {};
const savedTheme = localStorage.getItem("mealRecommenderTheme") || "light";
const savedPreferences = localStorage.getItem("mealRecommenderPreferences");
const preferenceFields = [
  "workoutType",
  "duration",
  "intensity",
  "mealTiming",
  "timeWindow",
  "mealSize",
  "goal",
  "diet",
  "prepTime",
];

const ingredientSynonyms = {
  chicken: ["chicken breast", "cooked chicken", "roast chicken"],
  rice: ["basmati rice", "jasmine rice", "brown rice", "white rice", "cooked rice"],
  peppers: ["pepper", "bell pepper", "capsicum"],
  spinach: ["baby spinach", "leaf spinach"],
  yoghurt: ["yogurt", "greek yoghurt", "greek yogurt", "natural yoghurt"],
  tofu: ["firm tofu", "extra firm tofu"],
  "rice noodles": ["noodles", "vermicelli", "rice noodle"],
  edamame: ["soy beans", "soya beans"],
  cucumber: ["cucumbers"],
  lime: ["limes"],
  berries: ["blueberries", "raspberries", "strawberries", "mixed berries"],
  oats: ["porridge oats", "rolled oats", "oatmeal"],
  honey: ["clear honey"],
  seeds: ["mixed seeds", "sunflower seeds", "chia seeds"],
  banana: ["bananas"],
  "maple syrup": ["maple"],
  "plant protein": ["protein powder", "vegan protein", "pea protein"],
  salmon: ["salmon fillet", "salmon fillets"],
  potatoes: ["potato", "baby potatoes", "new potatoes"],
  "green beans": ["green bean", "fine beans"],
  "olive oil": ["extra virgin olive oil"],
  turkey: ["turkey slices", "turkey breast"],
  avocado: ["avocados"],
  "salad leaves": ["lettuce", "rocket", "mixed leaves", "salad"],
  tomato: ["tomatoes", "cherry tomatoes"],
  "wholegrain wrap": ["wrap", "tortilla", "wholemeal wrap"],
  lentils: ["red lentils", "green lentils", "brown lentils"],
  "sweet potato": ["sweet potatoes"],
  spices: ["spice mix", "cumin", "paprika", "curry powder"],
  eggs: ["egg"],
  mushrooms: ["mushroom"],
  salsa: ["tomato salsa"],
  tuna: ["tinned tuna", "canned tuna"],
  pasta: ["fusilli", "penne", "spaghetti"],
  sweetcorn: ["corn", "tinned sweetcorn"],
  rocket: ["arugula"],
  "cottage cheese": ["low fat cottage cheese"],
  apple: ["apples"],
  oatcakes: ["oat cakes"],
  "pumpkin seeds": ["pepitas"],
};

function getFormState() {
  const data = new FormData(form);
  return {
    workoutType: data.get("workoutType"),
    duration: Number(data.get("duration")),
    intensity: data.get("intensity"),
    mealTiming: data.get("mealTiming"),
    timeWindow: data.get("timeWindow"),
    mealSize: data.get("mealSize"),
    goal: data.get("goal"),
    diet: data.get("diet"),
    prepTime: Number(data.get("prepTime")),
    restrictions: data.getAll("restriction"),
    shoppingListItems,
  };
}

function loadSavedPreferences() {
  if (!savedPreferences) return;

  let preferences;
  try {
    preferences = JSON.parse(savedPreferences);
  } catch {
    localStorage.removeItem("mealRecommenderPreferences");
    return;
  }

  preferenceFields.forEach((field) => {
    const input = form.elements[field];
    if (input && preferences[field]) input.value = preferences[field];
  });

  form.querySelectorAll('input[name="restriction"]').forEach((input) => {
    input.checked = preferences.restrictions?.includes(input.value) || false;
  });
}

function savePreferences() {
  const state = getFormState();
  const preferences = preferenceFields.reduce((fields, field) => {
    fields[field] = String(state[field]);
    return fields;
  }, {});

  preferences.restrictions = state.restrictions;
  localStorage.setItem("mealRecommenderPreferences", JSON.stringify(preferences));
}

function supportsDiet(meal, diet) {
  if (diet === "omnivore") return true;
  return meal.diets.includes(diet);
}

function passesRestrictions(meal, restrictions) {
  return restrictions.every((restriction) => meal.restrictions.includes(restriction));
}

function getIngredientAvailability(meal, items) {
  if (items.length === 0) {
    return {
      active: false,
      matched: [],
      missing: [],
      ingredients: meal.ingredients.map((ingredient) => ({ ingredient, available: false })),
      ratio: 1,
    };
  }

  const ingredients = meal.ingredients.map((ingredient) => ({
    ingredient,
    available: items.some((item) => ingredientsMatch(item, ingredient)),
  }));
  const matched = ingredients
    .filter((ingredient) => ingredient.available)
    .map((ingredient) => ingredient.ingredient);
  const missing = ingredients
    .filter((ingredient) => !ingredient.available)
    .map((ingredient) => ingredient.ingredient);

  return {
    active: true,
    matched,
    missing,
    ingredients,
    ratio: matched.length / meal.ingredients.length,
  };
}

function ingredientsMatch(item, ingredient) {
  const normalizedItem = normalizeIngredient(item);
  const terms = getIngredientTerms(ingredient);

  return terms.some((term) => normalizedItem.includes(term) || term.includes(normalizedItem));
}

function getIngredientTerms(ingredient) {
  const normalizedIngredient = normalizeIngredient(ingredient);
  const synonyms = ingredientSynonyms[normalizedIngredient] || [];
  return [normalizedIngredient, ...synonyms.map(normalizeIngredient)].filter(Boolean);
}

function normalizeIngredient(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreMeal(meal, state) {
  let score = 0;
  const reasons = [];
  const availability = getIngredientAvailability(meal, state.shoppingListItems);

  if (meal.types.includes(state.workoutType)) {
    score += 24;
    reasons.push(`fits ${labelFor(state.workoutType)} training`);
  }

  if (meal.timing.includes(state.mealTiming)) {
    score += 22;
    reasons.push(`${labelFor(state.mealTiming)} timing`);
  }

  if (meal.goals.includes(state.goal)) {
    score += 20;
    reasons.push(`supports ${labelFor(state.goal)}`);
  }

  if (meal.sizes.includes(state.mealSize)) {
    score += 14;
    reasons.push(`${labelFor(state.mealSize)} format`);
  }

  if (meal.prep <= state.prepTime) {
    score += 10;
    reasons.push(`${meal.prep} min prep`);
  }

  if (state.duration >= 60 && meal.macros.carbs >= 65) {
    score += 6;
    reasons.push("extra carbs for longer sessions");
  }

  if (state.intensity === "high" && meal.macros.carbs >= 55) {
    score += 5;
    reasons.push("carbs for high intensity work");
  }

  if (state.goal === "fat-loss" && meal.macros.protein >= 27 && meal.macros.calories <= 540) {
    score += 7;
    reasons.push("protein-focused and calorie aware");
  }

  if (state.timeWindow === "under-30" && state.mealTiming === "pre") {
    if (meal.sizes.includes("snack") && meal.macros.fat <= 10) {
      score += 10;
      reasons.push("light enough close to training");
    } else {
      score -= 12;
    }
  }

  if (availability.active) {
    const ingredientScore = Math.round(availability.ratio * 12);
    score += ingredientScore;
    reasons.push(`${availability.matched.length}/${meal.ingredients.length} ingredients available`);
  }

  return { score: Math.min(100, Math.max(0, score)), reasons, availability };
}

function getRecommendations() {
  const state = getFormState();
  const ranked = meals
    .filter((meal) => supportsDiet(meal, state.diet))
    .filter((meal) => passesRestrictions(meal, state.restrictions))
    .map((meal) => ({ ...meal, ...scoreMeal(meal, state) }))
    .filter((meal) => !state.shoppingListItems.length || meal.availability.ratio >= 0.5)
    .filter((meal) => meal.score >= 35)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  return { state, ranked };
}

function renderInsight(state, count) {
  const timingText = {
    pre: "Before training, the app favours easy-digesting carbs and enough protein without heavy fats.",
    post: "After training, the app favours protein for repair and carbs to replenish energy.",
    "training-day": "For a training day meal, the app balances protein, carbohydrates, prep time, and your goal.",
  };

  const durationNote =
    state.duration >= 60
      ? " Longer sessions push higher-carbohydrate meals up the list."
      : " Shorter sessions keep the recommendations moderate and practical.";

  const shoppingNote = state.shoppingListItems.length
    ? " Your shopping list is filtering for meals with at least half the ingredients available."
    : "";

  insight.textContent = `${timingText[state.mealTiming]}${durationNote}${shoppingNote} ${count} meal${count === 1 ? "" : "s"} matched your filters.`;
}

function renderWorkoutSummary(state) {
  const items = [
    ["Workout", labelFor(state.workoutType)],
    ["Duration", `${state.duration} minutes`],
    ["Intensity", labelFor(state.intensity)],
    ["Timing", labelFor(state.mealTiming)],
    ["Window", labelFor(state.timeWindow)],
    ["Goal", labelFor(state.goal)],
    ["Diet", labelFor(state.diet)],
    ["Meal size", labelFor(state.mealSize)],
  ];

  workoutSummary.innerHTML = items
    .map(
      ([label, value]) => `
        <div class="summary-item">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `,
    )
    .join("");
}

function renderMissingShoppingList(ranked, state) {
  if (!state.shoppingListItems.length) {
    missingShoppingList.innerHTML = `
      <h3>Missing items</h3>
      <p>Upload a shopping list to see which ingredients you already have and what to buy.</p>
    `;
    return;
  }

  const missingItems = [
    ...new Set(ranked.flatMap((meal) => meal.availability.missing)),
  ].sort();
  lastMissingItems = missingItems;

  if (!missingItems.length) {
    missingShoppingList.innerHTML = `
      <h3>Missing items</h3>
      <p>Your matched meals are covered by the uploaded shopping list.</p>
    `;
    return;
  }

  missingShoppingList.innerHTML = `
    <h3>Missing items to buy</h3>
    <button id="copy-shopping-list" class="ghost-button compact-button" type="button">Copy shopping list</button>
    <ul>
      ${missingItems.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
}

function showWindow(windowName) {
  activeWindow = windowName;
  inputWindow.hidden = windowName !== "input";
  resultsWindow.hidden = windowName !== "results";
  document.body.dataset.window = windowName;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderMeals() {
  const { state, ranked } = getRecommendations();
  matchCount.textContent = ranked.length;
  renderInsight(state, ranked.length);
  renderWorkoutSummary(state);
  renderMissingShoppingList(ranked, state);

  if (ranked.length === 0) {
    results.innerHTML = `
      <div class="empty">
        No meals matched every filter. Try allowing more prep time, changing meal size, or removing one restriction.
      </div>
    `;
    return;
  }

  results.innerHTML = ranked
    .map(
      (meal) => `
        <article class="meal-card">
          <div class="meal-card__top">
            <div>
              <h3>${meal.name}</h3>
              <p>${meal.description}</p>
            </div>
            <div class="match">${meal.score}%</div>
          </div>

          <div class="macros" aria-label="Nutrition estimate">
            ${macro("kcal", scaleMacro(meal, "calories"))}
            ${macro("protein", `${scaleMacro(meal, "protein")}g`)}
            ${macro("carbs", `${scaleMacro(meal, "carbs")}g`)}
            ${macro("fat", `${scaleMacro(meal, "fat")}g`)}
          </div>
          ${renderServingControl(meal)}

          <p><strong>Why:</strong> ${meal.reasons.slice(0, 4).join(", ")}.</p>
          ${renderAvailability(meal.availability)}
          ${renderInstructions(meal.instructions)}

          <div class="tags">
            ${meal.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function getMealId(meal) {
  return meal.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getServingMultiplier(meal) {
  return servingMultipliers[getMealId(meal)] || 1;
}

function scaleMacro(meal, macroName) {
  return Math.round(meal.macros[macroName] * getServingMultiplier(meal));
}

function renderServingControl(meal) {
  const mealId = getMealId(meal);
  const selected = String(getServingMultiplier(meal));

  return `
    <div class="serving-control">
      <label for="serving-${mealId}">Serving size</label>
      <select id="serving-${mealId}" data-serving-meal="${mealId}">
        ${[
          ["0.5", "Half serving"],
          ["1", "Standard serving"],
          ["1.5", "Large serving"],
          ["2", "Double serving"],
        ]
          .map(
            ([value, label]) =>
              `<option value="${value}" ${selected === value ? "selected" : ""}>${label}</option>`,
          )
          .join("")}
      </select>
    </div>
  `;
}

function renderInstructions(instructions) {
  return `
    <details class="instructions">
      <summary>Cooking instructions</summary>
      <ol>
        ${instructions.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    </details>
  `;
}

function renderAvailability(availability) {
  if (!availability.active) return "";

  return `
    <div class="availability">
      <strong>Shopping list:</strong>
      <span>${availability.matched.length} of ${availability.matched.length + availability.missing.length} ingredients available</span>
      <div class="ingredient-grid">
        ${availability.ingredients
          .map(
            ({ ingredient, available }) =>
              `<span class="ingredient-chip ${available ? "available" : "missing"}">${available ? "Have" : "Need"}: ${ingredient}</span>`,
          )
          .join("")}
      </div>
    </div>
  `;
}

function parseShoppingList(text) {
  return text
    .split(/[\n,;]/)
    .map((item) => normalizeIngredient(item.replace(/\b\d+(\.\d+)?\b/g, "")))
    .filter(Boolean);
}

function macro(label, value) {
  return `
    <div class="macro">
      <strong>${value}</strong>
      <span>${label}</span>
    </div>
  `;
}

function labelFor(value) {
  const labels = {
    strength: "strength",
    hypertrophy: "hypertrophy",
    hiit: "HIIT",
    endurance: "endurance",
    sport: "sport",
    recovery: "recovery",
    low: "low",
    moderate: "moderate",
    high: "high",
    pre: "pre-workout",
    post: "post-workout",
    "training-day": "training day",
    "under-30": "under 30 minutes",
    "30-90": "30-90 minutes",
    "2-plus": "2+ hours",
    later: "later today",
    muscle: "muscle gain",
    "fat-loss": "fat loss",
    maintenance: "maintenance",
    vegetarian: "vegetarian",
    vegan: "vegan",
    pescatarian: "pescatarian",
    omnivore: "omnivore",
    snack: "snack",
    quick: "quick meal",
    full: "full meal",
    prep: "meal prep",
  };

  return labels[value] || value;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  savePreferences();
  renderMeals();
  showWindow("results");
});

form.addEventListener("change", (event) => {
  if (event.target.type !== "file") savePreferences();
});

results.addEventListener("change", (event) => {
  const mealId = event.target.dataset.servingMeal;
  if (!mealId) return;

  servingMultipliers[mealId] = Number(event.target.value);
  renderMeals();
});

missingShoppingList.addEventListener("click", async (event) => {
  if (event.target.id !== "copy-shopping-list" || !lastMissingItems.length) return;

  const listText = lastMissingItems.map((item) => `- ${item}`).join("\n");
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(listText);
      event.target.textContent = "Shopping list copied";
      return;
    } catch {
      event.target.textContent = "Select the items below";
    }
  }

  event.target.textContent = "Select the items below";
});

themeToggle.addEventListener("change", () => {
  setTheme(themeToggle.checked ? "dark" : "light");
});

shoppingListInput.addEventListener("change", () => {
  const [file] = shoppingListInput.files;

  if (!file) {
    shoppingListItems = [];
    shoppingStatus.textContent = "No shopping list uploaded.";
    if (activeWindow === "results") renderMeals();
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    shoppingListItems = parseShoppingList(String(reader.result || ""));
    shoppingStatus.textContent = shoppingListItems.length
      ? `${shoppingListItems.length} shopping list item${shoppingListItems.length === 1 ? "" : "s"} loaded.`
      : "No usable ingredients found in that file.";
    if (activeWindow === "results") renderMeals();
  });
  reader.readAsText(file);
});

editButton.addEventListener("click", () => {
  showWindow("input");
});

resetButton.addEventListener("click", () => {
  form.reset();
  shoppingListItems = [];
  Object.keys(servingMultipliers).forEach((key) => delete servingMultipliers[key]);
  lastMissingItems = [];
  shoppingStatus.textContent = "No shopping list uploaded.";
  results.innerHTML = "";
  matchCount.textContent = "0";
  insight.textContent = "";
  workoutSummary.innerHTML = "";
  missingShoppingList.innerHTML = "";
  showWindow("input");
});

function setTheme(theme) {
  document.body.dataset.theme = theme;
  themeToggle.checked = theme === "dark";
  localStorage.setItem("mealRecommenderTheme", theme);
}

setTheme(savedTheme);
loadSavedPreferences();
showWindow("input");
