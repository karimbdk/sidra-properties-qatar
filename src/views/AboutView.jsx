import React from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Target, 
  Award, 
  MessageCircle, 
  Phone, 
  Mail, 
  Globe, 
  Sparkles,
  CheckCircle2,
  Users
} from 'lucide-react';
import { advisors } from '../data/content';

export default function AboutView({ lang, t, onBookConsultation }) {
  const values = [
    {
      title: { ar: "الوضوح والشفافية", en: "Clarity & Transparency" },
      desc: { ar: "بيانات حقيقية وأسعار وتكاليف واضحة بدون وعود مضللة.", en: "Authentic specs, explicit pricing, and no deceptive promises." }
    },
    {
      title: { ar: "العناية بالتفاصيل", en: "Obsession with Detail" },
      desc: { ar: "مراجعة دقيقة لجودة العقار والموقع والمطور قبل الإدراج.", en: "Meticulous verification of build quality, developer track record, and location." }
    },
    {
      title: { ar: "احترام الوقت", en: "Respect for Time" },
      desc: { ar: "قوائم مختصرة منتقاة واستجابة سريعة في أقل من 15 دقيقة.", en: "Curated shortlists and rapid responses within 15 minutes." }
    },
    {
      title: { ar: "المسؤولية المهنية", en: "Professional Stewardship" },
      desc: { ar: "مرافقة المشتري والمستأجر حتى استلام المفتاح وإنهاء المعاملات.", en: "Long-term partnership guiding you through closing and beyond." }
    }
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 animate-fade-in">
      
      {/* Hero / Story Banner */}
      <div className="bg-white rounded-3xl p-8 sm:p-14 border border-sidra-sand/40 shadow-luxury grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sidra-sand-light border border-sidra-sand/40 text-sidra-charcoal text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-sidra-burgundy" />
            <span>{lang === 'ar' ? 'قصة سِدرة للعقارات' : 'The SIDRA Story'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-sidra-green leading-tight">
            {lang === 'ar' ? 'عقارك بثقة.. واستثمارك برؤية' : 'Property with confidence. Investment with vision.'}
          </h1>

          <p className="text-sm text-sidra-charcoal leading-relaxed">
            {lang === 'ar'
              ? 'تأسست سِدرة للعقارات لتقديم تجربة عقارية أكثر هدوءاً ووضوحاً في سوق سريع التغير. بدل نشر مئات الإعلانات غير المنظمة، نعتمد على ترشيح قوائم منتقاة وموثوقة، مع مستشار مخصص يرافق العميل في كل خطوة.'
              : 'SIDRA Properties was founded to deliver a calmer, more transparent real estate advisory in Qatar. Instead of cluttered portals, we curate verified high-yield listings with dedicated personal advisory.'}
          </p>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-sidra-sand/30 text-center">
            <div className="p-3 rounded-2xl bg-sidra-pearl border border-sidra-sand/20">
              <span className="text-2xl font-extrabold text-sidra-green font-mono block">120+</span>
              <span className="text-[10px] text-sidra-charcoal-muted font-semibold">{lang === 'ar' ? 'عقار تم تسويقه' : 'Properties Marketed'}</span>
            </div>
            <div className="p-3 rounded-2xl bg-sidra-pearl border border-sidra-sand/20">
              <span className="text-2xl font-extrabold text-sidra-green font-mono block">18</span>
              <span className="text-[10px] text-sidra-charcoal-muted font-semibold">{lang === 'ar' ? 'منطقة مغطاة' : 'Areas Covered'}</span>
            </div>
            <div className="p-3 rounded-2xl bg-sidra-pearl border border-sidra-sand/20">
              <span className="text-2xl font-extrabold text-sidra-green font-mono block">&lt;15m</span>
              <span className="text-[10px] text-sidra-charcoal-muted font-semibold">{lang === 'ar' ? 'متوسط سرعة الرد' : 'Avg. Response'}</span>
            </div>
            <div className="p-3 rounded-2xl bg-sidra-pearl border border-sidra-sand/20">
              <span className="text-2xl font-extrabold text-sidra-green font-mono block">4</span>
              <span className="text-[10px] text-sidra-charcoal-muted font-semibold">{lang === 'ar' ? 'لغات يتحدث بها الفريق' : 'Languages Spoken'}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative aspect-square rounded-3xl overflow-hidden shadow-2xl border border-sidra-sand">
          <img 
            src="/assets/lusail_hero.jpg" 
            alt="Sidra Headquarter" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sidra-charcoal/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 inset-x-6 text-white text-center">
            <span className="text-xs text-sidra-sand block font-mono font-bold">SIDRA PROPERTIES W.L.L.</span>
            <span className="text-xs text-white/80 block">{lang === 'ar' ? 'برج سِدرة للأعمال، لوسيل، الدوحة' : 'Sidra Tower, Lusail, Doha, Qatar'}</span>
          </div>
        </div>

      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
            {lang === 'ar' ? 'قيم العمل' : 'Core Values'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-sidra-charcoal">
            {lang === 'ar' ? 'المبادئ التي تقود كل قرار نتخذه' : 'The Principles That Guide Our Counsel'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white border border-sidra-sand/40 shadow-sm space-y-2">
              <div className="w-8 h-8 rounded-xl bg-sidra-green/10 text-sidra-green flex items-center justify-center font-bold text-xs">
                0{i + 1}
              </div>
              <h3 className="text-base font-bold text-sidra-green">{v.title[lang]}</h3>
              <p className="text-xs text-sidra-charcoal-muted leading-relaxed">{v.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Advisory Team */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
            {lang === 'ar' ? 'فريق المستشارين' : 'Our Advisors'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-sidra-charcoal">
            {lang === 'ar' ? 'خبراء محليون يقفون بجانبك' : 'Local Experts Dedicated to Your Goals'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advisors.map(adv => (
            <div 
              key={adv.id}
              className="bg-white rounded-3xl overflow-hidden border border-sidra-sand/40 shadow-luxury flex flex-col justify-between"
            >
              <div className="aspect-[4/3] bg-sidra-charcoal/10 relative overflow-hidden">
                <img 
                  src={adv.image} 
                  alt={adv.name[lang]} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-sidra-charcoal">{adv.name[lang]}</h3>
                  <span className="text-xs font-bold text-sidra-green block">{adv.title[lang]}</span>
                  <p className="text-xs text-sidra-charcoal-muted">{adv.specialty[lang]}</p>
                  <p className="text-[11px] text-sidra-sand-dark font-medium">{adv.experience[lang]}</p>
                </div>

                <div className="pt-3 border-t border-sidra-sand/20 space-y-2">
                  <a
                    href={`https://wa.me/${adv.whatsapp.replace('+', '')}?text=${encodeURIComponent(
                      lang === 'ar' ? `مرحباً ${adv.name.ar}، أود استشارتك بخصوص العقارات في قطر.` : `Hello ${adv.name.en}, I'd like your advice on real estate in Qatar.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${adv.phone}`}
                    className="w-full py-2 px-4 rounded-xl border border-sidra-sand/40 text-sidra-charcoal text-xs font-semibold hover:bg-sidra-pearl transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{adv.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
