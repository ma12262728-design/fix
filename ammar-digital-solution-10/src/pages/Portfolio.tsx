import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ArrowRight, Zap, Database, Search, ArrowUpRight, PackageOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import { PORTFOLIO as defaultPortfolio } from '../constants/data';
import { supabase } from '../lib/supabase';

export default function Portfolio() {
  const [portfolioData, setPortfolioData] = useState<any[]>(defaultPortfolio);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDynamicProjects = async () => {
      const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        // We sync detailed_description mapping matching the database column naming
        const normalizedData = data.map(p => ({
          ...p,
          detailedDescription: p.detailed_description || p.detailedDescription
        }));
        setPortfolioData(normalizedData);
      }
      setLoading(false);
    };
    
    fetchDynamicProjects();
  }, []);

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
            title="Digital Deployments"
            subtitle="SELECTED HIGH-PERFORMANCE CASE STUDIES"
          />

          {loading ? (
             <div className="text-center py-20 animate-pulse text-accent flex flex-col items-center">
                <PackageOpen size={48} className="mb-4 animate-bounce" />
                <span className="font-bold uppercase tracking-widest text-xs">Synchronizing Database...</span>
             </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {portfolioData.map((project, index) => (
                <motion.div
                  key={project.id || index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: (index % 2) * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="group"
                >
                <div className="liquid-glass-high p-4 rounded-[48px] mb-12 relative overflow-hidden transition-all duration-1000 group-hover:shadow-[0_40px_80px_rgba(0,0,0,0.3)] border border-white/20">
                  <motion.div 
                    initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                    whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: (index % 2) * 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-[16/10] overflow-hidden rounded-[40px] bg-gray-200 dark:bg-white/5"
                  >
                    <motion.img 
                      src={project.image}
                      alt={project.title}
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-[2px]">
                      <div className="liquid-glass-high px-12 py-6 rounded-2xl flex items-center gap-4 text-white font-black uppercase tracking-[0.2em] translate-y-8 group-hover:translate-y-0 transition-all duration-700 shadow-2xl border-white/30">
                        Audit Deployment <ArrowUpRight size={22} className="tech-glow" />
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="px-6">
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.split(', ').map((t, i) => (
                      <motion.span 
                        key={i} 
                        initial={{ opacity: 0 }} 
                        whileInView={{ opacity: 1 }} 
                        transition={{ delay: 0.3 + (i * 0.05) }}
                        className="glass-pill border-accent/30"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                  <h3 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter leading-none dark:text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-10 mb-12 pb-10 border-b border-white/10 uppercase font-black text-[10px] tracking-[0.3em] opacity-50">
                    <div className="flex items-center gap-3">
                      <Database size={16} className="text-accent" /> Client: {project.client}
                    </div>
                    <div className="flex items-center gap-3">
                      <Search size={16} className="text-accent" /> Status: Global Scale
                    </div>
                  </div>
                  
                  <Link to={`/portfolio/${project.slug}`} className="btn-bold-primary px-16 py-6 uppercase text-sm tracking-widest shadow-2xl shadow-accent/30 rounded-2xl hover:translate-y-[-4px] transition-transform">
                    Access Case Study <ArrowRight size={18} className="ml-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          )}
        </motion.section>

        {/* Global Reach Feature */}
        <motion.section
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-150px" }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="liquid-glass-high rounded-[60px] p-20 md:p-32 text-center relative overflow-hidden border border-white/30"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pulse-soft" />
          <h2 className="text-5xl md:text-9xl font-black mb-12 uppercase tracking-tighter leading-[0.9] dark:text-white font-display italic">
            Global <br /> <span className="text-accent not-italic underline decoration-white/20 underline-offset-[24px]">Expansion</span>
          </h2>
          <p className="text-gray-text dark:text-gray-400 text-2xl font-bold uppercase tracking-tight mb-16 opacity-70 max-w-3xl mx-auto">
            Our infrastructures are engineered to transcend regional borders, maintaining elite technical autonomy for partners worldwide.
          </p>
          <div className="flex justify-center gap-8">
             <Link to="/contact" className="btn-bold-primary px-20 py-8 text-2xl shadow-accent/40 rounded-[32px] hover:scale-105 transition-transform">
                Collaborate Locally
             </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

