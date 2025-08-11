'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';

const HeroSection = () => {
  const [isClient, setIsClient] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const { scrollYProgress, scrollY } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const isSmallScreen = typeof window !== 'undefined' && window.innerHeight < 700;


  const scale = isSmallScreen
    ? useTransform(scrollY, [0, 30, 60, 90, 120, 150], [1.9, 1.7, 1.5, 1.3, 1.1, 1]) 
    : useTransform(scrollYProgress, [0, 0.5, 1], [2,  0.3, 1]);

  const opacity = isSmallScreen
    ? useTransform(scrollY, [0, 30, 60, 90, 120, 150], [0, 0.2, 0.4, 0.6, 0.8, 1]) 
    : useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 0.2, 0.4, 0.6, 0.8, 1]);

  const y = isSmallScreen
    ? useTransform(scrollY, [0, 30, 60, 90, 120, 150], [50, 40, 30, 20, 10, 0]) 
    : useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [100, 80, 60, 40, 20, 0]);

  const rotate = isSmallScreen
    ? useTransform(scrollY, [0, 30, 60, 90, 120, 150], [0, 2, 4, 2, -2, 0]) 
    : useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 3, 5, 3, -3, 0]);

  // Springs for smoother animation
  const springScale = useSpring(scale, { stiffness: 100, damping: 50 });
  const springOpacity = useSpring(opacity, { stiffness: 80, damping: 20 });
  const springY = useSpring(y, { stiffness: 90, damping: 22 });
  const springRotate = useSpring(rotate, { stiffness: 120, damping: 30 });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black overflow-hidden pt-20 pb-8 "
    >
      {/* Background Grid */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat"
        />
      </div>

      {/* Headings */}
      <div className="relative z-10 container mx-auto px-4 pt-12 xs:pt-14 sm:pt-20 md:pt-24 pb-3 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-3xl xs:text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-2"
        >
          Q-one
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: 'easeOut' }}
          className="text-xl xs:text-2xl sm:text-3xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-4"
        >
          built for{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
            qubitnolabs
          </span>
        </motion.h2>
      </div>

      {/* Animated Image */}
      <motion.div
        style={{
          scale: springScale,
          opacity: springOpacity,
          y: springY,
          rotate: springRotate,
        }}
        className="relative z-10 flex justify-center items-center w-full px-4"
      >
        <div className="relative w-full h-[30vh] xs:h-[35vh] sm:h-[50vh] md:h-[65vh] lg:h-[80vh] xl:h-[90vh] sm:max-w-[1200px] md:max-w-[1600px] xl:max-w-[3600px] 2xl:max-w-[4800px]">
          <Image
            src="/Untitled design (2).gif"
            alt="Quantum Computer"
            fill
            className="object-contain rounded-lg shadow-lg transition-transform duration-1000"
            priority
          />
        </div>
      </motion.div>

      {/* Price and CTA */}
      <div className="relative z-10 container mx-auto px-4 pt-3 text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
          className="text-xl xs:text-2xl sm:text-3xl font-medium text-white mb-3"
        >
          USD <span className="text-purple-400">$199</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: 'easeOut' }}
        >
          <div className="p-[2px] rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 inline-block">
            <Link
              href="/purchase"
              className="block px-5 sm:px-8 py-2 sm:py-3 bg-gray-900 text-white font-medium rounded-full hover:bg-gradient-to-r hover:from-purple-900/80 hover:to-blue-900/80 hover:text-purple-100 transition-all duration-300 relative overflow-hidden"
            >
              Buy Now →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;