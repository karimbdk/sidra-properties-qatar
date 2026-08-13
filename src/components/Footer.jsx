import React from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight, 
  Instagram, 
  Linkedin,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

export default function Footer({ lang, t, onNavigate }) {
  return (
    <footer className="bg-sidra-green-dark text-white pt-16 pb-24 lg:pb-12 border-t border-sidra-sand/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Brand & Newsletter Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sidra-green flex items-center justify-center border border-sidra-sand">
                <svg className="w-6 h-6 text-sidra-sand" viewBox="0 0 100 100" fill="none">
                  <path d="M50 15 C68 15 85 32 85 52 C85 75 68 85 50 85 C32 85 15 75 15 52 C15 32 32 15 50 15 Z" stroke="currentColor" strokeWidth="6"/>
                  <path d="M50 15 L50 85" stroke="currentColor" strokeWidth="4" strokeDasharray="6 6"/>
                  <circle cx="50" cy="50" r="10" fill="#7A263A"/>
                </svg>
              </div>
              <div>
                <span className="block font-bold text-2xl tracking-tight text-white">
                  {lang === 'ar' ? 'سِـدْرة للعقارات' : 'SIDRA Properties'}
                </span>
                <span className="block text-xs text-sidra-sand tracking-widest uppercase">
                  {lang === 'ar' ? 'عقارك بثقة. استثمارك برؤية.' : 'Property with confidence. Investment with vision.'}
                </span>
              </div>
            </div>
            
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              {lang === 'ar' 
                ? 'شركة وساطة واستشارات عقارية بوتيك في قطر. نعتمد على قوائم منتقاة، معلومات شفافة وموثقة، ومستشار مخصص يساعدك في كل خطوة.'
                : 'A boutique real estate advisory and brokerage firm in Qatar. Focused on curated verified listings, transparent data, and dedicated personal advisory.'}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-sidra-sand hover:text-sidra-green-dark border border-white/10 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-sidra-sand hover:text-sidra-green-dark border border-white/10 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/97455128840" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-emerald-600 hover:text-white border border-white/10 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column 1: Areas */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-sidra-sand tracking-wide uppercase">
              {lang === 'ar' ? 'أبرز الوجهات' : 'Key Locations'}
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <button onClick={() => onNavigate('areas')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'لوسيل سيتي' : 'Lusail City'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('areas')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'اللؤلؤة – قطر' : 'The Pearl-Qatar'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('areas')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'الخليج الغربي' : 'West Bay'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('areas')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'مشيرب قلب الدوحة' : 'Msheireb Downtown'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('areas')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'مدينة الوكرة' : 'Al Wakra'}
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links Column 2: Services & Company */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-sidra-sand tracking-wide uppercase">
              {lang === 'ar' ? 'الخدمات والشركة' : 'Services & Company'}
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <button onClick={() => onNavigate('properties')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'عقارات للإيجار' : 'Properties for Rent'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('properties')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'عقارات للبيع والتملك' : 'Properties for Sale'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('investment')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'الاستثمار وحاسبة العائد' : 'Investment & ROI'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('list-property')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'أدرج عقارك معنا' : 'List Your Property'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-sidra-sand transition-colors">
                  {lang === 'ar' ? 'من نحن وفريق العمل' : 'About & Team'}
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-sidra-sand tracking-wide uppercase">
              {lang === 'ar' ? 'تواصل معنا في الدوحة' : 'Contact Us in Doha'}
            </h4>
            <div className="space-y-2.5 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sidra-sand mt-0.5 shrink-0" />
                <span>
                  {lang === 'ar' 
                    ? 'الطابق 12، برج سِدرة للأعمال، لوسيل، الدوحة، قطر'
                    : 'Level 12, Sidra Business Tower, Lusail, Doha, Qatar'}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sidra-sand shrink-0" />
                <a href="tel:+97444002188" className="hover:text-sidra-sand dir-ltr font-mono">
                  +974 4400 2188
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sidra-sand shrink-0" />
                <a href="mailto:hello@sidraproperties.qa" className="hover:text-sidra-sand font-mono">
                  hello@sidraproperties.qa
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-white/60">
                <Clock className="w-4 h-4 text-sidra-sand shrink-0" />
                <span>
                  {lang === 'ar' ? 'السبت - الخميس: 9:00 ص - 7:00 م' : 'Sat - Thu: 9:00 AM - 7:00 PM'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Demo Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {lang === 'ar' ? 'سِدرة للعقارات (ش.ذ.م.م). جميع الحقوق محفوظة.' : 'SIDRA Properties W.L.L. All Rights Reserved.'}
          </p>
          <div className="flex items-center gap-2 text-[11px] bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 text-sidra-sand">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {lang === 'ar' 
                ? 'مشروع تجريبي تفاعلي - البيانات والعقارات والأرقام مخصصة للعرض الهندسي والتصميم' 
                : 'Interactive Prototype Showcase - Data & numbers for portfolio & demo purpose'}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
