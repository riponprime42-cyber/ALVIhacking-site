import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Shield, ChevronDown, Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface InjectionPanelProps {
  gameName: string;
  onInject: (uid: string, skin: string) => void;
}

const gameSkins: Record<string, string[]> = {
  'Free Fire': [
    'Arctic Blue (Elite)', 
    'Crimson Red (Rare)', 
    'Golden Glare (Mythic)', 
    'Blue Phoenix (Event)', 
    'Hip Hop Bundle (S2)', 
    'Sakura Set (S1)',
    'Angelical Pants (Event)',
    'Criminal Bundle (Red)'
  ],
  'Mobile Legends': [
    'Lightborn Overlord (Granger)', 
    'Venom Squad (Hanabi)', 
    'S.A.B.E.R. Squad (Saber)', 
    'Dragon Tamer (Valir)', 
    'Collector Series (Angela)', 
    'Legendary Skin (Miya)',
    'KOF Series (Chou)',
    'Star Wars (Argus)'
  ],
  'PUBG Mobile': [
    'Pharaoh Set (X-Suit)', 
    'Glacier M416 (Max)', 
    'Blood Raven X-Suit', 
    'Godzilla AWM', 
    'Tesla Model Y (Event)',
    'BAPE Hoodie (Collab)',
    'Jujutsu Kaisen (Event)'
  ],
  'Call of Duty': [
    'Ghost Stealth (Classic)', 
    'Nikto Dark Side (Legendary)', 
    'Mace Final Guard', 
    'Price Dead of Night', 
    'Mythic Holger (Event)',
    'Snoop Dogg (Collab)',
    'Rambo (Event)'
  ]
};

export function InjectionPanel({ gameName, onInject }: InjectionPanelProps) {
  const [uid, setUid] = useState('');
  const [selectedSkin, setSelectedSkin] = useState('');
  const [server, setServer] = useState('Global');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const skins = gameSkins[gameName] || [];

  const handleInject = () => {
    if (!uid || !selectedSkin) return;
    onInject(uid, selectedSkin);
  };

  return (
    <div className="bg-black/60 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
      {/* Decorative background element */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-neon-green/5 rounded-full blur-3xl group-hover:bg-neon-green/10 transition-all duration-700" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-neon-green/20 rounded-lg text-neon-green">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold uppercase tracking-tighter">Injection Panel</h3>
            <p className="text-white/40 text-xs font-mono uppercase tracking-widest">Configuring payload for {gameName}</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* UID Input */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 ml-1">Game UID / Player ID</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input
                type="text"
                placeholder="Enter your UID..."
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:border-neon-green/50 focus:bg-white/10 transition-all font-mono"
              />
            </div>
          </div>

          {/* Server Selection */}
          <div className="grid grid-cols-3 gap-3">
            {['Global', 'Asia', 'Europe'].map((s) => (
              <button
                key={s}
                onClick={() => setServer(s)}
                className={cn(
                  "py-2 rounded-lg text-[10px] uppercase tracking-widest font-bold border transition-all",
                  server === s 
                    ? "bg-neon-green/20 border-neon-green text-neon-green" 
                    : "bg-white/5 border-white/10 text-white/40 hover:border-white/20"
                )}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Skin Selection */}
          <div className="space-y-2 relative">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 ml-1">Select Skin / Bundle / Event Item</label>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-left flex items-center justify-between hover:bg-white/10 transition-all"
            >
              <span className={cn(selectedSkin ? "text-white" : "text-white/20")}>
                {selectedSkin || "Choose a skin or bundle..."}
              </span>
              <ChevronDown className={cn("text-white/20 transition-transform", isDropdownOpen && "rotate-180")} size={18} />
            </button>

            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-white/10 rounded-xl overflow-hidden z-20 shadow-2xl"
              >
                <div className="max-h-60 overflow-y-auto">
                  {skins.map((skin) => (
                    <button
                      key={skin}
                      onClick={() => {
                        setSelectedSkin(skin);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left text-sm hover:bg-neon-green hover:text-black transition-colors border-b border-white/5 last:border-0"
                    >
                      {skin}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Inject Button */}
          <button
            onClick={handleInject}
            disabled={!uid || !selectedSkin}
            className={cn(
              "w-full py-5 rounded-xl font-black uppercase tracking-[0.3em] text-sm transition-all relative overflow-hidden group/btn",
              uid && selectedSkin
                ? "bg-neon-green text-black shadow-[0_0_20px_rgba(0,255,65,0.3)] hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] active:scale-[0.98]"
                : "bg-white/5 text-white/10 cursor-not-allowed border border-white/5"
            )}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Shield size={18} />
              Start Injection
            </span>
            {uid && selectedSkin && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-shimmer" />
            )}
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 text-[10px] text-white/20 uppercase tracking-widest font-mono">
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 bg-neon-green rounded-full animate-pulse" />
            Proxy: Active
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 bg-neon-green rounded-full animate-pulse" />
            Anti-Ban: V4.2
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 bg-neon-green rounded-full animate-pulse" />
            Encrypted
          </div>
        </div>
      </div>
    </div>
  );
}
