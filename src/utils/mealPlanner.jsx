// // src/utils/mealPlanner.js
// import foods from "../data/foods.json";

// /**
//  * Simple rule-based meal planner:
//  * inputs:
//  *   - disease: string e.g. 'kidney'
//  *   - user: { weight, height, age, goal } - optionally used to calculate calories
//  *   - options: { meals: number, equipment: [] }
//  *
//  * returns { meals: [{title, items, calories}], tdee, protein, carbs, fats }
//  */

// function calcTDEE({ weight = 70, height = 170, age = 30, gender = "male", activity = 1.375 } = {}) {
//   let bmr = gender === "male"
//     ? (10 * weight + 6.25 * height - 5 * age + 5)
//     : (10 * weight + 6.25 * height - 5 * age - 161);
//   return Math.round(bmr * activity);
// }

// function filterFoodsForDisease(list, disease) {
//   if (!disease) return list;
//   const d = disease.toLowerCase();
//   return list.filter(f => {
//     if (!f.tags || f.tags.length === 0) return true;
//     // remove foods that explicitly conflict with the disease
//     if (d === "kidney") {
//       if (f.tags.includes("high-potassium") || f.tags.includes("high-phosphorus")) return false;
//     }
//     if (d === "diabetes") {
//       if (f.tags.includes("high-glycemic")) return false;
//     }
//     if (d === "hypertension") {
//       if (f.tags.includes("high-sodium")) return false;
//     }
//     // PCOS and Cardiac: prefer whole foods, avoid processed
//     if (d === "cardiac" && f.tags.includes("high-saturated-fat")) return false;
//     return true;
//   });
// }

// export function planMeals({ disease, user = {}, mealCount = 3 }) {
//   const tdee = calcTDEE(user);
//   const perMealCalories = Math.max(300, Math.round(tdee / mealCount));

//   const pool = filterFoodsForDisease(foods, disease);

//   const meals = [];
//   for (let i = 0; i < mealCount; i++) {
//     const protein = pool.find(p => p.category === "protein") || pool[Math.floor(Math.random() * pool.length)];
//     const carb = pool.find(p => p.category === "carb") || pool[Math.floor(Math.random() * pool.length)];
//     const veg = pool.find(p => p.category === "veg") || pool[Math.floor(Math.random() * pool.length)];
//     const fat = pool.find(p => p.category === "fat") || pool[Math.floor(Math.random() * pool.length)];

//     const items = [protein?.name, carb?.name, veg?.name, fat?.name].filter(Boolean);
//     meals.push({
//       title: i === 0 ? "Breakfast" : i === 1 ? "Lunch" : `Meal ${i + 1}`,
//       items,
//       // rough calorie estimate: sum of item calorie estimates if provided or fallback to perMealCalories
//       calories: Math.round(items.reduce((s, it) => {
//         const f = pool.find(x => x.name === it);
//         return s + (f?.calories || perMealCalories / mealCount);
//       }, 0) || perMealCalories)
//     });
//   }

//   // simple macro placeholders
//   const proteinG = Math.round((tdee * 0.25) / 4);
//   const fatG = Math.round((tdee * 0.25) / 9);
//   const carbG = Math.round((tdee * 0.5) / 4);

//   return { tdee, meals, proteinG, fatG, carbG };
// }


// src/utils/mealPlanner.js
import foods from "../data/foods.json";

/**
 * Very simple rule-based meal planner.
 * Returns { tdee, meals: [{title, items, calories}], proteinG, fatG, carbG }
 */

function calcTDEE({ weight = 70, height = 170, age = 30, gender = "male", activity = 1.375 } = {}) {
  const bmr =
    gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;
  return Math.round(bmr * activity);
}

export function filterFoodsForDisease(list, disease) {
  if (!disease || disease === "none") return list;
  const d = disease.toLowerCase();

  return list.filter((f) => {
    if (!f.tags || f.tags.length === 0) return true;

    if (d === "kidney") {
      // STRICT: Avoid high potassium and phosphorus
      if (f.tags.includes("high-potassium") || f.tags.includes("high-phosphorus") || f.tags.includes("kidney-limit")) return false;
      // Preference: Must be explicitly kidney-friendly if tagged
      if (f.tags.includes("kidney-friendly")) return true;
    }

    if (d === "diabetes") {
      // STRICT: Avoid high glycemic and simple carbs
      if (f.tags.includes("high-glycemic") || f.tags.includes("simple-carb")) return false;
      if (f.tags.includes("diabetes-friendly")) return true;
    }

    if (d === "hypertension" || d === "cardiac") {
      // STRICT: Low sodium, low saturated fat
      if (f.tags.includes("high-sodium") || f.tags.includes("high-saturated-fat")) return false;
      if (f.tags.includes("heart-healthy")) return true;
    }

    return true;
  });
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function generateDishDetails(protein, carb, veg, fat) {
  const p = protein?.name || "Protein";
  const c = carb?.name || "Grain";
  const v = veg?.name || "Vegetable";
  const f = fat?.name || "Fat";

  const methods = ["Grilled", "Baked", "Roasted", "Steamed", "Pan-Seared", "Herb-Crusted", "Slow-Cooked"];
  const method = methods[Math.floor(Math.random() * methods.length)];

  const styles = ["Bowl", "Plate", "Salad", "Stir-Fry", "Medley"];
  const style = styles[Math.floor(Math.random() * styles.length)];

  // Simple grammar to make it sound fancy
  const dishName = `${method} ${p} ${style} with ${c}`;

  const descriptions = [
    `A balanced ${style.toLowerCase()} featuring tender ${method.toLowerCase()} ${p}, served over fluffy ${c} with a side of fresh ${v}, finished with a touch of ${f}.`,
    `Enjoy this nutrient-packed ${method.toLowerCase()} ${p}, paired perfectly with ${c} and crisp ${v}, accented with ${f} for satiety.`,
    `A delicious combination of ${p} and ${c}, accompanied by ${v} and healthy fats from ${f}.`,
    `Fuel your day with this ${method.toLowerCase()} ${p} and ${v} ${style.toLowerCase()}, served with ${c}.`
  ];
  const description = descriptions[Math.floor(Math.random() * descriptions.length)];

  return { dishName, description };
}

export function planMeals({ disease, user = {}, mealCount = 3, allowedIngredients = [] } = {}) {
  const tdee = calcTDEE(user);

  // 1. Filter the "Universe" of foods by disease
  const universe = filterFoodsForDisease(foods, disease);

  // 2. Define the "Pantry"
  // Use allowedIngredients if present, otherwise Universe.
  let pantry = allowedIngredients.length > 0
    ? filterFoodsForDisease(allowedIngredients, disease)
    : universe;

  // Panic fallback
  if (pantry.length === 0) pantry = universe;

  // Distribute TDEE
  const baseMealCal = Math.floor(tdee / mealCount);
  const remainder = tdee % mealCount;

  const meals = [];
  const usedCombinations = new Set();

  // Helper pools
  const getPool = (source, cat) => source.filter(f => f.category === cat);

  // Helper: Get shuffled list for a category from Pantry
  // We shuffle ONCE per generation to ensure rotation, then cycle through with modulo.
  const pantryProteins = shuffleArray(getPool(pantry, "protein"));
  const pantryCarbs = shuffleArray(getPool(pantry, "carb"));
  const pantryVegs = shuffleArray(getPool(pantry, "veg"));
  const pantryFats = shuffleArray(getPool(pantry, "fat"));

  // Fallback pools from Universe (shuffled)
  const uniProteins = shuffleArray(getPool(universe, "protein"));
  const uniCarbs = shuffleArray(getPool(universe, "carb"));
  const uniVegs = shuffleArray(getPool(universe, "veg"));
  const uniFats = shuffleArray(getPool(universe, "fat"));

  for (let i = 0; i < mealCount; i++) {
    // Try to build a meal.
    // Attempt 1: Strict rotation from Pantry
    // Attempt 2: If duplicate, mix in Universe items
    let protein, carb, veg, fat;
    let itemsStr;
    let attempts = 0;

    do {
      // Mix strategy: 
      // - If it's the first attempt, try to stick to Pantry if possible.
      // - If retrying (duplicate found), start pulling from Universe.

      const useFallback = attempts > 0;

      const pick = (pantryList, uniList, index, forceRandom) => {
        const list = (useFallback || pantryList.length === 0) ? uniList : pantryList;
        if (list.length === 0) return null;
        // If using fallback/universe, pick random. If pantry, use rotation.
        if (useFallback || forceRandom) return list[Math.floor(Math.random() * list.length)];
        return list[index % list.length];
      };

      // Offset indices to create "mix":
      // Protein: i
      // Carb: i + 1 (so we don't always pair P[0] with C[0])
      // Veg: i + 2
      protein = pick(pantryProteins, uniProteins, i, false);
      carb = pick(pantryCarbs, uniCarbs, i + 1, false);
      veg = pick(pantryVegs, uniVegs, i + 2, false);
      fat = pick(pantryFats, uniFats, i + 3, false);

      itemsStr = [protein?.name, carb?.name, veg?.name, fat?.name].filter(Boolean).sort().join("|");
      attempts++;

    } while (usedCombinations.has(itemsStr) && attempts < 10);

    usedCombinations.add(itemsStr);

    const items = [protein?.name, carb?.name, veg?.name, fat?.name].filter(Boolean);
    const mealCalories = baseMealCal + (i < remainder ? 1 : 0);
    const { dishName, description } = generateDishDetails(protein, carb, veg, fat);

    meals.push({
      title: i === 0 ? "Breakfast" : i === 1 ? "Lunch" : i === 2 ? "Dinner" : `Meal ${i + 1}`,
      items,
      dishName,
      description,
      calories: mealCalories,
    });
  }

  const proteinG = Math.round((tdee * 0.25) / 4);
  const fatG = Math.round((tdee * 0.25) / 9);
  const carbG = Math.round((tdee * 0.5) / 4);

  return { tdee, meals, proteinG, fatG, carbG };
}
