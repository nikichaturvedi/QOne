"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { FiCpu, FiWifi, FiMic, FiEye, FiSmartphone, FiShield, FiZap, FiChevronDown } from 'react-icons/fi';
import { IoMdRocket } from 'react-icons/io';
import { BsRobot, BsLightningCharge } from 'react-icons/bs';
import { RiAiGenerate } from 'react-icons/ri';

const RADIUS = 40;

const LetterGravityText = ({ text }) => {
  const chars = text.split("");
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const controlsArray = useRef(chars.map(() => useAnimation()));
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      setPointer({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  useEffect(() => {
    chars.forEach((_, i) => {
      const el = charRefs.current[i];
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = pointer.x - (rect.left + rect.width / 2);
      const dy = pointer.y - (rect.top + rect.height / 2);
      const distanceSq = dx * dx + dy * dy;

      if (distanceSq <= RADIUS * RADIUS) {
        controlsArray.current[i].start({
          x: Math.random() * RADIUS * 2 - RADIUS,
          y: Math.random() * RADIUS * 2 - RADIUS,
          transition: { type: "spring", stiffness: 200, damping: 10 }
        }).then(() => {
          controlsArray.current[i].start({
            x: 0, y: 0,
            transition: { duration: 1, ease: "easeInOut" }
          });
        });
      }
    });
  }, [pointer, chars]);

  return (
    <span>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          ref={(el) => (charRefs.current[i] = el)}
          animate={controlsArray.current[i]}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

const StylishCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Feature items with icons
  const features = [
    {
      icon: <FiCpu className="text-2xl" />,
      title: "AI Processing",
      description: "Powerful neural engine for real-time decision making and natural interactions."
    },
    {
      icon: <FiMic className="text-2xl" />,
      title: "Voice Control",
      description: "Advanced speech recognition with contextual understanding."
    },
    {
      icon: <FiEye className="text-2xl" />,
      title: "Visual Awareness",
      description: "Computer vision for object recognition and environmental awareness."
    },
    {
      icon: <FiWifi className="text-2xl" />,
      title: "Always Connected",
      description: "5G and WiFi 6 for seamless cloud integration and updates."
    }
  ];

  const shortContent = "Q-One is a next-generation AI-powered companion device built to redefine how you interact with technology. Designed with a minimal yet intelligent form factor, Q-One blends hardware precision with software intelligence, offering real-time assistance, contextual awareness, and a deeply personalized experience — all on the go.";

  return (
    <div className="relative min-h-screen bg-black py-12 px-4 sm:px-10 overflow-hidden">
    
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="relative bg-gray-900 w-full max-w-7xl mx-auto rounded-3xl shadow-2xl overflow-hidden border-2 border-transparent p-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-all duration-500"
      >
        {/* Animated gradient border */}
        <motion.div
          animate={{
            backgroundPosition: isHovered ? '100% 50%' : '0% 50%'
          }}
          transition={{
            duration: 3,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-[length:200%_100%] opacity-0 hover:opacity-15 transition-opacity duration-300 -z-10"
        />

        <div className="bg-gray-950 rounded-3xl p-8">
          {/* Heading with fancy gradient */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4"
          >
            <div>
              <motion.h2
                animate={{
                  backgroundPosition: isHovered ? '100% 50%' : '0% 50%'
                }}
                transition={{
                  duration: 4,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-[length:200%_100%] bg-clip-text text-transparent"
              >
                Q-One
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-gray-400 mt-2"
              >
                The future of personal technology
              </motion.p>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-full border border-gray-700"
            >
              <BsRobot className="text-purple-400 text-xl" />
              <span className="text-sm font-medium text-gray-200">AI-Powered</span>
            </motion.div>
          </motion.div>

          {/* Short Content with Letter Gravity */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="text-gray-300 text-lg md:text-xl mb-6 leading-relaxed"
          >
            <LetterGravityText text={shortContent} />
          </motion.div>

          {/* Rest of your component remains the same */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8 overflow-hidden"
              >
                {/* Features Grid */}
                <motion.div 
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ y: -5 }}
                      className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-purple-500/30 transition-all"
                    >
                      <motion.div 
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-4"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                      >
                        {feature.icon}
                      </motion.div>
                      <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-300 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Technology Stack */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gray-900/50 rounded-xl p-6 border border-gray-800"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <RiAiGenerate className="text-2xl text-blue-400" />
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                      Advanced Technology Stack
                    </h3>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3 mb-4"
                      >
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                          <BsLightningCharge className="text-blue-400" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-200">Neural Processor</h4>
                          <p className="text-gray-400 text-sm">Custom 16-core AI accelerator for real-time processing</p>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3 mb-4"
                      >
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                          <FiShield className="text-purple-400" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-200">Privacy Focused</h4>
                          <p className="text-gray-400 text-sm">On-device processing with optional cloud integration</p>
                        </div>
                      </motion.div>
                    </div>
                    
                    <div>
                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3 mb-4"
                      >
                        <div className="p-2 bg-pink-500/10 rounded-lg">
                          <IoMdRocket className="text-pink-400" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-200">Adaptive Learning</h4>
                          <p className="text-gray-400 text-sm">Continuously improves based on your usage patterns</p>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3"
                      >
                        <div className="p-2 bg-green-500/10 rounded-lg">
                          <FiZap className="text-green-400" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-200">Multi-Modal</h4>
                          <p className="text-gray-400 text-sm">Supports voice, touch, and gesture interactions</p>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                {/* Use Cases */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="bg-gradient-to-br from-gray-900/50 to-purple-900/20 rounded-xl p-6 border border-gray-800"
                >
                  <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-400 mb-6">
                    Transformative Use Cases
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-900/50 p-5 rounded-lg border border-gray-800"
                    >
                      <h4 className="text-lg font-semibold text-gray-200 mb-3 flex items-center gap-2">
                        <FiSmartphone className="text-purple-400" />
                        <span>Personal Assistant</span>
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Manages your schedule, answers questions, and anticipates your needs before you ask. Integrates with all your devices for seamless control.
                      </p>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-900/50 p-5 rounded-lg border border-gray-800"
                    >
                      <h4 className="text-lg font-semibold text-gray-200 mb-3 flex items-center gap-2">
                        <BsRobot className="text-blue-400" />
                        <span>Learning Companion</span>
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Adapts to your learning style, provides real-time explanations, and helps with research across any subject or skill you want to develop.
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle Button */}
          <div className="mt-8 flex justify-center">
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              whileHover={{ 
                scale: 1.05,
                background: "rgba(0, 0, 0, 0.2)"
              }}
              whileTap={{ scale: 0.95 }}
              className="relative px-6 py-3 rounded-full font-medium transition-all duration-300 group"
              style={{
                border: '2px solid transparent',
                background: 'transparent',
                color: '#E5E7EB',
              }}
            >
              <span className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 -z-10 group-hover:opacity-80 transition-opacity"></span>
              <div className="flex items-center gap-2">
                <motion.span
                  key={isExpanded ? "less" : "more"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm md:text-base"
                >
                  {isExpanded ? 'Show Less' : 'Explore Features'}
                </motion.span>
                <motion.div 
                  animate={{ rotate: isExpanded ? 180 : 0 }} 
                  transition={{ duration: 0.3 }}
                >
                  <FiChevronDown className="text-lg" />
                </motion.div>
              </div>
            </motion.button>
          </div>

          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-12 overflow-hidden relative max-w-3xl mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="relative overflow-hidden"
            >
              <motion.img
                src="/Frame 14.png"
                alt="Q-One Device"
                className="w-full h-auto object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/30 to-transparent pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              />
            </motion.div>
            
            {/* Floating badges */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-4 left-4 flex gap-2"
            >
              <motion.div 
                whileHover={{ y: -3 }}
                className="px-3 py-1 bg-blue-500/20 backdrop-blur-sm rounded-full text-xs font-medium text-blue-200 border border-blue-500/30"
              >
                AI-Powered
              </motion.div>
              <motion.div 
                whileHover={{ y: -3 }}
                className="px-3 py-1 bg-purple-500/20 backdrop-blur-sm rounded-full text-xs font-medium text-purple-200 border border-purple-500/30"
              >
                Always Learning
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default StylishCard;