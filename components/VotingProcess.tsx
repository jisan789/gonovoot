import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Vote, Box, CheckSquare, PenTool, Smartphone, Mail, Globe } from 'lucide-react';

const steps = [
  {
    id: 1,
    text: "ভোটের দিন ভোট কেন্দ্রে উপস্থিত হলে আপনাকে দুটো ব্যালট প্রদান করা হবে। একটি সাদা অন্যটি গোলাপী।",
    icon: FileText,
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    id: 2,
    text: "সাদা ব্যালট এমপি প্রার্থীদের ভোট দেয়ার জন্য। আর গোলাপী ব্যালটি গনভোটের জন্য।",
    icon: Vote,
    color: "bg-rose-100 text-rose-600"
  },
  {
    id: 3,
    text: "দু’টি ব্যালটে আলাদা সীল মেরে একই বাক্সে রাখতে হবে।",
    icon: Box,
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 4,
    text: "এমপি প্রার্থীদের ভোট দেবেন তার প্রতীক বা মার্কায় সীল মেরে। আর গণভোটের ব্যালটে সীল দেবেন “হ্যাঁ” অথবা “না” এর ওপর।",
    icon: CheckSquare,
    color: "bg-amber-100 text-amber-600"
  },
  {
    id: 5,
    text: "অথবা ব্যালটের হ্যাঁ চিহ্নিত স্থানে (✓) অথবা না চিহ্নিত স্থানে (✕) চিহ্ন দিতে হবে।",
    icon: PenTool,
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: 6,
    text: "আপনি Postal Vote BD এপসটি Google Play Store/App store থেকে ডাউনলোড করে পোস্টাল ভোটের জন্য রেজিস্ট্রেশন/নিবন্ধন করতে পারবেন।",
    icon: Smartphone,
    color: "bg-teal-100 text-teal-600"
  },
  {
    id: 7,
    text: "Postal Vote BD এপসটির মাধ্যমে রেজিস্ট্রেশন করলে আপনার ঠিকানায় ডাকের মাধ্যমে ব্যালট ও ভোটপ্রদানের নির্দেশনা পৌছে দেয়া হবে।",
    icon: Mail,
    color: "bg-indigo-100 text-indigo-600"
  },
  {
    id: 8,
    text: "পোস্টাল ব্যালট বিষয়ক অধিকতর তথ্যের জন্য বাংলাদেশ নির্বাচন কমিশন এর ওয়েবসাইট থেকে ঘুরে আসতে পারেন।",
    icon: Globe,
    color: "bg-cyan-100 text-cyan-600"
  }
];

const VotingProcess: React.FC = () => {
  return (
    <section id="voting-process" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              গণভোট ২০২৬ <span className="text-emerald-600">ভোট প্রদান প্রক্রিয়া</span>
            </h2>
            <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-slate-600">
              জুলাই সনদ ২০২৫ অনুমোদনের জন্য জাতীয় গণভোট অনুষ্ঠিত হবে। প্রতিটি নাগরিকের অংশগ্রহণ অত্যন্ত গুরুত্বপূর্ণ।
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-br-lg z-10">
                ধাপ {step.id}
              </div>
              
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${step.color} group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="w-8 h-8" />
              </div>

              <p className="text-slate-700 font-medium leading-relaxed">
                {step.text}
              </p>
              
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VotingProcess;