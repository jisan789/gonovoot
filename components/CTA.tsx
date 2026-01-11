import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-600 rounded-full mix-blend-screen filter blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-800 rounded-full mix-blend-screen filter blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              সিদ্ধান্ত আপনার
            </h2>
            <p className="text-xl text-slate-300">
              আপনি কোনটি বেছে নেবেন?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Yes Option */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-emerald-600/20 backdrop-blur-md border border-emerald-500/30 rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 bg-emerald-500 text-white p-2 rounded-full">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-emerald-400 mb-6">"হ্যাঁ" ভোট দিলে</h3>
              <ul className="space-y-4 text-emerald-100">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>উপরের ১১টি দফা বাস্তবায়িত হবে</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>রাষ্ট্রের ক্ষমতায় ভারসাম্য আসবে</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>নাগরিক অধিকার সুনিশ্চিত হবে</span>
                </li>
              </ul>
            </motion.div>

            {/* No Option */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <div className="absolute top-4 right-4 bg-slate-600 text-white p-2 rounded-full">
                <X className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-slate-400 mb-6">"না" ভোট দিলে</h3>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-3">
                  <X className="w-5 h-5 text-slate-500 shrink-0" />
                  <span>কিছুই পাবেন না</span>
                </li>
                <li className="flex items-center gap-3">
                  <X className="w-5 h-5 text-slate-500 shrink-0" />
                  <span>রাষ্ট্র সংস্কারের সুযোগ হারাবে</span>
                </li>
                <li className="flex items-center gap-3">
                  <X className="w-5 h-5 text-slate-500 shrink-0" />
                  <span>বিদ্যমান ব্যবস্থা বহাল থাকবে</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="text-center">
            <p className="text-xl md:text-2xl text-emerald-200 font-semibold mb-4">
              রাষ্ট্রের মঙ্গলে সঠিক সিদ্ধান্ত নিন
            </p>
            <p className="text-sm text-slate-400">
              জাতীয় স্বার্থে প্রচারে: সচেতন নাগরিক সমাজ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;