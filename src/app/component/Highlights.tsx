"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useTransform, useScroll } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiCpu, FiBattery, FiMonitor, FiMic,
  FiCamera, FiWifi, FiCode, FiLayers,
  FiShield, FiCloud, FiUser, FiEye
} from "react-icons/fi";

const HighlightsComponent = () => {
  const controls = useAnimation();
  const containerRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  // Wheel scroll handling
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleWheel = (e) => {
      if (!inView) return;

      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
      const isAtTop = scrollTop <= 0;

      // Prevent outer scroll until container reaches top or bottom
      if ((!isAtBottom && e.deltaY > 0) || (!isAtTop && e.deltaY < 0)) {
        e.preventDefault();
        scrollContainer.scrollBy({
          top: e.deltaY,
          behavior: "smooth"
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [inView]);

  // Click focus to capture wheel
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleClick = () => {
      scrollContainer.focus();
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

   const highlightItems = [
    {
      icon: <FiCpu className="w-8 h-8" />,
      title: "AI-Powered Innovation",
      description: "Built with an Edge AI accelerator capable of running quantized LLMs like LLaMA 3 and Phi-3 locally at low power, Q-Core is optimized for low-latency inference and real-time voice/text processing, addressing the growing demand for private, power-efficient AI as it integrates into everyday tools—powering AI-integrated consumer hardware (e.g., smart assistants, AI toys), wearables with on-device language and gesture recognition, smart cameras, drones, robots, and autonomous systems requiring fast, private inference.",
      image: "/Group 46.png"
    },
    {
      icon: <FiBattery className="w-8 h-8" />,
      title: "Ultra-Efficient Dual Battery System",
      description: "The Ultra-Efficient Dual Battery System (UDBS) features a primary 2000mAh cell for display and general use, a dedicated 800mAh AI-cell for background inference and sensors, supporting 48hr standby and 12hr active AI usage—enabling 24/7 AI processing with no cold shutdowns, optimized battery cycles for long-term reliability, and modular scalability for demanding hardware like multi-sensor robots and AI companions, all while maximizing uptime, energy efficiency, and lifespan in edge devices, wearables, IoT platforms, and portable electronics.",
      image: "/Group 46.png"
    },
    {
      icon: <FiMonitor className="w-8 h-8" />,
      title: "3.1 LTPO Touch Display",
      description: "High-res, compact, and power-efficient screen with adaptive refresh rate (10Hz–20Hz), haptic micro-motor feedback, glove mode, and night-friendly UI—offering crisp, gesture-friendly visuals and dynamic power savings, making it essential for modern edge devices that balance interactivity with low power consumption in AI-driven hardware.",
      image: "/Group 46.png"
    },
    {
      icon: <FiMic className="w-8 h-8" />,
      title: "3-Mic Beamforming Array + Noise Isolation",
      description: "Crystal-clear far-field voice detection with echo cancellation, ambient suppression, and customizable wake-word detection—ensuring Q-One hears only you even in a crowd, making it essential for voice-first AI devices, smart assistants, wearables, and edge AI tools where audio clarity, privacy, and responsiveness are mission-critical.",
      image: "/Group 46.png"
    },
    {
      icon: <FiCamera className="w-8 h-8" />,
      title: "Rear SmartCam (AI-Enhanced)",
      description: "8MP ultra-wide camera system with real-time face and expression detection, live captioning and translation, and an optional IR sensor for gesture input and night vision—transforming traditional cameras into context-aware, privacy-conscious visual sensors that enable natural, intelligent interaction in AI-first devices like companions, assistants, wearables, and robots.",
      image: "/Group 46.png"
    },
    {
      icon: <FiWifi className="w-8 h-8" />,
      title: "Multi-Connectivity Chipset (5-in-1)",
      description: "Dual-Band Wi-Fi 6, Bluetooth 5.3, 4G/5G (Pro), NFC, UWB, GPS, GLONASS, and Galileo — a unified 5-in-1 connectivity chipset for seamless, low-latency communication, precise control, location intelligence, and battery-efficient networking across all your smart devices.",
      image: "/Group 46.png"
    },
    {
      icon: <FiCode className="w-8 h-8" />,
      title: "QOS – AI-First Operating System",
      description: "Custom lightweight OS built from scratch to prioritize real-time AI processing, voice-first interaction, and modular app execution—no background junk, no app bloat, just pure utility and speed. QOS (Quantum Operating System) is a latency-free, privacy-first AI-native OS engineered for devices like smart assistants, wearables, and Rabbit R1-like hardware, optimized for on-device inference, contextual awareness, and multimodal interaction.",
      image: "/Group 46.png"
    },
    {
      icon: <FiLayers className="w-8 h-8" />,
      title: "Multimodal Assistant Engine Combines",
      description: "Voice (LLM-based NLU), Touch (contextual UI), and Visual (camera feed + OCR) work together to deliver context-aware answers, image-based reasoning, and real-time decision-making — enabling a user to ask, 'What's this object?' and get a processed reply in 1 second; the Multimodal Assistant Engine is the core intelligence layer of an AI-first device, seamlessly fusing voice, vision, text, and contextual inputs into a single, coherent user experience that supports natural, dynamic, and deeply contextual interactions—much like how humans communicate.",
      image: "/Group 46.png"
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: "Privacy-Driven Personal AI Core",
      description: "Your data never leaves the device unless explicitly allowed, with encrypted local memory (for routines, reminders, patterns), no 3rd-party tracking, and a cloud sync toggle per skill/module; the Privacy-Driven Personal AI Core is a local-first intelligence framework designed to give users the full power of personalized AI without sacrificing data ownership, control, or security — ensuring your AI assistant works for you, with you, and only you, by understanding your habits, routines, and preferences, processing and responding intelligently without sending data to the cloud, and giving you full agency over what the AI remembers, forgets, or adapts.",
      image: "/Group 46.png"
    },
    {
      icon: <FiCloud className="w-8 h-8" />,
      title: "SmartCloud Sync with Personality Memory",
      description: "When enabled, Q-One syncs with the cloud to maintain your tone, preferences, and schedule, learn your habits across devices, and evolve with personalized personality drift over time; SmartCloud Sync with Personality Memory is a selective, encrypted cloud-sync layer that ensures your AI assistant remembers you consistently across all devices — merging the convenience of the cloud with the security of privacy-first design, retaining not just your data, but your preferences, history, tone, and digital personality.",
      image: "/Group 46.png"
    },
    {
      icon: <FiUser className="w-8 h-8" />,
      title: "Gesture-to-Action Framework",
      description: "Wave, tap, flick — Q-One understands gestures via cam + IMU: swipe in air to skip songs, double tap screen edge to start recording, palm hold to shut up instantly — delivering silent, hands-free control with true sci-fi vibes; the Gesture-to-Action Framework is a real-time interaction layer that enables users to control, command, and communicate with devices through natural, intuitive hand gestures, acting as a middleware engine that translates spatial gestures into specific actions, commands, or AI triggers, supporting a more ambient, hands-free interface for AI-first devices.",
      image: "/Group 46.png"
    },
    {
      icon: <FiEye className="w-8 h-8" />,
      title: "Rear SmartCam (AI-Enhanced)",
      description: "8MP camera with ultra-wide lens, real-time face and expression detection, live captioning and translation, and optional IR sensor for gesture input and night vision mode — the Rear SmartCam (AI-Enhanced) is a next-gen, intelligent rear-facing camera system that leverages on-device AI to process visual data in real time, transforming the traditional camera into a context-aware, privacy-conscious visual sensor for AI-first devices like companions, assistants, wearables, and robots, enabling devices to see and understand the world in real time for natural interactions, proactive responses, and more human-like awareness.",
      image: "/Group 46.png"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 0.77, 0.47, 0.97],
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "backOut"
      },
    },
  };

  return (
    <section
      className="w-full bg-black pt-5 md:pt-15 pb-6 px-4 md:px-12 overflow-hidden"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div animate={controls} className="text-center mb-16">
          <h2 className="text-4xl pb-2 md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-500 mb-4">
            Q-ONE Highlights
          </h2>
        </motion.div>

        <div
          className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 p-[2px] rounded-3xl shadow-2xl"
          ref={containerRef}
        >
          <motion.div
            className="bg-black rounded-3xl h-[800px] md:h-[600px] overflow-y-auto snap-y snap-mandatory scrollbar-hide focus:outline-none"
            style={{ opacity }}
            ref={scrollContainerRef}
            tabIndex={0} // focusable
          >
            {highlightItems.map((item, index) => (
              <motion.div
                key={index}
                className="flex flex-col md:flex-row items-center snap-start h-full min-h-[600px] w-full group"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
              >
                <motion.div
                  className="w-full h-64 md:w-1/2 lg:w-5/12 overflow-hidden mx-auto md:mx-0 flex-shrink-0 relative flex items-center justify-center"
                  variants={imageVariants}
                  style={{
                    y: index % 2 === 0 ? y1 : y2,
                  }}
                >
                  <img
                    src={item.image || "/placeholder-tech.png"}
                    alt={item.title}
                    className="w-auto h-auto max-w-full max-h-[300px] object-contain p-4"
                  />
                </motion.div>

                <motion.div
                  className="w-full md:w-1/2 lg:w-7/12 flex flex-col justify-center p-6 sm:p-10 gap-6"
                  variants={itemVariants}
                >
                  <div className="text-pink-400 text-5xl">{item.icon}</div>
                  <h3 className="text-3xl font-bold text-white">{item.title}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default HighlightsComponent;
