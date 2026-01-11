import { 
  Users, 
  Clock, 
  Wifi, 
  ShieldAlert, 
  Vote, 
  Landmark, 
  Scale, 
  Ban, 
  ArrowRightLeft, 
  UserCheck, 
  Languages 
} from 'lucide-react';
import { Point } from '../types';

export const reformPoints: Point[] = [
  {
    id: 1,
    text: "তত্ত্বাবধায়ক সরকার, নির্বাচন কমিশন ও সরকারি কর্ম কমিশন (পিএসসি) গঠনে সরকারি দল ও বিরোধী দল একত্রে কাজ করবে।",
    icon: Users,
    color: "text-emerald-600"
  },
  {
    id: 2,
    text: "যত মেয়াদই হোক, কেউ সর্বোচ্চ ১০ বছরের বেশি প্রধানমন্ত্রী থাকতে পারবেন না। সংসদে নারীর প্রতিনিধিত্ব পর্যায়ক্রমে বাড়বে।",
    icon: Clock,
    color: "text-rose-600"
  },
  {
    id: 3,
    text: "আপনার মৌলিক অধিকারের সংখ্যা (যেমন: ইন্টারনেট সেবা কখনও বন্ধ করা যাবে না) বাড়বে।",
    icon: Wifi,
    color: "text-blue-600"
  },
  {
    id: 4,
    text: "সরকারি দল ইচ্ছেমতো সংবিধান সংশোধন করতে পারবে না।",
    icon: ShieldAlert,
    color: "text-amber-600"
  },
  {
    id: 5,
    text: "সংবিধানের গুরুত্বপূর্ণ পরিবর্তনের ক্ষেত্রে গণভোটের বিধান চালু হবে।",
    icon: Vote,
    color: "text-indigo-600"
  },
  {
    id: 6,
    text: "ক্ষমতার ভারসাম্য প্রতিষ্ঠার জন্য পার্লামেন্টে একটি উচ্চকক্ষ গঠিত হবে।",
    icon: Landmark,
    color: "text-purple-600"
  },
  {
    id: 7,
    text: "দেশের বিচারব্যবস্থা স্বাধীনভাবে কাজ করবে।",
    icon: Scale,
    color: "text-teal-600"
  },
  {
    id: 8,
    text: "দণ্ডপ্রাপ্ত অপরাধীকে রাষ্ট্রপতি ইচ্ছেমতো ক্ষমা করতে পারবেন না।",
    icon: Ban,
    color: "text-red-600"
  },
  {
    id: 9,
    text: "রাষ্ট্রপতি ও প্রধানমন্ত্রীর ক্ষমতার মধ্যে ভারসাম্য থাকবে।",
    icon: ArrowRightLeft,
    color: "text-cyan-600"
  },
  {
    id: 10,
    text: "বিরোধী দল থেকে ডেপুটি স্পিকার এবং গুরুত্বপূর্ণ সংসদীয় কমিটিসমূহের সভাপতি নির্বাচিত হবেন।",
    icon: UserCheck,
    color: "text-orange-600"
  },
  {
    id: 11,
    text: "রাষ্ট্রভাষা বাংলার মর্যাদার পাশাপাশি অন্যান্য জাতিগোষ্ঠীর ভাষারও সাংবিধানিক স্বীকৃতি হবে।",
    icon: Languages,
    color: "text-pink-600"
  }
];