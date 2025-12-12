// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Zap, Shield, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-cyan-500/10 blur-[100px]" />
      </div>

      <header className="max-w-7xl mx-auto p-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="MyFitEngine Logo" className="w-16 h-16 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
          <div>
            <div className="font-bold text-2xl tracking-tight text-white">MyFitEngine <span className="text-cyan-400">AI</span></div>
            <div className="text-xs text-slate-400 font-medium tracking-wide uppercase">Next Gen Fitness</div>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign in</Link>
          <Link to="/register" className="btn-primary flex items-center gap-2">
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: hero content */}
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
            <Zap className="w-4 h-4" /> AI-Powered Personalization
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight text-white">
            Fitness that <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">adapts to you</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed">
            Stop guessing. MyFitEngine AI builds dynamic meal & workout plans tailored to your unique biometrics, goals, and lifestyle.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/register" className="btn-primary text-center px-8 py-4 text-lg shadow-cyan-500/25">
              Start Your Journey
            </Link>
            <Link to="/login" className="px-8 py-4 rounded-lg border border-slate-700 hover:bg-slate-800/50 text-slate-300 font-medium transition-all text-center">
              Login to Dashboard
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-8">
            <FeatureCard
              icon={<Activity className="text-cyan-400" />}
              title="Smart Targets"
              desc="BMR & TDEE Calculation"
            />
            <FeatureCard
              icon={<Shield className="text-blue-500" />}
              title="Health First"
              desc="Disease-aware Planning"
            />
          </div>
        </motion.section>

        {/* Right: Modern Card Visualization */}
        <motion.aside
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden glass-card p-6 border-slate-700/50 transform rotate-2 hover:rotate-0 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/fitness-dashboard-gen.png"
                alt="Fitness Dashboard"
                className="w-full h-[500px] object-cover mix-blend-overlay opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-card p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Daily Goal</p>
                    <p className="text-2xl font-bold text-white mt-1">2,450 kcal</p>
                  </div>
                  <div className="h-10 w-10 rounded-full border-2 border-cyan-400 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">85%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full blur-2xl opacity-40 animate-pulse" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-20" />
        </motion.aside>
      </main>

      <footer className="border-t border-slate-800/50 mt-20 py-8 relative z-10 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500">
          <p className="text-sm">© {new Date().getFullYear()} MyFitEngine AI. All rights reserved.</p>
          <div className="flex gap-8 text-sm font-medium">
            <Link to="/register" className="hover:text-cyan-400 transition-colors">Create Account</Link>
            <Link to="/login" className="hover:text-cyan-400 transition-colors">Sign In</Link>
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/60 transition-colors group">
      <div className="mb-3 p-2 bg-slate-900/50 w-fit rounded-lg group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-slate-200 font-semibold mb-1">{title}</h3>
      <p className="text-xs text-slate-400">{desc}</p>
    </div>
  );
}
