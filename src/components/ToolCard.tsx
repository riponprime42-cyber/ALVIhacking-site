import { motion } from 'motion/react';
import { ReactNode, FC } from 'react';
import { Shield, Zap, Target, Cpu, Globe, Lock } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export interface ToolCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  status: 'Online' | 'Updating' | 'Detected';
  onAction: () => void;
}

export const ToolCard: FC<ToolCardProps> = ({ title, description, icon, status, onAction }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative bg-black/40 border border-white/10 p-6 rounded-xl hover:border-neon-green/50 transition-all duration-300 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-3">
        <div className={cn(
          "text-[10px] font-mono px-2 py-0.5 rounded uppercase tracking-tighter",
          status === 'Online' ? "bg-neon-green/20 text-neon-green" : 
          status === 'Updating' ? "bg-yellow-500/20 text-yellow-500" : 
          "bg-red-500/20 text-red-500"
        )}>
          {status}
        </div>
      </div>

      <div className="mb-4 text-cyber-blue group-hover:text-neon-green transition-colors duration-300">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-2 group-hover:text-neon-green transition-colors">
        {title}
      </h3>
      
      <p className="text-white/60 text-sm mb-6 leading-relaxed">
        {description}
      </p>

      <button
        onClick={onAction}
        disabled={status !== 'Online'}
        className={cn(
          "w-full py-2 font-mono text-xs uppercase tracking-widest border transition-all duration-300",
          status === 'Online' 
            ? "border-neon-green/30 text-neon-green hover:bg-neon-green hover:text-black" 
            : "border-white/10 text-white/20 cursor-not-allowed"
        )}
      >
        {status === 'Online' ? 'Initialize Module' : 'System Locked'}
      </button>

      <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-neon-green/5 rounded-full blur-2xl group-hover:bg-neon-green/20 transition-all duration-500" />
    </motion.div>
  );
}

export const tools = [
  {
    title: "Aimbot Pro",
    description: "Advanced predictive targeting algorithm with customizable FOV and smoothing for precise headshots.",
    icon: <Target size={32} />,
    status: "Online" as const
  },
  {
    title: "Wallhack ESP",
    description: "Real-time skeletal rendering and distance indicators through solid objects. Fully customizable colors.",
    icon: <Shield size={32} />,
    status: "Online" as const
  },
  {
    title: "Speed Modifier",
    description: "Bypass movement speed caps with intelligent packet manipulation to avoid server-side detection.",
    icon: <Zap size={32} />,
    status: "Updating" as const
  },
  {
    title: "Skin Injector",
    description: "Unlock all premium skins and cosmetics locally. Visual only, 100% safe from account bans.",
    icon: <Globe size={32} />,
    status: "Online" as const
  },
  {
    title: "No Recoil",
    description: "Stabilize weapon fire patterns by neutralizing vertical and horizontal kickback automatically.",
    icon: <Cpu size={32} />,
    status: "Online" as const
  },
  {
    title: "Anti-Ban Shield",
    description: "Kernel-level driver that masks system identifiers and encrypts game traffic to prevent detection.",
    icon: <Lock size={32} />,
    status: "Online" as const
  }
];
