import React from 'react';
import { 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  Heart, 
  ArrowRight, 
  ArrowLeft,
  Sparkles,
  MessageCircle,
  Eye
} from 'lucide-react';

export default function PropertyCard({ 
  property, 
  lang, 
  t, 
  isFavorite, 
  onToggleFavorite, 
  onSelectProperty,
  onBookViewing 
}) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-QA' : 'en-US').format(price);
  };

  const isRent = property.purpose === 'rent';

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-sidra-sand/30 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex flex-col justify-between">
      
      {/* Media & Badges Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-sidra-charcoal/10 cursor-pointer" onClick={() => onSelectProperty(property)}>
        <img 
          src={property.coverImage} 
          alt={property.title[lang]} 
          className="w-full h-full object-cover property-image-hover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sidra-charcoal/80 via-transparent to-black/20" />
        
        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider text-white shadow-sm ${
              isRent ? 'bg-sidra-green' : 'bg-sidra-burgundy'
            }`}>
              {isRent ? t.featured.rent : t.featured.sale}
            </span>

            {property.exclusive && (
              <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-sidra-sand text-sidra-charcoal shadow-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-sidra-burgundy" />
                <span>{lang === 'ar' ? 'حصري' : 'Exclusive'}</span>
              </span>
            )}

            {property.newListing && (
              <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/90 text-sidra-charcoal backdrop-blur-sm shadow-sm">
                {lang === 'ar' ? 'جديد' : 'New'}
              </span>
            )}
          </div>

          {/* Favorite Toggle Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(property.id);
            }}
            className={`p-2 rounded-full pointer-events-auto backdrop-blur-md transition-all ${
              isFavorite 
                ? 'bg-sidra-burgundy text-white shadow-md' 
                : 'bg-white/80 text-sidra-charcoal hover:bg-white hover:text-sidra-burgundy'
            }`}
            title={isFavorite ? (lang === 'ar' ? 'إزالة من المفضلة' : 'Remove from saved') : (lang === 'ar' ? 'حفظ في المفضلة' : 'Save property')}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Overlay Info (Price & Ref) */}
        <div className="absolute bottom-3 inset-x-3 flex items-end justify-between text-white">
          <div>
            <span className="text-xs text-sidra-sand font-mono block opacity-90">{property.id}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
                {formatPrice(property.price)}
              </span>
              <span className="text-xs text-sidra-sand font-medium">
                {t.common.currency} {isRent ? `/${t.propertyDetail.month}` : ''}
              </span>
            </div>
          </div>
          
          <span className="text-[11px] px-2 py-0.5 rounded bg-black/40 backdrop-blur-sm text-white/90 border border-white/10">
            {property.furnishing === 'furnished' 
              ? (lang === 'ar' ? 'مفروش' : 'Furnished')
              : property.furnishing === 'semi_furnished'
                ? (lang === 'ar' ? 'شبه مفروش' : 'Semi-Furnished')
                : (lang === 'ar' ? 'غير مفروش' : 'Unfurnished')}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-sidra-charcoal-muted mb-1">
            <MapPin className="w-3.5 h-3.5 text-sidra-green shrink-0" />
            <span className="truncate">{property.locationName[lang]}</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelectProperty(property)}
            className="text-base font-bold text-sidra-charcoal hover:text-sidra-green transition-colors cursor-pointer line-clamp-1"
          >
            {property.title[lang]}
          </h3>
        </div>

        {/* Specs Icons Grid */}
        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-sidra-pearl border border-sidra-sand/20 text-xs text-sidra-charcoal font-medium">
          <div className="flex items-center gap-1.5 justify-center">
            <Bed className="w-4 h-4 text-sidra-green shrink-0" />
            <span>{property.bedrooms > 0 ? `${property.bedrooms} ${lang === 'ar' ? 'غرف' : 'Beds'}` : (lang === 'ar' ? 'استوديو/مكتب' : 'Studio/Office')}</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center border-x border-sidra-sand/30">
            <Bath className="w-4 h-4 text-sidra-green shrink-0" />
            <span>{property.bathrooms} {lang === 'ar' ? 'حمام' : 'Baths'}</span>
          </div>
          <div className="flex items-center gap-1.5 justify-center">
            <Maximize2 className="w-3.5 h-3.5 text-sidra-green shrink-0" />
            <span>{property.areaSqm} {t.common.sqm}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => onSelectProperty(property)}
            className="flex-1 py-2 px-3 rounded-xl bg-sidra-green-subtle hover:bg-sidra-green text-sidra-green hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t.common.viewDetails}</span>
          </button>

          <a
            href={`https://wa.me/97455128840?text=${encodeURIComponent(
              lang === 'ar' 
                ? `مرحباً سِدرة للعقارات، أود الاستفسار عن العقار رقم (${property.id}) في ${property.locationName.ar}. هل ما زال متاحاً؟`
                : `Hello SIDRA Properties, I would like to inquire about property reference (${property.id}) in ${property.locationName.en}. Is it still available?`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 transition-colors"
            title="WhatsApp Inquiry"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>

      </div>

    </div>
  );
}
