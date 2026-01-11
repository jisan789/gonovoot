import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, CheckCircle2 } from 'lucide-react';

const PledgeSection: React.FC = () => {
  const [pledged, setPledged] = useState(false);
  const [count, setCount] = useState(145892);

  const handlePledge = () => {
    if (!pledged) {
      setPledged(true);
      setCount(prev => prev + 1);
    }
  };

  const toBengali = (num: number) => {
    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().split('').map(c => bengaliDigits[parseInt(c)] || c).join('');
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 md:p-12 border border-emerald-100 shadow-xl text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-100 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50 blur-2xl"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              দেশ গঠনে আপনিও হোন অংশীদার
            </h2>
            <p className="text-slate-600 mb-8 max-w-xl mx-auto">
              ইতিমধ্যে <span className="font-bold text-emerald-600 text-xl">{toBengali(count)}</span> জন সচেতন নাগরিক রাষ্ট্র সংস্কারের পক্ষে তাদের সমর্থন জানিয়েছেন।
            </p>

            <AnimatePresence mode="wait">
              {!pledged ? (
                <motion.button
                  key="pledge-btn"
                  onClick={handlePledge}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-full font-bold text-lg shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-700 overflow-hidden"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></span>
                  <Heart className="w-6 h-6 fill-current animate-pulse" />
                  <span>আমিও একমত</span>
                </motion.button>
              ) : (
                <motion.div
                  key="success-msg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-700">ধন্যবাদ!</h3>
                  <p className="text-emerald-600 font-medium">আপনার সমর্থন গ্রহণ করা হয়েছে</p>
                </motion.div>
              )}
            </AnimatePresence>
            
            <p className="mt-8 text-sm text-slate-400 font-medium">
              আপনার মতামত সম্পূর্ণ গোপন থাকবে
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PledgeSection;