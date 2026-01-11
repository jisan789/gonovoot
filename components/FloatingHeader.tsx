import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Snowflake } from 'lucide-react';

interface FloatingHeaderProps {
  isSnowEnabled: boolean;
  onToggleSnow: () => void;
}

const FloatingHeader: React.FC<FloatingHeaderProps> = ({ isSnowEnabled, onToggleSnow }) => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: -100 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center py-4 px-4 pointer-events-none`}
    >
      <div className={`pointer-events-auto transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg border border-emerald-100' : 'bg-transparent'} rounded-full pl-6 pr-4 py-3 flex items-center gap-6 md:gap-12`}>
        <div className="font-bold text-emerald-800 text-lg cursor-pointer flex items-center gap-3" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <img 
            src="https://www.ecs.gov.bd/front/assets/images/logo.png" 
            alt="Bangladesh Election Commission" 
            className="h-8 w-auto object-contain"
          />
          <span>গণভোট ২০২৬</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <button onClick={() => document.getElementById('points')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-emerald-600 transition-colors">দফাসমূহ</button>
          <button onClick={() => document.getElementById('voting-process')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-emerald-600 transition-colors">ভোট প্রদান</button>
          <button onClick={() => document.getElementById('video-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-emerald-600 transition-colors">ভিডিও</button>
        </nav>
        
        <button 
          onClick={onToggleSnow}
          className={`p-2 rounded-full transition-all duration-300 ${isSnowEnabled ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400 hover:text-emerald-600'}`}
          title={isSnowEnabled ? "তুষারপাত বন্ধ করুন" : "তুষারপাত চালু করুন"}
        >
          <Snowflake size={20} className={isSnowEnabled ? 'animate-spin-slow' : ''} />
        </button>
      </div>
    </motion.header>
  );
};

export default FloatingHeader;