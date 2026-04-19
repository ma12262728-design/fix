import { motion } from 'motion/react';
import { ArrowRight, Layout, ShoppingCart, Puzzle, ShieldCheck, Server, Headphones, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import { SERVICES } from '../constants/data';

const iconMap: Record<string, any> = {
  Layout,
  ShoppingCart,
  Puzzle,
  ShieldCheck,
  Server,
  Headphones,
};

export default function Services() {
  return (
    <div className="pt-48 pb-24 min-h-screen">
      <div className="container-custom">
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-40"
        >
          <SectionHeader 
            title="Technological Depth"
            subtitle="EXPLORE OUR PREMIUM CAPABILITIES"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = iconMap[service.icon] || Layout;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass-high p-12 rounded-[48px] flex flex-col group hover:scale-[1.05] transition-all duration-700 border border-black/5 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-accent mb-10 group-hover:bg-accent group-hover:text-white transition-all shadow-xl shadow-accent/10 relative z-10">
                    <Icon size={28} className="pulse-soft" />
                  </div>
                  <h3 className="text-3xl font-black text-primary mb-6 uppercase tracking-tighter leading-[0.9] group-hover:text-accent transition-colors relative z-10">
                    {service.title}
                  </h3>
                  <p className="text-gray-text mb-10 font-bold uppercase text-xs tracking-wider opacity-60 leading-relaxed flex-grow relative z-10">
                    {service.description}
                  </p>
                  
                  <Link
                    to={`/services/${service.slug}`}
                    className="btn-bold-primary w-full text-xs py-5 uppercase tracking-[0.2em] shadow-lg shadow-accent/20 relative z-10 group/btn"
                  >
                    Enter Specification <ArrowRight size={14} className="ml-2 group-hover/btn:translate-x-2 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Quality Section */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="liquid-glass-high rounded-[60px] p-12 md:p-32 relative overflow-hidden flex flex-col lg:flex-row items-center gap-20 border border-white/30"
        >
          <div className="flex-1 space-y-12 relative z-10">
            <div className="glass-pill inline-block shadow-lg border-accent/20">The Ammar Standard</div>
            <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] dark:text-white font-display italic">
               Technical <br /> <span className="text-accent underline decoration-white/20 underline-offset-[24px] not-italic">Autonomy</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "No Mocks", text: "Pure production architectures only." },
                { title: "Zero Latency", text: "Optimized for extreme volatility." },
                { title: "Scale Ready", text: "Global deployment standards." },
                { title: "FBR Secured", text: "Verified legal compliance." }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex gap-4"
                >
                  <CheckCircle2 className="text-accent shrink-0 tech-glow" size={24} />
                  <div>
                    <h4 className="font-black uppercase text-sm mb-1 dark:text-white">{item.title}</h4>
                    <p className="text-xs opacity-60 uppercase font-bold tracking-widest">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
             <div className="absolute inset-0 bg-accent/20 blur-[80px] rounded-full pulse-soft" />
             <div className="liquid-glass p-3 rounded-[40px] relative z-20 float-slow shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/quality/800/800"
                  alt="Quality Assurance"
                  className="rounded-[32px] grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

