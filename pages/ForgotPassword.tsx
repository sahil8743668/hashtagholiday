import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../components/AuthContext";
import { KeyRound, Mail, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await forgotPassword(email);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden p-10">
        {!success ? (
          <>
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl mb-6">
                <KeyRound size={32} />
              </div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">Reset Password</h1>
              <p className="text-slate-500 font-medium">We'll send you instructions via email</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white pl-12 pr-5 py-4 rounded-2xl outline-none font-bold text-slate-800 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {loading ? <Loader2 className="animate-spin" size={24} /> : <>Send Reset Link <ArrowRight size={20} /></>}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full mb-8">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4">Check Your Email</h2>
            <p className="text-slate-500 font-medium mb-10">
              We've sent password reset instructions to <span className="text-indigo-600 font-bold">{email}</span>.
            </p>
            <Link to="/login" title="Back to Login" id="back-to-login" className="inline-flex items-center gap-2 text-indigo-600 font-black hover:text-indigo-700">
              Back to Login <ArrowRight size={18} />
            </Link>
          </div>
        )}

        {!success && (
          <p className="mt-8 text-center text-slate-500 font-medium">
            Remember your password?{" "}
            <Link to="/login" title="Login" id="login-link-forgot" className="text-indigo-600 font-black hover:text-indigo-700">
              Sign In
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
