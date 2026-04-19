import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, Mail, Key, ShieldCheck, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import SectionHeader from '../components/SectionHeader';

export default function Auth() {
  const navigate = useNavigate();
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMSG, setErrorMSG] = useState('');

  // Check if already logged in
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        if (session.user.email === 'ripperwhite@yahoo.com') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      }
    });
  }, [navigate]);

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMSG('');

    try {
      if (isSignIn) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        
        if (data.user?.email === 'ripperwhite@yahoo.com') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        // On success sign up, attempt to log in or wait for email confirmation
        alert("Registration complete. If email confirmation is off, you can now sign in.");
        setIsSignIn(true);
      }
    } catch (err: any) {
      setErrorMSG(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-48 pb-24 min-h-screen flex items-center justify-center">
      <div className="container-custom max-w-md w-full">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
           className="liquid-glass-high rounded-[40px] p-8 relative overflow-hidden"
        >
          <div className="flex justify-center mb-6 text-accent">
            <ShieldCheck size={48} />
          </div>
          
          <h2 className="text-2xl font-black uppercase tracking-tighter text-center mb-8 dark:text-white">
            {isSignIn ? 'Admin Gateway' : 'Create Access'}
          </h2>

          <form onSubmit={handleAuth} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black tracking-widest text-accent opacity-80 flex items-center gap-2">
                 <Mail size={12} /> Identifier
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent transition-colors dark:text-white"
                placeholder="admin@email.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black tracking-widest text-accent opacity-80 flex items-center gap-2">
                 <Key size={12} /> Passcode
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent transition-colors dark:text-white"
                placeholder="••••••••"
              />
            </div>

            {errorMSG && (
               <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 text-xs font-bold leading-tight">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMSG}</span>
               </div>
            )}

            <button
               type="submit"
               disabled={loading}
               className="w-full btn-bold-primary py-4 font-black uppercase tracking-[0.1em] shadow-xl relative overflow-hidden group disabled:opacity-50"
            >
               <span className="relative z-10 flex items-center justify-center gap-2">
                 {loading ? 'Authenticating...' : isSignIn ? 'Initiate Login' : 'Register Identity'} 
                 {!loading && <Lock size={16} />}
               </span>
            </button>
            
            <div className="text-center mt-6">
               <button 
                 type="button"
                 onClick={() => { setIsSignIn(!isSignIn); setErrorMSG(''); }}
                 className="text-xs font-bold uppercase tracking-widest text-accent opacity-60 hover:opacity-100 transition-opacity"
               >
                 {isSignIn ? 'Request New Access (Sign Up)' : 'Return to Gateway (Sign In)'}
               </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
