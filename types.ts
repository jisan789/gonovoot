import { LucideIcon } from 'lucide-react';

export interface Point {
  id: number;
  text: string;
  icon: LucideIcon;
  color: string;
}

export interface NavItem {
  label: string;
  href: string;
}