import React from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  Building, 
  DollarSign, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles,
  MessageCircle,
  FileText
} from 'lucide-react';
import ROICalculator from '../components/ROICalculator';

export default function InvestmentView({ lang, t, onBookConsultation }) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const pillars = [
    {
      title: { ar: "قانون التملك الحر والإقامة العقارية", en: "Freehold Ownership & Qatar Residency" },
      desc: {
        ar: "تتيح القوانين القطرية للمستثمرين الأجانب تملك العقارات بنسبة 100% في مناطق مختارة مثل اللؤلؤة ولوسيل والخليج الغربي مع ميزة الحصول على الإقامة الدائمة للمستثمر وأسرته.",
        en: "Qatar law grants 100% freehold foreign ownership in designated zones including The Pearl, Lusail, and West Bay Lagoon, with eligibility for real estate investor residency."
      }
    },
    {
      title: { ar: "عوائد إيجارية صافية مجزية", en: "Strong Net Rental Yields" },
      desc: {
        ar: "يحقق السوق العقاري في قطر عوائد إيجارية تتراوح بين 6.5% إلى 9% سنوياً في المشاريع السكنية والتجارية مع إعفاءات ضريبية على الدخل الإيجاري للأفراد.",
        en: "Qatar offers solid net rental returns ranging from 6.5% to 9% annually across prime residential and commercial assets with 0% personal income tax on rental yields."
      }
    },
    {
      title: { ar: "بنية تحتية واستقرار اقتصادي عالمي", en: "World-Class Infrastructure & Stability" },
      desc: {
        ar: "ريال قطري مرتبط بالدولار الأمريكي، مشاريع مدن ذكية مستدامة، وشبكات مواصلات حديثة (مترو الدوحة، ترام لوسيل) تعزز نمو القيمة الرأسمالية للأصول.",
        en: "QAR pegged to USD, futuristic smart city master plans, and world-class transit connectivity driving sustained long-term capital appreciation."
      }
    }
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
          {t.investment.badge}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sidra-charcoal">
          {t.investment.title}
        </h1>
        <p className="text-sm text-sidra-charcoal-muted leading-relaxed">
          {t.investment.subtitle}
        </p>
      </div>

      {/* Interactive ROI Calculator */}
      <ROICalculator 
        lang={lang} 
        t={t} 
        onBookConsultation={onBookConsultation} 
      />

      {/* Investment Pillars */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
            {lang === 'ar' ? 'ركائز السوق' : 'Market Pillars'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-sidra-charcoal">
            {lang === 'ar' ? 'لماذا يستثمر المستثمرون في عقارات قطر؟' : 'Why Invest in Qatar Real Estate?'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-white border border-sidra-sand/40 shadow-luxury space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sidra-green text-sidra-sand flex items-center justify-center font-mono font-bold text-sm">
                0{idx + 1}
              </div>
              <h3 className="text-base font-bold text-sidra-green">{item.title[lang]}</h3>
              <p className="text-xs text-sidra-charcoal-muted leading-relaxed">
                {item.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Consultation Banner */}
      <div className="rounded-3xl bg-sidra-green text-white p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-sidra-sand/30">
        <div className="space-y-2 max-w-xl text-start">
          <span className="text-xs text-sidra-sand font-bold uppercase tracking-wider block">
            {lang === 'ar' ? 'جلسة استشارية خاصة' : 'Private Advisory Session'}
          </span>
          <h3 className="text-2xl font-bold">
            {lang === 'ar' ? 'هل تخطط لبناء محفظة عقارية في قطر؟' : 'Planning to build a real estate portfolio in Qatar?'}
          </h3>
          <p className="text-xs text-white/80 leading-relaxed font-light">
            {lang === 'ar'
              ? 'احجز جلسة استراتيجية مغلقة مع مستشار الاستثمار لدينا لتحليل الفرص والعوائد وإجراءات التملك والتسجيل العقاري.'
              : 'Schedule a confidential strategy session with our senior investment advisors to assess off-market opportunities and legal freehold procedures.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={onBookConsultation}
            className="py-3 px-6 rounded-xl bg-sidra-sand hover:bg-white text-sidra-green-dark text-xs font-bold transition-all shadow-md"
          >
            {lang === 'ar' ? 'طلب موعد استشارة' : 'Book Strategy Session'}
          </button>
          
          <a
            href="https://wa.me/97455128840?text=مرحباً،%20أود%20الاستفسار%20عن%20فرص%20الاستثمار%20العقاري%20في%20قطر"
            target="_blank"
            rel="noreferrer"
            className="py-3 px-6 rounded-xl border border-white/40 hover:bg-white/10 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
}
