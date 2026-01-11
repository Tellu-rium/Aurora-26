import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { ADMIN_CREDENTIALS } from '@/data/mockData';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      sessionStorage.setItem('adminAuth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid admin credentials');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#050505] text-zinc-100 font-pixel selection:bg-indigo-500/30 flex items-center justify-center p-4">
      {/* Animated Background Layers */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-cyan-900/20 animate-gradient-xy opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-[#050505] to-[#050505]" />
        <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay" />

        {/* Floating Orbs */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="w-full max-w-md relative z-10 opacity-0 animate-scale-in">
        <div className="bg-zinc-900/40 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10 relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Header */}
          <div className="px-8 py-8 bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border-b border-white/5 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay" />
            <div className="inline-flex p-4 bg-white/5 rounded-2xl backdrop-blur-md mb-4 shadow-lg border border-white/10 animate-float relative z-10">
              <Shield className="h-8 w-8 text-indigo-400" />
            </div>
            <h1 className="text-sm font-bold text-white tracking-widest relative z-10">
              ADMIN PORTAL
            </h1>
            <p className="text-zinc-400 text-[10px] mt-2 tracking-wide relative z-10">
              SECURE EVENT MANAGEMENT
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-[10px] animate-scale-in">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="opacity-0 animate-slide-up stagger-1">
                <label className="text-[10px] text-zinc-400 mb-2 block tracking-widest uppercase">
                  Email Address
                </label>
                <div className="relative group/input">
                  <div className="absolute inset-0 bg-indigo-500/20 rounded-xl blur opacity-0 group-focus-within/input:opacity-100 transition-opacity duration-300" />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 group-focus-within/input:text-indigo-400 transition-colors z-10" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@events.com"
                    className="pl-10 h-12 bg-zinc-950/50 border-white/10 text-zinc-200 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:ring-indigo-500/20 rounded-xl text-xs relative z-10 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="opacity-0 animate-slide-up stagger-2">
                <label className="text-[10px] text-zinc-400 mb-2 block tracking-widest uppercase">
                  Password
                </label>
                <div className="relative group/input">
                  <div className="absolute inset-0 bg-indigo-500/20 rounded-xl blur opacity-0 group-focus-within/input:opacity-100 transition-opacity duration-300" />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 group-focus-within/input:text-indigo-400 transition-colors z-10" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-10 h-12 bg-zinc-950/50 border-white/10 text-zinc-200 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:ring-indigo-500/20 rounded-xl text-xs relative z-10 transition-all font-sans tracking-widest"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="opacity-0 animate-slide-up stagger-3 pt-2">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold tracking-wider rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                {isLoading ? (
                  <div className="flex items-center gap-2 relative z-10">
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    AUTHENTICATING...
                  </div>
                ) : (
                  <div className="flex items-center gap-2 relative z-10">
                    ACCESS DASHBOARD
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </Button>
            </div>

            <p className="text-[10px] text-center text-zinc-500 font-mono opacity-0 animate-fade-in stagger-4">
              Credentials: admin@events.com / admin123
            </p>
          </form>
        </div>

        {/* Back link */}
        <div className="text-center mt-8 opacity-0 animate-fade-in stagger-5">
          <button
            onClick={() => navigate('/')}
            className="text-[10px] text-zinc-500 hover:text-indigo-400 transition-colors uppercase tracking-widest flex items-center justify-center gap-2 mx-auto"
          >
            ← RETURN TO HOME
          </button>
        </div>
      </div>
    </div>
  );
}
