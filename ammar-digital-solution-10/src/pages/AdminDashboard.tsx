import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, LayoutDashboard, Database, RefreshCw, Clock, CheckCircle2, CircleDot, ChevronDown, Plus, X, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'orders' | 'inquiries' | 'projects' | 'custom_invoice'>('orders');

  // CMS Form State
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '', client: '', delivered: '', tech: '', image: '', detailed_description: '', challenge: '', solution: ''
  });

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

    if (email !== 'ripperwhite@yahoo.com') {
      alert("Access Denied: Current profile lacks administrative clearance.");
    }

    await fetchData();
  };

  const fetchData = async () => {
    setLoading(true);
    
    const { data: ordersData, error: ordersError } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (!ordersError && ordersData) setOrders(ordersData);

    const { data: inqData, error: inqError } = await supabase
      .from('project_inquiries')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (!inqError && inqData) setInquiries(inqData);

    const { data: projData, error: projError } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (!projError && projData) setProjects(projData);
    
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    // Optimistic UI Update
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));

    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);

    if (error) {
      console.error("Status update error:", error);
      alert("Please run the SQL command provided by the assistant to add the 'status' column to your database.");
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const slug = newProject.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    
    const { error } = await supabase
      .from('projects')
      .insert({
        ...newProject,
        slug
      });
      
    if (error) {
      alert("Error adding project. Did you run the SQL to create the projects table? Error: " + error.message);
    } else {
      setShowProjectForm(false);
      setNewProject({title: '', client: '', delivered: '', tech: '', image: '', detailed_description: '', challenge: '', solution: ''});
      await fetchData();
    }
    setLoading(false);
  };

  const handleDeleteProject = async (id: string) => {
    if(!confirm("Are you sure you want to delete this project?")) return;
    setLoading(true);
    await supabase.from('projects').delete().eq('id', id);
    await fetchData();
  };

  const updateOrderAmount = async (orderId: string, amount: string) => {
    try {
      await supabase.from('orders').update({ amount }).eq('id', orderId);
      await fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const AmountEditor = ({ order }: { order: any }) => {
    const [editing, setEditing] = useState(false);
    // Split legacy format ("USD 500") or set defaults
    const defaultVal = order.amount ? order.amount.split(' ')[1] || order.amount : '';
    const defaultCur = order.amount && order.amount.includes('PKR') ? 'PKR' : 'USD';
    const [val, setVal] = useState(defaultVal);
    const [currency, setCurrency] = useState(defaultCur);

    if (editing) {
      return (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-black/5 dark:border-white/5">
          <p className="text-[9px] uppercase font-black text-accent tracking-[0.2em]">Price</p>
          <div className="flex bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-md overflow-hidden">
             <select 
               value={currency} 
               onChange={(e) => setCurrency(e.target.value)}
               className="bg-transparent px-2 py-1 text-xs outline-none font-bold cursor-pointer border-r border-black/10 dark:border-white/10"
             >
               <option value="USD">USD ($)</option>
               <option value="PKR">PKR (Rs)</option>
             </select>
             <input 
                type="number" 
                value={val} 
                onChange={(e) => setVal(e.target.value)} 
                className="bg-transparent px-2 py-1 text-xs w-20 outline-none" 
                placeholder="0.00" 
             />
          </div>
          <button 
             onClick={() => { updateOrderAmount(order.id, `${currency} ${val}`); setEditing(false); }} 
             className="bg-accent text-white rounded-md px-3 py-1 text-[10px] font-bold uppercase transition-transform hover:scale-105"
          >
            Save
          </button>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-black/5 dark:border-white/5">
        <div>
          <p className="text-[9px] uppercase font-black text-accent tracking-[0.2em] mb-1">Total Amount</p>
          <p className="text-xl font-black text-accent">{order.amount ? order.amount : <span className="opacity-40 text-sm">Not Set</span>}</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setEditing(true)} className="px-3 py-1.5 rounded-lg bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[9px] font-bold uppercase transition-colors">
              Edit Price
           </button>
           <button onClick={() => window.open(`/invoice/${order.id}`, '_blank')} className="px-3 py-1.5 rounded-lg bg-accent/10 hover:bg-accent text-accent hover:text-white border border-accent/20 text-[9px] font-bold uppercase transition-all flex items-center gap-1">
              Generate Invoice
           </button>
        </div>
      </div>
    );
  };

  const StatusPill = ({ status, orderId }: { status: string, orderId: string }) => {
    const currentStatus = status || 'pending';
    
    return (
      <div className="relative group/dropdown">
        <button className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border backdrop-blur-md transition-all ${
          currentStatus === 'completed' ? 'bg-green-500/10 border-green-500/30 text-green-500' :
          currentStatus === 'in-progress' ? 'bg-blue-500/10 border-blue-500/30 text-blue-500' :
          'bg-yellow-500/10 border-yellow-500/30 text-yellow-500'
        }`}>
          {currentStatus === 'completed' && <CheckCircle2 size={12} />}
          {currentStatus === 'in-progress' && <CircleDot size={12} />}
          {currentStatus === 'pending' && <Clock size={12} />}
          {currentStatus.replace('-', ' ')}
          <ChevronDown size={10} className="opacity-50" />
        </button>

        {/* Dropdown Menu */}
        <div className="absolute top-full right-0 mt-2 w-36 bg-white/70 dark:bg-black/70 backdrop-blur-2xl border border-black/5 dark:border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all z-20 overflow-hidden">
          <div className="p-1 flex flex-col">
            <button onClick={() => updateOrderStatus(orderId, 'pending')} className="text-left px-3 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black/5 dark:hover:bg-white/10 rounded-lg text-yellow-500 transition-colors">Pending</button>
            <button onClick={() => updateOrderStatus(orderId, 'in-progress')} className="text-left px-3 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black/5 dark:hover:bg-white/10 rounded-lg text-blue-500 transition-colors">In Progress</button>
            <button onClick={() => updateOrderStatus(orderId, 'completed')} className="text-left px-3 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black/5 dark:hover:bg-white/10 rounded-lg text-green-500 transition-colors">Completed</button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 text-accent animate-pulse">
        <RefreshCw className="animate-spin mr-3" /> Syncing iCloud Matrix...
      </div>
    );
  }

  if (userEmail !== 'ripperwhite@yahoo.com') {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 text-red-500 font-bold uppercase tracking-widest text-center">
        <div>
          <h1 className="text-4xl mb-4">ACCESS DENIED</h1>
          <p className="text-xs">Identified as {userEmail}. Administrator clearance required.</p>
          <button onClick={handleLogout} className="mt-8 px-6 py-2 border border-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-colors">
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen relative z-10">
      {/* Decorative Apple-style background blur blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none -z-10" />

      <div className="container-custom max-w-7xl">
        
        {/* Dynamic Glass Header */}
        <div className="backdrop-blur-2xl bg-white/40 dark:bg-black/40 border border-white/20 dark:border-white/10 p-6 md:p-8 rounded-[32px] shadow-sm mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-black/5 to-black/10 dark:from-white/10 dark:to-white/5 flex items-center justify-center shadow-inner border border-white/20">
              <LayoutDashboard size={28} className="text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tighter">
                OS Command Center
              </h2>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Active User: {userEmail}
              </p>
            </div>
          </div>
          
          <div className="flex bg-black/5 dark:bg-white/5 p-1 rounded-2xl border border-black/5 dark:border-white/5">
             <button 
                onClick={() => setActiveTab('orders')} 
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'orders' ? 'bg-white dark:bg-black shadow-sm text-accent' : 'opacity-60 hover:opacity-100'}`}
             >
                Orders ({orders.length})
             </button>
             <button 
                onClick={() => setActiveTab('inquiries')} 
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'inquiries' ? 'bg-white dark:bg-black shadow-sm text-accent' : 'opacity-60 hover:opacity-100'}`}
             >
                Inquiries ({inquiries.length})
             </button>
             <button 
                onClick={() => setActiveTab('projects')} 
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'projects' ? 'bg-white dark:bg-black shadow-sm text-accent' : 'opacity-60 hover:opacity-100'}`}
             >
                CMS - Projects ({projects.length})
             </button>
             <button 
                onClick={() => setActiveTab('custom_invoice')} 
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'custom_invoice' ? 'bg-white dark:bg-black shadow-sm text-accent' : 'opacity-60 hover:opacity-100'}`}
             >
                + Invoice Generator
             </button>
          </div>

          <div className="flex gap-3">
             <button onClick={fetchData} className="w-12 h-12 flex items-center justify-center bg-white/50 dark:bg-black/50 hover:bg-white border border-white/20 dark:border-white/10 rounded-2xl transition-all hover:shadow-md text-primary">
                <RefreshCw size={18} />
             </button>
             <button onClick={handleLogout} className="w-12 h-12 flex items-center justify-center bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-2xl transition-all shadow-sm">
                <LogOut size={18} />
             </button>
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeTab === 'orders' && (
            <motion.div 
              key="orders"
              initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: -20}} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {orders.length === 0 && <p className="col-span-full text-center py-20 opacity-50 font-bold uppercase tracking-widest text-xs">No orders found.</p>}
              {orders.map(order => (
                <div key={order.id} className="backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 p-6 rounded-[28px] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                  
                  <div className="flex justify-between items-start mb-5">
                    <div>
                      <h4 className="font-black text-lg leading-tight uppercase tracking-tight">{order.name}</h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 mt-1">{new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                    </div>
                    <StatusPill status={order.status} orderId={order.id} />
                  </div>

                  <div className="space-y-1 mb-6 flex-grow">
                    <p className="text-xs font-medium opacity-80 flex items-center justify-between">
                      <span className="opacity-50">Email</span> <span>{order.email}</span>
                    </p>
                    <p className="text-xs font-medium opacity-80 flex items-center justify-between">
                      <span className="opacity-50">Phone</span> <span>{order.phone}</span>
                    </p>
                  </div>

                  <div className="space-y-4">
                     <div>
                       <p className="text-[9px] uppercase font-black text-accent tracking-[0.2em] mb-2">Services Requested</p>
                       <div className="flex flex-wrap gap-2">
                         {order.selected_services?.map((svc: string) => (
                           <span key={svc} className="text-[10px] px-3 py-1 bg-black/5 dark:bg-white/10 rounded-lg font-semibold">{svc.replace('-', ' ')}</span>
                         ))}
                       </div>
                     </div>
                     
                     {order.project_specs && (
                       <div className="p-4 bg-white/50 dark:bg-black/30 rounded-2xl border border-white/20 dark:border-white/5">
                         <p className="text-[9px] uppercase font-black text-accent tracking-[0.2em] mb-1.5">Project Details</p>
                         <p className="text-xs font-medium opacity-80 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">{order.project_specs}</p>
                       </div>
                     )}
                     
                     <AmountEditor order={order} />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'inquiries' && (
            <motion.div 
              key="inquiries"
              initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: -20}} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {inquiries.length === 0 && <p className="col-span-full text-center py-20 opacity-50 font-bold uppercase tracking-widest text-xs">No inquiries found.</p>}
              {inquiries.map(inq => (
                <div key={inq.id} className="backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 p-6 rounded-[28px] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-5">
                    <div>
                      <h4 className="font-black text-lg leading-tight uppercase tracking-tight">{inq.name}</h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 mt-1">{new Date(inq.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                    </div>
                  </div>

                  <div className="space-y-1 mb-6 flex-grow">
                    <p className="text-xs font-medium opacity-80 flex items-center justify-between">
                      <span className="opacity-50">Email</span> <span>{inq.email}</span>
                    </p>
                    <p className="text-xs font-medium opacity-80 flex items-center justify-between">
                      <span className="opacity-50">Phone</span> <span>{inq.phone}</span>
                    </p>
                  </div>

                  <div className="p-4 bg-white/50 dark:bg-black/30 rounded-2xl border border-white/20 dark:border-white/5">
                    <p className="text-[9px] uppercase font-black text-accent tracking-[0.2em] mb-1.5">Message</p>
                    <p className="text-xs font-medium opacity-80 leading-relaxed">{inq.message}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'custom_invoice' && (
            <motion.div 
               key="customInvoice"
               initial={{opacity: 0, scale: 0.98}} animate={{opacity: 1, scale: 1}} exit={{opacity: 0}}
               className="bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 p-8 rounded-[32px] shadow-xl max-w-3xl mx-auto"
            >
               <h3 className="font-black text-2xl uppercase tracking-tighter mb-8">Generate Custom Invoice</h3>
               <form 
                  onSubmit={async (e) => {
                     e.preventDefault();
                     const formData = new FormData(e.currentTarget);
                     const clientName = formData.get('name') as string;
                     const clientEmail = formData.get('email') as string;
                     const clientPhone = formData.get('phone') as string;
                     const services = (formData.get('services') as string).split(',').map(s => s.trim());
                     const specs = formData.get('specs') as string;
                     const currency = formData.get('currency') as string;
                     const val = formData.get('amount') as string;
                     const finalAmount = `${currency} ${val}`;

                     const { data, error } = await supabase.from('orders').insert([{
                        name: clientName,
                        email: clientEmail,
                        phone: clientPhone,
                        selected_services: services,
                        project_specs: specs,
                        amount: finalAmount,
                        status: 'pending',
                        created_at: new Date().toISOString()
                     }]).select();

                     if (!error && data && data.length > 0) {
                        e.currentTarget.reset();
                        window.open(`/invoice/${data[0].id}`, '_blank');
                        fetchData();
                     } else {
                        alert(error?.message || 'Invoice Generation Blocked');
                     }
                  }}
                  className="space-y-6"
               >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-accent">Client Name</label>
                        <input name="name" required type="text" className="w-full bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3" placeholder="Client Name" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-accent">Client Email</label>
                        <input name="email" required type="email" className="w-full bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3" placeholder="client@domain.com" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-accent">Phone Number</label>
                        <input name="phone" required type="tel" className="w-full bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3" placeholder="+92 ..." />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black tracking-widest text-accent">Currency & Amount</label>
                        <div className="flex bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl overflow-hidden">
                           <select name="currency" className="bg-transparent px-4 py-3 border-r border-black/10 dark:border-white/10 outline-none font-bold">
                              <option value="PKR">PKR</option>
                              <option value="USD">USD</option>
                           </select>
                           <input name="amount" required type="number" className="bg-transparent px-4 py-3 w-full outline-none" placeholder="00.00" />
                        </div>
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase font-black tracking-widest text-accent">Line Items / Services (Comma Separated)</label>
                     <input name="services" required type="text" className="w-full bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3" placeholder="Web Development, SEO, Hosting..." />
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase font-black tracking-widest text-accent">Internal Description / Specs</label>
                     <textarea name="specs" required rows={3} className="w-full bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 resize-none" placeholder="Requirements details listed inside invoice..." />
                  </div>

                  <button type="submit" className="w-full btn-bold-primary py-4 uppercase font-black tracking-widest shadow-xl flex items-center justify-center gap-2">
                     <FileText size={18} /> Process & Generate Official PDF
                  </button>
               </form>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div 
              key="projects"
              initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: -20}} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} 
              className="space-y-6"
            >
              <div className="flex justify-between items-center bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 p-4 rounded-2xl backdrop-blur-md">
                <h3 className="font-black tracking-widest text-sm uppercase">Manage Portfolio</h3>
                <button onClick={() => setShowProjectForm(!showProjectForm)} className="btn-bold-primary py-2 px-6 text-[10px] tracking-widest flex items-center gap-2">
                  {showProjectForm ? <X size={14}/> : <Plus size={14}/>} {showProjectForm ? 'Close Editor' : 'Add Project'}
                </button>
              </div>

              {/* Dynamic Project Form Entry */}
              {showProjectForm && (
                <form onSubmit={handleAddProject} className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/40 dark:border-white/10 p-8 rounded-[32px] grid grid-cols-1 md:grid-cols-2 gap-6 shadow-xl">
                  <div className="col-span-full">
                    <h4 className="font-black text-lg uppercase tracking-widest mb-4">New Digital Deployment</h4>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">Project Title</label>
                    <input required type="text" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3" placeholder="e.g. Al-Rehman Platform" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">Client Name</label>
                    <input required type="text" value={newProject.client} onChange={e => setNewProject({...newProject, client: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3" placeholder="e.g. Al-Rehman Properties" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">Delivery Date</label>
                    <input type="text" value={newProject.delivered} onChange={e => setNewProject({...newProject, delivered: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3" placeholder="e.g. April 2026" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">Technology Stack</label>
                    <input required type="text" value={newProject.tech} onChange={e => setNewProject({...newProject, tech: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3" placeholder="e.g. React, Supabase" />
                  </div>

                  <div className="col-span-full space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">Image Reference URL</label>
                    <input required type="text" value={newProject.image} onChange={e => setNewProject({...newProject, image: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3" placeholder="e.g. https://picsum.photos/seed/biz/800/600" />
                  </div>

                  <div className="col-span-full space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">Short Description</label>
                    <textarea required value={newProject.detailed_description} onChange={e => setNewProject({...newProject, detailed_description: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3 min-h-[80px]" placeholder="..." />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">The Challenge</label>
                    <textarea required value={newProject.challenge} onChange={e => setNewProject({...newProject, challenge: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3 min-h-[100px]" placeholder="..." />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-accent">The Solution</label>
                    <textarea required value={newProject.solution} onChange={e => setNewProject({...newProject, solution: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 disabled:opacity-50 border border-transparent focus:border-accent rounded-xl px-4 py-3 min-h-[100px]" placeholder="..." />
                  </div>

                  <div className="col-span-full flex justify-end">
                     <button type="submit" disabled={loading} className="btn-bold-primary py-4 px-12 uppercase tracking-widest">Deploy Project to Database</button>
                  </div>
                </form>
              )}

              {/* Projects List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.length === 0 && <p className="col-span-full text-center py-20 opacity-50 font-bold uppercase tracking-widest text-xs">No CMS projects found. Waiting for initialization.</p>}
                {projects.map(proj => (
                  <div key={proj.id} className="backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 rounded-[28px] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">
                    <div className="h-40 bg-black/10 relative overflow-hidden group">
                       <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                       <button onClick={() => handleDeleteProject(proj.id)} className="absolute top-3 right-3 bg-red-500/80 hover:bg-red-500 text-white p-2 rounded-xl backdrop-blur-md transition-all shadow-lg text-[10px] font-black uppercase">
                          Delete
                       </button>
                    </div>
                    <div className="p-6">
                      <h4 className="font-black text-lg leading-tight uppercase tracking-tight mb-2">{proj.title}</h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 flex justify-between items-center">
                        <span>{proj.client}</span>
                        <Database size={12} className="text-accent" />
                      </p>
                      <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5">
                        <p className="text-[9px] font-black uppercase tracking-widest text-accent mb-2">Live Tech Stack</p>
                        <p className="text-[10px] opacity-70 font-bold truncate">{proj.tech}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
