// src/components/PlannerResult.jsx
import React from "react";
import { CheckCircle, BarChart, Utensils, Dumbbell, Activity } from "lucide-react";

export default function PlannerResult({ plan }) {
  if (!plan) return null;

  return (
    <div className="mt-8 glass-card p-6 md:p-8 text-left animate-fade-in relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
        <CheckCircle className="w-32 h-32" />
      </div>

      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
          <CheckCircle className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-white">Your Personalized Plan</h3>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 relative z-10">
        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2 text-slate-400 text-sm font-medium">
            <BarChart className="w-4 h-4" /> Target Calories
          </div>
          <div className="text-3xl font-bold text-white">{plan.tdee} <span className="text-xs font-normal text-slate-400">kcal</span></div>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2 text-slate-400 text-sm font-medium">
            <Utensils className="w-4 h-4" /> Protein Goal
          </div>
          <div className="text-3xl font-bold text-white">{plan.proteinG} <span className="text-xs font-normal text-slate-400">g</span></div>
        </div>
        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2 text-slate-400 text-sm font-medium">
            <Activity className="w-4 h-4" /> Carbs / Fats
          </div>
          <div className="text-2xl font-bold text-white">{plan.carbG}g <span className="text-slate-500 text-sm">/</span> {plan.fatG}g</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 relative z-10">
        <div>
          <h4 className="flex items-center gap-2 font-bold text-white mb-4 text-sm uppercase tracking-wider">
            <Utensils className="w-4 h-4 text-cyan-400" /> Meal Plan
          </h4>
          <div className="space-y-3">
            {plan.meals.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:bg-slate-800/50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-cyan-50 opacity-70 text-xs uppercase tracking-wider">{m.title}</div>
                  <div className="text-xs font-mono text-cyan-400 bg-cyan-900/20 px-2 py-0.5 rounded">{m.calories} kcal</div>
                </div>

                {/* New Dish Name & Description */}
                <div className="mb-3">
                  <div className="text-lg font-bold text-white mb-1">{m.dishName}</div>
                  <div className="text-sm text-slate-300 leading-relaxed italic opacity-90">{m.description}</div>
                </div>

                <div className="text-xs text-slate-500 font-mono border-t border-slate-700/50 pt-2 flex flex-wrap gap-2">
                  <span className="uppercase tracking-wide opacity-50">Ingredients:</span>
                  {m.items.join(" • ")}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="flex items-center gap-2 font-bold text-white mb-4 text-sm uppercase tracking-wider">
            <Dumbbell className="w-4 h-4 text-blue-400" /> Workout Routine
          </h4>
          <div className="bg-slate-800/30 rounded-xl border border-slate-700/30 overflow-hidden">
            {(plan.workout || []).map((dayPlan, i) => (
              <div key={i} className="border-b border-slate-700/50 last:border-0">
                <div className="p-3 bg-slate-700/50 text-cyan-400 font-bold text-sm uppercase tracking-wider backdrop-blur-sm sticky top-0">
                  {dayPlan.day}
                </div>
                <ul className="divide-y divide-slate-700/50">
                  {(dayPlan.exercises || []).map((w, j) => (
                    <li key={j} className="p-4 hover:bg-slate-800/50 transition-colors">
                      <div className="font-medium text-white mb-1">{w.name}</div>
                      <div className="text-sm text-slate-400 flex justify-between">
                        <span>{w.sets}</span>
                        <span className="italic opacity-70 truncate max-w-[50%]">{w.notes}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
