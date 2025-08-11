// components/AnimatedHeader.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: 'rabbit', path: '/rabbit' },
    { name: 'intern', path: '/intern' },
    { name: 'r1', path: '/r1' },
    { name: 'research', path: '/research' },
    { name: 'newsroom', path: '/newsroom' },
    { name: 'support', path: '/support' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0f172a]/95 backdrop-blur-sm py-5 shadow-lg' : 'bg-[#081024] backdrop-blur-sm py-4'}`}>
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between">
          {/* Logo - Left */}
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="h-10 w-10 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#6366f1] flex items-center justify-center text-white font-bold shadow-lg hover:shadow-[0_0_15px_rgba(124,58,237,0.5)] transition-shadow"
          >
            <motion.span
              whileHover={{ rotate: 15 }}
              transition={{ type: 'spring' }}
            >
              Logo
            </motion.span>
          </motion.div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center justify-center flex-1 max-w-2xl mx-4">
            <div className="flex items-center space-x-1">
              {navItems.map((item) => (
                <Link key={item.name} href={item.path}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative px-4 py-2 rounded-md transition-all duration-300 group ${pathname === item.path ? 'text-white' : 'text-[#cbd5e1] hover:text-white'}`}
                  >
                    <span className="relative z-10 flex items-center">
                      {item.name}
                      {pathname === item.path && (
                        <motion.span 
                          layoutId="activeIndicator"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7c3aed] to-[#6366f1] rounded-full"
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </span>
                    <span 
                      className={`absolute inset-0 bg-gradient-to-r from-[#7c3aed]/20 to-[#6366f1]/20 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${pathname === item.path ? 'opacity-100' : ''}`}
                    />
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Cart and Mobile Menu Button - Right */}
          <div className="flex items-center space-x-3">
            {/* Cart Icon */}
            <Link href="/cart">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-full relative group"
              >
                <ShoppingCart className="text-[#cbd5e1] group-hover:text-white transition-colors duration-300" size={22} />
               
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[#7c3aed]/10 to-[#6366f1]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            </Link>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-lg text-[#cbd5e1] hover:text-white focus:outline-none group"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="relative">
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#7c3aed]/10 to-[#6366f1]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 pb-4 space-y-2"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={item.path}>
                    <div
                      className={`px-4 py-3 rounded-lg transition-all flex items-center group ${pathname === item.path ? 'bg-gradient-to-r from-[#7c3aed]/20 to-[#6366f1]/20 text-white' : 'text-[#cbd5e1] hover:bg-[#1e293b] hover:text-white'}`}
                    >
                      <span className="flex-1">{item.name}</span>
                      {pathname === item.path && (
                        <motion.span 
                          className="h-2 w-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6366f1]"
                          layoutId="mobileActiveIndicator"
                        />
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
              {/* Mobile Cart Link */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: navItems.length * 0.05 }}
              >
                <Link href="/cart">
                  <div className="px-4 py-3 rounded-lg transition-all flex items-center text-[#cbd5e1] hover:bg-[#1e293b] hover:text-white group">
                    <span className="flex-1">View Cart</span>
                    <div className="relative">
                      <ShoppingCart className="ml-2 group-hover:scale-110 transition-transform" size={18} />
                      <span className="absolute -top-1 -right-1 bg-gradient-to-br from-[#f43f5e] to-[#d946ef] text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                        3
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;