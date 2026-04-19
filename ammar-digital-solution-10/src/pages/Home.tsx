import { motion } from 'motion/react';
import { ArrowRight, Code, Star, Quote, Zap, Shield, Cpu, Globe, Layout, ShoppingCart, Blocks, ShieldCheck, Server, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import { SERVICES, TESTIMONIALS } from '../constants/data';
import { CinematicHero } from '../components/ui/motion-hero';

const ServiceIcon = ({ iconName }: { iconName: string }) => {
  switch (iconName) {
    case 'Layout': return <Layout size={28} />;
    case 'ShoppingCart': return <ShoppingCart size={28} />;
    case 'Puzzle': return <Blocks size={28} />;
    case 'ShieldCheck': return <ShieldCheck size={28} />;
    case 'Server': return <Server size={28} />;
    case 'Headphones': return <Headphones size={28} />;
    default: return <Code size={28} />;
  }
};

export default function Home() {
  return (
    <div className="overflow-hidden min-h-screen">
      {/* Replaced standard Hero with the premium Cinematic Hero GSAP Component */}
      <CinematicHero />

      {/* Services Section with Staggered Entrance */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-150px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="py-32 relative"
      >
        <div className="container-custom">
          <SectionHeader 
            title="Strategic Capabilities"
            subtitle="ENGINEERED TO PERFECTION"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass-high p-12 rounded-[48px] group hover:scale-[1.03] transition-all duration-700 border border-black/5 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex justify-between items-start mb-10 relative z-10">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-xl shadow-accent/10">
                     <ServiceIcon iconName={service.icon} />
                  </div>
                </div>
                <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter leading-none text-primary relative z-10">{service.title}</h3>
                <p className="text-lg font-bold opacity-60 mb-12 leading-relaxed text-gray-text relative z-10">
                  {service.description}
                </p>
                <Link to={`/services/${service.slug}`} className="btn-bold-secondary w-full text-xs font-black uppercase tracking-widest border border-black/10 text-primary relative z-10 overflow-hidden group/btn">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Open Technical Specs <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* High-Tech Trust Banner */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-150px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="py-32 relative overflow-hidden"
      >
         <div className="container-custom relative z-10">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="liquid-glass p-16 md:p-24 rounded-[60px] border border-white/30 bg-gradient-to-br from-white/20 to-transparent shadow-2xl flex flex-col items-center text-center"
           >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20 w-full">
                 {[
                   { icon: Zap, val: "Sub-Second", label: "Loading Times" },
                   { icon: Shield, val: "FBR", label: "NTN Verified" },
                   { icon: Cpu, val: "Custom API", label: "Architectures" },
                   { icon: Globe, val: "24/7", label: "Global Deployment" }
                 ].map((stat, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, scale: 0.8 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="space-y-3"
                   >
                     <div className="w-12 h-12 bg-accent/20 mx-auto rounded-xl flex items-center justify-center text-accent pulse-soft">
                        <stat.icon size={24} />
                     </div>
                     <h4 className="text-2xl font-black uppercase tracking-tighter text-primary">{stat.val}</h4>
                     <p className="text-xs uppercase font-extrabold tracking-widest opacity-60 text-gray-text">{stat.label}</p>
                   </motion.div>
                 ))}
              </div>
              <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter mb-10 leading-[0.9] text-primary font-display">
                 Driven by <span className="text-accent italic">Technical</span> <br /> Excellence
              </h2>
              <Link to="/about" className="btn-bold-primary px-16 py-6 text-xl rounded-2xl">Learn About Muhammad Ammar Shahid</Link>
           </motion.div>
         </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-150px" }}
        transition={{ duration: 1.2 }}
        className="py-32 bg-primary text-white relative"
      >
        <div className="container-custom">
          <SectionHeader 
            title="Verified Expansion"
            subtitle="GLOBAL PARTNER FEEDBACK"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="liquid-glass-high p-12 rounded-[40px] border border-white/10 relative overflow-hidden group hover:scale-[1.05] transition-transform duration-700"
              >
                <Quote className="absolute -top-4 -right-4 w-24 h-24 text-white/5 rotate-12" />
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} className="text-accent fill-accent" />)}
                </div>
                <p className="text-xl text-gray-300 mb-10 italic leading-relaxed font-medium">
                  "{t.review}"
                </p>
                <div>
                  <h4 className="font-extrabold text-white text-xl uppercase tracking-tight">{t.name}</h4>
                  <p className="text-accent text-sm font-black uppercase tracking-widest">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="py-32"
      >
        <div className="container-custom">
          <motion.div
             initial={{ opacity: 0, y: 100 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
             className="liquid-glass-high rounded-[60px] p-20 md:p-32 text-center relative overflow-hidden border border-white/30"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pulse-soft" />
            <h2 className="text-5xl md:text-9xl font-black mb-12 relative z-10 uppercase tracking-tighter leading-none text-primary font-display italic">
              Scale <br /> <span className="text-accent not-italic">Infrastructure</span>
            </h2>
            <p className="text-gray-text text-2xl mb-16 max-w-2xl mx-auto relative z-10 font-bold uppercase tracking-tight opacity-70">
               Direct technical integration for Mandi Bahauddin's leading enterprises.
            </p>
            <div className="flex flex-wrap justify-center gap-8 relative z-10">
               <Link
                to="/contact"
                className="btn-bold-primary px-16 py-8 text-2xl shadow-2xl shadow-accent/40 rounded-[32px] hover:scale-105 transition-transform"
              >
                Initiate Expansion
              </Link>
              <Link
                to="/portfolio"
                className="btn-bold-secondary border-black/10 bg-transparent text-primary hover:bg-black/5 px-16 py-8 text-2xl rounded-[32px] hover:scale-105 transition-transform"
              >
                Audit Results
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
