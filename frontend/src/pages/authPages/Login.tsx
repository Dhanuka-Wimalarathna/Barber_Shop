import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    const success = await login(email, password);
    setLoading(false);
    if (success) navigate("/profile");
    else setError("Invalid email or password.");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="font-body tracking-[0.4em] text-[#c9a84c] text-sm uppercase mb-3">
            Welcome Back
          </p>
          <h1 className="font-display text-5xl mb-3">Sign In</h1>
          <p className="font-body text-[#f5f0e8]/45 text-lg">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#c9a84c] hover:underline">
              Create one
            </Link>
          </p>
        </div>

        {/* Form */}
        <div className="border border-[#c9a84c]/20 bg-[#111111] p-8">
          {error && (
            <div className="border border-red-500/30 bg-red-500/10 text-red-400 font-body text-sm px-4 py-3 mb-6">
              {error}
            </div>
          )}

          <div className="grid gap-5">
            <div>
              <label className="font-body text-xs tracking-widest uppercase text-[#f5f0e8]/50 block mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
            </div>
            <div>
              <label className="font-body text-xs tracking-widest uppercase text-[#f5f0e8]/50 block mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
            </div>

            <div className="flex justify-end">
              <button className="font-body text-sm text-[#c9a84c] hover:underline tracking-wide">
                Forgot password?
              </button>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full font-headline tracking-widest py-4 text-lg transition-all duration-300 ${
                loading
                  ? "bg-[#c9a84c]/40 text-[#0d0d0d]/50 cursor-not-allowed"
                  : "bg-[#c9a84c] text-[#0d0d0d] hover:bg-[#f5f0e8] hover:scale-[1.02]"
              }`}
            >
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </div>

          {/* Demo hint */}
          <div className="mt-6 border-t border-[#c9a84c]/10 pt-5">
            <p className="font-body text-xs text-[#f5f0e8]/25 text-center tracking-wide">
              Demo credentials: john@example.com / password123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
