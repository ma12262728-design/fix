import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Calendar, User, Code, Target, Award, PackageOpen } from 'lucide-react';
import { PORTFOLIO } from '../constants/data';
import SectionHeader from '../components/SectionHeader';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      // 1. Try DB first
      const { data, error } = await supabase.from('projects').select('*').eq('slug', slug).single();
      
      if (data && !error) {
        setProject({
          ...data,
          detailedDescription: data.detailed_description || data.detailedDescription
        });
        setLoading(false);
      } else {
        // 2. Fallback to hardcoded array if DB is empty or entry is missing
        const staticProject = PORTFOLIO.find((p) => p.slug === slug);
        if (staticProject) {
          setProject(staticProject);
          setLoading(false);
        } else {
          // Both failed
          navigate('/portfolio');
        }
      }
    };
    fetchProject();
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="pt-48 pb-24 min-h-screen flex flex-col items-center justify-center text-accent animate-pulse">
        <PackageOpen className="animate-bounce mb-4" size={48} />
        <span className="font-bold uppercase tracking-widest text-xs">Pulling Records...</span>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="pt-48 pb-24 min-h-screen">
      <div className="container-custom">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-primary dark:text-white opacity-60 hover:opacity-100 mb-12 font-bold uppercase text-xs tracking-[0.3em] transition-opacity group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Deployments
        </Link>

        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40"
        >
          <motion.div>
            <div className="glass-pill mb-8 inline-block shadow-lg border-accent/20">Operational Case Study</div>
            <h1 className="text-5xl md:text-9xl font-black mb-12 leading-[0.88] uppercase tracking-tighter italic font-display">
              {project.title.split(' ')[0]} <br />
              <span className="text-accent not-italic">{project.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <div className="flex flex-wrap gap-4 mb-12">
               {project.tech.split(', ').map((t, i) => (
                 <motion.span 
                   key={i} 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.5 + (i * 0.1) }}
                   className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-black uppercase tracking-widest text-accent backdrop-blur-md shadow-lg"
                 >
                   {t}
                 </motion.span>
               ))}
            </div>
            <p className="text-2xl text-gray-text dark:text-gray-400 mb-10 leading-relaxed font-bold uppercase tracking-tight opacity-70">
              {project.detailedDescription}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-high p-4 rounded-[60px] shadow-2xl overflow-hidden group float-slow"
          >
             <img 
               src={project.image}
               alt={project.title}
               className="rounded-[44px] w-full aspect-[4/3] object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
               referrerPolicy="no-referrer"
             />
          </motion.div>
        </motion.section>

        {/* Info Grid Staggered */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40"
        >
           {[
             { icon: Calendar, label: "Deployment Date", val: project.delivered },
             { icon: User, label: "Assigned Client", val: project.client },
             { icon: Code, label: "Technical Tier", val: "High-Fidelity" }
           ].map((stat, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="liquid-glass-high p-10 rounded-[40px] flex items-center gap-8 group hover:scale-105 transition-transform"
             >
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-accent pulse-soft shadow-lg border border-white/10">
                   <stat.icon size={32} />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">{stat.label}</p>
                   <h4 className="text-2xl font-black uppercase tracking-tight dark:text-white leading-none">{stat.val}</h4>
                </div>
             </motion.div>
           ))}
        </motion.section>

        {/* Strategy Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ duration: 1.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-40"
        >
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="liquid-glass-high p-16 rounded-[60px] space-y-10 border border-white/20"
            >
               <div className="flex items-center gap-6">
                  <div className="p-4 bg-accent/10 rounded-2xl">
                    <Target className="text-accent tech-glow" size={40} />
                  </div>
                  <h3 className="text-4xl font-black uppercase tracking-tighter dark:text-white">Project <br /> Challenge</h3>
               </div>
               <p className="text-xl opacity-70 leading-relaxed font-bold uppercase tracking-tight">
                  {project.challenge}
               </p>
            </motion.div>
            
            <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="liquid-glass-high p-16 rounded-[60px] space-y-10 bg-accent/5 border border-accent/20"
            >
               <div className="flex items-center gap-6">
                  <div className="p-4 bg-accent/10 rounded-2xl">
                    <Award className="text-accent tech-glow" size={40} />
                  </div>
                  <h3 className="text-4xl font-black uppercase tracking-tighter dark:text-white">Systemic <br /> Outcome</h3>
               </div>
               <p className="text-xl opacity-70 leading-relaxed font-bold uppercase tracking-tight">
                  {project.solution}
               </p>
            </motion.div>
        </motion.section>

        {/* High-Tech Visual Feature */}
        <motion.section 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-150px" }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="relative py-32 rounded-[80px] overflow-hidden border border-white/10 group shadow-2xl"
        >
           <div className="absolute inset-0 bg-primary/40 backdrop-blur-[60px]" />
           <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-transparent opacity-50" />
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 blur-[150px] -translate-y-1/2 translate-x-1/2 rounded-full pulse-soft" />
           
           <div className="container px-12 relative z-10 text-center max-w-4xl mx-auto">
              <div className="glass-pill mb-12 inline-block border-white/20">Technical Architecture Report</div>
              <h2 className="text-5xl md:text-9xl font-black text-white leading-none uppercase mb-12 tracking-tighter font-display italic">
                 Custom Engineering for <br /> <span className="text-accent not-italic underline decoration-white/20 underline-offset-8">Global Scale</span>
              </h2>
              <div className="flex justify-center gap-8">
                 <Link to="/contact" className="btn-bold-primary px-20 py-8 text-2xl shadow-accent/40 rounded-[32px] hover:scale-105 transition-transform">Hire for Digital Synergy</Link>
              </div>
           </div>
        </motion.section>
      </div>
    </div>
  );
}

