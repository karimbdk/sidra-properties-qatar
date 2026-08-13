import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Video, 
  MapPin, 
  CheckCircle2, 
  User, 
  Phone, 
  Mail, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingModal({ 
  property, 
  lang, 
  t, 
  isOpen, 
  onClose,
  onBookingSubmitted 
}) {
  if (!isOpen) return null;

  const [viewingType, setViewingType] = useState('in_person');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('morning');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });

      if (onBookingSubmitted) {
        onBookingSubmitted({
          propertyId: property ? property.id : 'GENERAL_INQUIRY',
          propertyTitle: property ? property.title[lang] : 'General Advisory Consultation',
          viewingType,
          date,
          timeSlot,
          name,
          phone,
          email,
          notes,
          timestamp: new Date().toISOString()
        });
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-sidra-charcoal/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 z-10 border border-sidra-sand/40">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 end-5 p-2 rounded-full bg-sidra-sand-light hover:bg-sidra-charcoal hover:text-white text-sidra-charcoal transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6 space-y-1">
              <span className="text-xs font-bold text-sidra-sand-dark tracking-wide uppercase block">
                {lang === 'ar' ? 'حجز موعد مؤكد' : 'Confirmed Appointment'}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-sidra-green">
                {property ? (lang === 'ar' ? 'حجز معاينة عقار' : 'Book Property Viewing') : (lang === 'ar' ? 'طلب جلسة استشارة' : 'Book Advisor Session')}
              </h2>
              {property && (
                <p className="text-xs text-sidra-charcoal-muted truncate">
                  {property.id} • {property.title[lang]}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Type of Viewing */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setViewingType('in_person')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-all ${
                    viewingType === 'in_person'
                      ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                      : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'معاينة حضورية' : 'In-Person Tour'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewingType('virtual')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-all ${
                    viewingType === 'virtual'
                      ? 'bg-sidra-green text-white border-sidra-green shadow-sm'
                      : 'bg-sidra-pearl text-sidra-charcoal border-sidra-sand/30 hover:bg-sidra-sand-light'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'جولة فيديو حية' : 'Live Virtual Tour'}</span>
                </button>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-sidra-charcoal mb-1">
                    {lang === 'ar' ? 'التاريخ المفضل' : 'Preferred Date'} *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-sidra-charcoal mb-1">
                    {lang === 'ar' ? 'الفترة' : 'Time Slot'}
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                  >
                    <option value="morning">{lang === 'ar' ? 'صباحاً (10:00 ص - 1:00 م)' : 'Morning (10 AM - 1 PM)'}</option>
                    <option value="afternoon">{lang === 'ar' ? 'ظهراً (2:00 م - 5:00 م)' : 'Afternoon (2 PM - 5 PM)'}</option>
                    <option value="evening">{lang === 'ar' ? 'مساءً (5:00 م - 8:00 م)' : 'Evening (5 PM - 8 PM)'}</option>
                  </select>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-sidra-charcoal mb-1">
                    {lang === 'ar' ? 'الاسم بالكامل' : 'Full Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'ar' ? 'مثال: محمد الكواري' : 'e.g. John Smith'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-sidra-charcoal mb-1">
                    {lang === 'ar' ? 'رقم الهاتف / WhatsApp' : 'Phone / WhatsApp'} *
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    placeholder="+974 5500 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                  />
                </div>
              </div>

              {/* Email (Optional) */}
              <div>
                <label className="block text-xs font-semibold text-sidra-charcoal mb-1">
                  {lang === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}
                </label>
                <input
                  type="email"
                  dir="ltr"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                />
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-semibold text-sidra-charcoal mb-1">
                  {lang === 'ar' ? 'ملاحظات أو استفسارات إضافية' : 'Additional Notes'}
                </label>
                <textarea
                  rows={2}
                  placeholder={lang === 'ar' ? 'أي شروط أو تفاصيل تفضل مناقشتها مع المستشار...' : 'Any preferences or specific questions for the advisor...'}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-sidra-pearl border border-sidra-sand/40 text-xs text-sidra-charcoal focus:outline-none focus:ring-2 focus:ring-sidra-green"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-sidra-green hover:bg-sidra-green-light text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 mt-4"
              >
                {loading ? (
                  <span>{t.common.loading}</span>
                ) : (
                  <>
                    <Calendar className="w-4 h-4 text-sidra-sand" />
                    <span>{lang === 'ar' ? 'تأكيد إرسال طلب الموعد' : 'Confirm Appointment Request'}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-sidra-green">
              {lang === 'ar' ? 'وصلنا طلبك بنجاح!' : 'Request Received Successfully!'}
            </h3>
            <p className="text-xs text-sidra-charcoal-muted max-w-sm mx-auto leading-relaxed">
              {lang === 'ar'
                ? `شكراً لك يا ${name}. سيتواصل معك مستشار سِدرة خلال أقل من 15 دقيقة لتأكيد الموعد وإرسال الموقع الجغرافي.`
                : `Thank you, ${name}. A SIDRA advisor will contact you within 15 minutes to confirm the appointment and provide details.`}
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-sidra-green text-white text-xs font-bold hover:bg-sidra-green-light transition-all"
            >
              {t.common.close}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
