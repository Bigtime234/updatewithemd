"use client"
import React, { useState, useEffect, useRef, ReactNode, ComponentType } from 'react';
import { Menu, X, Zap, Smartphone, Laptop, Coins, Wifi, ChevronRight, MessageCircle, ArrowRight, ShieldCheck, Rocket, LucideIcon } from 'lucide-react';

// --- Animation Engine (The "Mad Effects") ---
interface IntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
}

const useElementOnScreen = (options?: IntersectionObserverOptions) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      if (containerRef.current) observer.unobserve(containerRef.current);
    };
  }, [containerRef, options]);

  return [containerRef, isVisible] as const;
};

interface RevealProps {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right' | 'down' | 'scale';
  delay?: number;
  className?: string;
  duration?: number;
}

const Reveal = ({ children, direction = 'up', delay = 0, className = "", duration = 800 }: RevealProps) => {
  const [ref, isVisible] = useElementOnScreen({ threshold: 0.1 });

  const getTransform = () => {
    switch (direction) {
      case 'left': return '-translate-x-20';
      case 'right': return 'translate-x-20';
      case 'down': return '-translate-y-20';
      case 'scale': return 'scale-90';
      case 'up':
      default: return 'translate-y-20';
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : getTransform(),
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 🟢 EMD'S WHATSAPP CHANNEL LINK
  const WHATSAPP_LINK = "https://whatsapp.com/channel/0029Vb6HfaQDzgTGPDXymw1j";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Components ---
  interface GoldButtonProps {
    children: ReactNode;
    className?: string;
    icon?: LucideIcon;
  }

  const GoldButton = ({ children, className = "", icon: Icon }: GoldButtonProps) => (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 text-black font-bold rounded-full hover:shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105 ${className}`}
    >
      {children}
      {Icon && <Icon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
    </a>
  );

  interface ServiceCardProps {
    title: string;
    desc: string;
    icon: LucideIcon;
    delay: number;
  }

  const ServiceCard = ({ title, desc, icon: Icon, delay }: ServiceCardProps) => (
    <Reveal direction="up" delay={delay}>
      <div className="group relative bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-yellow-500/20 hover:border-yellow-500/60 transition-all duration-500 hover:scale-105 overflow-hidden">
        {/* Animated Border Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
        
        <div className="relative z-10">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
            <Icon className="w-8 h-8 text-black" />
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
          <p className="text-gray-400 mb-6">{desc}</p>
          
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-yellow-400 font-semibold hover:gap-4 transition-all duration-300"
          >
            Start Earning
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </Reveal>
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* --- Navbar --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-lg shadow-lg shadow-yellow-500/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <Zap className="w-7 h-7 text-black" />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              UPDATE With EMD
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Tech Drops', 'Crypto', 'Cash Hacks'].map((item) => (
              <a key={item} href="#" className="text-gray-300 hover:text-yellow-400 font-semibold transition-colors">
                {item}
              </a>
            ))}
            <GoldButton icon={Rocket}>
              Join Channel 🚀
            </GoldButton>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white p-2">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden bg-black/95 backdrop-blur-lg transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-6 py-8 flex flex-col gap-6">
            {['Tech Drops', 'Crypto', 'Cash Hacks'].map((item) => (
              <a key={item} href="#" className="text-gray-300 hover:text-yellow-400 font-semibold text-lg">
                {item}
              </a>
            ))}
            <GoldButton icon={Rocket}>
              Join EMD Squad 🔥
            </GoldButton>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal direction="down" delay={100}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full mb-6">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-400 font-semibold text-sm">Daily Legit Earnings</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                STAY <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">PLUGGED IN</span>. STAY WINNING.
              </h1>
            </Reveal>

            <Reveal direction="up" delay={300}>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Your daily source for Tech Drops, Crypto Loot, and Cash Hacks. If it pays, EMD posts it. 💸
              </p>
            </Reveal>

            <Reveal direction="up" delay={400}>
              <div className="flex flex-wrap gap-4">
                <GoldButton icon={MessageCircle}>
                  Join The Channel
                </GoldButton>
                
                {[1,2,3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 border-4 border-black -ml-4 first:ml-0" style={{ zIndex: 10 - i }} />
                ))}
                
                <div className="flex flex-col justify-center ml-2">
                  <p className="text-2xl font-bold text-yellow-400">2,500+</p>
                  <p className="text-sm text-gray-400">Tech Heads</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Hero Image / Graphic (The "Mascot" Vibe) */}
          <Reveal direction="scale" delay={500}>
            <div className="relative">
              {/* Spinning Elements */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                <div className="absolute top-0 left-1/2 w-4 h-4 bg-yellow-400 rounded-full -translate-x-1/2" />
                <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-amber-500 rounded-full -translate-x-1/2" />
                <div className="absolute left-0 top-1/2 w-4 h-4 bg-yellow-500 rounded-full -translate-y-1/2" />
                <div className="absolute right-0 top-1/2 w-4 h-4 bg-amber-400 rounded-full -translate-y-1/2" />
              </div>

              {/* Floating Centerpiece with Image */}
              <div className="relative w-80 h-80 mx-auto bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl shadow-yellow-500/50 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="text-center">
                  {/* Brand Image */}
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-black/20 shadow-xl">
                    <img 
                      src="/updateswithemd.jpg" 
                      alt="UPDATE With EMD" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const nextElement = target.nextSibling as HTMLElement;
                        if (nextElement) {
                          nextElement.style.display = 'flex';
                        }
                      }}
                    />
                    <div className="w-full h-full flex items-center justify-center" style={{display: 'none'}}>
                      <Zap className="w-16 h-16 text-black" />
                    </div>
                  </div>
                  <p className="text-3xl font-black text-black">EMD TECH</p>
                  <div className="mt-4 space-y-2">
                    <div className="px-4 py-1 bg-black/20 rounded-full text-black font-bold text-sm">Official Hub</div>
                    <div className="px-4 py-1 bg-black/20 rounded-full text-black font-bold text-sm">Daily Drops</div>
                    <div className="px-4 py-1 bg-black/20 rounded-full text-black font-bold text-sm">100% Legit</div>
                  </div>
                </div>
              </div>

              {/* Floating Orbit Icons */}
              <div className="absolute top-10 -left-10 w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-xl animate-pulse rotate-12">
                <Smartphone className="w-10 h-10 text-black" />
              </div>
              <div className="absolute bottom-10 -right-10 w-20 h-20 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-xl animate-pulse -rotate-12">
                <Coins className="w-10 h-10 text-black" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- Features Grid --- */}
      <section className="relative py-24 px-6">
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#fbbf24 1px, transparent 1px), linear-gradient(90deg, #fbbf24 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <Reveal direction="up">
            <h2 className="text-4xl md:text-6xl font-black text-center mb-16">
              What's Inside? <span className="text-yellow-400">👇</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              title="Tech Drops 📱"
              desc="Latest gadget deals, app launches, and digital tools that actually make you money."
              icon={Smartphone}
              delay={100}
            />
            <ServiceCard
              title="Crypto Loot 💰"
              desc="Airdrops, staking gems, and DeFi plays that are worth your time (and wallet)."
              icon={Coins}
              delay={200}
            />
            <ServiceCard
              title="Cash Hacks 💸"
              desc="Freelance gigs, passive income streams, and side hustles that pay real money."
              icon={Laptop}
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* --- Community Strip --- */}
      <section className="relative py-24 px-6 bg-gradient-to-r from-yellow-500/10 via-amber-500/10 to-yellow-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal direction="up">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-500/20 border border-yellow-500/40 rounded-full">
                <ShieldCheck className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-400 font-bold">Trusted by Smart Earners</span>
              </div>
            </div>
            
            <p className="text-2xl md:text-3xl font-medium text-gray-300 mb-8 leading-relaxed">
              "UPDATE with EMD is the plug 🔌. No spam, just value. Join the channel and start securing your digital bag today."
            </p>
            
            <GoldButton icon={ChevronRight} className="text-lg px-8 py-4">
              Join EMD Channel Now
            </GoldButton>
          </Reveal>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 px-6 border-t border-yellow-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500">
            © {new Date().getFullYear()} UPDATE WITH EMD. Stay Plugged In. 🔥
          </p>
        </div>
      </footer>

      {/* --- Fixed Floating Button --- */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 px-6 py-4 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold rounded-full shadow-2xl shadow-yellow-500/50 hover:scale-110 transition-transform duration-300 animate-bounce flex items-center gap-2"
      >
        <MessageCircle className="w-5 h-5" />
        Join EMD 🚀
      </a>

      {/* Animation Styles */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default App;