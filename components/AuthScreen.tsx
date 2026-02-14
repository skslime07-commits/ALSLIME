
import React, { useState } from 'react';
import { User, LogIn, Mail, ArrowRight, Music2, Headphones } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthScreenProps {
  onLogin: (user: UserType) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [role, setRole] = useState<'auditor' | 'artist'>('auditor');
  const [email, setEmail] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0] || "User",
      role: role,
      avatar: `https://picsum.photos/seed/${email}/200/200`,
      likedTracks: []
    });
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-zinc-900 rounded-full blur-[120px] opacity-20" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-900 rounded-full blur-[120px] opacity-20" />

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
            <div className="w-6 h-6 bg-black rounded-full" />
          </div>
          <span className="text-4xl font-black tracking-tighter">ALSLIME</span>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 p-10 rounded-[40px] shadow-2xl backdrop-blur-xl">
          <h2 className="text-2xl font-bold mb-2 text-center">Get Started</h2>
          <p className="text-zinc-500 text-center mb-10 text-sm">Join the next generation of music discovery.</p>

          <div className="flex gap-2 mb-10 bg-black/40 p-1.5 rounded-2xl border border-zinc-800/50">
            <button 
              onClick={() => setRole('auditor')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${role === 'auditor' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-500 hover:text-white'}`}
            >
              <Headphones className="w-4 h-4" />
              <span className="text-sm font-bold">Auditor</span>
            </button>
            <button 
              onClick={() => setRole('artist')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${role === 'artist' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-500 hover:text-white'}`}
            >
              <Music2 className="w-4 h-4" />
              <span className="text-sm font-bold">Artist</span>
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-black/40 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:border-white focus:ring-0 outline-none transition-all placeholder:text-zinc-700"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl mt-4"
            >
              CONTINUE AS {role.toUpperCase()}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-zinc-800 flex flex-col gap-3">
            <button className="w-full py-4 rounded-2xl bg-zinc-800/50 text-sm font-bold border border-zinc-700/50 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-3">
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4 grayscale opacity-70" alt="" />
              Continue with Google
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-zinc-600 text-xs px-6">
          By continuing, you agree to ALSLIME's Terms of Service and acknowledge our Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;
