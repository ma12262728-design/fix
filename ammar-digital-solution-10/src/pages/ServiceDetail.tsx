import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Zap } from 'lucide-react';
import { SERVICES } from '../constants/data';
import { useEffect } from 'react';

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = SERVICES.find((s) => s.slug === slug);

  useEffect(() => {
    if (!service) {
      navigate('/services');
    }
  }, [service, navigate]);

  if (!service) return null;

  return (
    <div className="pt-48 pb-24 min-h-screen">
      <div className="container-custom">
        <Link to="/services" className="inline-flex items-center gap-2 text-primary dark:text-white opacity-60 hover:opacity-100 mb-12 font-bold uppercase text-xs tracking-[0.3em] transition-opacity group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Capabilities
        </Link>

        {/* Hero */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40"
        >
          <motion.div>
            <div className="glass-pill mb-8 inline-block shadow-lg shadow-accent/20 border-accent/20">Technical Specification</div>
            <h1 className="text-5xl md:text-9xl font-black text-primary dark:text-white leading-[0.88] mb-12 tracking-tighter uppercase font-display italic">
               {service.title.split(' ')[0]} <br /> 
               <span className="text-accent underline decoration-accent/10 underline-offset-[20px] decoration-4 not-italic">
                 {service.title.split(' ').slice(1).join(' ')}
               </span>
            </h1>
            <p className="text-2xl text-gray-text dark:text-gray-400 mb-12 leading-relaxed font-bold uppercase tracking-tight opacity-70">
              {service.detailedDescription}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 relative"
          >
             <div className="absolute inset-0 bg-accent/30 blur-[120px] rounded-full pulse-soft" />
             <div className="liquid-glass-high p-4 rounded-[60px] shadow-2xl float-slow">
                <img 
                  src={service.visual}
                  alt={service.title}
                  className="rounded-[44px] w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
             </div>
          </motion.div>
        </motion.section>

        {/* Features Staggered */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-40"
        >
           {service.features.map((feature, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="liquid-glass-high p-12 rounded-[48px] space-y-6 group hover:scale-[1.05] transition-transform duration-500 border border-white/10"
             >
                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-xl shadow-accent/10 tech-glow">
                   <Zap size={28} />
                </div>
                <h4 className="text-2xl font-black uppercase tracking-tighter dark:text-white">{feature}</h4>
                <p className="text-xs font-bold opacity-60 uppercase tracking-widest leading-relaxed">
                   High-performance implementation of {feature} tailored for elite digital environments.
                </p>
             </motion.div>
           ))}
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="liquid-glass-high rounded-[60px] p-20 md:p-32 relative overflow-hidden flex flex-col items-center text-center border border-white/30"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pulse-soft" />
          <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-12 dark:text-white font-display italic text-center">
            Deploy <span className="text-accent not-italic">Infrastructure</span>
          </h2>
          <Link to="/contact" className="btn-bold-primary px-20 py-8 text-2xl shadow-accent/40 rounded-[32px] hover:scale-105 transition-transform">
             Initiate Protocol
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
