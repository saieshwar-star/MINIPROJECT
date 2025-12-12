// src/pages/DiseasePage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, ArrowRight, Shield, AlertCircle, Utensils, Dumbbell } from "lucide-react";

export default function DiseasePage({ slug, title, quickTips = [], recommendedMeals = [], recommendedWorkouts = [], heroImage }) {
  return (
    <div className="min-h-screen bg-primary-dark text-slate-100 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-[-20%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-[-20%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

      <header className="max-w-7xl mx-auto p-6 flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold tracking-tight">MyFitEngine <span className="text-cyan-400">AI</span></Link>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-xs text-slate-400 font-medium uppercase tracking-wide">
            <Activity className="w-3 h-3" /> Condition: {title}
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <Link to="/dashboard" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Dashboard</Link>
          <Link to="/planner" className="btn-primary flex items-center gap-2 text-sm">
            Open Planner <ArrowRight className="w-4 h-4" />
          </Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid gap-8 lg:grid-cols-3">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-8"
        >
          {/* Hero Card */}
          <div className="glass-card p-6 md:p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Shield className="w-48 h-48" />
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
              <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10 flex-shrink-0 border-2 border-slate-700/50">
                {heroImage ? (
                  <img src={heroImage} alt={`${title} hero`} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <Activity className="w-12 h-12 text-slate-600" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded text-[10px] font-bold uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Protocol</span>
                  <span className="px-2 py-1 rounded text-[10px] font-bold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20">Personalized</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{title} Care Plan</h1>
                <p className="text-slate-400 leading-relaxed">
                  Tailored fitness and nutrition strategies designed to help you manage <strong>{title}</strong> effectively.
                  These recommendations focus on stable energy levels, safe movement patterns, and sustainable habits.
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="glass-card p-6 border-l-4 border-l-amber-400">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white">Top Safety Tips</h3>
              </div>
              <ul className="space-y-3">
                {quickTips.map((t, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 border-l-4 border-l-emerald-400">
              <div className="flex items-center gap-2 mb-4">
                <Utensils className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white">Nutrition Focus</h3>
              </div>
              <ul className="space-y-3">
                {recommendedMeals.map((m, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-card p-6 border-l-4 border-l-blue-400">
            <div className="flex items-center gap-2 mb-6">
              <Dumbbell className="w-5 h-5 text-blue-400" />
              <h3 className="font-bold text-white text-lg">Recommended Activity</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {recommendedWorkouts.map((w, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                  <div className="font-bold text-cyan-50 mb-1">{w.name}</div>
                  <div className="text-xs text-slate-400 leading-relaxed">{w.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 h-fit sticky top-24"
        >
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Your Action Plan</div>
          <div className="space-y-3">
            <Link to="/planner" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              Generate Today's Plan <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/meals" className="w-full flex items-center justify-center py-3 rounded-lg border border-slate-600 hover:bg-slate-800 text-slate-300 text-sm font-medium transition-colors">
              Browse Meal Library
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700/50">
            <div className="flex gap-2 items-start p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <Shield className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-blue-200">
                <strong>Medical Disclaimer:</strong> This is for educational purposes only. Always follow your doctor's advice.
              </p>
            </div>
          </div>
        </motion.aside>
      </main>

      <footer className="max-w-7xl mx-auto p-6 text-center text-slate-600 text-sm">
        © {new Date().getFullYear()} MyFitEngine AI — Evidence-based recommendations for {title}
      </footer>
    </div>
  );
}
