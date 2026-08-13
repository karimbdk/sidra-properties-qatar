import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Heart, 
  Globe, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ShieldCheck, 
  SlidersHorizontal,
  LayoutDashboard
} from 'lucide-react';

export default function Navbar({ 
  lang, 
  setLang, 
  t, 
  currentView, 
  setCurrentView, 
  favoritesCount, 
  onOpenFavorites, 
  onOpenConsultation 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'properties', label: t.nav.properties },
    { id: 'areas', label: t.nav.areas },
    { id: 'investment', label: t.nav.investment },
    { id: 'services', label: t.nav.services },
    { id: 'list-property', label: t.nav.listProperty },
    { id: 'about', label: t.nav.about },
  ];

  const toggleLanguage = () => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  const handleNavClick = (viewId) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-sidra-pearl/95 backdrop-blur-md shadow-luxury py-3 border-b border-sidra-sand/30' 
            : 'bg-gradient-to-b from-sidra-charcoal/70 via-sidra-charcoal/30 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-start group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-sidra-green flex items-center justify-center border border-sidra-sand shadow-sm group-hover:scale-105 transition-transform">
              {/* Sidra stylized Leaf / Arch icon */}
              <svg className="w-6 h-6 text-sidra-sand" viewBox="0 0 100 100" fill="none">
                <path d="M50 15 C68 15 85 32 85 52 C85 75 68 85 50 85 C32 85 15 75 15 52 C15 32 32 15 50 15 Z" stroke="currentColor" strokeWidth="6"/>
                <path d="M50 15 L50 85" stroke="currentColor" strokeWidth="4" strokeDasharray="6 6"/>
                <circle cx="50" cy="50" r="10" fill="#7A263A"/>
              </svg>
            </div>
            <div>
              <span className={`block font-bold text-xl tracking-tight ${isScrolled ? 'text-sidra-green' : 'text-white'}`}>
                {lang === 'ar' ? 'سِـدْرة' : 'SIDRA'}
              </span>
              <span className={`block text-[11px] font-medium tracking-wider uppercase ${isScrolled ? 'text-sidra-charcoal-muted' : 'text-sidra-sand'}`}>
                {lang === 'ar' ? 'للعقارات في قطر' : 'PROPERTIES QATAR'}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-medium transition-colors hover:text-sidra-sand relative py-1 ${
                  currentView === link.id
                    ? isScrolled 
                      ? 'text-sidra-green font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-sidra-green' 
                      : 'text-sidra-sand font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-sidra-sand'
                    : isScrolled ? 'text-sidra-charcoal' : 'text-white/90'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-3">
            
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                isScrolled 
                  ? 'border-sidra-green/20 text-sidra-green hover:bg-sidra-green hover:text-white' 
                  : 'border-white/30 text-white hover:bg-white/20'
              }`}
              title={lang === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* Saved Favorites */}
            <button
              onClick={onOpenFavorites}
              className={`relative p-2 rounded-full border transition-all ${
                isScrolled 
                  ? 'border-sidra-green/20 text-sidra-green hover:bg-sidra-green/10' 
                  : 'border-white/30 text-white hover:bg-white/20'
              }`}
              title={t.nav.saved}
            >
              <Heart className="w-4 h-4" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-sidra-burgundy text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Admin Portal Demo Shortcut */}
            <button
              onClick={() => handleNavClick('admin')}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                currentView === 'admin'
                  ? 'bg-sidra-burgundy text-white border-sidra-burgundy'
                  : isScrolled 
                    ? 'border-sidra-sand text-sidra-charcoal hover:bg-sidra-sand-light' 
                    : 'border-white/20 text-white/80 hover:bg-white/10'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>{t.nav.admin}</span>
            </button>

            {/* Talk to Advisor CTA Button */}
            <button
              onClick={onOpenConsultation}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-sidra-green text-white hover:bg-sidra-green-light border border-sidra-sand/40 shadow-sm transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-sidra-sand" />
              <span>{t.nav.talkToAdvisor}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg border ${
                isScrolled ? 'border-sidra-green/20 text-sidra-green' : 'border-white/30 text-white'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div 
            className="fixed inset-0 bg-sidra-charcoal/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-4/5 max-w-sm bg-sidra-pearl h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto border-s border-sidra-sand">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-sidra-sand/30">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-sidra-green flex items-center justify-center text-sidra-sand">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-lg text-sidra-green">{t.brand.name}</span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-sidra-sand-light text-sidra-charcoal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`text-start px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      currentView === link.id
                        ? 'bg-sidra-green text-white font-semibold shadow-sm'
                        : 'text-sidra-charcoal hover:bg-sidra-sand-light'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}

                <button
                  onClick={() => handleNavClick('admin')}
                  className={`text-start px-4 py-3 rounded-xl text-base font-medium transition-all flex items-center gap-2 ${
                    currentView === 'admin'
                      ? 'bg-sidra-burgundy text-white font-semibold'
                      : 'text-sidra-charcoal hover:bg-sidra-sand-light'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-sidra-burgundy" />
                  <span>{t.nav.admin}</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-sidra-sand/30 space-y-3">
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 rounded-xl font-bold bg-sidra-green text-white flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-sidra-sand" />
                <span>{t.nav.talkToAdvisor}</span>
              </button>
              <a
                href="tel:+97444002188"
                className="w-full py-2.5 rounded-xl font-semibold border border-sidra-green/30 text-sidra-green flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>+974 4400 2188</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Action Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-sidra-pearl/95 backdrop-blur-md border-t border-sidra-sand/40 py-2.5 px-4 flex items-center justify-around shadow-2xl">
        <a 
          href="https://wa.me/97455128840?text=مرحباً%20سِدرة%20للعقارات،%20أود%20الاستفسار%20عن%20العقارات%20المتاحة"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 text-emerald-700 hover:text-emerald-800"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold">WhatsApp</span>
        </a>

        <button 
          onClick={() => handleNavClick('properties')}
          className="flex flex-col items-center gap-1 text-sidra-green"
        >
          <div className="w-9 h-9 rounded-full bg-sidra-green-subtle flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5 text-sidra-green" />
          </div>
          <span className="text-[11px] font-bold">{t.nav.properties}</span>
        </button>

        <a 
          href="tel:+97444002188"
          className="flex flex-col items-center gap-1 text-sidra-charcoal"
        >
          <div className="w-9 h-9 rounded-full bg-sidra-sand-light flex items-center justify-center">
            <Phone className="w-5 h-5 text-sidra-charcoal" />
          </div>
          <span className="text-[11px] font-bold">{lang === 'ar' ? 'اتصال' : 'Call'}</span>
        </a>

        <button 
          onClick={onOpenFavorites}
          className="flex flex-col items-center gap-1 text-sidra-burgundy relative"
        >
          <div className="w-9 h-9 rounded-full bg-sidra-sand-light flex items-center justify-center">
            <Heart className="w-5 h-5 text-sidra-burgundy" />
          </div>
          <span className="text-[11px] font-bold">{t.nav.saved}</span>
          {favoritesCount > 0 && (
            <span className="absolute top-0 right-3 w-4 h-4 bg-sidra-burgundy text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {favoritesCount}
            </span>
          )}
        </button>
      </div>
    </>
  );
}
