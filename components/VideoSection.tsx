import React from 'react';
import { motion } from 'framer-motion';

const VideoSection: React.FC = () => {
  return (
    <section id="video-section" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-emerald-900/10 border-4 border-slate-100 bg-black aspect-video flex items-center justify-center">
             <iframe 
                src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1196252732084143%2F&show_text=false&width=560&t=0" 
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 'none', overflow: 'hidden' }} 
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true} 
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="Campaign Video"
            ></iframe>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex-1 text-center lg:text-left"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              ভিডিও বার্তাটি দেখুন
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              এই সংস্কার কেন জরুরি? দেশের ভবিষ্যৎ নির্ধারণে আপনার ভূমিকা কী? বিস্তারিত জানতে এবং সচেতনতা বৃদ্ধি করতে ভিডিওটি দেখুন। 
            </p>
            <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-100">
               <p className="font-semibold text-emerald-800 text-lg">
                 "মনে রাখবেন, পরিবর্তনের চাবি এবার আপনারই হাতে।"
               </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;