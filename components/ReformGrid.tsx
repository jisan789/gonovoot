import React from 'react';
import { reformPoints } from '../data/points';
import PointCard from './PointCard';

const ReformGrid: React.FC = () => {
  return (
    <section id="points" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
            কেন <span className="text-emerald-600">হ্যাঁ</span> ভোট দিবেন?
          </h2>
          <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600">
            রাষ্ট্র সংস্কারের এই ১১টি দফা নিশ্চিত করতে আপনার একটি সম্মতিই যথেষ্ট।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reformPoints.map((point, index) => (
            <PointCard key={point.id} point={point} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReformGrid;