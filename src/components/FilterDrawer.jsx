import React from 'react';
import { X, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';
import { areas } from '../data/areas';

export default function FilterDrawer({ 
  isOpen, 
  onClose, 
  lang, 
  t, 
  filters, 
  setFilters, 
  onReset,
  totalResultsCount 
}) {
  if (!isOpen) return null;

  const propertyTypes = [
    { id: 'all', label: { ar: 'الكل', en: 'All' } },
    { id: 'apartment', label: { ar: 'شقة', en: 'Apartment' } },
    { id: 'villa', label: { ar: 'فيلا', en: 'Villa' } },
    { id: 'townhouse', label: { ar: 'تاون هاوس', en: 'Townhouse' } },
    { id: 'office', label: { ar: 'مكتب تجاري', en: 'Office' } }
  ];

  const bedroomOptions = [
    { id: 'all', label: { ar: 'الكل', en: 'All' } },
    { id: '0', label: { ar: 'استوديو', en: 'Studio' } },
    { id: '1', label: '1' },
    { id: '2', label: '2' },
    { id: '3', label: '3' },
    { id: '4', label: '4' },
    { id: '5', label: '5+' }
  ];

  const furnishingOptions = [
    { id: 'all', label: { ar: 'الكل', en: 'All' } },
    { id: 'furnished', label: { ar: 'مفروش', en: 'Furnished' } },
    { id: 'semi_furnished', label: { ar: 'شبه مفروش', en: 'Semi-Furnished' } },
    { id: 'unfurnished', label: { ar: 'غير مفروش', en: 'Unfurnished' } }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end animate-fade-in">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-sidra-charcoal/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between overflow-y-auto border-s border-sidra-sand/40">
        
        {/* Header */}
        <div className="p-5 border-b border-sidra-sand/30 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-sidra-green" />
            <h3 className="font-bold text-lg text-sidra-charcoal">
              {lang === 'ar' ? 'فلاتر البحث الدقيقة' : 'Refine Search Filters'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-sidra-sand-light hover:bg-sidra-charcoal hover:text-white text-sidra-charcoal transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filters Content */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Purpose (Rent / Buy) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-sidra-charcoal uppercase tracking-wider block">
              {lang === 'ar' ? 'الغرض' : 'Purpose'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFilters(prev => ({ ...prev, purpose: 'rent' }))}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                  filters.purpose === 'rent'
                    ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                    : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                }`}
              >
                {t.featured.rent}
              </button>
              <button
                type="button"
                onClick={() => setFilters(prev => ({ ...prev, purpose: 'sale' }))}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                  filters.purpose === 'sale'
                    ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                    : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                }`}
              >
                {t.featured.sale}
              </button>
            </div>
          </div>

          {/* Location Area */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-sidra-charcoal uppercase tracking-wider block">
              {t.hero.location}
            </label>
            <select
              value={filters.location}
              onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
              className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
            >
              <option value="all">{t.hero.allLocations}</option>
              {areas.map(area => (
                <option key={area.id} value={area.id}>
                  {area.name[lang]}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-sidra-charcoal uppercase tracking-wider block">
              {t.hero.propertyType}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {propertyTypes.map(type => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFilters(prev => ({ ...prev, propertyType: type.id }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    filters.propertyType === type.id
                      ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                      : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                  }`}
                >
                  {type.label[lang] || type.label.ar}
                </button>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-sidra-charcoal uppercase tracking-wider block">
              {t.propertyDetail.beds}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {bedroomOptions.map(bed => (
                <button
                  key={bed.id}
                  type="button"
                  onClick={() => setFilters(prev => ({ ...prev, bedrooms: bed.id }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    filters.bedrooms === bed.id
                      ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                      : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                  }`}
                >
                  {typeof bed.label === 'object' ? bed.label[lang] : bed.label}
                </button>
              ))}
            </div>
          </div>

          {/* Furnishing */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-sidra-charcoal uppercase tracking-wider block">
              {t.propertyDetail.furnishing}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {furnishingOptions.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilters(prev => ({ ...prev, furnishing: opt.id }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    filters.furnishing === opt.id
                      ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                      : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                  }`}
                >
                  {opt.label[lang]}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Actions */}
        <div className="p-5 border-t border-sidra-sand/30 bg-sidra-pearl flex items-center gap-3 sticky bottom-0">
          <button
            type="button"
            onClick={onReset}
            className="py-3 px-4 rounded-xl border border-sidra-sand/40 text-sidra-charcoal text-xs font-bold hover:bg-white transition-all flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.common.clearFilters}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl bg-sidra-green hover:bg-sidra-green-light text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4 text-sidra-sand" />
            <span>
              {lang === 'ar' ? `عرض (${totalResultsCount}) نتيجة` : `Show (${totalResultsCount}) Results`}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
}
