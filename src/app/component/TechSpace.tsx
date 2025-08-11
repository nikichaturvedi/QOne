"use client"
import React, { useEffect } from 'react';
import Image from 'next/image';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCpu, FiWifi, FiBattery, FiMonitor, FiSmartphone, FiZap } from 'react-icons/fi';

const TechSpecs: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.16, 0.77, 0.47, 0.97]
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.95, opacity: 0, rotate: -2 },
    visible: {
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 1,
        ease: [0.16, 0.77, 0.47, 0.97]
      }
    }
  };

  const slideInVariants = {
    hidden: (custom: number) => ({
      x: custom * 100,
      opacity: 0
    }),
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 0.77, 0.47, 0.97]
      }
    }
  };

  const specItemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: "backOut"
      }
    })
  };

  const gradientText = "bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent";
  const gradientBorder = "hover:border-transparent hover:bg-gradient-to-r hover:from-blue-500/20 hover:via-purple-500/20 hover:to-pink-500/20";

  const featureList = [
    
    { icon: <FiWifi className="w-6 h-6" />, text: "Dual-Band WiFi 6" },
    { icon: <FiCpu className="w-6 h-6" />, text: "Neural Engine Co-Processor" }
  ];

  return (
    <section 
      ref={ref}
      className="px-4 md:px-16 py-10 bg-black text-white overflow-hidden relative"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="max-w-7xl mx-auto relative z-10"
      >
        

        {/* Heading */}
        <motion.div 
          variants={itemVariants}
          className="text-center mb-16"
        >
          <motion.h2 
            className={`text-4xl md:text-6xl font-bold mb-4 ${gradientText}`}
            whileHover={{ scale: 1.02 }}
          >
            Tech Specs
          </motion.h2>
          <motion.div 
            className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-400 to-purple-600 rounded-full"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          />
        </motion.div>

        {/* Top Image */}
        <motion.div 
          variants={imageVariants}
          className="flex justify-center mb-16 relative group"
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
          <Image
            src="/tech-specs.jpg"
            alt="Tech Specs"
            width={900}
            height={500}
            className="rounded-xl shadow-2xl w-full max-w-5xl object-cover border border-gray-700/50 group-hover:border-purple-500/50 transition-all duration-500"
          />
        
        </motion.div>

        {/* Description */}
        <motion.div 
          variants={itemVariants}
          className="max-w-4xl mx-auto text-center mb-20 relative"
        >
          <motion.p 
            className="text-lg md:text-xl text-gray-300 leading-relaxed"
            whileHover={{ scale: 1.01 }}
          >
            As one of the most respected and iconic forces in industrial design, Teenage Engineering is known for designing elegant products that are immediately recognizable. 
          </motion.p>
          <motion.div 
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
          />
        </motion.div>

        {/* Bottom Section: Image left + Specs right */}
        <div className="flex flex-col lg:flex-row px-4 items-center justify-between gap-12 mt-12">
          {/* Left Image - Enhanced */}
          <motion.div 
            custom={-1}
            variants={slideInVariants}
            className="w-full lg:w-5/12 flex justify-center relative group"
          >
            <div className="relative p-8 w-full">
              {/* Floating device image */}
              <div className="relative z-10">
                <div className="absolute -inset-6 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                <Image
                  src="/animation-caracter-timeline3 (1).gif"
                  alt="Device Visual"
                  width={600}
                  height={600}
                  className="object-contain transform group-hover:scale-[1.02] transition-transform duration-500 z-10 relative"
                />
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-purple-500/40 transition-all duration-500 pointer-events-none z-20"></div>
              </div>

              {/* Floating specs badges */}
              <motion.div 
                className="absolute -left-4 top-1/4 bg-gray-800/80 backdrop-blur-sm p-3 rounded-xl border border-gray-700 shadow-lg z-20"
                initial={{ x: -20, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-sm font-medium">5G Ready</span>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -right-4 bottom-1/3 bg-gray-800/80 backdrop-blur-sm p-3 rounded-xl border border-gray-700 shadow-lg z-20"
                initial={{ x: 20, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : { x: 20, opacity: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse"></div>
                  <span className="text-sm font-medium">Water Resistant</span>
                </div>
              </motion.div>

              {/* Feature list floating on image */}
              <motion.div 
                className="absolute -bottom-6 left-0 right-0"
                initial={{ y: 20, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ delay: 1.2 }}
              >
                <div className="flex justify-center gap-4 flex-wrap">
                  {featureList.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="px-4 py-2 bg-gray-800/70 backdrop-blur-sm rounded-full border border-gray-700 flex items-center gap-2 text-sm font-medium"
                      whileHover={{ y: -3, backgroundColor: 'rgba(99, 102, 241, 0.2)' }}
                      transition={{ duration: 0.3 }}
                    >
                      {feature.icon}
                      {feature.text}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Text Content */}
          <motion.div 
            custom={1}
            variants={slideInVariants}
            className="w-full lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { 
                title: "Dimensions", 
                value: "3in * 3in * 0.19in",
                icon: <FiSmartphone className="w-5 h-5 text-purple-400" />,
                description: "Ultra-compact form factor with premium materials"
              },
              { 
                title: "Connectivity", 
                value: "2.4GHz/5GHz wifi,  5G",
                icon: <FiWifi className="w-5 h-5 text-blue-400" />,
                description: "Seamless wireless experience with dual-band support"
              },
              { 
                title: "Weight", 
                value: "115g",
                icon: <FiZap className="w-5 h-5 text-pink-400" />,
                description: "Feather-light yet durable construction"
              },
              { 
                title: "Display", 
                value: "3.1 in LCD screen",
                icon: <FiMonitor className="w-5 h-5 text-purple-400" />,
                description: "Crisp Retina-quality display with True Tone"
              },
            ].map((spec, index) => (
              <motion.div 
                key={index}
                custom={index}
                variants={specItemVariants}
                initial="hidden"
                animate={controls}
                className={`p-6 bg-gray-800/60 rounded-xl border border-gray-700/50 ${gradientBorder} hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 relative overflow-hidden group`}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(168, 85, 247, 0.1)"
                }}
              >
                <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-purple-500/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-gray-700/50 rounded-lg backdrop-blur-sm">
                    {spec.icon}
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold mb-1 ${gradientText}`}>
                      {spec.title}
                    </h4>
                    <p className="text-xl text-white font-semibold mb-1">{spec.value}</p>
                    <p className="text-sm text-gray-400">{spec.description}</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400/0 via-purple-500/50 to-blue-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
};

export default TechSpecs;