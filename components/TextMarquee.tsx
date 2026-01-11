import React from 'react';
import { motion } from 'framer-motion';

const TextMarquee: React.FC = () => {
  const keywords = [
    "রাষ্ট্র সংস্কার", "•", "ভোটাধিকার", "•", "ন্যায়বিচার", "•", "সাম্য", "•", "মানবিক মর্যাদা", "•", "সামাজিক সুবিচার", "•",
    "রাষ্ট্র সংস্কার", "•", "ভোটাধিকার", "•", "ন্যায়বিচার", "•", "সাম্য", "•", "মানবিক মর্যাদা", "•", "সামাজিক সুবিচার", "•"
  ];

  return (
    <div className="bg-emerald-600 py-4 overflow-hidden relative z-20">
      <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-emerald-600 to-transparent z-10"></div>
      <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-emerald-600 to-transparent z-10"></div>
      
      <div className="flex whitespace-nowrap">
        <motion.div 
          className="flex items-center gap-8 text-emerald-100 font-bold text-lg md:text-xl uppercase tracking-widest"
          animate={{ x: "-50%" }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 20 
          }}
        >
          {[...keywords, ...keywords].map((word, i) => (
            <span key={i} className={word === "•" ? "text-emerald-400" : ""}>{word}</span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TextMarquee;