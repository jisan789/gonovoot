import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, Shield, Star } from 'lucide-react';

const FloatingIcon = ({ icon: Icon, delay, x, y, rotate }: { icon: any, delay: number, x: number, y: number, rotate: number }) => (
  <motion.div
    initial={{ opacity: 0, x, y, rotate }}
    animate={{ 
      opacity: [0.4, 0.8, 0.4],
      y: [y, y - 20, y],
      rotate: [rotate, rotate + 10, rotate - 10, rotate]
    }}
    transition={{ 
      duration: 5, 
      delay, 
      repeat: Infinity,
      ease: "easeInOut" 
    }}
    className="absolute text-emerald-200/40 pointer-events-none z-0"
  >
    <Icon size={48} />
  </motion.div>
);

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 min-h-[90vh] flex items-center justify-center pt-20 pb-10">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -left-40 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        
        {/* Floating Icons for depth */}
        <FloatingIcon icon={Check} delay={0} x={100} y={100} rotate={12} />
        <FloatingIcon icon={Shield} delay={2} x={-150} y={300} rotate={-15} />
        <FloatingIcon icon={Star} delay={1} x={500} y={150} rotate={45} />
        <FloatingIcon icon={BookOpen} delay={3} x={-400} y={100} rotate={-10} />
      </div>

      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md border border-emerald-200 rounded-full px-4 py-1.5 mb-8 text-emerald-800 font-medium text-sm md:text-base shadow-sm hover:shadow-md transition-all">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span>গণভোট ২০২৬</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-8 tracking-tight">
            আপনি কি এমন <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 relative">
              বাংলাদেশ
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-emerald-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span> চান?
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            পরিবর্তনের চাবি এবার আপনারই হাতে। <br className="hidden md:block"/> সুন্দর ও নিরাপদ আগামীর জন্য আপনার মতামত দিন।
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('points')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-colors relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span>সংস্কারসমূহ দেখুন</span>
              </span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-emerald-500 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('video-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-semibold text-lg shadow-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>ভিডিও দেখুন</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;