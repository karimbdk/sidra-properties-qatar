import React from 'react';
import { 
  Building2, 
  KeyRound, 
  ShieldCheck, 
  Camera, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  MessageCircle,
  Phone
} from 'lucide-react';
import { services } from '../data/content';

export default function ServicesView({ lang, t, onNavigate, onBookConsultation }) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const iconMap = {
    Building2: Building2,
    KeyRound: KeyRound,
    ShieldCheck: ShieldCheck,
    Camera: Camera,
    Briefcase: Briefcase
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider block">
          {lang === 'ar' ? 'خدماتنا العقارية المتكاملة' : 'Comprehensive Real Estate Services'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sidra-charcoal">
          {lang === 'ar' ? 'خدمة تبدأ بفهم احتياجك وتنتهي بقرار واثق' : 'Boutique Advisory Tailored to Your Ambition'}
        </h1>
        <p className="text-sm text-sidra-charcoal-muted leading-relaxed">
          {lang === 'ar'
            ? 'نقدم منظومة خدمات عقارية متكاملة للأفراد والمستثمرين والشركات في قطر، وفق أعلى معايير الشفافية والاحترافية.'
            : 'End-to-end real estate services for individuals, global investors, and corporations in Qatar, built on transparency and precision.'}
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((srv, idx) => {
          const Icon = iconMap[srv.icon] || Building2;
          return (
            <div 
              key={srv.id}
              className="p-8 rounded-3xl bg-white border border-sidra-sand/40 shadow-luxury hover:shadow-luxury-hover transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-sidra-green text-sidra-sand flex items-center justify-center shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-bold text-sidra-charcoal">
                  {srv.title[lang]}
                </h3>

                <p className="text-xs text-sidra-charcoal-muted leading-relaxed">
                  {srv.description[lang]}
                </p>

                <div className="space-y-2 pt-2 border-t border-sidra-sand/20">
                  {srv.features[lang].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-sidra-charcoal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sidra-green shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    if (srv.id === 'sales' || srv.id === 'leasing') {
                      onNavigate('properties');
                    } else if (srv.id === 'property-management' || srv.id === 'marketing') {
                      onNavigate('list-property');
                    } else {
                      onBookConsultation();
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-sidra-pearl hover:bg-sidra-green text-sidra-green hover:text-white border border-sidra-sand/30 text-xs font-bold transition-all flex items-center justify-center gap-2"
                >
                  <span>{lang === 'ar' ? 'اطلب هذه الخدمة' : 'Inquire About Service'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
