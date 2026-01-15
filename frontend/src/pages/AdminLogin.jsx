import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeClosed, Info, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import Footer from "@/components/Footer.jsx";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassIcon, setShowPassIcon] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      console.log("Attempting login to:", `${BASE_URL}/api/users/login`); // Debug log
      const response = await axios.post(`${BASE_URL}/api/users/login`, {
        email,
        password,
      });

      const { token, user } = response.data;

      if (user.isAdmin) {
        sessionStorage.setItem("adminAuth", "true");
        sessionStorage.setItem("token", token);
        localStorage.setItem("token", token); // reliable storage
        navigate("/admin/dashboard");
      } else {
        setError("Access denied. Admin privileges required.");
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Invalid credentials or server error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen w-full relative flex lg:flex-row flex-col text-white overflow-hidden pb-10 font-['Inter']">
        {/* FULL SCREEN STARS BG IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(/starsbg.jpg)`,
          }}
        />

        {/* DARK OVERLAY ON BG (to make text readable) */}
        <div className="absolute inset-0 bg-black/40" />

        {/* LEFT PANEL */}
        <div className="lg:w-1/2 lg:h-screen w-full h-[45vh] md:h-[35vh] relative flex flex-col justify-center px-8 md:px-10">
          {/* subtle overlay for left panel contrast */}
          <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

          <div className="relative z-10">
            <div className="inline-flex p-3 bg-white/5 rounded-2xl backdrop-blur-md mb-6 shadow-lg border border-white/10">
              <Shield className="h-8 w-8 text-indigo-400" />
            </div>

            <p className="text-blue-200 tracking-widest uppercase text-sm mb-2">
              Aurora • Secured Access
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold font-['Instrument_Serif'] leading-tight">
              Admin <br /> <span className="text-blue-300">Portal</span>
            </h1>

            <p className="mt-4 text-blue-100/80 max-w-lg">
              Authorized personnel only. Manage events, registrations, and
              system settings.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:w-1/2 w-full lg:h-full flex items-center justify-center px-4 md:px-10 py-3 relative">
          {/* glass card */}
          <div
            className="
           z-10
          w-full max-w-xl
            mt-10 md:mt-0
        //   overflow-hidden
           bg-white/10 backdrop-blur-md border border-white/40    shadow-[10px_10px_15px_rgba(103,99,255,0.45)] rounded-3xl p-8 lg:p-10 
        "
          >
            {/* shine */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            {/* inner border */}
            <div className="absolute inset-0 rounded-3xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] pointer-events-none" />

            <div className="relative z-10 p-2 lg:p-4">
              <h2 className="text-blue-400 text-3xl md:text-4xl font-['Instrument_Serif'] font-semibold text-center mb-8">
                Admin Login
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 text-xs">
                    <Info className="h-4 w-4 flex-shrink-0" />
                    {error}
                  </div>
                )}

                {/* Email */}
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Admin Email"
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    required
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <input
                    type={showPassIcon ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassIcon(!showPassIcon)}
                    className="absolute right-3 top-3.5 text-white/60 hover:text-white transition"
                  >
                    {showPassIcon ? <Eye size={20} /> : <EyeClosed size={20} />}
                  </button>
                </div>

                {/* Login Button */}
                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="
                  w-full p-3 rounded-xl font-bold
                  bg-gradient-to-r from-blue-600 to-indigo-600
                  hover:from-blue-500 hover:to-indigo-500
                  transition-all duration-300
                  shadow-[0_10px_25px_rgba(59,130,246,0.25)]
                  hover:shadow-[0_15px_35px_rgba(99,102,241,0.35)]
                  flex items-center justify-center gap-2
                  disabled:opacity-70 disabled:cursor-not-allowed
                "
                  >
                    {isLoading ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Authenticating...
                      </>
                    ) : (
                      <>
                        Access Dashboard
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="flex items-center my-8">
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent grow"></div>
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent grow"></div>
              </div>

              <p className="text-center text-white/60 text-sm">
                <Link
                  to="/"
                  className="text-blue-400 hover:text-blue-300 transition flex items-center justify-center gap-2"
                >
                  ← Back to Home
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
