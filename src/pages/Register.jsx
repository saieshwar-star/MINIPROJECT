import React, { useState } from "react";
import { auth, db } from "../firebase-config";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { motion } from "framer-motion";
import { Lock, Mail, User, ChevronRight, Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(false);

  const diseaseList = [
    "diabetes",
    "hypertension",
    "pcos",
    "cardiac",
    "kidney",
    "none",
  ];

  const toggleDisease = (val) => {
    setDiseases((prev) =>
      prev.includes(val)
        ? prev.filter((d) => d !== val)
        : [...prev, val]
    );
  };

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      const user = cred.user;

      if (name.trim()) {
        await updateProfile(user, { displayName: name });
      }

      const profile = {
        name,
        email: user.email,
        createdAt: Date.now(),
        diseases: diseases.length ? diseases : ["none"],
      };

      await setDoc(doc(db, "users", user.uid), profile);

      // require relogin
      await signOut(auth);

      window.location.replace("/login");
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-primary-dark p-4">
      {/* Background Blobs */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg glass-card p-8 relative z-10"
      >
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img src="/logo.png" alt="MyFitEngine Logo" className="w-24 h-24 object-contain drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
          <p className="text-slate-400 text-sm mt-1">Join MyFitEngine for your personalized journey</p>
        </div>

        <form className="space-y-5" onSubmit={handleRegister}>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
              <input
                className="input-field w-full pl-10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
              <input
                required
                className="input-field w-full pl-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="hello@example.com"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1 ml-1">
              <label className="block text-xs font-medium text-slate-400">Password</label>
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
              <input
                required
                className="input-field w-full pl-10"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                type={show ? "text" : "password"}
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <div className="text-sm font-medium text-slate-300 mb-3">
              Any specific conditions? (Optional)
            </div>

            <div className="grid grid-cols-2 gap-3">
              {diseaseList.map((d, i) => (
                <label key={i} className={`
                  flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all
                  ${diseases.includes(d)
                    ? 'bg-blue-500/20 border-cyan-500/50 text-white'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800'}
                `}>
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={diseases.includes(d)}
                    onChange={() => toggleDisease(d)}
                  />
                  <span className="capitalize text-sm font-medium">{d === 'none' ? 'None / Healthy' : d}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            disabled={loading}
            className="w-full btn-primary flex items-center justify-center gap-2 group mt-4"
          >
            {loading ? "Creating..." : "Create Account"}
            {!loading && <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-cyan-400 font-semibold hover:text-cyan-300 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
