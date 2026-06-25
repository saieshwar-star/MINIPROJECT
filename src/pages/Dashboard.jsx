// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase-config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { motion } from "framer-motion";
import {
  Activity,
  LogOut,
  LayoutDashboard,
  Calendar,
  BarChart2,
  Utensils,
  ChevronRight,
  Zap,
  Heart
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DISEASES = [
  { key: "diabetes", label: "Diabetes", color: "from-blue-500 to-cyan-400" },
  { key: "hypertension", label: "Hypertension", color: "from-amber-500 to-orange-400" },
  { key: "pcos", label: "PCOS", color: "from-pink-500 to-rose-400" },
  { key: "cardiac", label: "Cardiac", color: "from-red-500 to-pink-500" },
  { key: "kidney", label: "Kidney", color: "from-emerald-500 to-teal-400" },
];

export default function Dashboard() {
  const [userName, setUserName] = useState("");
  const [recentPlan, setRecentPlan] = useState(null);
  const navigate = useNavigate();

  const [logs, setLogs] = useState([]);
  const [logInput, setLogInput] = useState({ date: new Date().toISOString().split('T')[0], weight: '', calories: '' });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) {
        navigate("/login");
        return;
      }
      setUserName(u.displayName || u.email || "User");
      const last = JSON.parse(localStorage.getItem("myfit_last_plan") || "null");
      if (last) setRecentPlan(last);

      // Load logs
      const savedLogs = JSON.parse(localStorage.getItem("myfit_daily_logs") || "[]");
      setLogs(savedLogs.sort((a, b) => new Date(a.date) - new Date(b.date)));
    });
    return () => unsub();
  }, [navigate]);

  const handleLogSubmit = (e) => {
    e.preventDefault();
    const newLog = { ...logInput, id: Date.now() };
    const updatedLogs = [...logs.filter(l => l.date !== newLog.date), newLog].sort((a, b) => new Date(a.date) - new Date(b.date));

    setLogs(updatedLogs);
    localStorage.setItem("myfit_daily_logs", JSON.stringify(updatedLogs));
    setLogInput({ date: new Date().toISOString().split('T')[0], weight: '', calories: '' });
  };

  const doSignOut = async () => {
    await signOut(auth).catch(console.error);
    navigate("/login");
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-primary-dark text-slate-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />

      <header className="sticky top-0 z-50 glass-card mx-4 mt-4 rounded-xl border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/logo.png" alt="MyFitEngine Logo" className="w-10 h-10 object-contain drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
            <span className="font-bold text-xl tracking-tight text-white">MyFitEngine</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <Link to="/dashboard" className="text-white flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
            <Link to="/planner" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Planner
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-cyan-400">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium pr-2 hidden sm:block">{userName.split(' ')[0]}</span>
            </div>
            <button
              onClick={doSignOut}
              className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-red-400"
              title="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {/* Welcome Section */}
          <motion.div variants={item} className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
              <p className="text-slate-400">Track your progress and manage your daily goals.</p>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xs font-mono text-cyan-400 bg-cyan-900/20 px-3 py-1 rounded-full border border-cyan-500/20 mb-1">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="w-24 h-24 text-cyan-400" />
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-2">Daily Calories</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-white">2,200</span>
                <span className="text-sm text-cyan-400">/ 2,400 kcal</span>
              </div>
              <div className="mt-4 w-full bg-slate-700/50 rounded-full h-2">
                <div className="bg-cyan-400 h-2 rounded-full w-[90%]" />
              </div>
              <p className="mt-2 text-xs text-slate-400">140g Protein • Workout pending</p>
            </div>

            <div className="glass-card p-6 flex flex-col justify-between group">
              <h3 className="text-slate-400 text-sm font-medium mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/planner" className="flex items-center justify-center gap-2 p-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors text-white font-medium text-sm">
                  <Calendar className="w-4 h-4" /> Planner
                </Link>
                <Link to="/meals" className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors text-white font-medium text-sm">
                  <Utensils className="w-4 h-4" /> Meals
                </Link>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col justify-between">
              <h3 className="text-slate-400 text-sm font-medium">Recent Plan</h3>
              <div className="mt-4">
                {recentPlan ? (
                  <div>
                    <div className="text-2xl font-bold text-white">{recentPlan.tdee} <span className="text-sm font-normal text-slate-400">kcal</span></div>
                    <div className="text-sm text-slate-400 mt-1">{recentPlan.meals?.length || 0} meals generated</div>
                  </div>
                ) : (
                  <div className="text-slate-500 text-sm italic py-2">No active plan found.</div>
                )}
              </div>
              {recentPlan && (
                <Link to="/planner" className="text-xs text-cyan-400 hover:text-cyan-300 mt-4 inline-flex items-center gap-1">
                  View details <ChevronRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </motion.div>

          {/* Disease/Condition Plans */}
          <motion.section variants={item}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" /> Condition-Specific Plans
              </h2>
              <div className="flex items-center gap-2">
                <Link to="/planner" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">General Plan</Link>
                <span className="text-slate-600">|</span>
                <Link to="/register" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">Profile</Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {DISEASES.map((d) => (
                <Link
                  key={d.key}
                  to={`/${d.key}`}
                  className="group relative overflow-hidden rounded-2xl p-6 glass-card border-none hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${d.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  <div className="relative z-10">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${d.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-bold text-white mb-1">{d.label}</h3>
                    <p className="text-xs text-slate-400">View specialized plan</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>


          {/* Progress Chart & Logging */}
          <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="glass-card p-6 lg:col-span-2">
              <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-cyan-400" /> Weight Progress
              </h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={logs}>
                    <defs>
                      <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis
                      dataKey="date"
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                      itemStyle={{ color: '#22d3ee' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="weight"
                      stroke="#22d3ee"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorWeight)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" /> Log Daily Stats
              </h3>
              <form onSubmit={handleLogSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={logInput.date}
                    onChange={(e) => setLogInput({ ...logInput, date: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={logInput.weight}
                    onChange={(e) => setLogInput({ ...logInput, weight: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="e.g., 70.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Calories Consumed</label>
                  <input
                    type="number"
                    value={logInput.calories}
                    onChange={(e) => setLogInput({ ...logInput, calories: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="e.g., 2200"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-2 rounded-lg transition-colors shadow-lg shadow-purple-500/20"
                >
                  Save Entry
                </button>
              </form>
            </div>
          </motion.div>

          {/* Daily Tips */}
          <motion.div variants={item}>
            <div className="glass-card p-6 bg-gradient-to-br from-slate-800/80 to-slate-900/80">
              <h3 className="font-semibold text-white mb-4">Daily Tips</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">1</div>
                  <p className="text-sm text-slate-300">Tracking your macros is more effective than just counting calories. Focus on protein intake!</p>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">2</div>
                  <p className="text-sm text-slate-300">Hydration is key. Aim for 3-4 liters of water today based on your activity level.</p>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
