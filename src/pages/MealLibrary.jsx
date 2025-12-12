// src/pages/MealLibrary.jsx
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBasket, ChefHat, ArrowLeft, Filter, Check, X, Plus, Info } from "lucide-react";
import foods from "../data/foods.json";
import { filterFoodsForDisease, planMeals } from "../utils/mealPlanner";
import PlannerResult from "../components/PlannerResult";

const CATEGORIES = [
    { id: "protein", label: "Proteins", color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
    { id: "carb", label: "Carbohydrates", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
    { id: "veg", label: "Vegetables", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
    { id: "fat", label: "Healthy Fats", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
];

const DISEASES = [
    { id: "none", label: "No Restrictions" },
    { id: "diabetes", label: "Diabetes Friendly" },
    { id: "kidney", label: "Kidney Friendly" },
    { id: "hypertension", label: "Heart Healthy (Low Sodium)" },
    { id: "cardiac", label: "Cardiac Care" },
];

export default function MealLibrary() {
    const [selectedDisease, setSelectedDisease] = useState("none");
    const [basket, setBasket] = useState([]);
    const [generatedPlan, setGeneratedPlan] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // Filter foods based on disease selection
    const safeFoods = useMemo(() => {
        return filterFoodsForDisease(foods, selectedDisease);
    }, [selectedDisease]);

    const toggleItem = (food) => {
        setBasket((prev) => {
            const exists = prev.find((f) => f.name === food.name);
            if (exists) return prev.filter((f) => f.name !== food.name);
            return [...prev, food];
        });
    };

    const handleGenerate = async () => {
        if (basket.length === 0) return;
        setIsGenerating(true);

        // Simulate thinking
        await new Promise(r => setTimeout(r, 1000));

        const plan = planMeals({
            disease: selectedDisease,
            user: { weight: 70, height: 170, age: 30, gender: "male", activity: 1.375 }, // Default user for demo
            mealCount: 3,
            allowedIngredients: basket
        });

        setGeneratedPlan(plan);
        setIsGenerating(false);
    };

    const clearPlan = () => {
        setGeneratedPlan(null);
        setBasket([]);
    };

    return (
        <div className="min-h-screen bg-primary-dark text-slate-100 relative overflow-x-hidden pb-20">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-900/10 to-transparent -z-10" />

            <header className="sticky top-0 z-40 bg-primary-dark/80 backdrop-blur-md border-b border-slate-700/50">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link to="/dashboard" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                            <ArrowLeft className="w-5 h-5 text-slate-400" />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold flex items-center gap-2">
                                Grocery Market <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">Beta</span>
                            </h1>
                            <p className="text-xs text-slate-400 hidden sm:block">Build your basket, let AI cook.</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-slate-300">
                                <Filter className="w-4 h-4 text-cyan-400" />
                                <span>{DISEASES.find(d => d.id === selectedDisease)?.label}</span>
                            </div>
                            {/* Dropdown */}
                            <div className="absolute right-0 top-full mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                                {DISEASES.map(d => (
                                    <button
                                        key={d.id}
                                        onClick={() => setSelectedDisease(d.id)}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-700 first:rounded-t-xl last:rounded-b-xl ${selectedDisease === d.id ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-400'}`}
                                    >
                                        {d.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Basket Counter (for mobile mostly) */}
                        <div className="flex items-center gap-1 bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-full border border-amber-500/20 font-bold text-sm">
                            <ShoppingBasket className="w-4 h-4" /> {basket.length}
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-12">
                {/* Helper Message */}
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                    <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-200">
                        Select ingredients from the shelves below. Our <strong>Pantry-to-Plate AI</strong> will construct 3 perfectly balanced meals using ONLY what you pick (plus some chef basics if needed).
                    </p>
                </div>

                {/* Shelves */}
                {CATEGORIES.map((cat) => (
                    <section key={cat.id} className="space-y-4">
                        <div className={`flex items-center gap-2 pb-2 border-b border-slate-700/50 ${cat.color}`}>
                            <h2 className="text-2xl font-bold">{cat.label}</h2>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">Aisle {cat.id === 'protein' ? 1 : cat.id === 'carb' ? 2 : cat.id === 'veg' ? 3 : 4}</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {safeFoods.filter(f => f.category === cat.id).map((food) => {
                                const isSelected = basket.some(b => b.name === food.name);
                                return (
                                    <motion.button
                                        key={food.name}
                                        whileHover={{ y: -5 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => toggleItem(food)}
                                        className={`relative group overflow-hidden rounded-2xl border-2 text-left transition-all duration-300 ${isSelected
                                                ? 'border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] bg-slate-800'
                                                : 'border-transparent bg-slate-800/50 hover:bg-slate-800 hover:border-slate-700'
                                            }`}
                                    >
                                        <div className="h-40 w-full overflow-hidden relative">
                                            <img
                                                src={food.image || "https://via.placeholder.com/300?text=Food"}
                                                alt={food.name}
                                                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${isSelected ? 'grayscale-0' : 'grayscale-[30%]'}`}
                                            />
                                            {isSelected && (
                                                <div className="absolute inset-0 bg-cyan-500/20 flex items-center justify-center backdrop-blur-[2px]">
                                                    <div className="bg-cyan-500 text-white rounded-full p-2 shadow-lg">
                                                        <Check className="w-6 h-6" />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className={`font-bold text-lg ${isSelected ? 'text-cyan-400' : 'text-slate-200'}`}>{food.name}</h3>
                                                <span className="text-xs font-mono text-slate-500">{food.calories} kcal</span>
                                            </div>
                                            <div className="flex flex-wrap gap-1">
                                                {food.tags?.map(tag => (
                                                    <span key={tag} className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-slate-700/50 text-slate-400 border border-slate-700">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </section>
                ))}

            </main>

            {/* Floating Basket / Generator */}
            <AnimatePresence>
                {basket.length > 0 && !generatedPlan && (
                    <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        exit={{ y: 100 }}
                        className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50"
                    >
                        <div className="glass-card p-4 rounded-2xl shadow-2xl shadow-cyan-500/20 border border-cyan-500/30 flex items-center justify-between gap-4 bg-slate-900/90 backdrop-blur-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 relative">
                                    <ShoppingBasket className="w-6 h-6" />
                                    <span className="absolute -top-1 -right-1 bg-cyan-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                        {basket.length}
                                    </span>
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">Basket Ready</div>
                                    <div className="text-xs text-slate-400">{basket.length} ingredients selected</div>
                                </div>
                            </div>

                            <button
                                onClick={handleGenerate}
                                disabled={isGenerating}
                                className="btn-primary py-2.5 px-6 flex items-center gap-2 rounded-xl text-sm font-bold shadow-lg shadow-cyan-500/20"
                            >
                                {isGenerating ? 'Cooking...' : <>Cook Now <ChefHat className="w-4 h-4" /></>}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Results Modal */}
            <AnimatePresence>
                {generatedPlan && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-slate-900/95 backdrop-blur-sm overflow-y-auto p-4 md:p-10"
                    >
                        <div className="max-w-3xl mx-auto relative">
                            <button
                                onClick={clearPlan}
                                className="absolute right-0 top-0 p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors z-10"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="text-center mb-10 mt-10">
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                                    Bon Appétit!
                                </h2>
                                <p className="text-slate-400">Here are 3 distinct meals created from your selection.</p>
                            </div>

                            <PlannerResult plan={generatedPlan} />

                            <div className="mt-8 flex justify-center">
                                <button onClick={clearPlan} className="text-slate-400 hover:text-white underline text-sm">
                                    Go back to market
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}
