import React, { useState } from 'react';
import { 
  X, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  Heart, 
  Calendar, 
  MessageCircle, 
  Phone, 
  ShieldCheck, 
  Sparkles,
  CheckCircle2,
  Car,
  Compass,
  FileText,
  Share2,
  Printer
} from 'lucide-react';
import { advisors } from '../data/content';

export default function PropertyModal({ 
  property, 
  lang, 
  t, 
  isOpen, 
  onClose, 
  isFavorite, 
  onToggleFavorite, 
  onBookViewing 
}) {
  if (!isOpen || !property) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);

  const advisor = advisors.find(a => a.id === property.advisorId) || advisors[0];
  const isRent = property.purpose === 'rent';

  const formatPrice = (price) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-QA' : 'en-US').format(price);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title[lang],
        text: `${property.title[lang]} - SIDRA Properties Qatar`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2500);
    }
  };

  const whatsappMessage = encodeURIComponent(
    lang === 'ar'
      ? `مرحباً، أود الاستفسار عن العقار رقم (${property.id}): "${property.title.ar}". هل ما زال متوفراً؟`
      : `Hello, I'd like to inquire about property ref (${property.id}): "${property.title.en}". Is it still available?`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4 md:p-6 animate-fade-in">
      
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-sidra-charcoal/75 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col border border-sidra-sand/40">
        
        {/* Top Floating Control Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-3 border-b border-sidra-sand/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-sidra-green bg-sidra-green-subtle px-2.5 py-1 rounded-md">
              {property.id}
            </span>
            <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.propertyDetail.lastVerified}: {property.lastVerified}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(property.id)}
              className={`p-2 rounded-full border transition-all ${
                isFavorite 
                  ? 'bg-sidra-burgundy text-white border-sidra-burgundy' 
                  : 'border-sidra-sand/40 text-sidra-charcoal hover:bg-sidra-sand-light'
              }`}
              title={isFavorite ? 'Saved' : 'Save'}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-full border border-sidra-sand/40 text-sidra-charcoal hover:bg-sidra-sand-light transition-all"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-sidra-sand-light hover:bg-sidra-charcoal hover:text-white text-sidra-charcoal transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6 md:p-8 space-y-8">
          
          {/* Gallery Section */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-sidra-charcoal/10 border border-sidra-sand/30">
              <img 
                src={property.gallery[activeImageIndex] || property.coverImage} 
                alt={property.title[lang]}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute top-4 start-4 flex items-center gap-2">
                <span className={`px-3 py-1 rounded-lg text-xs font-bold text-white shadow-md ${
                  isRent ? 'bg-sidra-green' : 'bg-sidra-burgundy'
                }`}>
                  {isRent ? t.featured.rent : t.featured.sale}
                </span>
                {property.exclusive && (
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-sidra-sand text-sidra-charcoal shadow-md">
                    {lang === 'ar' ? 'حصري لسِدرة' : 'SIDRA Exclusive'}
                  </span>
                )}
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {property.gallery && property.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {property.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx 
                        ? 'border-sidra-green ring-2 ring-sidra-green/30 scale-[1.02]' 
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Core Info & Price Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-sidra-sand/30">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-medium text-sidra-charcoal-muted">
                <MapPin className="w-4 h-4 text-sidra-green" />
                <span>{property.locationName[lang]}</span>
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-sidra-charcoal">
                {property.title[lang]}
              </h1>
            </div>

            <div className="bg-sidra-pearl px-5 py-3.5 rounded-2xl border border-sidra-sand/30 text-start md:text-end shrink-0">
              <span className="text-xs text-sidra-charcoal-muted block">{t.propertyDetail.price}</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-sidra-green">
                  {formatPrice(property.price)}
                </span>
                <span className="text-sm font-semibold text-sidra-charcoal">
                  {t.common.currency} {isRent ? `/${t.propertyDetail.month}` : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-sidra-pearl border border-sidra-sand/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sidra-green/10 flex items-center justify-center text-sidra-green shrink-0">
                <Bed className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-sidra-charcoal-muted block">{t.propertyDetail.beds}</span>
                <span className="text-sm font-bold text-sidra-charcoal">
                  {property.bedrooms > 0 ? property.bedrooms : (lang === 'ar' ? 'استوديو' : 'Studio')}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-sidra-pearl border border-sidra-sand/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sidra-green/10 flex items-center justify-center text-sidra-green shrink-0">
                <Bath className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-sidra-charcoal-muted block">{t.propertyDetail.baths}</span>
                <span className="text-sm font-bold text-sidra-charcoal">{property.bathrooms}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-sidra-pearl border border-sidra-sand/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sidra-green/10 flex items-center justify-center text-sidra-green shrink-0">
                <Maximize2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-sidra-charcoal-muted block">{t.propertyDetail.area}</span>
                <span className="text-sm font-bold text-sidra-charcoal">{property.areaSqm} {t.common.sqm}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-sidra-pearl border border-sidra-sand/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sidra-green/10 flex items-center justify-center text-sidra-green shrink-0">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-sidra-charcoal-muted block">{t.propertyDetail.parking}</span>
                <span className="text-sm font-bold text-sidra-charcoal">{property.parkingSpaces}</span>
              </div>
            </div>
          </div>

          {/* Main Details & Sidebar Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-sidra-green">{t.propertyDetail.overview}</h3>
                <p className="text-sm text-sidra-charcoal leading-relaxed">
                  {property.description[lang]}
                </p>
              </div>

              {/* Highlights */}
              {property.highlights && (
                <div className="space-y-3 p-5 rounded-2xl bg-sidra-sand-subtle border border-sidra-sand/30">
                  <h3 className="text-base font-bold text-sidra-green flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sidra-burgundy" />
                    <span>{t.propertyDetail.highlights}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {property.highlights[lang].map((item, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs text-sidra-charcoal">
                        <CheckCircle2 className="w-4 h-4 text-sidra-green shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Financial & Terms Breakdown */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-sidra-green">{t.propertyDetail.financials}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(property.financials).map(([key, val]) => (
                    <div key={key} className="p-3.5 rounded-xl bg-sidra-pearl border border-sidra-sand/20 flex items-center justify-between text-xs">
                      <span className="text-sidra-charcoal-muted font-medium">
                        {key === 'securityDeposit' && t.propertyDetail.securityDeposit}
                        {key === 'cheques' && t.propertyDetail.cheques}
                        {key === 'billsIncluded' && t.propertyDetail.billsIncluded}
                        {key === 'agencyFee' && t.propertyDetail.agencyFee}
                        {key === 'serviceCharges' && t.propertyDetail.serviceFees}
                        {key === 'annualRentIncome' && (lang === 'ar' ? 'الدخل الإيجاري السنوي' : 'Annual Rent')}
                        {key === 'tenancyStatus' && (lang === 'ar' ? 'حالة الإشغال' : 'Tenancy')}
                        {key === 'paymentPlan' && (lang === 'ar' ? 'خطة الدفع' : 'Payment Plan')}
                        {key === 'handoverDate' && (lang === 'ar' ? 'موعد التسليم' : 'Handover')}
                        {key === 'downPayment' && (lang === 'ar' ? 'الدفعة الأولى' : 'Down Payment')}
                        {key === 'estimatedROI' && (lang === 'ar' ? 'العائد المتوقع' : 'Estimated ROI')}
                        {key === 'ownershipType' && (lang === 'ar' ? 'نوع التملك' : 'Ownership')}
                      </span>
                      <span className="font-bold text-sidra-charcoal">
                        {typeof val === 'object' ? val[lang] : val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Points */}
              {property.nearby && (
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-sidra-green flex items-center gap-2">
                    <Compass className="w-4 h-4 text-sidra-green" />
                    <span>{lang === 'ar' ? 'الموقع والنقاط القريبة' : 'Location & Nearby Transit'}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {property.nearby[lang].map((point, index) => (
                      <span key={index} className="px-3 py-1.5 rounded-lg bg-sidra-pearl border border-sidra-sand/30 text-xs font-medium text-sidra-charcoal">
                        📍 {point}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Sticky Advisor Box */}
            <div className="lg:col-span-4 space-y-4">
              
              <div className="p-6 rounded-2xl bg-sidra-pearl border border-sidra-sand shadow-luxury space-y-5 sticky top-20">
                <div className="flex items-center gap-3 pb-4 border-b border-sidra-sand/30">
                  <img 
                    src={advisor.image} 
                    alt={advisor.name[lang]} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-sidra-sand"
                  />
                  <div>
                    <span className="text-xs text-sidra-sand-dark font-semibold block uppercase">
                      {lang === 'ar' ? 'مستشارك المخصص' : 'Your Dedicated Advisor'}
                    </span>
                    <h4 className="text-base font-bold text-sidra-green">{advisor.name[lang]}</h4>
                    <span className="text-[11px] text-sidra-charcoal-muted block">{advisor.title[lang]}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    onClick={() => {
                      onClose();
                      onBookViewing(property);
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-sidra-green text-white font-bold text-xs hover:bg-sidra-green-light shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4 text-sidra-sand" />
                    <span>{t.propertyDetail.bookViewing}</span>
                  </button>

                  <a
                    href={`https://wa.me/97455128840?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.propertyDetail.whatsappChat}</span>
                  </a>

                  <a
                    href={`tel:${advisor.phone}`}
                    className="w-full py-2.5 px-4 rounded-xl border border-sidra-green/30 text-sidra-green font-semibold text-xs hover:bg-sidra-sand-light transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.propertyDetail.callAdvisor}</span>
                  </a>
                </div>

                <div className="text-[11px] text-sidra-charcoal-muted text-center pt-2">
                  <span>⏱️ {lang === 'ar' ? 'متوسط الرد خلال أقل من 15 دقيقة' : 'Avg. response time under 15 mins'}</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {copiedToast && (
        <div className="fixed bottom-8 z-50 bg-sidra-green text-white px-4 py-2 rounded-xl text-xs shadow-2xl animate-fade-in flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-sidra-sand" />
          <span>{lang === 'ar' ? 'تم نسخ رابط العقار إلى الحافظة' : 'Property link copied to clipboard'}</span>
        </div>
      )}

    </div>
  );
}
