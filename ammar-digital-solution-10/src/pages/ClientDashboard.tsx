import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogOut, LayoutDashboard, Clock, CheckCircle2, CircleDot, PackageOpen, Plus, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  const checkAuthAndFetchData = async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate('/auth');
      return;
    }

    const email = session.user.email;
    setUserEmail(email || '');

    // Redirect admin to admin dashboard if they end up here
    if (email === 'ripperwhite@yahoo.com') {
      navigate('/admin');
      return;
    }

    await fetchUserOrders(email || '');
  };

  const fetchUserOrders = async (email: string) => {
    // Fetch only the orders belonging to this user
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('email', email)
      .order('created_at', { ascending: false });
      
    if (!error && data) {
      setOrders(data);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  const StatusDisplay = ({ status }: { status: string }) => {
    const currentStatus = status || 'pending';
    
    if (currentStatus === 'completed') {
      return (
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-green-500/10 border border-green-500/30 text-green-500">
          <CheckCircle2 size={12} />
          Completed
        </span>
      );
    }
    
    if (currentStatus === 'in-progress') {
      return (
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-500/10 border border-blue-500/30 text-blue-500">
          <CircleDot size={12} className="animate-pulse" />
          In Progress
        </span>
      );
    }

    return (
      <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-yellow-500/10 border border-yellow-500/30 text-yellow-500">
        <Clock size={12} />
        Pending
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 text-accent animate-pulse">
        <PackageOpen className="animate-bounce mb-4" size={32} />
        <span className="font-bold tracking-widest uppercase text-xs">Loading Workspace...</span>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen relative z-10">
      {/* Decorative Apple-style background blur blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] pointer-events-none -z-10" />
      
      <div className="container-custom max-w-5xl">
        
        {/* Dynamic Glass Header */}
        <div className="backdrop-blur-2xl bg-white/40 dark:bg-black/40 border border-white/20 dark:border-white/10 p-6 md:p-8 rounded-[32px] shadow-sm mb-12 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -z-10 translate-x-1/2 -translate-y-1/2" />
          
          <div className="flex items-center gap-5">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-black/5 to-black/10 dark:from-white/10 dark:to-white/5 flex items-center justify-center shadow-inner border border-white/20">
              <LayoutDashboard size={28} className="text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tighter">
                Client Workspace
              </h2>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> Logged in: {userEmail}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
             <Link to="/order" className="px-6 py-3 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white rounded-2xl transition-all shadow-lg shadow-accent/20 font-black uppercase text-[10px] tracking-widest">
                <Plus size={14} /> New Project
             </Link>
             <button onClick={handleLogout} className="w-12 h-12 flex items-center justify-center bg-black/5 hover:bg-red-500/10 dark:bg-white/5 hover:text-red-500 border border-black/5 dark:border-white/5 hover:border-red-500/20 rounded-2xl transition-all shadow-sm">
                <LogOut size={16} />
             </button>
          </div>
        </div>

        {/* Content Area - User Orders */}
        <motion.div 
          initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} 
          className="space-y-6"
        >
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
               <FileText size={20} className="text-accent" /> Active Deployments ({orders.length})
             </h3>
          </div>

          {orders.length === 0 && (
            <div className="text-center py-24 liquid-glass rounded-[40px] border border-white/40 flex flex-col items-center justify-center">
               <PackageOpen size={48} className="text-accent/40 mb-6" />
               <h4 className="text-xl font-black uppercase tracking-widest mb-2">No Active Projects</h4>
               <p className="text-xs uppercase font-bold opacity-50 tracking-widest mb-8">You haven't initiated any deployments yet.</p>
               <Link to="/order" className="btn-bold-primary px-8 py-4">Start New Project</Link>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orders.map(order => (
              <div key={order.id} className="backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 p-6 md:p-8 rounded-[32px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative overflow-hidden">
                
                {/* Active Status Highlight Bar */}
                {(order.status === 'in-progress') && (
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-accent animate-pulse" />
                )}
                {(order.status === 'completed') && (
                  <div className="absolute top-0 left-0 w-full h-1 bg-green-500" />
                )}

                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-black text-xl leading-tight uppercase tracking-tight mb-2">{order.name}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 flex items-center gap-2">
                      <Clock size={10} /> Initiated on {new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <StatusDisplay status={order.status} />
                </div>

                <div className="space-y-4 mb-6 flex-grow">
                   <div>
                     <p className="text-[9px] uppercase font-black text-accent tracking-[0.2em] mb-2">Subscribed Architectures</p>
                     <div className="flex flex-wrap gap-2">
                       {order.selected_services?.map((svc: string) => (
                         <span key={svc} className="text-[10px] px-3 py-1 bg-black/5 dark:bg-white/10 rounded-lg font-bold">{svc.replace('-', ' ')}</span>
                       ))}
                     </div>
                   </div>
                   
                   {order.project_specs && (
                     <div className="p-4 bg-white/60 dark:bg-black/30 rounded-2xl border border-white/40 dark:border-white/5">
                       <p className="text-[9px] uppercase font-black text-accent tracking-[0.2em] mb-1.5">Project Scope / Brief</p>
                       <p className="text-xs font-semibold opacity-80 leading-relaxed text-gray-700 dark:text-gray-300">
                          {order.project_specs}
                       </p>
                     </div>
                   )}
                </div>

                {/* Footer Action items for Client depending on status */}
                <div className="pt-6 mt-auto border-t border-black/5 dark:border-white/5 flex gap-3">
                   {order.status === 'completed' ? (
                     <button className="flex-1 bg-black text-white dark:bg-white dark:text-black py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] transition-transform shadow-md">
                        Download Invoice
                     </button>
                   ) : (
                     <button className="flex-1 bg-black/5 dark:bg-white/10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black/10 transition-colors opacity-50 cursor-not-allowed">
                        Awaiting Progress
                     </button>
                   )}
                   <Link to="/contact" className="px-4 py-3 bg-accent/10 text-accent rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-colors flex items-center justify-center">
                     Contact
                   </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
