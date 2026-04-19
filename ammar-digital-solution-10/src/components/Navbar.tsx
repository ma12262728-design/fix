import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Code2, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Contact', path: '/contact' },
  { name: 'Order Now', path: '/order' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className="container-custom">
        <div className={`liquid-glass rounded-2xl px-6 py-4 flex justify-between items-center transition-all duration-300 ${
           scrolled ? 'shadow-lg border-white/20 dark:border-white/10' : 'border-transparent shadow-none'
        }`}>
          <Link to="/" className="flex items-center gap-4 group">
            <div className="bg-accent p-2.5 rounded-xl group-hover:bg-accent-hover transition-all duration-300 shadow-lg shadow-accent/20">
              <span className="text-white font-black text-xs tracking-tighter">ADS</span>
            </div>
            <span className="text-xl font-extrabold text-primary dark:text-white tracking-[-0.04em] uppercase">
              Ammar<span className="text-accent underline decoration-accent/30 underline-offset-4 decoration-2">Digital</span> <span className="hidden sm:inline opacity-40">Solution</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center bg-black/5 dark:bg-white/5 rounded-xl p-1 gap-1 mr-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-[10px] font-black px-4 py-2 rounded-lg transition-all tracking-widest uppercase ${
                      isActive 
                        ? 'bg-white dark:bg-white/10 text-accent shadow-sm' 
                        : 'text-primary dark:text-gray-400 hover:text-accent dark:hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
            
            <Link to="/auth" className="p-3 mr-2 rounded-xl text-primary border border-transparent hover:border-black/5 dark:hover:border-white/5 hover:bg-black/5 transition-all opacity-60 hover:opacity-100 flex items-center gap-2">
              <Lock size={16} /> 
            </Link>

            <Link
              to="/order"
              className="btn-bold-primary text-xs py-2.5 px-8 uppercase tracking-widest rounded-xl ml-2"
            >
              Initiate Order
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleMenu}
              className="p-2 text-primary dark:text-white hover:text-accent transition-colors"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="absolute top-full left-0 right-0 z-40 container-custom mt-2 md:hidden"
          >
            <div className="liquid-glass rounded-3xl p-8 flex flex-col gap-6 shadow-2xl">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `text-lg font-black uppercase tracking-widest transition-colors ${
                      isActive ? 'text-accent' : 'text-primary dark:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link
                to="/order"
                onClick={() => setIsOpen(false)}
                className="btn-bold-primary text-center py-4 text-sm"
              >
                Initiate Order Protocol
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
