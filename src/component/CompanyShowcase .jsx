import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CompanyShowcase = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  // Transform scroll to spread logos
  const spread = useTransform(scrollY, [0, 300], [0, 1]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const centerLogo = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const partnerLogos = [
    {
      name: "Tremplin Impex",
      color: "from-black-800 to-black-900",
      position: "top-left",
      initialX: 0,
      initialY: 0,
      finalX: -200,
      finalY: -200,
    },
    {
      name: "Aatimasuman",
      color: "from-black-800 to-black-900",
      position: "top-right",
      initialX: 0,
      initialY: 0,
      finalX: 200,
      finalY: -200,
    },
    {
      name: "Almond Technologies",
      color: "from-black-800 to-black-900",
      position: "bottom-left",
      initialX: 0,
      initialY: 0,
      finalX: -200,
      finalY: 200,
    },
    {
      name: "Impera Labs",
      color: "from-black-800 to-black-900",
      position: "bottom-right",
      initialX: 0,
      initialY: 0,
      finalX: 200,
      finalY: 200,
    },
  ];
  const cardAnimation = {
    initial: { opacity: 0, scale: 0.8, y: 50 },
    whileInView: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 0.8 },
  };

  return (
    <div className="min-h-[200vh] bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="h-screen sticky top-0 flex items-center justify-center overflow-hidden">
        {/* Center Logo - Fixed */}
        <motion.div
          variants={centerLogo}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="absolute z-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            whileHover={{ scale: 1.1, rotate: 3 }}
            className="relative"
          >
            {/* Main Circle */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="w-48 h-48 rounded-full border-4 border-indigo-900 bg-white flex items-center justify-center shadow-2xl"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="text-center"
              >
                <span className="text-orange-500 font-bold text-xl">
                  #startup
                </span>
                <span className="text-yellow-500 font-bold text-xl">india</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Partner Logos */}
        {partnerLogos.map((logo, index) => (
          <motion.div
            key={logo.name}
            className="absolute z-10"
            initial={{
              x: logo.initialX,
              y: logo.initialY,
              opacity: 0,
              scale: 0,
            }}
            animate={{
              x: logo.initialX,
              y: logo.initialY,
              opacity: 1,
              scale: 1,
            }}
            style={{
              x: useTransform(spread, [0, 1], [logo.initialX, logo.finalX]),
              y: useTransform(spread, [0, 1], [logo.initialY, logo.finalY]),
            }}
            transition={{
              delay: 1 + index * 0.15,
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            <motion.div
              className={`w-40 h-40 rounded-[50%] bg-gradient-to-br ${logo.color} 
                         shadow-xl flex items-center justify-center transform 
                         rotate-45 border-4 border-blue-900`}
              whileHover={{
                scale: 1.1,
                rotate: 50,
                transition: { duration: 0.3 },
              }}
            >
              <div className="transform -rotate-45 text-center">
                <div className="text-black font-bold text-sm px-4">
                  {logo.name}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}

        {/* Instruction Text */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        ></motion.div>
      </div>

      {/* Spacer for scroll effect */}
      <motion.div className="relative w-full h-screen">
        {/* Top Left */}
        <motion.div
          {...cardAnimation}
          className="absolute top-8 left-8 max-w-sm bg-white p-6 rounded-lg shadow-lg"
        >
          <div className="border-b-4 border-purple-900 pb-3 mb-4">
            <h1 className="text-3xl font-bold text-purple-900">
              Tremplin Impex Pvt Ltd
            </h1>
          </div>
          <div className="mb-4">
            <span className="text-gray-800 font-semibold text-lg">
              DIPP111612
            </span>
            <span className="text-orange-500 font-semibold text-lg ml-2">
              #startupindia
            </span>
          </div>
          <div className="text-gray-700 leading-relaxed">
            <p>
              Established in 2020, this firm deals with importing, exporting,
              and trading packaged Food Products, Consumer Goods, Electronics
              Products across various verticals.
            </p>
          </div>
        </motion.div>

        {/* Top Right */}
        <motion.div
          {...cardAnimation}
          className="absolute top-8 right-8 max-w-sm bg-white p-6 rounded-lg shadow-lg"
        >
          <div className="border-b-4 border-purple-900 pb-3 mb-4">
            <h1 className="text-3xl font-bold text-purple-900">
              Aatmasanman Boutique Pvt Ltd
            </h1>
          </div>
          <div className="mb-4">
            <span className="text-gray-800 font-semibold text-lg">
              DIPP106241
            </span>
            <span className="text-orange-500 font-semibold text-lg ml-2">
              #startupindia
            </span>
          </div>
          <div className="text-gray-700 leading-relaxed">
            <p>
              launched on International women’s day 2021, aiming to empower
              women and speacially-abled entrepreneurs in india towards
              financial independence.
            </p>
          </div>
        </motion.div>

        {/* Bottom Left */}
        <motion.div
          {...cardAnimation}
          className="absolute bottom-8 left-8 max-w-sm bg-white p-6 rounded-lg shadow-lg"
        >
          <div className="border-b-4 border-purple-900 pb-3 mb-4">
            <h1 className="text-3xl font-bold text-purple-900">
              Almond Technologies Pvt Ltd
            </h1>
          </div>
          <div className="mb-4">
            <span className="text-gray-800 font-semibold text-lg">
              DIPP109991
            </span>
            <span className="text-orange-500 font-semibold text-lg ml-2">
              #startupindia
            </span>
          </div>
          <div className="text-gray-700 leading-relaxed">
            <p>
              Start-up focused on creating value in Software Development,
              Specialized in Websites Design & Developments, Ul, UX, Web Apps,
              Mobile App, Enterprise Solutions, CRM & ERP for MSME, and
              customized product development for diverse industries.
            </p>
          </div>
        </motion.div>

        {/* Bottom Right */}
        <motion.div
          {...cardAnimation}
          className="absolute bottom-8 right-8 max-w-sm bg-white p-6 rounded-lg shadow-lg"
        >
          <div className="border-b-4 border-purple-900 pb-3 mb-4">
            <h1 className="text-3xl font-bold text-purple-900">
              Imperalabs Infotech Pvt Ltd
            </h1>
          </div>
          <div className="mb-4">
            <span className="text-gray-800 font-semibold text-lg">
              DIPP106878
            </span>
            <span className="text-orange-500 font-semibold text-lg ml-2">
              #startupindia
            </span>
          </div>
          <div className="text-gray-700 leading-relaxed">
            <p>
              Incorporated in 2018 in Mumbai, this R&D Unit building Software
              Automation using Al, ML, RPA, Big Data Analytics, Cyber Security
              and loT offers comprehensive software services to Global Customers
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CompanyShowcase;
