// src/pages/Planner.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, Target, ChevronRight, User } from "lucide-react";
import PlannerResult from "../components/PlannerResult";
import { planMeals } from "../utils/mealPlanner";
import { planWorkout } from "../utils/workoutPlanner";

export default function Planner() {
    const [loading, setLoading] = useState(false);
    const [plan, setPlan] = useState(null);
    const [goal, setGoal] = useState("maintenance");
    const [workoutDays, setWorkoutDays] = useState(3);

    // User Stats State
    const [formData, setFormData] = useState({
        weight: 70,
        height: 170,
        age: 30,
        gender: "male",
        activity: "1.375" // Moderate
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === "weight" || name === "height" || name === "age" ? Number(value) : value
        }));
    };

    const handleGenerate = async () => {
        setLoading(true);

        // Artificial delay for effect
        await new Promise(r => setTimeout(r, 800));

        const meals = planMeals({
            disease: "none",
            user: { ...formData, activity: Number(formData.activity) },
            goal,
            mealCount: 3
        });
        const workout = planWorkout({ disease: "none", equipment: [], focus: "full_body", daysCount: workoutDays });

        setPlan({ ...meals, workout });
        try { localStorage.setItem("myfit_last_plan", JSON.stringify({ tdee: meals.tdee, meals: meals.meals })); } catch (_) { }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-primary-dark text-slate-100 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

            <header className="max-w-7xl mx-auto p-6 flex items-center justify-between">
                <Link to="/" className="text-xl font-bold flex items-center gap-2">
                    <img src="/logo.png" alt="MyFitEngine Logo" className="w-10 h-10 object-contain drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                    <span>MyFitEngine</span>
                </Link>
                <Link to="/dashboard" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                    Back to Dashboard
                </Link>
            </header>

            <main className="max-w-4xl mx-auto p-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <h1 className="text-4xl font-extrabold text-white mb-4">Smart Planner</h1>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Calculate your exact calorie needs and generate a personalized daily plan.
                    </p>
                </motion.div>

                <div className="glass-card p-6 md:p-8 mb-8">
                    {/* Goal Selection */}
                    <div className="mb-8">
                        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Target className="w-5 h-5 text-cyan-400" /> 1. Select Your Goal
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {['weight_loss', 'maintenance', 'muscle_gain'].map((g) => (
                                <button
                                    key={g}
                                    onClick={() => setGoal(g)}
                                    className={`p-4 rounded-xl border-2 transition-all duration-300 text-left relative overflow-hidden group ${goal === g
                                        ? 'bg-cyan-500/20 border-cyan-500 text-white'
                                        : 'bg-slate-800/30 border-transparent hover:border-slate-600 text-slate-400'
                                        }`}
                                >
                                    <span className="capitalize font-bold relative z-10">{g.replace('_', ' ')}</span>
                                    {goal === g && <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Stats Form */}
                    <div className="mb-8">
                        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <User className="w-5 h-5 text-blue-400" /> 2. Enter Your Stats
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Gender</label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleInputChange}
                                    className="input-field w-full appearance-none"
                                >
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Age</label>
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleInputChange}
                                    className="input-field w-full"
                                    min="10" max="100"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Height (cm)</label>
                                <input
                                    type="number"
                                    name="height"
                                    value={formData.height}
                                    onChange={handleInputChange}
                                    className="input-field w-full"
                                    placeholder="170"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Weight (kg)</label>
                                <input
                                    type="number"
                                    name="weight"
                                    value={formData.weight}
                                    onChange={handleInputChange}
                                    className="input-field w-full"
                                    placeholder="70"
                                />
                            </div>
                            <div className="md:col-span-2 lg:col-span-4">
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Activity Level</label>
                                <select
                                    name="activity"
                                    value={formData.activity}
                                    onChange={handleInputChange}
                                    className="input-field w-full appearance-none"
                                >
                                    <option value="1.2">Sedentary (Little or no exercise)</option>
                                    <option value="1.375">Lightly active (Light exercise 1-3 days/week)</option>
                                    <option value="1.55">Moderately active (Moderate exercise 3-5 days/week)</option>
                                    <option value="1.725">Very active (Hard exercise 6-7 days/week)</option>
                                    <option value="1.9">Super active (Very hard exercise & physical job)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Workout Days Selection */}
                    <div className="mb-8">
                        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-purple-400" /> 3. Select Workout Frequency
                        </h2>
                        <div className="grid grid-cols-3 gap-4">
                            {[3, 4, 6].map((days) => (
                                <button
                                    key={days}
                                    onClick={() => setWorkoutDays(days)}
                                    className={`p-4 rounded-xl border-2 transition-all duration-300 text-center relative overflow-hidden group ${workoutDays === days
                                        ? 'bg-purple-500/20 border-purple-500 text-white'
                                        : 'bg-slate-800/30 border-transparent hover:border-slate-600 text-slate-400'
                                        }`}
                                >
                                    <span className="font-bold relative z-10">{days} Days / Week</span>
                                    {workoutDays === days && <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center pt-4 border-t border-slate-700/50">
                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="btn-primary w-full md:w-auto px-12 py-4 text-lg flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/20 hover:scale-105 transition-transform"
                        >
                            {loading ? (
                                <>Calculating...</>
                            ) : (
                                <>Generate Personalized Plan <ChevronRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>
                </div>

                {plan && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <PlannerResult plan={plan} />
                    </motion.div>
                )}
            </main>
        </div>
    );
}
