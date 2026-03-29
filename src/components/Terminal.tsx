import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, X, ChevronRight } from 'lucide-react';

interface TerminalProps {
  onClose: () => void;
  gameName: string;
  uid?: string;
  skin?: string;
}

export function Terminal({ onClose, gameName, uid, skin }: TerminalProps) {
  const [lines, setLines] = useState<string[]>(['Initializing kernel...', 'Establishing secure connection to game servers...', 'Bypassing anti-cheat protocols...']);
  const [isComplete, setIsComplete] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sequence = [
      `Target: ${gameName}`,
      uid ? `Player UID: ${uid}` : 'Scanning for nearby players...',
      skin ? `Selected Payload: ${skin}` : 'Injecting default optimization patches...',
      'Scanning for vulnerabilities...',
      'Buffer overflow detected at 0x7FFD23A1',
      'Injecting payload...',
      'Memory address mapped: 0x00400000',
      'Decrypting game data...',
      'Accessing local storage...',
      'Modifying configuration files...',
      skin ? `Applying skin/bundle: ${skin}` : 'Applying optimization patches...',
      'Syncing with game mail server...',
      skin ? `Item queued for delivery to in-game mail box...` : 'Optimization complete.',
      'Cleaning up traces...',
      'Process completed successfully.',
      'System ready.'
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < sequence.length) {
        setLines(prev => [...prev, sequence[i]]);
        i++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [gameName]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl bg-black border border-neon-green/50 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(0,255,65,0.2)]">
        <div className="flex items-center justify-between px-4 py-2 bg-neon-green/10 border-b border-neon-green/30">
          <div className="flex items-center gap-2 text-neon-green font-mono text-sm">
            <TerminalIcon size={16} />
            <span>ALVI_TERMINAL_v4.2.0</span>
          </div>
          <button onClick={onClose} className="text-neon-green hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>
        
        <div 
          ref={scrollRef}
          className="p-6 h-80 overflow-y-auto font-mono text-sm text-neon-green/90 space-y-1"
        >
          {lines.map((line, idx) => (
            <div key={idx} className="flex gap-2">
              <span className="text-neon-green/40">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
              <span className="text-cyber-blue">$</span>
              <span>{line}</span>
            </div>
          ))}
          {!isComplete && (
            <div className="flex gap-2">
              <span className="text-neon-green/40">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
              <span className="text-cyber-blue">$</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-2 h-4 bg-neon-green"
              />
            </div>
          )}
        </div>

        <div className="p-4 bg-neon-green/5 border-t border-neon-green/20 flex justify-between items-center">
          <div className="text-[10px] text-neon-green/40 uppercase tracking-widest">
            Encryption: AES-256-GCM | Protocol: WebSocket Secure
          </div>
          {isComplete && (
            <div className="flex items-center gap-4">
              <span className="text-xs text-cyber-blue animate-pulse font-mono uppercase tracking-tighter">
                Check in-game mail box for delivery!
              </span>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onClose}
                className="px-4 py-1 bg-neon-green text-black font-bold text-xs uppercase tracking-tighter hover:bg-white transition-colors"
              >
                Close Session
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
