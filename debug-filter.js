const fs = require('fs');
const path = require('path');

// Mocking imports since we are running in node
const foods = JSON.parse(fs.readFileSync('src/data/foods.json', 'utf8'));

// Copy paste logic from mealPlanner.jsx (simplified for node execution without transpilation)
function filterFoodsForDisease(list, disease) {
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

console.log("--- Testing Kidney Filter ---");
const kidneySafe = filterFoodsForDisease(foods, "kidney");
const avo = kidneySafe.find(f => f.name === "Avocado");
if (avo) {
    console.error("FAIL: Avocado found in kidney safe list!");
} else {
    console.log("PASS: Avocado correctly filtered out.");
}

console.log("Kidney Safe Count:", kidneySafe.length);
console.log("Kidney Safe Names:", kidneySafe.map(f => f.name).join(", "));
