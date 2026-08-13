import React from 'react';
import { X, Heart, Trash2, ArrowRight, ArrowLeft, MessageCircle, Building2 } from 'lucide-react';

export default function FavoritesDrawer({ 
  isOpen, 
  onClose, 
  lang, 
  t, 
  favoriteProperties, 
  onRemoveFavorite,
  onClearFavorites,
  onSelectProperty 
}) {
  if (!isOpen) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-QA' : 'en-US').format(price);
  };

  const handleInquireAll = () => {
    const refs = favoriteProperties.map(p => p.id).join(', ');
    const msg = encodeURIComponent(
      lang === 'ar'
        ? `مرحباً سِدرة للعقارات، أود الاستفسار عن العقارات المفضلة التالية: (${refs}). هل هي متاحة للمعاينة؟`
        : `Hello SIDRA Properties, I would like to inquire about my saved properties: (${refs}). Are they available for a viewing?`
    );
    window.open(`https://wa.me/97455128840?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end animate-fade-in">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-sidra-charcoal/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between overflow-y-auto border-s border-sidra-sand/40">
        
        {/* Header */}
        <div className="p-5 border-b border-sidra-sand/30 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-sidra-burgundy fill-sidra-burgundy" />
            <h3 className="font-bold text-lg text-sidra-charcoal">
              {t.nav.saved} ({favoriteProperties.length})
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-sidra-sand-light hover:bg-sidra-charcoal hover:text-white text-sidra-charcoal transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of Saved Properties */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {favoriteProperties.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-14 h-14 rounded-full bg-sidra-sand-light text-sidra-sand-dark flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-sidra-charcoal">
                {lang === 'ar' ? 'لم تقم بحفظ أي عقارات بعد' : 'No Saved Properties Yet'}
              </h4>
              <p className="text-xs text-sidra-charcoal-muted max-w-xs mx-auto">
                {lang === 'ar' 
                  ? 'اضغط على أيقونة القلب في أي بطاقة عقار لإضافتها إلى قائمتك ومقارنتها لاحقاً.'
                  : 'Click the heart icon on any property card to save it for easy comparison.'}
              </p>
            </div>
          ) : (
            favoriteProperties.map(property => (
              <div 
                key={property.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-sidra-pearl border border-sidra-sand/30 hover:border-sidra-green transition-all"
              >
                <img 
                  src={property.coverImage} 
                  alt={property.title[lang]} 
                  className="w-20 h-20 rounded-xl object-cover shrink-0 cursor-pointer"
                  onClick={() => {
                    onClose();
                    onSelectProperty(property);
                  }}
                />
                
                <div className="flex-1 min-w-0 space-y-1">
                  <span className="text-[10px] font-mono text-sidra-green font-bold block">{property.id}</span>
                  <h5 
                    onClick={() => {
                      onClose();
                      onSelectProperty(property);
                    }}
                    className="text-xs font-bold text-sidra-charcoal hover:text-sidra-green cursor-pointer truncate"
                  >
                    {property.title[lang]}
                  </h5>
                  <span className="text-xs font-extrabold text-sidra-green block">
                    {formatPrice(property.price)} {t.common.currency}
                  </span>
                </div>

                <button
                  onClick={() => onRemoveFavorite(property.id)}
                  className="p-2 rounded-lg text-sidra-charcoal-muted hover:text-sidra-burgundy hover:bg-rose-50 transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {favoriteProperties.length > 0 && (
          <div className="p-5 border-t border-sidra-sand/30 bg-sidra-pearl space-y-2 sticky bottom-0">
            <button
              onClick={handleInquireAll}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{lang === 'ar' ? 'استفسار عن كافة المحفوظات عبر WhatsApp' : 'Inquire All via WhatsApp'}</span>
            </button>

            <button
              onClick={onClearFavorites}
              className="w-full py-2 text-center text-xs text-sidra-charcoal-muted hover:text-sidra-burgundy transition-colors"
            >
              {lang === 'ar' ? 'مسح جميع العقارات المحفوظة' : 'Clear all saved properties'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
