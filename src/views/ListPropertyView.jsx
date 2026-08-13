import React, { useState } from 'react';
import { 
  Building, 
  MapPin, 
  Upload, 
  CheckCircle2, 
  Phone, 
  Mail, 
  User, 
  DollarSign, 
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Key,
  ShieldCheck
} from 'lucide-react';
import { areas } from '../data/areas';
import confetti from 'canvas-confetti';

export default function ListPropertyView({ lang, t, onAddLead }) {
  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState('rent'); // 'rent' | 'sale' | 'management'
  const [propertyType, setPropertyType] = useState('apartment');
  const [location, setLocation] = useState('lusail');
  const [buildingName, setBuildingName] = useState('');
  const [bedrooms, setBedrooms] = useState('2');
  const [bathrooms, setBathrooms] = useState('2');
  const [areaSqm, setAreaSqm] = useState('140');
  const [furnishing, setFurnishing] = useState('furnished');
  const [expectedPrice, setExpectedPrice] = useState('10000');

  // Contact Info:
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      if (onAddLead) {
        onAddLead({
          type: 'OWNER_LISTING',
          purpose,
          propertyType,
          location,
          buildingName,
          bedrooms,
          bathrooms,
          areaSqm,
          furnishing,
          expectedPrice,
          name: ownerName,
          phone: ownerPhone,
          email: ownerEmail,
          notes,
          timestamp: new Date().toISOString()
        });
      }
    }, 600);
  };

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
          {t.ownerCta.badge}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-sidra-charcoal">
          {t.ownerCta.title}
        </h1>
        <p className="text-xs sm:text-sm text-sidra-charcoal-muted max-w-xl mx-auto">
          {t.ownerCta.subtitle}
        </p>
      </div>

      {!submitted ? (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sidra-sand/40 shadow-luxury space-y-8">
          
          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between border-b border-sidra-sand/30 pb-4 text-xs font-bold">
            <span className={step >= 1 ? 'text-sidra-green' : 'text-sidra-charcoal-muted'}>
              1. {lang === 'ar' ? 'نوع العقار والغرض' : 'Type & Purpose'}
            </span>
            <span className="text-sidra-sand">•</span>
            <span className={step >= 2 ? 'text-sidra-green' : 'text-sidra-charcoal-muted'}>
              2. {lang === 'ar' ? 'المواصفات والموقع' : 'Specs & Location'}
            </span>
            <span className="text-sidra-sand">•</span>
            <span className={step >= 3 ? 'text-sidra-green' : 'text-sidra-charcoal-muted'}>
              3. {lang === 'ar' ? 'بيانات المالك والتواصل' : 'Owner Contacts'}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* STEP 1: Purpose & Property Type */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-sidra-charcoal uppercase">
                    {lang === 'ar' ? 'ما هو الغرض من إدراج العقار؟' : 'What is your goal for this property?'} *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setPurpose('rent')}
                      className={`p-4 rounded-2xl border text-start space-y-1 transition-all ${
                        purpose === 'rent'
                          ? 'bg-sidra-green text-white border-sidra-green shadow-md'
                          : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                      }`}
                    >
                      <span className="block font-bold text-sm">{lang === 'ar' ? 'تأجير العقار' : 'Lease / Rent'}</span>
                      <span className={`block text-[11px] ${purpose === 'rent' ? 'text-sidra-sand' : 'text-sidra-charcoal-muted'}`}>
                        {lang === 'ar' ? 'إيجاد مستأجر مؤهل وموثوق' : 'Find verified quality tenants'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPurpose('sale')}
                      className={`p-4 rounded-2xl border text-start space-y-1 transition-all ${
                        purpose === 'sale'
                          ? 'bg-sidra-green text-white border-sidra-green shadow-md'
                          : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                      }`}
                    >
                      <span className="block font-bold text-sm">{lang === 'ar' ? 'بيع العقار' : 'Sell Property'}</span>
                      <span className={`block text-[11px] ${purpose === 'sale' ? 'text-sidra-sand' : 'text-sidra-charcoal-muted'}`}>
                        {lang === 'ar' ? 'تسويق حصري بسعر عادل' : 'Targeted marketing at market price'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPurpose('management')}
                      className={`p-4 rounded-2xl border text-start space-y-1 transition-all ${
                        purpose === 'management'
                          ? 'bg-sidra-green text-white border-sidra-green shadow-md'
                          : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                      }`}
                    >
                      <span className="block font-bold text-sm">{lang === 'ar' ? 'إدارة أملاك متكاملة' : 'Property Management'}</span>
                      <span className={`block text-[11px] ${purpose === 'management' ? 'text-sidra-sand' : 'text-sidra-charcoal-muted'}`}>
                        {lang === 'ar' ? 'تحصيل ومتابعة وصيانة' : 'Hands-off management & upkeep'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-sidra-charcoal uppercase">
                    {lang === 'ar' ? 'نوع العقار' : 'Property Type'} *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['apartment', 'villa', 'townhouse', 'office'].map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPropertyType(type)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                          propertyType === type
                            ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                            : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                        }`}
                      >
                        {type === 'apartment' && (lang === 'ar' ? 'شقة' : 'Apartment')}
                        {type === 'villa' && (lang === 'ar' ? 'فيلا' : 'Villa')}
                        {type === 'townhouse' && (lang === 'ar' ? 'تاون هاوس' : 'Townhouse')}
                        {type === 'office' && (lang === 'ar' ? 'مكتب تجاري' : 'Office')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-end pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="py-3 px-6 rounded-xl bg-sidra-green hover:bg-sidra-green-light text-white text-xs font-bold shadow-md transition-all inline-flex items-center gap-2"
                  >
                    <span>{lang === 'ar' ? 'التالي: المواصفات' : 'Next: Specs'}</span>
                    <ArrowIcon className="w-4 h-4 text-sidra-sand" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Location & Specifications */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {lang === 'ar' ? 'المنطقة في قطر' : 'Location Area'} *
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    >
                      {areas.map(a => (
                        <option key={a.id} value={a.id}>{a.name[lang]}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {lang === 'ar' ? 'اسم المبنى أو المشروع (اختياري)' : 'Building / Tower Name'}
                    </label>
                    <input
                      type="text"
                      placeholder={lang === 'ar' ? 'مثال: برج مارينا ريزيدنس 4' : 'e.g. Marina Residence Tower 4'}
                      value={buildingName}
                      onChange={(e) => setBuildingName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {t.propertyDetail.beds}
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {t.propertyDetail.baths}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {t.propertyDetail.area} (م²)
                    </label>
                    <input
                      type="number"
                      value={areaSqm}
                      onChange={(e) => setAreaSqm(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {t.propertyDetail.furnishing}
                    </label>
                    <select
                      value={furnishing}
                      onChange={(e) => setFurnishing(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    >
                      <option value="furnished">{lang === 'ar' ? 'مفروش بالكامل' : 'Fully Furnished'}</option>
                      <option value="semi_furnished">{lang === 'ar' ? 'شبه مفروش (أجهزة فقط)' : 'Semi-Furnished'}</option>
                      <option value="unfurnished">{lang === 'ar' ? 'غير مفروش' : 'Unfurnished'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {purpose === 'sale' 
                        ? (lang === 'ar' ? 'السعر المطلوب للبيع (ر.ق)' : 'Asking Price (QAR)')
                        : (lang === 'ar' ? 'الإيجار الشهري المتوقع (ر.ق)' : 'Expected Rent (QAR)')}
                    </label>
                    <input
                      type="number"
                      value={expectedPrice}
                      onChange={(e) => setExpectedPrice(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="py-2.5 px-4 rounded-xl border border-sidra-sand/40 text-sidra-charcoal text-xs font-bold hover:bg-sidra-sand-light transition-all"
                  >
                    {t.common.back}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="py-3 px-6 rounded-xl bg-sidra-green hover:bg-sidra-green-light text-white text-xs font-bold shadow-md transition-all inline-flex items-center gap-2"
                  >
                    <span>{lang === 'ar' ? 'التالي: بيانات التواصل' : 'Next: Contacts'}</span>
                    <ArrowIcon className="w-4 h-4 text-sidra-sand" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Owner Contacts & Submit */}
            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {lang === 'ar' ? 'اسم المالك / المفوض' : 'Owner / Representative Name'} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'ar' ? 'مثال: جاسم آل ثاني' : 'e.g. Jassim Al-Thani'}
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                      {lang === 'ar' ? 'رقم الهاتف / WhatsApp' : 'Phone / WhatsApp'} *
                    </label>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      placeholder="+974 5500 0000"
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                    {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    placeholder="owner@example.qa"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-sidra-charcoal mb-1">
                    {lang === 'ar' ? 'ملاحظات إضافية عن العقار' : 'Additional Notes / Key Features'}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={lang === 'ar' ? 'حالة العقار، تاريخ التوفر، أي ميزات حصرية...' : 'Condition, availability date, exclusive amenities...'}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs font-semibold text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                  />
                </div>

                <div className="p-4 rounded-xl bg-sidra-pearl border border-sidra-sand/30 flex items-center gap-3 text-xs text-sidra-charcoal-muted">
                  <ShieldCheck className="w-5 h-5 text-sidra-green shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? 'نلتزم بالسرية التامة لبياناتك ولن يتم نشر موقع العقار الدقيق إلا بعد موافقتك ومراجعة المستشار.'
                      : 'We maintain strict privacy. Exact property unit numbers are never published without owner consent.'}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="py-2.5 px-4 rounded-xl border border-sidra-sand/40 text-sidra-charcoal text-xs font-bold hover:bg-sidra-sand-light transition-all"
                  >
                    {t.common.back}
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="py-3 px-8 rounded-xl bg-sidra-green hover:bg-sidra-green-light text-white text-xs font-bold shadow-md transition-all inline-flex items-center gap-2"
                  >
                    {loading ? (
                      <span>{t.common.loading}</span>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-sidra-sand" />
                        <span>{lang === 'ar' ? 'إرسال بيانات العقار للتقييم' : 'Submit Property for Valuation'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

          </form>

        </div>
      ) : (
        <div className="bg-white rounded-3xl p-10 border border-sidra-sand/40 shadow-luxury text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-sidra-green">
            {lang === 'ar' ? 'شكراً لك! استلمنا تفاصيل عقارك' : 'Thank You! Property Details Received'}
          </h3>
          <p className="text-xs sm:text-sm text-sidra-charcoal-muted max-w-md mx-auto leading-relaxed">
            {lang === 'ar'
              ? `سيقوم مستشار سِدرة المختص بمراجعة العقار والتواصل معك على الرقم (${ownerPhone}) خلال ساعات العمل لتحديد الخطوة التالية وإعداد التقييم والتصوير.`
              : `A dedicated SIDRA advisor will review your listing and contact you at (${ownerPhone}) to arrange next steps, valuation, and media production.`}
          </p>
        </div>
      )}

    </div>
  );
}
