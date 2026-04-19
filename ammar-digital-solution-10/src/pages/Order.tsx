import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { SERVICES } from '../constants/data';
import { supabase } from '../lib/supabase';
import { sendNotificationEmail } from '../lib/email';

export default function Order() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectSpecs: '',
    selectedServices: [] as string[]
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const toggleService = (slug: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(slug)
        ? prev.selectedServices.filter(s => s !== slug)
        : [...prev.selectedServices, slug]
    }));
  };

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage("");
    
    try {
      const { error } = await supabase
        .from('orders')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            project_specs: formData.projectSpecs,
            selected_services: formData.selectedServices,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) {
        console.error('Supabase upload error:', error.message);
        setErrorMessage(error.message);
        setStatus('error');
        return;
      }

      // Fire off automated email
      await sendNotificationEmail({
        form_type: 'New Pre-Order',
        user_name: formData.name,
        user_email: formData.email,
        user_phone: formData.phone,
        message: `Requested Services: ${formData.selectedServices.join(', ')}\n\nProject Specs: ${formData.projectSpecs}`,
        to_email: 'ripperwhite@yahoo.com' // Admin address to notify
      });

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', projectSpecs: '', selectedServices: [] });
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage("");
      }, 5000);
    } catch (err) {
      console.error('Transmission fault:', err);
      setErrorMessage("Network blocked (Turn off AdBlocker/Brave Shields & try again)");
      setStatus('error');
    }
  };

  return (
    <div className="pt-48 pb-24 min-h-screen">
      <div className="container-custom max-w-4xl">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader 
            title="Service Request"
            subtitle="INITIATE ORDER PROTOCOL"
            centered={false}
          />
          
          <div className="liquid-glass-high rounded-[40px] p-8 md:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none pulse-soft" />
            
            <form onSubmit={handleSubmit} className="space-y-12 relative z-10">
              
              {/* Service Selection */}
              <div className="space-y-6">
                 <h4 className="text-xl font-black uppercase tracking-tighter dark:text-white">1. Select Required Infrastructures</h4>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {SERVICES.map((service) => {
                      const isSelected = formData.selectedServices.includes(service.slug);
                      return (
                        <div 
                          key={service.slug}
                          onClick={() => toggleService(service.slug)}
                          className={`cursor-pointer border p-4 rounded-2xl transition-all duration-300 ${
                            isSelected 
                              ? 'bg-accent/10 border-accent shadow-inner' 
                              : 'bg-white/5 border-black/10 dark:border-white/10 hover:border-accent/40'
                          }`}
                        >
                           <div className="flex justify-between items-start mb-2">
                             <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-accent bg-accent' : 'border-gray-400'}`}>
                                {isSelected && <CheckCircle2 size={14} className="text-white" />}
                             </div>
                           </div>
                           <h5 className={`font-black text-xs uppercase tracking-widest ${isSelected ? 'text-accent' : 'text-primary dark:text-gray-300'}`}>
                             {service.title}
                           </h5>
                        </div>
                      )
                    })}
                 </div>
              </div>

              {/* Client Details */}
              <div className="space-y-6 pt-6 border-t border-black/10 dark:border-white/10">
                <h4 className="text-xl font-black uppercase tracking-tighter dark:text-white">2. Client Authentication</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-accent opacity-80">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-white/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent transition-colors dark:text-white"
                      placeholder="J. Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-accent opacity-80">Contact Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-white/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent transition-colors dark:text-white"
                      placeholder="+92 3XX XXXXXXX"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-accent opacity-80">Email Vector</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-white/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent transition-colors dark:text-white"
                      placeholder="Transmission Address"
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-accent opacity-80">Technical Requirements</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.projectSpecs}
                      onChange={(e) => setFormData(prev => ({ ...prev, projectSpecs: e.target.value }))}
                      className="w-full bg-white/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent transition-colors dark:text-white resize-none"
                      placeholder="Detail your infrastructure requirements..."
                    />
                  </div>
                </div>
              </div>

              {status === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500">
                  <AlertCircle size={20} className="shrink-0" />
                  <span className="text-sm font-bold">Transmission failed: {errorMessage || "Please verify matrix parameters."}</span>
                </div>
              )}

              {status === 'success' ? (
                 <div className="p-8 bg-accent/10 border border-accent/20 rounded-xl text-center space-y-4">
                   <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent">
                     <CheckCircle2 size={32} />
                   </div>
                   <h4 className="text-2xl font-black uppercase tracking-tighter text-accent">Order Initialized</h4>
                   <p className="text-sm font-bold opacity-80 dark:text-white">Our technical team will process your requirements and transmit an invoice.</p>
                 </div>
              ) : (
                <button
                  type="submit"
                  disabled={status === 'submitting' || formData.selectedServices.length === 0}
                  className="w-full btn-bold-primary text-sm py-5 font-black uppercase tracking-[0.2em] shadow-2xl relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                   <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                   <span className="relative z-10 flex items-center justify-center gap-2">
                     {status === 'submitting' ? 'Authenticating...' : 'Transmit Order Request'} 
                     <Send size={18} className={status === 'submitting' ? 'animate-pulse' : ''} />
                   </span>
                </button>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
