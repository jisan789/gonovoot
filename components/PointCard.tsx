import React from 'react';
import { motion } from 'framer-motion';
import { Point } from '../types';

interface PointCardProps {
  point: Point;
  index: number;
}

const PointCard: React.FC<PointCardProps> = ({ point, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <point.icon className="w-24 h-24" />
      </div>
      
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl bg-slate-50 shrink-0 ${point.color} bg-opacity-10`}>
          <point.icon className={`w-8 h-8 ${point.color}`} />
        </div>
        <div>
          <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-500 mb-2">
            দফা {point.id}
          </span>
          <p className="text-lg text-slate-700 font-medium leading-relaxed">
            {point.text}
          </p>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 group-hover:w-full transition-all duration-500"></div>
    </motion.div>
  );
};

export default PointCard;