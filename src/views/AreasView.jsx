import React, { useState } from 'react';
import { 
  MapPin, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Building2, 
  Compass, 
  CheckCircle2, 
  ChevronRight,
  Search
} from 'lucide-react';
import { areas } from '../data/areas';

export default function AreasView({ lang, t, onSearchArea }) {
  const [selectedArea, setSelectedArea] = useState(areas[0]);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
          {t.areas.badge}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sidra-charcoal">
          {t.areas.title}
        </h1>
        <p className="text-sm text-sidra-charcoal-muted leading-relaxed">
          {t.areas.subtitle}
        </p>
      </div>

      {/* Interactive Areas Selector Pills */}
      <div className="flex items-center justify-center gap-2 flex-wrap pb-2">
        {areas.map(area => (
          <button
            key={area.id}
            onClick={() => setSelectedArea(area)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              selectedArea.id === area.id
                ? 'bg-sidra-green text-white shadow-md scale-105'
                : 'bg-white text-sidra-charcoal border border-sidra-sand/40 hover:bg-sidra-sand-light'
            }`}
          >
            <MapPin className={`w-3.5 h-3.5 ${selectedArea.id === area.id ? 'text-sidra-sand' : 'text-sidra-green'}`} />
            <span>{area.name[lang]}</span>
          </button>
        ))}
      </div>

      {/* Active Area Detailed Spotlight Banner */}
      <div className="bg-white rounded-3xl overflow-hidden border border-sidra-sand/40 shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Visual Gallery Column */}
        <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[500px]">
          <img 
            src={selectedArea.image} 
            alt={selectedArea.name[lang]} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sidra-charcoal via-sidra-charcoal/30 to-transparent" />
          
          <div className="absolute bottom-6 inset-x-6 text-white space-y-1">
            <span className="text-xs text-sidra-sand font-semibold uppercase tracking-wider block">
              {lang === 'ar' ? 'نمط المعيشة والأجواء' : 'Lifestyle & Atmosphere'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold">{selectedArea.name[lang]}</h3>
            <p className="text-xs text-white/80">{selectedArea.lifestyle[lang]}</p>
          </div>
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs text-sidra-sand-dark font-bold uppercase tracking-wider block">
                {selectedArea.tagline[lang]}
              </span>
              <h2 className="text-2xl font-bold text-sidra-green">
                {selectedArea.name[lang]}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-sidra-charcoal leading-relaxed">
              {selectedArea.description[lang]}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 py-3 border-y border-sidra-sand/30">
              <div className="p-3 rounded-xl bg-sidra-pearl border border-sidra-sand/20">
                <span className="text-[10px] text-sidra-charcoal-muted block font-semibold">
                  {lang === 'ar' ? 'متوسط الإيجار الشهري' : 'Avg. Monthly Rent'}
                </span>
                <span className="text-xs font-bold text-sidra-green">{selectedArea.avgRent}</span>
              </div>

              <div className="p-3 rounded-xl bg-sidra-pearl border border-sidra-sand/20">
                <span className="text-[10px] text-sidra-charcoal-muted block font-semibold">
                  {lang === 'ar' ? 'عقارات معتمدة متاحة' : 'Verified Available'}
                </span>
                <span className="text-xs font-bold text-sidra-green">{selectedArea.propertiesCount} {t.areas.available}</span>
              </div>
            </div>

            {/* Sub-Districts Chips */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-sidra-charcoal block">
                {lang === 'ar' ? 'أبرز الأحياء والمناطق الفرعية:' : 'Key Sub-Districts:'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedArea.subDistricts[lang].map((sub, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-sidra-sand-light text-sidra-charcoal text-[11px] font-semibold border border-sidra-sand/30">
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => onSearchArea(selectedArea.id)}
            className="w-full py-3.5 px-6 rounded-2xl bg-sidra-green hover:bg-sidra-green-light text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>{lang === 'ar' ? `استكشف عقارات ${selectedArea.name.ar}` : `Explore Properties in ${selectedArea.name.en}`}</span>
            <ArrowIcon className="w-4 h-4 text-sidra-sand" />
          </button>

        </div>

      </div>

      {/* Grid of All Areas Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
        {areas.map(area => (
          <div 
            key={area.id}
            onClick={() => onSearchArea(area.id)}
            className="group bg-white rounded-3xl overflow-hidden border border-sidra-sand/30 shadow-luxury hover:shadow-luxury-hover transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-sidra-charcoal/10">
              <img 
                src={area.image} 
                alt={area.name[lang]} 
                className="w-full h-full object-cover property-image-hover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sidra-charcoal/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 inset-x-3 text-white">
                <span className="text-[11px] text-sidra-sand font-medium block">{area.tagline[lang]}</span>
                <h4 className="text-lg font-bold text-white group-hover:text-sidra-sand transition-colors">
                  {area.name[lang]}
                </h4>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <p className="text-xs text-sidra-charcoal-muted line-clamp-2 leading-relaxed">
                {area.description[lang]}
              </p>

              <div className="flex items-center justify-between text-xs font-bold text-sidra-green pt-2 border-t border-sidra-sand/20">
                <span>{area.propertiesCount} {t.areas.available}</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>{t.areas.exploreArea}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
