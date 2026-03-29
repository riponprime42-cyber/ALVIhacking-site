import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Terminal as TerminalIcon, 
  ShieldCheck, 
  Users, 
  Download, 
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Github,
  Twitter,
  MessageSquare
} from 'lucide-react';
import { Terminal } from './components/Terminal';
import { ToolCard, tools } from './components/ToolCard';
import { cn } from './lib/utils';

export default function App() {
  const [activeGame, setActiveGame] = useState('Free Fire');
  const [showTerminal, setShowTerminal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const games = ['Free Fire', 'Mobile Legends', 'PUBG Mobile', 'Call of Duty'];

  return (
    <div className="min-h-screen selection:bg-neon-green selection:text-black">
      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <div className="scanline" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-neon-green flex items-center justify-center rounded-sm rotate-45">
                <TerminalIcon size={18} className="text-black -rotate-45" />
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase italic">
                ALVI<span className="text-neon-green">hacking</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {['Home', 'Tools', 'Community', 'Status', 'Support'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-xs uppercase tracking-widest text-white/60 hover:text-neon-green transition-colors"
                >
                  {item}
                </a>
              ))}
              <button className="px-4 py-2 bg-neon-green text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-all">
                Login / Register
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-black pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Home', 'Tools', 'Community', 'Status', 'Support'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-2xl font-bold uppercase tracking-tighter hover:text-neon-green"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full py-4 bg-neon-green text-black font-bold uppercase tracking-widest mt-4">
                Login / Register
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-neon-green/10 blur-[120px] rounded-full -z-10" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-[0.2em] text-neon-green mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
                </span>
                System Status: Operational
              </div>
              
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-[0.9]">
                Elevate Your <br />
                <span className="glitch-text text-neon-green" data-text="Gameplay">Gameplay</span>
              </h1>
              
              <p className="max-w-2xl mx-auto text-white/60 text-lg mb-12 leading-relaxed">
                The most advanced modding platform for mobile gaming. 
                Undetected tools, kernel-level protection, and a community of 
                over 500k elite players worldwide.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => setShowTerminal(true)}
                  className="group relative px-8 py-4 bg-neon-green text-black font-bold uppercase tracking-widest overflow-hidden transition-all hover:pr-12"
                >
                  <span className="relative z-10">Access Tools</span>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" size={20} />
                </button>
                <button className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                  View Documentation
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Game Selection */}
        <section className="py-20 border-y border-white/5 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">Select Your Game</h2>
                <p className="text-white/40 text-sm font-mono">Modules optimized for current patch versions.</p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4">
                {games.map((game) => (
                  <button
                    key={game}
                    onClick={() => setActiveGame(game)}
                    className={cn(
                      "px-6 py-3 font-bold uppercase tracking-widest text-xs transition-all border",
                      activeGame === game 
                        ? "bg-neon-green border-neon-green text-black" 
                        : "border-white/10 text-white/40 hover:border-white/30 hover:text-white"
                    )}
                  >
                    {game}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool, idx) => (
                <ToolCard 
                  key={idx} 
                  title={tool.title}
                  description={tool.description}
                  icon={tool.icon}
                  status={tool.status}
                  onAction={() => setShowTerminal(true)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 bg-neon-green text-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <ShieldCheck size={48} />
                <h3 className="text-2xl font-black uppercase tracking-tighter">Undetected</h3>
                <p className="font-medium leading-tight">
                  Our proprietary bypass technology ensures your account remains safe from automated detection systems.
                </p>
              </div>
              <div className="space-y-4">
                <Users size={48} />
                <h3 className="text-2xl font-black uppercase tracking-tighter">Community</h3>
                <p className="font-medium leading-tight">
                  Join a private network of elite players. Share configurations, strategies, and custom scripts.
                </p>
              </div>
              <div className="space-y-4">
                <Download size={48} />
                <h3 className="text-2xl font-black uppercase tracking-tighter">Instant Setup</h3>
                <p className="font-medium leading-tight">
                  Cloud-based injection means no heavy downloads. Access your tools from any device instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-32 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: 'Active Users', value: '542K+' },
                { label: 'Games Supported', value: '12' },
                { label: 'Success Rate', value: '99.9%' },
                { label: 'Uptime', value: '24/7' }
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="text-4xl md:text-6xl font-black text-neon-green mb-2">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-neon-green flex items-center justify-center rounded-sm rotate-45">
                  <TerminalIcon size={14} className="text-black -rotate-45" />
                </div>
                <span className="text-xl font-bold tracking-tighter uppercase italic">
                  ALVI<span className="text-neon-green">hacking</span>
                </span>
              </div>
              <p className="text-white/40 max-w-sm text-sm leading-relaxed mb-8">
                The world's leading provider of game enhancement software. 
                We push the boundaries of what's possible in mobile gaming.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all"><Twitter size={18} /></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all"><Github size={18} /></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all"><MessageSquare size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Resources</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-neon-green transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Status Page</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Changelog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Legal</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-neon-green transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/20">
            <div>© 2026 ALVIHACKING SITE. ALL RIGHTS RESERVED.</div>
            <div className="flex items-center gap-2">
              MADE FOR GAMERS BY GAMERS <ExternalLink size={10} />
            </div>
          </div>
        </div>
      </footer>

      {/* Terminal Overlay */}
      <AnimatePresence>
        {showTerminal && (
          <Terminal 
            gameName={activeGame} 
            onClose={() => setShowTerminal(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
