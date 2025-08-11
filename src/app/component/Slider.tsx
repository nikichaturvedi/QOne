"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface Slide {
  id: number;
  title: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  imageAlt: string;
}

export default function HomeSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slides: Slide[] = [
    {
      id: 1,
      title: "Speak & ask",
      description: "Ask unlimited questions , get unlimited answers.",
      features: [
        "Natural language understanding",
        "Instant response generation",
        "Context-aware conversations",
        "Multi-language support"
      ],
      ctaText: "Explore Platform",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "Quantum AI platform"
    },
    {
      id: 2,
      title: "Identify objects",
      description: "Identify and get more information about anything you see with the camera",
      features: [
        "Real-time object recognition",
        "Detailed information retrieval",
        "Multi-object detection",
        "Historical context analysis"
      ],
      ctaText: "View Benchmarks",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "Neural optimization"
    },
    {
      id: 3,
      title: "Magic camera",
      description: "Put a magical twist on photos taken with Q-ONE",
      features: [
        "AI-powered image enhancement",
        "Style transfer filters",
        "Background manipulation",
        "Creative effect generation"
      ],
      ctaText: "Request Demo",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "Predictive analytics"
    },
    {
      id: 4,
      title: "Bidirectional translation",
      description: "Instantly translate between more than 100 languages",
      features: [
        "Real-time speech translation",
        "Text-to-text conversion",
        "Cultural nuance preservation",
        "Offline mode available"
      ],
      ctaText: "Learn More",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "Quantum security"
    },
    {
      id: 5,
      title: "Visual interpretation",
      description: "Understand any language with the camera",
      features: [
        "Real-time text translation",
        "Sign language interpretation",
        "Document scanning & translation",
        "Handwriting recognition"
      ],
      ctaText: "See Solutions",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "AI automation"
    },
    {
      id: 6,
      title: "Memory recall",
      description: "Recall your past conversations, notes, voice recordings, images, search results and more",
      features: [
        "Long-term memory storage",
        "Contextual search capabilities",
        "Cross-media recall",
        "Personalized organization"
      ],
      ctaText: "See Solutions",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "AI automation"
    },
    {
      id: 7,
      title: "Generative UI",
      description: "Change the look of the Q-NE interface to any style you want",
      features: [
        "Custom theme generation",
        "Adaptive layout system",
        "Personalized dashboard",
        "Dynamic component styling"
      ],
      ctaText: "See Solutions",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "AI automation"
    },
    {
      id: 8,
      title: "LAM playground",
      description: "Ask your personal agent to navigate websites, check information, and take actions on any digital interface on your behalf",
      features: [
        "Browser automation",
        "Form filling assistance",
        "Data extraction tools",
        "Workflow automation"
      ],
      ctaText: "See Solutions",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "AI automation"
    },
    {
      id: 9,
      title: "Teach mode",
      description: "Record yourself performing a specific task on any website so your personal agent can do similar tasks for you in the future",
      features: [
        "Action recording",
        "Pattern recognition",
        "Task automation",
        "Skill transfer system"
      ],
      ctaText: "See Solutions",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "AI automation"
    },
    {
      id: 10,
      title: "Always on time",
      description: "A smart timer, alarm and reminder system controlled by your voice",
      features: [
        "Voice-activated controls",
        "Smart scheduling",
        "Context-aware reminders",
        "Cross-device synchronization"
      ],
      ctaText: "See Solutions",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "AI automation"
    },
    {
      id: 11,
      title: "Voice recording",
      description: "Record unlimited audio samples and meetings and access unlimited transcripts and summaries in rabbithole-",
      features: [
        "Automatic transcription",
        "AI-powered summarization",
        "Keyword extraction",
        "Speaker identification"
      ],
      ctaText: "See Solutions",
      ctaLink: "#",
      imageUrl: "/Frame 14.png",
      imageAlt: "AI automation"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovered) {
        goToNextSlide();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide, isHovered]);

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const goToPrevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.32, 0.72, 0, 1]
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.6,
        ease: [0.32, 0.72, 0, 1]
      }
    })
  };

  const featureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5
      }
    })
  };

  return (
    <div className="relative w-full  overflow-hidden bg-black pt-0 sm:pt-10 md:pt-4 pb-1 md:pb-10 lg:pb-10 xl:pb-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <motion.div

          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
          className="absolute inset-0"
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * 100,
              y: Math.random() * 100,
              opacity: 0
            }}
            animate={{
              x: [null, Math.random() * 100],
              y: [null, Math.random() * 100],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'linear'
            }}
            className={`absolute rounded-full ${i % 3 === 0 ? 'bg-pink-500' : i % 2 === 0 ? 'bg-blue-500' : 'bg-purple-500'
              }`}
            style={{
              width: Math.random() * 10 + 5,
              height: Math.random() * 10 + 5,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative container mx-auto px-4 md:px-8 max-w-7xl z-10">
        {/* AI Capabilities Heading */}
        <div className="mb-12 md:mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <span className="text-xs md:text-sm font-semibold tracking-wider text-blue-400 bg-pink-900/30 px-3 py-1 rounded-full mb-4 inline-block">
              YOUR PERSONAL AI ASSISTANT
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-500 to-pink-500 mb-4 md:mb-6 leading-tight"
          >
           AI in Action
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Discover everything your AI assistant can do - from vision to voice and beyond
          </motion.p>
        </div>

        {/* Slider Container */}
        <div
          className="relative h-[600px] md:h-[700px] lg:h-[800px] rounded-3xl overflow-hidden border border-purple-800/50 shadow-2xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >


          <AnimatePresence custom={direction} initial={false}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-full h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-gray-900/80" />

              <div className="container mx-auto h-full flex flex-col-reverse md:flex-row items-center p-4 md:p-8">
                {/* Content Section */}
                <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center p-4 md:p-8 space-y-4 md:space-y-8">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-600 leading-tight"
                  >
                    {slides[currentSlide].title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-base md:text-lg lg:text-xl text-gray-300"
                  >
                    {slides[currentSlide].description}
                  </motion.p>

                  <motion.ul className="space-y-2 md:space-y-3 my-2 md:my-4">
                    {slides[currentSlide].features.map((feature, index) => (
                      <motion.li
                        key={index}
                        custom={index}
                        initial="hidden"
                        animate="visible"
                        variants={featureVariants}
                        className="flex items-start"
                      >
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="flex items-start"
                        >
                          <div className="relative mr-3 mt-1">
                            <div className="absolute inset-0 bg-purple-500 rounded-full opacity-20 animate-ping" />
                            <svg className="h-5 w-5 text-purple-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-sm md:text-base lg:text-lg text-gray-300">{feature}</span>
                        </motion.div>
                      </motion.li>
                    ))}
                  </motion.ul>


                </div>

                {/* Image Section */}
                <div className="w-full md:w-1/2 h-1/2 md:h-full relative">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
                    className="absolute inset-0 p-4 md:p-8"
                  >
                    <div className="absolute inset-0  overflow-hidden  ">

                      <Image
                        src={slides[currentSlide].imageUrl}
                        alt={slides[currentSlide].imageAlt}
                        fill
                        className="object-contain"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>

                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 md:space-x-3 z-20">
            {slides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`relative w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-gradient-to-r from-blue-400 to-purple-500' : 'bg-gray-600'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              >
                {currentSlide === index && (
                  <motion.span
                    layoutId="dotIndicator"
                    className="absolute inset-0 rounded-full border-2 border-white/50"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating tech elements in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-10">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * 100,
              y: Math.random() * 100,
              rotate: Math.random() * 360
            }}
            animate={{
              rotate: 360,
              x: [null, Math.random() * 100],
              y: [null, Math.random() * 100]
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'linear'
            }}
            className={`absolute text-4xl md:text-6xl ${i % 3 === 0 ? 'text-blue-500' : i % 2 === 0 ? 'text-purple-500' : 'text-pink-500'
              }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          >
            {i % 3 === 0 ? '◉' : i % 2 === 0 ? '✦' : '✧'}
          </motion.div>
        ))}
      </div>
    </div>
  );
}