// // src/pages/Login.jsx
// import React, { useEffect, useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { auth, db } from "../firebase-config";
// import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
// import { setDoc, doc } from "firebase/firestore";

// const diseaseList = [
//   "diabetes",
//   "hypertension",
//   "pcos",
//   "cardiac",
//   "kidney",
//   "none",
// ];

// export default function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPass, setShowPass] = useState(false);
//   const [selectedDiseases, setSelectedDiseases] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     // If already signed in, redirect to home
//     const unsub = onAuthStateChanged(auth, (u) => {
//       if (u) navigate("/");
//     });
//     return () => unsub();
//   }, [navigate]);

//   const toggleDisease = (d) => {
//     setSelectedDiseases((prev) =>
//       prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
//     );
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const normalizedEmail = (email || "").trim().toLowerCase();
//     const pass = password || "";

//     if (!normalizedEmail) {
//       alert("Please enter your email.");
//       setLoading(false);
//       return;
//     }
//     if (!pass) {
//       alert("Please enter your password.");
//       setLoading(false);
//       return;
//     }

//     try {
//       const cred = await signInWithEmailAndPassword(auth, normalizedEmail, pass);
//       const u = cred.user;
//       if (u) {
//         const diseases = selectedDiseases.length ? selectedDiseases : ["none"];
//         // write diseases to users/{uid} (merge so we don't overwrite other fields)
//         try {
//           await setDoc(doc(db, "users", u.uid), { diseases }, { merge: true });
//         } catch (fireErr) {
//           console.error("Firestore write error:", fireErr);
//         }
//         try {
//           localStorage.setItem("user_diseases", JSON.stringify(diseases));
//         } catch (_) {}
//         navigate("/"); // redirect to home (or '/index' if you prefer)
//       } else {
//         alert("Login failed");
//       }
//     } catch (err) {
//       console.error("login error:", err);
//       alert(err?.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow">
//         <h1 className="text-2xl font-bold mb-4">Login</h1>

//         <form id="loginForm" className="space-y-4" onSubmit={handleSubmit}>
//           <div>
//             <label className="block text-sm">Email</label>
//             <input
//               id="email"
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full border rounded p-2"
//             />
//           </div>

//           <div>
//             <label className="block text-sm">Password</label>
//             <div className="flex gap-2">
//               <input
//                 id="password"
//                 type={showPass ? "text" : "password"}
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full border rounded p-2"
//               />
//               <button
//                 id="togglePass"
//                 type="button"
//                 onClick={() => setShowPass((s) => !s)}
//                 className="px-3 rounded bg-gray-100"
//               >
//                 {showPass ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           {/* <div>
//             <div className="text-sm font-medium mb-2">
//               Select any disease/condition (helps tailor home page)
//             </div>
//             <div className="grid grid-cols-2 gap-2">
//               {diseaseList.map((d) => (
//                 <label key={d} className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="disease"
//                     value={d}
//                     checked={selectedDiseases.includes(d)}
//                     onChange={() => toggleDisease(d)}
//                   />
//                   {d}
//                 </label>
//               ))}
//             </div>
//           </div> */}

//           <div className="flex items-center justify-between">
//             <button
//               id="loginBtn"
//               type="submit"
//               disabled={loading}
//               className="bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-60"
//             >
//               {loading ? "Signing in..." : "Sign in"}
//             </button>

//             <Link to="/register" className="text-sm text-indigo-600">
//               Register
//             </Link>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }


// src/pages/Login.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth, db } from "../firebase-config";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import { Lock, Mail, ChevronRight, Activity } from "lucide-react";

const defaultRedirect = "/dashboard";

function getTargetPathFromDiseases(diseases) {
  if (!Array.isArray(diseases) || diseases.length === 0) return null;
  const first = diseases.find((d) => d && d.toLowerCase() !== "none");
  return first ? `/${first.toLowerCase()}` : null;
}

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) return;

      try {
        const snap = await getDoc(doc(db, "users", u.uid));
        let diseases = null;
        if (snap.exists()) {
          const data = snap.data();
          if (Array.isArray(data?.diseases)) diseases = data.diseases;
        }
        if (!Array.isArray(diseases)) {
          const fallback = JSON.parse(localStorage.getItem("user_diseases") || "null");
          diseases = Array.isArray(fallback) ? fallback : [];
        } else {
          try { localStorage.setItem("user_diseases", JSON.stringify(diseases)); } catch (_) { }
        }

        const target = getTargetPathFromDiseases(diseases) || defaultRedirect;
        navigate(target, { replace: true });
      } catch (e) {
        console.error("onAuthState error:", e);
        navigate(defaultRedirect, { replace: true });
      }
    });

    return () => unsub();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const normalizedEmail = (email || "").trim().toLowerCase();
    const pass = password || "";

    if (!normalizedEmail) {
      alert("Please enter your email.");
      setLoading(false);
      return;
    }
    if (!pass) {
      alert("Please enter your password.");
      setLoading(false);
      return;
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, normalizedEmail, pass);
      const u = cred.user;
      if (!u) throw new Error("No user returned from signIn");

      let diseases = null;
      try {
        const snap = await getDoc(doc(db, "users", u.uid));
        if (snap.exists()) {
          const data = snap.data();
          if (Array.isArray(data?.diseases)) diseases = data.diseases;
        }
      } catch (fireFetchErr) {
        console.error("Failed to fetch user doc:", fireFetchErr);
      }

      if (!Array.isArray(diseases)) {
        const cached = JSON.parse(localStorage.getItem("user_diseases") || "null");
        diseases = Array.isArray(cached) ? cached : ["none"];
      } else {
        try { localStorage.setItem("user_diseases", JSON.stringify(diseases)); } catch (_) { }
      }

      try {
        await setDoc(doc(db, "users", u.uid), { diseases }, { merge: true });
      } catch (fireWriteErr) {
        console.warn("Could not merge diseases back to Firestore:", fireWriteErr);
      }

      const target = getTargetPathFromDiseases(diseases) || defaultRedirect;
      navigate(target, { replace: true });
    } catch (err) {
      console.error("login error:", err);
      alert(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-primary-dark p-4">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card p-8 relative z-10"
      >
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img src="/logo.png" alt="MyFitEngine Logo" className="w-24 h-24 object-contain drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
          <p className="text-slate-400 text-sm mt-1">Sign in to your personalized dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field w-full pl-10"
                  placeholder="hello@example.com"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1 ml-1">
                <label className="block text-xs font-medium text-slate-400">Password</label>
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
                >
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field w-full pl-10"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary flex items-center justify-center gap-2 group"
          >
            {loading ? "Signing in..." : "Sign In"}
            {!loading && <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-cyan-400 font-semibold hover:text-cyan-300 hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
