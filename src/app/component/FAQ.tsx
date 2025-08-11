'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const faqs = [
  {
    question: 'how much does q-one cost?',
    answer: 'pricing starts at USD 199 plus taxes and shipping fees.',
  },
  {
    question: 'what’s included in the box?',
    answer: 'each order will include an Q-ONE device (no accessories included with purchase). Q-ONE is powered by a rechargeable lithium battery which can be charged with a USB-C charging cable and power adapter (not included).',
  },
  {
    question: 'what’s included in the box?',
    answer: 'for the most updated information about expected shipping windows, please visit our shipping update page.',
  },
  {
    question: 'when will I receive my q-one?',
    answer: 'see the most updated list of countries and regions we currently sell to here . we have plans to offer our products all over the world and will continue to focus on expanding shipping locations as the company grows. stay updated by following us on our social media platforms, joining our community forum server, and viewing our website for the most recent information.',
  },
  {
    question: 'what can I do with q-one?',
    answer: 'Q-ONE is your personal AI assistant that fits in your pocket. you can press the button and talk to it to access its powerful features, like getting in-depth answers to complex questions, using services like translation or recording, or using the camera to superpower your searches. here’s Q-ONE user guide for a wide range of everyday use cases.',
  },
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="relative bg-black text-white py-20 px-4 md:px-20 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-stretch gap-10">
          {/* Left: FAQs */}
          <div className="md:w-2/3 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-400 text-lg">
                Everything you need to know about the R1. Can't find the answer you're looking for?
              </p>
            </motion.div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                >
                  {/* Animated gradient border - now always visible */}
                  <motion.div
                    className="absolute -inset-0.5 rounded-2xl"
                    style={{
                      background: 'linear-gradient(45deg, #8b5cf6, #f59e0b, #ec4899, #3b82f6)',
                      backgroundSize: '200% 200%'
                    }}
                    animate={{
                      opacity: 0.5, // Always visible with 0.5 opacity
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                    }}
                    transition={{
                      backgroundPosition: {
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear'
                      }
                    }}
                  />

                  <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-2xl p-4 overflow-hidden">
                    {/* Inner border to prevent content clipping */}
                    <div className="absolute inset-0.5 rounded-[calc(1rem-2px)] bg-black/90 pointer-events-none"></div>

                    <button
                      onClick={() => toggleFAQ(index)}
                      className="flex justify-between items-center w-full text-left group relative z-10"
                    >
                      <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-200">
                        {faq.question}
                      </h3>
                      <motion.span
                        animate={{
                          rotate: activeIndex === index ? 45 : 0,
                          color: activeIndex === index ? '#ec4899' : '#60a5fa'
                        }}
                        transition={{ duration: 0.3 }}
                        className="text-2xl ml-4"
                      >
                        +
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden relative z-10"
                        >
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-300 mt-4 pl-2 border-l-2 border-blue-500"
                          >
                            {faq.answer}
                          </motion.p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="md:w-1/3 w-full flex items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-full flex items-center justify-center"
            >
              <div className="relative w-full max-w-md h-auto">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <Image
                    src="/animation-caracter-timeline3 (1).gif"
                    alt="FAQ illustration"
                    width={500}
                    height={500}
                    className="rounded-2xl shadow-2xl object-contain w-full h-auto"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;