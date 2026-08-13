import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  MapPin, 
  ShieldCheck, 
  Award, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  MessageCircle,
  Calendar,
  Building,
  Key,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { areas } from '../data/areas';
import { services, blogs, advisors } from '../data/content';

export default function HomeView({ 
  lang, 
  t, 
  properties, 
  favorites, 
  onToggleFavorite, 
  onSelectProperty,
  onBookViewing,
  onNavigate,
  onSearch 
}) {
  const [heroTab, setHeroTab] = useState('rent'); // 'rent' | 'sale'
  const [heroLocation, setHeroLocation] = useState('all');
  const [heroType, setHeroType] = useState('all');
  const [heroBudget, setHeroBudget] = useState('any');

  const [featuredTab, setFeaturedTab] = useState('all'); // 'all' | 'rent' | 'sale' | 'new-development'

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleHeroSearch = (e) => {
    e.preventDefault();
    onSearch({
      purpose: heroTab,
      location: heroLocation,
      propertyType: heroType,
      budget: heroBudget
    });
  };

  const filteredFeaturedProperties = properties.filter(p => {
    if (featuredTab === 'all') return true;
    if (featuredTab === 'rent') return p.purpose === 'rent';
    if (featuredTab === 'sale') return p.purpose === 'sale';
    if (featuredTab === 'new-development') return p.category === 'new-development';
    return true;
  }).slice(0, 6);

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Background Image & Gradient Overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/lusail_hero.jpg" 
            alt="Lusail Marina Qatar" 
            className="w-full h-full object-cover scale-105 transform animate-pulse duration-10000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sidra-charcoal via-sidra-charcoal/70 to-sidra-charcoal/40" />
          <div className="absolute inset-0 bg-sidra-green/30 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sidra-sand text-xs font-semibold animate-fade-in shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-sidra-sand" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Headlines */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.15]">
              <span className="block drop-shadow-md">{t.hero.titleLine1}</span>
              <span className="block text-sidra-sand font-serif-luxury drop-shadow-md">
                {t.hero.titleLine2}
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed font-light">
              {t.hero.subtitle}
            </p>
          </div>

          {/* Search Box Engine */}
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-xl rounded-3xl p-4 sm:p-6 shadow-2xl border border-white/40 text-start space-y-4">
            
            {/* Rent / Buy Tabs */}
            <div className="flex items-center gap-2 border-b border-sidra-sand/30 pb-3">
              <button
                type="button"
                onClick={() => setHeroTab('rent')}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  heroTab === 'rent'
                    ? 'bg-sidra-green text-white shadow-sm'
                    : 'bg-sidra-pearl text-sidra-charcoal hover:bg-sidra-sand-light'
                }`}
              >
                {t.hero.tabRent}
              </button>
              <button
                type="button"
                onClick={() => setHeroTab('sale')}
                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  heroTab === 'sale'
                    ? 'bg-sidra-green text-white shadow-sm'
                    : 'bg-sidra-pearl text-sidra-charcoal hover:bg-sidra-sand-light'
                }`}
              >
                {t.hero.tabBuy}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('investment')}
                className="ms-auto hidden sm:flex items-center gap-1 text-xs font-semibold text-sidra-burgundy hover:underline"
              >
                <span>{lang === 'ar' ? 'فرص المشاريع الجديدة' : 'New Developments'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Filters Row */}
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
              
              {/* Location */}
              <div>
                <label className="block text-[11px] font-bold text-sidra-charcoal-muted uppercase mb-1">
                  {t.hero.location}
                </label>
                <select
                  value={heroLocation}
                  onChange={(e) => setHeroLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                >
                  <option value="all">{t.hero.allLocations}</option>
                  {areas.map(a => (
                    <option key={a.id} value={a.id}>{a.name[lang]}</option>
                  ))}
                </select>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-[11px] font-bold text-sidra-charcoal-muted uppercase mb-1">
                  {t.hero.propertyType}
                </label>
                <select
                  value={heroType}
                  onChange={(e) => setHeroType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                >
                  <option value="all">{t.hero.allTypes}</option>
                  <option value="apartment">{t.hero.apartment}</option>
                  <option value="villa">{t.hero.villa}</option>
                  <option value="townhouse">{t.hero.townhouse}</option>
                  <option value="office">{t.hero.office}</option>
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-[11px] font-bold text-sidra-charcoal-muted uppercase mb-1">
                  {t.hero.priceRange}
                </label>
                <select
                  value={heroBudget}
                  onChange={(e) => setHeroBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                >
                  <option value="any">{t.hero.anyPrice}</option>
                  {heroTab === 'rent' ? (
                    <>
                      <option value="5000-10000">5,000 - 10,000 {t.common.currency}</option>
                      <option value="10000-15000">10,000 - 15,000 {t.common.currency}</option>
                      <option value="15000+">15,000+ {t.common.currency}</option>
                    </>
                  ) : (
                    <>
                      <option value="1000000-2000000">1M - 2M {t.common.currency}</option>
                      <option value="2000000-4000000">2M - 4M {t.common.currency}</option>
                      <option value="4000000+">4M+ {t.common.currency}</option>
                    </>
                  )}
                </select>
              </div>

              {/* Search Submit Button */}
              <div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-sidra-green hover:bg-sidra-green-light text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Search className="w-4 h-4 text-sidra-sand" />
                  <span>{t.hero.searchBtn}</span>
                </button>
              </div>

            </form>

          </div>

          {/* Microcopy Trust Line */}
          <div className="text-xs text-white/80 font-medium tracking-wide">
            <span>{t.hero.microcopy}</span>
          </div>

        </div>

      </section>

      {/* 2. Featured Curated Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
              {t.featured.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-sidra-charcoal">
              {t.featured.title}
            </h2>
            <p className="text-xs sm:text-sm text-sidra-charcoal-muted max-w-xl">
              {t.featured.subtitle}
            </p>
          </div>

          {/* Tabs Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <button
              onClick={() => setFeaturedTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                featuredTab === 'all'
                  ? 'bg-sidra-green text-white shadow-sm'
                  : 'bg-white text-sidra-charcoal border border-sidra-sand/30 hover:bg-sidra-sand-light'
              }`}
            >
              {t.common.all}
            </button>
            <button
              onClick={() => setFeaturedTab('rent')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                featuredTab === 'rent'
                  ? 'bg-sidra-green text-white shadow-sm'
                  : 'bg-white text-sidra-charcoal border border-sidra-sand/30 hover:bg-sidra-sand-light'
              }`}
            >
              {t.featured.rent}
            </button>
            <button
              onClick={() => setFeaturedTab('sale')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                featuredTab === 'sale'
                  ? 'bg-sidra-green text-white shadow-sm'
                  : 'bg-white text-sidra-charcoal border border-sidra-sand/30 hover:bg-sidra-sand-light'
              }`}
            >
              {t.featured.sale}
            </button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeaturedProperties.map(property => (
            <PropertyCard
              key={property.id}
              property={property}
              lang={lang}
              t={t}
              isFavorite={favorites.includes(property.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectProperty={onSelectProperty}
              onBookViewing={onBookViewing}
            />
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate('properties')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white hover:bg-sidra-green text-sidra-green hover:text-white border-2 border-sidra-green text-xs font-bold shadow-luxury transition-all"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

      </section>

      {/* 3. Explore Qatar Prime Areas */}
      <section className="bg-sidra-pearl py-16 border-y border-sidra-sand/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
              {t.areas.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-sidra-charcoal">
              {t.areas.title}
            </h2>
            <p className="text-xs sm:text-sm text-sidra-charcoal-muted">
              {t.areas.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.slice(0, 6).map(area => (
              <div 
                key={area.id}
                onClick={() => {
                  onSearch({ location: area.id, purpose: 'rent' });
                }}
                className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-sidra-charcoal shadow-luxury hover:shadow-luxury-hover transition-all cursor-pointer"
              >
                <img 
                  src={area.image} 
                  alt={area.name[lang]} 
                  className="w-full h-full object-cover property-image-hover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sidra-charcoal via-sidra-charcoal/40 to-transparent" />
                
                <div className="absolute top-4 end-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20">
                  {area.propertiesCount} {t.areas.available}
                </div>

                <div className="absolute bottom-5 inset-x-5 text-white space-y-1.5">
                  <span className="text-xs text-sidra-sand font-medium block">
                    {area.tagline[lang]}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-sidra-sand transition-colors">
                    {area.name[lang]}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-white/80 pt-1">
                    <span>{area.avgRent}</span>
                    <span className="flex items-center gap-1 font-bold text-sidra-sand group-hover:translate-x-1 transition-transform">
                      <span>{t.areas.exploreArea}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Why SIDRA - Trust Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-sidra-sand/40 shadow-luxury space-y-10">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
              {t.whySidra.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-sidra-charcoal">
              {t.whySidra.title}
            </h2>
            <p className="text-xs sm:text-sm text-sidra-charcoal-muted">
              {t.whySidra.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-2xl bg-sidra-pearl border border-sidra-sand/30 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sidra-green text-sidra-sand flex items-center justify-center shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-sidra-green">{t.whySidra.item1Title}</h3>
              <p className="text-xs text-sidra-charcoal-muted leading-relaxed">
                {t.whySidra.item1Desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-sidra-pearl border border-sidra-sand/30 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sidra-green text-sidra-sand flex items-center justify-center shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-sidra-green">{t.whySidra.item2Title}</h3>
              <p className="text-xs text-sidra-charcoal-muted leading-relaxed">
                {t.whySidra.item2Desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-sidra-pearl border border-sidra-sand/30 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sidra-green text-sidra-sand flex items-center justify-center shadow-sm">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-sidra-green">{t.whySidra.item3Title}</h3>
              <p className="text-xs text-sidra-charcoal-muted leading-relaxed">
                {t.whySidra.item3Desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-sidra-pearl border border-sidra-sand/30 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sidra-green text-sidra-sand flex items-center justify-center shadow-sm">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-sidra-green">{t.whySidra.item4Title}</h3>
              <p className="text-xs text-sidra-charcoal-muted leading-relaxed">
                {t.whySidra.item4Desc}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. 4-Step Client Journey */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
            {t.journey.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sidra-charcoal">
            {t.journey.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="relative p-6 rounded-2xl bg-white border border-sidra-sand/40 shadow-sm space-y-2">
            <span className="text-3xl font-extrabold text-sidra-sand font-mono block">01</span>
            <h3 className="text-base font-bold text-sidra-green">{t.journey.step1Title}</h3>
            <p className="text-xs text-sidra-charcoal-muted leading-relaxed">{t.journey.step1Desc}</p>
          </div>

          <div className="relative p-6 rounded-2xl bg-white border border-sidra-sand/40 shadow-sm space-y-2">
            <span className="text-3xl font-extrabold text-sidra-sand font-mono block">02</span>
            <h3 className="text-base font-bold text-sidra-green">{t.journey.step2Title}</h3>
            <p className="text-xs text-sidra-charcoal-muted leading-relaxed">{t.journey.step2Desc}</p>
          </div>

          <div className="relative p-6 rounded-2xl bg-white border border-sidra-sand/40 shadow-sm space-y-2">
            <span className="text-3xl font-extrabold text-sidra-sand font-mono block">03</span>
            <h3 className="text-base font-bold text-sidra-green">{t.journey.step3Title}</h3>
            <p className="text-xs text-sidra-charcoal-muted leading-relaxed">{t.journey.step3Desc}</p>
          </div>

          <div className="relative p-6 rounded-2xl bg-white border border-sidra-sand/40 shadow-sm space-y-2">
            <span className="text-3xl font-extrabold text-sidra-sand font-mono block">04</span>
            <h3 className="text-base font-bold text-sidra-green">{t.journey.step4Title}</h3>
            <p className="text-xs text-sidra-charcoal-muted leading-relaxed">{t.journey.step4Desc}</p>
          </div>
        </div>
      </section>

      {/* 6. Investment Spotlight (SID-N-4005) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-sidra-green-dark text-white overflow-hidden shadow-2xl border border-sidra-sand/30 grid grid-cols-1 lg:grid-cols-12">
          
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto">
            <img 
              src="/assets/lusail_interior.jpg" 
              alt="Investment project" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-sidra-green-dark via-transparent to-transparent" />
            <div className="absolute top-5 start-5 px-3 py-1 rounded-full bg-sidra-burgundy text-white text-xs font-bold flex items-center gap-1.5 shadow-md">
              <Flame className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'فرصة استثمارية حصرية' : 'Exclusive Investment Spotlight'}</span>
            </div>
          </div>

          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-mono text-sidra-sand font-bold">SID-N-4005 • LUSAIL</span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {lang === 'ar' 
                  ? 'مشروع ريزيدنس لوسيل الذكي - خطة سداد 6 سنوات'
                  : 'Lusail Smart Residences - 6-Year Developer Payment Plan'}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                {lang === 'ar'
                  ? 'برج سكني ذكي يجمع بين الاستدامة والرفاهية في الواجهة البحرية بلوسيل، بعائد متوقع 8.5% وتأهيل كامل للإقامة العقارية للمستثمرين الدوليين.'
                  : 'An intelligent residential tower blending sustainability and luxury on Lusail waterfront, offering projected 8.5% yields and residency eligibility for foreign buyers.'}
              </p>

              <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/10 text-center">
                <div>
                  <span className="text-[11px] text-sidra-sand block">{lang === 'ar' ? 'الدفعة الأولى' : 'Down Payment'}</span>
                  <span className="text-base font-bold text-white">10%</span>
                </div>
                <div className="border-x border-white/10">
                  <span className="text-[11px] text-sidra-sand block">{lang === 'ar' ? 'الأسعار تبدأ من' : 'Starting From'}</span>
                  <span className="text-base font-bold text-white">1.28M {t.common.currency}</span>
                </div>
                <div>
                  <span className="text-[11px] text-sidra-sand block">{lang === 'ar' ? 'التسليم' : 'Handover'}</span>
                  <span className="text-base font-bold text-white">Q4 2028</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('investment')}
                className="py-3 px-6 rounded-xl bg-sidra-sand hover:bg-white text-sidra-green-dark text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>{lang === 'ar' ? 'احسب العائد بالآلة الحاسبة' : 'Open ROI Calculator'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/97455128840?text=مرحباً،%20أود%20طلب%20ملف%20مشروع%20ريزيدنس%20لوسيل%20(SID-N-4005)"
                target="_blank"
                rel="noreferrer"
                className="py-3 px-6 rounded-xl border border-white/30 hover:bg-white/10 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'ar' ? 'اطلب ملف المشروع' : 'Request Project Brochure'}</span>
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* 7. Owner CTA Banner ("أدرج عقارك") */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-sidra-pearl p-8 sm:p-12 border border-sidra-sand shadow-luxury space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
                {t.ownerCta.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-sidra-charcoal">
                {t.ownerCta.title}
              </h2>
              <p className="text-xs sm:text-sm text-sidra-charcoal-muted leading-relaxed">
                {t.ownerCta.subtitle}
              </p>
            </div>

            <button
              onClick={() => onNavigate('list-property')}
              className="py-3.5 px-6 rounded-2xl bg-sidra-green hover:bg-sidra-green-light text-white text-xs font-bold shadow-md transition-all shrink-0 flex items-center justify-center gap-2"
            >
              <span>{t.ownerCta.btn}</span>
              <ArrowIcon className="w-4 h-4 text-sidra-sand" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-sidra-sand/30 text-xs font-semibold text-sidra-charcoal">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sidra-green shrink-0" />
              <span>{t.ownerCta.feature1}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sidra-green shrink-0" />
              <span>{t.ownerCta.feature2}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sidra-green shrink-0" />
              <span>{t.ownerCta.feature3}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sidra-green shrink-0" />
              <span>{t.ownerCta.feature4}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Housing Insights & Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
              {lang === 'ar' ? 'المعرفة العقارية' : 'Property Insights'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-sidra-charcoal">
              {lang === 'ar' ? 'أدلة السكن والاستثمار في قطر' : 'Qatar Real Estate & Living Guides'}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map(blog => (
            <div 
              key={blog.id}
              className="group bg-white rounded-3xl overflow-hidden border border-sidra-sand/30 shadow-luxury hover:shadow-luxury-hover transition-all flex flex-col justify-between"
            >
              <div className="aspect-[16/10] overflow-hidden bg-sidra-charcoal/10 relative">
                <img 
                  src={blog.image} 
                  alt={blog.title[lang]} 
                  className="w-full h-full object-cover property-image-hover"
                />
                <span className="absolute top-3 start-3 px-3 py-1 rounded-lg bg-sidra-charcoal/70 backdrop-blur-md text-white text-[11px] font-semibold">
                  {blog.category[lang]}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-sidra-charcoal-muted">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime[lang]}</span>
                  </div>
                  <h3 className="text-base font-bold text-sidra-charcoal group-hover:text-sidra-green transition-colors leading-snug">
                    {blog.title[lang]}
                  </h3>
                  <p className="text-xs text-sidra-charcoal-muted leading-relaxed line-clamp-2">
                    {blog.excerpt[lang]}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-sidra-green group-hover:translate-x-1 transition-transform">
                  <span>{lang === 'ar' ? 'اقرأ الدليل الكامل' : 'Read Guide'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Final High-Conversion CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-sidra-green via-sidra-green to-sidra-green-dark text-white p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {lang === 'ar' ? 'لا تريد تصفح عشرات الخيارات؟' : 'Tired of scrolling through hundreds of listings?'}
            </h2>
            <p className="text-sm text-white/80 leading-relaxed font-light">
              {lang === 'ar'
                ? 'أخبرنا بمواصفاتك وميزانيتك، وسيقوم مستشار سِدرة بتجهيز قائمة مختصرة موثقة ومطابقة تماماً لطلبك.'
                : 'Tell us your preferences and budget, and a dedicated SIDRA advisor will prepare a verified shortlist matching your exact criteria.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={() => onNavigate('list-property')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-sidra-sand hover:bg-white text-sidra-green-dark text-xs font-bold shadow-lg transition-all"
              >
                {lang === 'ar' ? 'ابدأ طلبك الآن' : 'Start Your Request'}
              </button>

              <a
                href="https://wa.me/97455128840?text=مرحباً%20سِدرة%20للعقارات،%20أريد%20قائمة%20مختصرة%20لعقارات%20تناسب%20طلبي"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'ar' ? 'تواصل فوري عبر WhatsApp' : 'Direct WhatsApp'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
