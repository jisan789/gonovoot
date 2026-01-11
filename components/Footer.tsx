import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-slate-600 font-medium text-lg">
            গণভোট প্রচার কার্যক্রম ২০২৬
          </p>
          
          <div className="flex items-center justify-center gap-1.5 text-sm text-slate-400 font-medium">
            <span>Design by</span>
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600 text-base">
              Jisan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;