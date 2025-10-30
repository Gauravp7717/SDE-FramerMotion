import React from "react";
import { motion } from "framer-motion";

const Feature = () => {
  // Card entry animation
  const cardAnimation = {
    initial: { opacity: 0, scale: 0.9, y: 50 },
    whileInView: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" },
  };

  // Hover animation
  const hoverAnimation = {
    scale: 1.05,
    rotate: 1,
    boxShadow:
      "0px 15px 40px rgba(99, 102, 241, 0.25), 0 0 20px rgba(255,165,0,0.25)",
    transition: { duration: 0.4, ease: "easeOut" },
  };

  return (
    <motion.div
      className="relative w-full min-h-screen flex flex-col items-center justify-center gap-16 bg-gradient-to-b from-white to-slate-50 py-20"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Animated Heading */}
      <motion.h2
        className="text-5xl font-extrabold bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-600 bg-clip-text text-transparent text-center mb-12 tracking-wide"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        Innovative Startups
      </motion.h2>

      {/* Two Cards in a Row */}
      <div className="flex flex-col md:flex-row gap-10 justify-center items-center px-4">
        {/* Card 1 */}
        <motion.div
          {...cardAnimation}
          whileHover={hoverAnimation}
          className="relative bg-white p-8 rounded-2xl shadow-lg max-w-sm w-full border border-gray-100 overflow-hidden group"
        >
          {/* Gradient Border Glow */}
          <motion.div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-orange-400 to-pink-500 opacity-0 "></motion.div>

          <div className="relative z-10">
            <div className="border-b-4 border-purple-900 pb-3 mb-4">
              <h1 className="text-2xl font-bold text-purple-900 group-hover:text-indigo-600 transition duration-300">
                Imperative Business Ventures UK Limited
              </h1>
            </div>
            <div className="mb-4">
              <span className="text-orange-500 font-semibold text-lg ml-2">
                #startupindia
              </span>
            </div>
            <div className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition duration-300">
              <p>
                A digital-first, borderless Cyber Assurance platform offering
                seamless integration for businesses. Experience secure and
                efficient Digital Transformation that safeguards your
                transactions. Empower your company with flexible API bundles for
                embedded banking — trusted globally.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          {...cardAnimation}
          whileHover={hoverAnimation}
          className="relative bg-white p-8 rounded-2xl shadow-lg max-w-sm w-full border border-gray-100 overflow-hidden group"
        >
          {/* Gradient Border Glow */}
          <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-400 to-pink-500 opacity-0 "></motion.div>

          <div className="relative z-10">
            <div className="border-b-4 border-purple-900 pb-3 mb-4">
              <h1 className="text-2xl font-bold text-purple-900 group-hover:text-indigo-600 transition duration-300">
                Aartham Technologies Pvt Ltd
              </h1>
            </div>
            <div className="mb-4">
              <span className="text-orange-500 font-semibold text-lg ml-2">
                #startupindia
              </span>
            </div>
            <div className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition duration-300">
              <p>
                A borderless Neo Banking platform providing an e-wallet
                experience with secure digital escrow services. Integrate
                banking APIs effortlessly and manage digital transactions with
                trust, speed, and flexibility for large-scale enterprises.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Feature;
