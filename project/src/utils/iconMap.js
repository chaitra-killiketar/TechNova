import {
  Brain, Cloud, Shield, Code, Rocket, Layers, Cpu, Sparkles, HelpCircle, Network,
  Languages, Eye, Bot, Server, Database, FileCode, Palette, Atom, Wind, LayoutGrid,
  Fish, Bug, Lock, KeyRound, UserX, FileWarning, ShieldCheck, Clock, Smartphone,
  RefreshCw, Wifi, HardDrive, Unlink, EyeOff, Globe, Shuffle, TrendingUp,
  Wallet, CheckCircle, User, Zap, HeartPulse, GraduationCap, Landmark, Car,
  Headphones, Clapperboard, FlaskConical, MessageSquare, Briefcase, Radio,
  Router, Glasses, BrainCircuit, Leaf,
} from 'lucide-react';

const iconMap = {
  Brain, Cloud, Shield, Code, Rocket, Layers, Cpu, Sparkles, HelpCircle, Network,
  Languages, Eye, Bot, Server, Database, FileCode, Palette, Atom, Wind, LayoutGrid,
  Fish, Bug, Lock, KeyRound, UserX, FileWarning, ShieldCheck, Clock, Smartphone,
  RefreshCw, Wifi, HardDrive, Unlink, EyeOff, Globe, Shuffle, TrendingUp,
  Wallet, CheckCircle, User, Zap, HeartPulse, GraduationCap, Landmark, Car,
  Headphones, Clapperboard, FlaskConical, MessageSquare, Briefcase, Radio,
  Router, Glasses, BrainCircuit, Leaf,
};

export function getIcon(name) {
  return iconMap[name] || Sparkles;
}

export default iconMap;
