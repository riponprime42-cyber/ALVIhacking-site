import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Crown, Check, ExternalLink } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface PlanProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  color: string;
  playStoreUrl: string;
  popular?: boolean;
}

const PlanCard: React.FC<PlanProps> = ({ name, price, description, features, icon, color, playStoreUrl, popular }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={cn(
        "relative p-8 rounded-3xl border transition-all duration-500 flex flex-col h-full",
        popular 
          ? "bg-white/5 border-neon-green/50 shadow-[0_0_40px_rgba(0,255,102,0.1)]" 
          : "bg-black/40 border-white/10 hover:border-white/20"
      )}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-neon-green text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
          Most Popular
        </div>
      )}

      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", color)}>
        {icon}
      </div>

      <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">{name}</h3>
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-4xl font-black text-white">${price}</span>
        <span className="text-white/40 text-xs uppercase tracking-widest">/ Month</span>
      </div>
      
      <p className="text-white/60 text-sm mb-8 leading-relaxed">
        {description}
      </p>

      <div className="space-y-4 mb-10 flex-grow">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-white/80">
            <div className="text-neon-green">
              <Check size={14} />
            </div>
            {feature}
          </div>
        ))}
      </div>

      <button
        onClick={() => window.open(playStoreUrl, '_blank')}
        className={cn(
          "w-full py-4 rounded-xl font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-2",
          popular 
            ? "bg-neon-green text-black hover:shadow-[0_0_30px_rgba(0,255,102,0.4)]" 
            : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
        )}
      >
        Subscribe via Play Store
        <ExternalLink size={14} />
      </button>
    </motion.div>
  );
}

export function SubscriptionPanel() {
  const plans = [
    {
      name: "Pro Plan",
      price: "25",
      description: "Perfect for casual players looking for a competitive edge.",
      icon: <Zap size={28} />,
      color: "bg-cyber-blue/20 text-cyber-blue",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.alvihacking.pro",
      features: [
        "Standard Bypass",
        "Basic Skin Unlocks",
        "24/7 Support",
        "Weekly Updates"
      ]
    },
    {
      name: "Premium Plan",
      price: "100",
      description: "The ultimate arsenal for professional gamers and streamers.",
      icon: <Crown size={28} />,
      color: "bg-neon-green/20 text-neon-green",
      popular: true,
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.alvihacking.premium",
      features: [
        "Kernel-Level Bypass",
        "All Elite Bundles",
        "Private Lobby Access",
        "Priority Server Queue",
        "Custom Script Support"
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {plans.map((plan, idx) => (
        <PlanCard 
          key={idx}
          name={plan.name}
          price={plan.price}
          description={plan.description}
          features={plan.features}
          icon={plan.icon}
          color={plan.color}
          playStoreUrl={plan.playStoreUrl}
          popular={plan.popular}
        />
      ))}
    </div>
  );
}
