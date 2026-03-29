import { useState, useRef, useEffect } from 'react';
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
  MessageSquare,
  Cpu,
  Zap,
  LogOut,
  User as UserIcon
} from 'lucide-react';
import { Terminal } from './components/Terminal';
import { ToolCard, tools } from './components/ToolCard';
import { InjectionPanel } from './components/InjectionPanel';
import { FeedbackPanel } from './components/FeedbackPanel';
import { SubscriptionPanel } from './components/SubscriptionPanel';
import { ErrorBoundary } from './components/ErrorBoundary';
import { cn } from './lib/utils';
import { auth, signInWithGoogle, logOut, db, handleFirestoreError, OperationType } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

function AppContent() {
  const [activeGame, setActiveGame] = useState('Free Fire');
  const [showTerminal, setShowTerminal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [injectionData, setInjectionData] = useState<{ uid: string; skin: string } | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showPrivacyError, setShowPrivacyError] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const injectionRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const games = ['Free Fire', 'Mobile Legends', 'PUBG Mobile', 'Call of Duty'];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
      
      if (currentUser) {
        // Sync user to Firestore
        const userRef = doc(db, 'users', currentUser.uid);
        try {
          const userSnap = await getDoc(userRef);
          if (!userSnap.exists()) {
            await setDoc(userRef, {
              uid: currentUser.uid,
              displayName: currentUser.displayName,
              email: currentUser.email,
              photoURL: currentUser.photoURL,
              role: 'user'
            });
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `users/${currentUser.uid}`);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const scrollToInjection = () => {
    injectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeedback = () => {
    feedbackRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInject = (uid: string, skin: string) => {
    setInjectionData({ uid, skin });
    setShowTerminal(true);
  };

  const handleSignIn = async () => {
    if (!privacyAccepted) {
      setShowPrivacyError(true);
      setTimeout(() => setShowPrivacyError(false), 3000);
      return;
    }
    try {
      setAuthError(null);
      await signInWithGoogle();
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in cancelled. Please complete the Google login to continue.');
        setTimeout(() => setAuthError(null), 4000);
      } else {
        console.error('Sign in error:', error);
        setAuthError('An unexpected authentication error occurred.');
        setTimeout(() => setAuthError(null), 4000);
      }
    }
  };

  const handleSignOut = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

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
              {['Home', 'Tools', 'Pricing', 'Community', 'Status', 'Support'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    if (item === 'Community') scrollToFeedback();
                    if (item === 'Pricing') scrollToPricing();
                  }}
                  className="text-xs uppercase tracking-widest text-white/60 hover:text-neon-green transition-colors"
                >
                  {item}
                </button>
              ))}
              
              {isAuthReady && (
                user ? (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt="" className="w-5 h-5 rounded-full" referrerPolicy="no-referrer" />
                      ) : (
                        <UserIcon size={14} className="text-neon-green" />
                      )}
                      <span className="text-[10px] uppercase tracking-widest font-bold text-white/80 max-w-[100px] truncate">
                        {user.displayName || 'User'}
                      </span>
                    </div>
                    <button 
                      onClick={handleSignOut}
                      className="p-2 text-white/40 hover:text-red-500 transition-colors"
                      title="Sign Out"
                    >
                      <LogOut size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input 
                          type="checkbox" 
                          checked={privacyAccepted}
                          onChange={(e) => setPrivacyAccepted(e.target.checked)}
                          className="peer sr-only"
                        />
                        <div className="w-4 h-4 border border-white/20 rounded-sm bg-white/5 peer-checked:bg-neon-green peer-checked:border-neon-green transition-all" />
                        <ShieldCheck size={10} className="absolute text-black opacity-0 peer-checked:opacity-100 transition-opacity" />
                      </div>
                      <span className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white/60 transition-colors">
                        Accept <span className="text-neon-green/60">Privacy Policy</span>
                      </span>
                    </label>
                    <button 
                      onClick={handleSignIn}
                      className={cn(
                        "px-4 py-2 font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2",
                        privacyAccepted 
                          ? "bg-neon-green text-black hover:bg-white" 
                          : "bg-white/5 text-white/20 cursor-not-allowed border border-white/10"
                      )}
                    >
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.92 3.36-2.12 4.52-1.48 1.48-3.76 3.12-7.72 3.12-6.32 0-11.36-5.12-11.36-11.44s5.04-11.44 11.36-11.44c3.44 0 6.04 1.36 7.88 3.12l2.32-2.32c-2.12-2.08-5.28-3.68-10.2-3.68-8.84 0-16 7.16-16 16s7.16 16 16 16c4.88 0 8.52-1.6 11.44-4.64 3.04-3.04 3.84-7.32 3.84-10.8 0-.8-.08-1.52-.2-2.24h-15.04z"/>
                      </svg>
                      Sign In
                    </button>
                  </div>
                )
              )}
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
              {['Home', 'Tools', 'Pricing', 'Community', 'Status', 'Support'].map((item) => (
                <button
                  key={item}
                  className="text-2xl font-bold uppercase tracking-tighter hover:text-neon-green text-left"
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (item === 'Community') scrollToFeedback();
                    if (item === 'Pricing') scrollToPricing();
                  }}
                >
                  {item}
                </button>
              ))}
              
              {user ? (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    {user.photoURL && <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />}
                    <span className="text-lg font-bold uppercase tracking-tighter">{user.displayName}</span>
                  </div>
                  <button 
                    onClick={handleSignOut}
                    className="w-full py-4 border border-red-500/30 text-red-500 font-bold uppercase tracking-widest"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-4 mt-4">
                  <label className="flex items-center gap-3 cursor-pointer group p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="checkbox" 
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        className="peer sr-only"
                      />
                      <div className="w-6 h-6 border border-white/20 rounded-md bg-white/5 peer-checked:bg-neon-green peer-checked:border-neon-green transition-all" />
                      <ShieldCheck size={14} className="absolute text-black opacity-0 peer-checked:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-sm uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">
                      Accept <span className="text-neon-green">Privacy Policy</span>
                    </span>
                  </label>
                  <button 
                    onClick={handleSignIn}
                    className={cn(
                      "w-full py-4 font-bold uppercase tracking-widest transition-all",
                      privacyAccepted 
                        ? "bg-neon-green text-black" 
                        : "bg-white/5 text-white/20 cursor-not-allowed border border-white/10"
                    )}
                  >
                    Sign In with Google
                  </button>
                </div>
              )}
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
                  onClick={scrollToInjection}
                  className="group relative px-8 py-4 bg-neon-green text-black font-bold uppercase tracking-widest overflow-hidden transition-all hover:pr-12"
                >
                  <span className="relative z-10">Access Tools</span>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" size={20} />
                </button>
                <button 
                  onClick={scrollToPricing}
                  className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
                >
                  View Plans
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

        {/* Injection Panel Section */}
        <section ref={injectionRef} className="py-32 relative">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Injection Config</h2>
              <p className="text-white/40 text-sm font-mono uppercase tracking-widest">Targeting {activeGame} servers...</p>
            </div>
            <InjectionPanel 
              gameName={activeGame} 
              onInject={handleInject} 
            />
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-32 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Available Modules</h2>
              <p className="text-white/40 text-sm font-mono uppercase tracking-widest">Kernel-level enhancements</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool, idx) => (
                <ToolCard 
                  key={idx} 
                  title={tool.title}
                  description={tool.description}
                  icon={tool.icon}
                  status={tool.status}
                  onAction={scrollToInjection}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section ref={pricingRef} className="py-32 relative bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Elite Access Plans</h2>
              <p className="text-white/40 text-sm font-mono uppercase tracking-widest">Secure your competitive advantage</p>
            </div>
            <SubscriptionPanel />
          </div>
        </section>

        {/* Feedback Section */}
        <section ref={feedbackRef} className="py-32 relative">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Community Voice</h2>
              <p className="text-white/40 text-sm font-mono uppercase tracking-widest">Help us evolve the nexus</p>
            </div>
            <FeedbackPanel />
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

      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-8 right-8 z-[60] bg-neon-green text-black p-6 rounded-xl shadow-2xl flex items-center gap-4 border-2 border-white/20"
          >
            <div className="bg-black/10 p-2 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-black uppercase tracking-tighter text-sm">Injection Successful</h4>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Check your in-game mail box now!</p>
            </div>
            <button onClick={() => setShowSuccess(false)} className="ml-4 hover:opacity-50">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy Error Notification */}
      <AnimatePresence>
        {showPrivacyError && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-red-500 text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 border border-white/20"
          >
            <ShieldCheck size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">Please accept the Privacy Policy to continue</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Error Notification */}
      <AnimatePresence>
        {authError && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-zinc-900 text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <div className="w-8 h-8 bg-cyber-blue/20 text-cyber-blue rounded-full flex items-center justify-center">
              <ShieldCheck size={16} />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest">{authError}</span>
            <button onClick={() => setAuthError(null)} className="ml-2 hover:opacity-50">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terminal Overlay */}
      <AnimatePresence>
        {showTerminal && (
          <Terminal 
            gameName={activeGame} 
            uid={injectionData?.uid}
            skin={injectionData?.skin}
            onClose={() => {
              setShowTerminal(false);
              setInjectionData(null);
              setShowSuccess(true);
              setTimeout(() => setShowSuccess(false), 8000);
            }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
