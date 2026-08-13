import React, { useState } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  LayoutGrid, 
  List, 
  RotateCcw, 
  MapPin, 
  Sparkles,
  ArrowUpDown,
  Building2
} from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import FilterDrawer from '../components/FilterDrawer';
import { areas } from '../data/areas';

export default function PropertiesView({ 
  lang, 
  t, 
  properties, 
  favorites, 
  onToggleFavorite, 
  onSelectProperty,
  onBookViewing,
  initialFilters 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'price_low' | 'price_high' | 'area_high'

  const [filters, setFilters] = useState(initialFilters || {
    purpose: 'all',
    location: 'all',
    propertyType: 'all',
    bedrooms: 'all',
    furnishing: 'all',
  });

  const resetFilters = () => {
    setFilters({
      purpose: 'all',
      location: 'all',
      propertyType: 'all',
      bedrooms: 'all',
      furnishing: 'all',
    });
    setSearchTerm('');
  };

  // Filter Logic:
  const filteredProperties = properties.filter(property => {
    // Search Term
    if (searchTerm) {
      const title = property.title[lang].toLowerCase();
      const loc = property.locationName[lang].toLowerCase();
      const id = property.id.toLowerCase();
      const s = searchTerm.toLowerCase();
      if (!title.includes(s) && !loc.includes(s) && !id.includes(s)) {
        return false;
      }
    }

    // Purpose
    if (filters.purpose !== 'all' && property.purpose !== filters.purpose) {
      return false;
    }

    // Location
    if (filters.location !== 'all' && property.location !== filters.location) {
      return false;
    }

    // Property Type
    if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) {
      return false;
    }

    // Bedrooms
    if (filters.bedrooms !== 'all') {
      const b = Number(filters.bedrooms);
      if (b === 5 && property.bedrooms < 5) return false;
      if (b < 5 && property.bedrooms !== b) return false;
    }

    // Furnishing
    if (filters.furnishing !== 'all' && property.furnishing !== filters.furnishing) {
      return false;
    }

    return true;
  });

  // Sort Logic:
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    if (sortBy === 'area_high') return b.areaSqm - a.areaSqm;
    return 0; // default newest
  });

  const activeFiltersCount = Object.entries(filters).filter(([k, v]) => v !== 'all').length;

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Top Banner & Title */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-sidra-sand-dark uppercase tracking-wider">
          <Building2 className="w-4 h-4" />
          <span>{lang === 'ar' ? 'دليل العقارات المنتقاة' : 'Curated Properties Catalog'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-sidra-charcoal">
          {filters.purpose === 'rent'
            ? (lang === 'ar' ? 'عقارات للإيجار في قطر' : 'Properties for Rent in Qatar')
            : filters.purpose === 'sale'
              ? (lang === 'ar' ? 'عقارات للبيع والتملك الحر في قطر' : 'Properties for Sale & Freehold in Qatar')
              : (lang === 'ar' ? 'استكشف كافة العقارات المتاحة' : 'Explore All Available Properties')}
        </h1>
        <p className="text-xs sm:text-sm text-sidra-charcoal-muted max-w-2xl">
          {lang === 'ar'
            ? 'جميع العقارات المعروضة تم فحصها والتحقق من تفاصيلها وأسعارها وتوفرها الفعلي.'
            : 'All properties listed are thoroughly reviewed for authentic specs, transparent pricing, and real-time availability.'}
        </p>
      </div>

      {/* Filter & Search Control Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-sidra-sand/40 shadow-luxury space-y-4">
        
        <div className="flex flex-col md:flex-row items-center gap-3">
          
          {/* Live Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-sidra-charcoal-muted absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={lang === 'ar' ? 'ابحث باسم المنطقة، المشروع، كود العقار (مثال: SID-R-1024)...' : 'Search by area, project, or property ref (e.g. SID-R-1024)...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
            />
          </div>

          {/* Action Buttons & Sort Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-between">
            
            {/* Filter Drawer Toggle */}
            <button
              onClick={() => setFilterDrawerOpen(true)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                activeFiltersCount > 0
                  ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                  : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/40 hover:bg-sidra-sand-light'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{lang === 'ar' ? 'الفلاتر المتقدمة' : 'Filters'}</span>
              {activeFiltersCount > 0 && (
                <span className="w-4 h-4 bg-sidra-sand text-sidra-charcoal rounded-full text-[10px] font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-sidra-pearl border border-sidra-sand/40 rounded-xl px-3 py-2 text-xs font-semibold text-sidra-charcoal">
              <ArrowUpDown className="w-3.5 h-3.5 text-sidra-charcoal-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none text-xs text-sidra-charcoal font-semibold cursor-pointer"
              >
                <option value="newest">{lang === 'ar' ? 'الأحدث' : 'Newest'}</option>
                <option value="price_low">{lang === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                <option value="price_high">{lang === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                <option value="area_high">{lang === 'ar' ? 'المساحة الأكبر' : 'Largest Area'}</option>
              </select>
            </div>

            {/* View Mode Toggle (Grid/List) */}
            <div className="hidden sm:flex items-center gap-1 bg-sidra-pearl p-1 rounded-xl border border-sidra-sand/40">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white text-sidra-green shadow-sm' : 'text-sidra-charcoal-muted hover:text-sidra-charcoal'
                }`}
                title="Grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white text-sidra-green shadow-sm' : 'text-sidra-charcoal-muted hover:text-sidra-charcoal'
                }`}
                title="List"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Active Filter Chips & Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sidra-sand/20 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-sidra-charcoal">
              {lang === 'ar' ? `النتائج (${sortedProperties.length})` : `Results (${sortedProperties.length})`}
            </span>

            {/* Quick Purpose Filter Chips */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setFilters(prev => ({ ...prev, purpose: 'all' }))}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                  filters.purpose === 'all' ? 'bg-sidra-green text-white' : 'bg-sidra-sand-light text-sidra-charcoal'
                }`}
              >
                {t.common.all}
              </button>
              <button
                onClick={() => setFilters(prev => ({ ...prev, purpose: 'rent' }))}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                  filters.purpose === 'rent' ? 'bg-sidra-green text-white' : 'bg-sidra-sand-light text-sidra-charcoal'
                }`}
              >
                {t.featured.rent}
              </button>
              <button
                onClick={() => setFilters(prev => ({ ...prev, purpose: 'sale' }))}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                  filters.purpose === 'sale' ? 'bg-sidra-green text-white' : 'bg-sidra-sand-light text-sidra-charcoal'
                }`}
              >
                {t.featured.sale}
              </button>
            </div>
          </div>

          {(activeFiltersCount > 0 || searchTerm) && (
            <button
              onClick={resetFilters}
              className="text-xs text-sidra-burgundy font-semibold hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t.common.clearFilters}</span>
            </button>
          )}
        </div>

      </div>

      {/* Properties Display */}
      {sortedProperties.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-sidra-sand/40 p-8 space-y-4 shadow-luxury">
          <div className="w-16 h-16 rounded-full bg-sidra-sand-light text-sidra-sand-dark flex items-center justify-center mx-auto">
            <Building2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-sidra-charcoal">{t.common.noResults}</h3>
          <p className="text-xs text-sidra-charcoal-muted max-w-sm mx-auto">
            {lang === 'ar'
              ? 'جرّب توسيع نطاق البحث أو مسح بعض الفلاتر لعرض خيارات أكثر.'
              : 'Try broadening your search criteria or clearing filters to see more listings.'}
          </p>
          <button
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-xl bg-sidra-green text-white text-xs font-bold hover:bg-sidra-green-light transition-all"
          >
            {t.common.clearFilters}
          </button>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {sortedProperties.map(property => (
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
      )}

      {/* Filter Drawer */}
      <FilterDrawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        lang={lang}
        t={t}
        filters={filters}
        setFilters={setFilters}
        onReset={resetFilters}
        totalResultsCount={sortedProperties.length}
      />

    </div>
  );
}
