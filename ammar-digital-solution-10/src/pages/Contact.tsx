import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Globe, Info, AlertCircle, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { BUSINESS_INFO } from '../constants/data';
import { supabase } from '../lib/supabase';
import { sendNotificationEmail } from '../lib/email';

const ContactInfoCard = ({ icon: Icon, title, value, label }: any) => (
  <div className="liquid-glass p-10 rounded-[40px] border border-white/20 group hover:scale-[1.02] transition-transform">
    <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-colors">
      <Icon size={28} />
    </div>
    <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">{title}</p>
    <h4 className="text-xl font-black uppercase tracking-tight dark:text-white mb-2">{value}</h4>
    <p className="text-xs font-bold uppercase opacity-60 tracking-widest">{label}</p>
  </div>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage("");

    try {
      const { error } = await supabase
        .from('project_inquiries')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) {
        console.error('Supabase query error:', error.message);
        setErrorMessage(error.message);
        setStatus('error');
        return;
      }

      // Fire off automated email
      await sendNotificationEmail({
        form_type: 'Project Inquiry',
        user_name: formData.name,
        user_email: formData.email,
        user_phone: formData.phone,
        message: formData.message,
        to_email: 'ripperwhite@yahoo.com' // Admin address to notify
      });

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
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
    <div className="pt-48 pb-24 bg-bg-light dark:bg-bg-dark min-h-screen">
      <div className="container-custom">
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-32"
        >
          <SectionHeader 
            title="Direct Expansion"
            subtitle="COMMENCE YOUR DIGITAL TRANSFORMATION"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass p-8 md:p-16 rounded-[60px] border border-white/30 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-12">
                 <MessageSquare className="text-accent" size={32} />
                 <h3 className="text-3xl font-black uppercase tracking-tighter dark:text-white">Project Inquiry</h3>
              </div>
              
              {status === 'success' ? (
                <div className="p-10 bg-accent/10 border border-accent/20 rounded-[40px] text-center space-y-6">
                   <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent">
                     <CheckCircle2 size={40} />
                   </div>
                   <h4 className="text-2xl font-black uppercase tracking-tighter text-accent">Transmission Successful</h4>
                   <p className="text-sm font-bold opacity-80">Our tactical unit has received your inquiry matrix.</p>
                 </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Transmission Origin (Name)</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-white/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-5 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold text-primary dark:text-white placeholder:opacity-30"
                        placeholder="Enter full name"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Frequency (Email)</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-white/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-5 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold text-primary dark:text-white placeholder:opacity-30"
                        placeholder="Enter email address"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Direct Link (Phone)</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-white/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-5 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold text-primary dark:text-white placeholder:opacity-30"
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Transmission Data (Message)</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-white/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-5 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all font-bold text-primary dark:text-white placeholder:opacity-30 resize-none"
                      placeholder="Describe your project specification..."
                    ></textarea>
                  </div>
                  
                  {status === 'error' && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500">
                      <AlertCircle size={20} className="shrink-0" />
                      <span className="text-sm font-bold">Transmission failed: {errorMessage || "Verify connection status."}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-bold-primary w-full py-6 text-xl shadow-2xl shadow-accent/40 rounded-2xl flex items-center justify-center gap-3 overflow-hidden relative group disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                       {status === 'submitting' ? 'Authenticating...' : 'Initiate Protocol'} 
                       <Send size={24} className={status === 'submitting' ? 'animate-pulse' : ''} />
                    </span>
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-8"
            >
              <ContactInfoCard 
                icon={Mail} 
                title="Official Inbox" 
                value={BUSINESS_INFO.email} 
                label="Monitored 24/7 for project updates" 
              />
              <ContactInfoCard 
                icon={Phone} 
                title="Direct Frequency" 
                value={BUSINESS_INFO.phone} 
                label="Voice & WhatsApp availability" 
              />
              <ContactInfoCard 
                icon={MapPin} 
                title="Global HQ" 
                value="Mandi Bahauddin" 
                label={BUSINESS_INFO.address} 
              />
              
              <div className="liquid-glass p-12 rounded-[60px] bg-accent/5 flex-grow border border-accent/20 flex flex-col justify-center items-center text-center space-y-6">
                 <div className="bg-accent/20 w-20 h-20 rounded-full flex items-center justify-center text-accent">
                    <Globe size={40} className="animate-spin-slow" />
                 </div>
                 <h3 className="text-3xl font-black uppercase tracking-tighter dark:text-white">Expanding Globally <br /> from Pakistan</h3>
                 <p className="font-bold opacity-60 uppercase tracking-widest text-[10px]">Strategic Technical Partner for Forward-Thinking Enterprises</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Map Placeholder */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="liquid-glass h-96 rounded-[60px] overflow-hidden relative border border-white/20"
        >
          <div className="absolute inset-0 bg-gray-200 dark:bg-white/5 flex items-center justify-center">
            <div className="text-center">
               <MapPin className="text-accent mx-auto mb-6 opacity-40" size={80} />
               <p className="text-xl font-black uppercase tracking-[0.3em] opacity-40">Tactical Map Data Integration</p>
               <p className="text-xs font-bold uppercase tracking-widest opacity-20 mt-2">Connecting: Mandi Bahauddin &gt; Global Network</p>
            </div>
          </div>
          <div className="absolute top-8 left-8 liquid-glass p-6 rounded-3xl border border-white/20">
             <div className="flex items-center gap-3">
                <Info size={16} className="text-accent" />
                <span className="text-[10px] font-black uppercase tracking-tight">Active Deployment Coordinates</span>
             </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
