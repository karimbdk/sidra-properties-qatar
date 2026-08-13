import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  MessageCircle, 
  Plus, 
  Filter, 
  Search,
  Eye,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

export default function AdminView({ 
  lang, 
  t, 
  properties, 
  leads, 
  onUpdateLeadStatus,
  onAddProperty 
}) {
  const [activeTab, setActiveTab] = useState('leads'); // 'leads' | 'properties' | 'viewings'

  const leadStages = [
    { id: 'new', label: { ar: 'جديد (New)', en: 'New Leads' }, color: 'border-amber-400 bg-amber-50 text-amber-800' },
    { id: 'contacted', label: { ar: 'تم التواصل (Contacted)', en: 'Contacted' }, color: 'border-blue-400 bg-blue-50 text-blue-800' },
    { id: 'viewing_scheduled', label: { ar: 'معاينة مجدولة (Scheduled)', en: 'Viewing Scheduled' }, color: 'border-purple-400 bg-purple-50 text-purple-800' },
    { id: 'closed', label: { ar: 'مغلق بنجاح (Closed)', en: 'Closed Won' }, color: 'border-emerald-400 bg-emerald-50 text-emerald-800' },
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 border border-sidra-sand/40 shadow-luxury flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-sidra-burgundy text-white flex items-center justify-center font-bold">
              <LayoutDashboard className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider">
              {lang === 'ar' ? 'نظام إدارة سِدرة للعقارات' : 'SIDRA Operations & CRM Portal'}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-sidra-charcoal">
            {lang === 'ar' ? 'لوحة التحكم والعمليات التجريبية' : 'Operations & Lead Management'}
          </h1>
        </div>

        {/* Switch Tabs */}
        <div className="flex items-center gap-2 bg-sidra-pearl p-1.5 rounded-2xl border border-sidra-sand/30">
          <button
            onClick={() => setActiveTab('leads')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'leads' ? 'bg-sidra-green text-white shadow-sm' : 'text-sidra-charcoal hover:bg-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{lang === 'ar' ? 'مسار الطلبات (Leads)' : 'Leads Pipeline'}</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">{leads.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('properties')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'properties' ? 'bg-sidra-green text-white shadow-sm' : 'text-sidra-charcoal hover:bg-white'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>{lang === 'ar' ? 'إدارة العقارات' : 'Properties'}</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">{properties.length}</span>
          </button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-sidra-sand/30 shadow-sm space-y-1">
          <span className="text-[11px] text-sidra-charcoal-muted font-semibold block">
            {lang === 'ar' ? 'إجمالي الـ Leads المسجلة' : 'Total Leads Captured'}
          </span>
          <span className="text-2xl font-bold text-sidra-green font-mono">{leads.length + 8}</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sidra-sand/30 shadow-sm space-y-1">
          <span className="text-[11px] text-sidra-charcoal-muted font-semibold block">
            {lang === 'ar' ? 'معاينات مجدولة هذا الأسبوع' : 'Scheduled Viewings'}
          </span>
          <span className="text-2xl font-bold text-sidra-green font-mono">14</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sidra-sand/30 shadow-sm space-y-1">
          <span className="text-[11px] text-sidra-charcoal-muted font-semibold block">
            {lang === 'ar' ? 'العقارات النشطة' : 'Active Properties'}
          </span>
          <span className="text-2xl font-bold text-sidra-green font-mono">{properties.length}</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sidra-sand/30 shadow-sm space-y-1">
          <span className="text-[11px] text-sidra-charcoal-muted font-semibold block">
            {lang === 'ar' ? 'معدل الاستجابة اليومي' : 'Daily Response Rate'}
          </span>
          <span className="text-2xl font-bold text-emerald-600 font-mono">98.4%</span>
        </div>
      </div>

      {/* LEADS KANBAN PIPELINE */}
      {activeTab === 'leads' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-sidra-charcoal">
              {lang === 'ar' ? 'مراحل متابعة العملاء (Lead Flow Kanban)' : 'Lead Flow Kanban Pipeline'}
            </h3>
            <span className="text-xs text-sidra-charcoal-muted">
              {lang === 'ar' ? 'اسحب أو غيّر حالة العميل لمتابعة مسار الصفقة' : 'Interactive lead tracking pipeline'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {leadStages.map(stage => {
              const stageLeads = leads.filter(l => (l.status || 'new') === stage.id);
              return (
                <div key={stage.id} className="bg-sidra-pearl rounded-2xl p-4 border border-sidra-sand/30 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-sidra-sand/20">
                    <span className="text-xs font-bold text-sidra-charcoal">{stage.label[lang]}</span>
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${stage.color}`}>
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="space-y-3 min-h-[250px]">
                    {stageLeads.length === 0 ? (
                      <div className="h-32 flex items-center justify-center text-[11px] text-sidra-charcoal-muted border-2 border-dashed border-sidra-sand/40 rounded-xl">
                        {lang === 'ar' ? 'لا توجد طلبات بهذه المرحلة' : 'No leads in this stage'}
                      </div>
                    ) : (
                      stageLeads.map(lead => (
                        <div key={lead.id} className="p-4 rounded-xl bg-white border border-sidra-sand/30 shadow-sm space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono text-sidra-green font-bold">{lead.propertyId || 'LEAD-REQ'}</span>
                            <span className="text-[10px] text-sidra-charcoal-muted">
                              {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold text-sidra-charcoal">{lead.name}</h4>
                            <span className="text-[11px] text-sidra-charcoal-muted dir-ltr block font-mono">{lead.phone}</span>
                          </div>

                          {lead.propertyTitle && (
                            <p className="text-[11px] text-sidra-charcoal-muted line-clamp-1">
                              🏷️ {lead.propertyTitle}
                            </p>
                          )}

                          {lead.notes && (
                            <p className="text-[10px] text-sidra-charcoal-muted bg-sidra-pearl p-1.5 rounded line-clamp-2">
                              📝 {lead.notes}
                            </p>
                          )}

                          <div className="pt-2 border-t border-sidra-sand/20 flex items-center justify-between gap-1">
                            <a
                              href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                lang === 'ar' ? `مرحباً ${lead.name}، معك مستشار سِدرة للعقارات بخصوص طلبك.` : `Hello ${lead.name}, this is your advisor from SIDRA Properties.`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                              title="WhatsApp"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>

                            <select
                              value={lead.status || 'new'}
                              onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value)}
                              className="text-[10px] bg-sidra-pearl border border-sidra-sand/40 rounded-lg px-2 py-1 focus:outline-none text-sidra-charcoal font-semibold cursor-pointer"
                            >
                              <option value="new">{lang === 'ar' ? 'جديد' : 'New'}</option>
                              <option value="contacted">{lang === 'ar' ? 'تم التواصل' : 'Contacted'}</option>
                              <option value="viewing_scheduled">{lang === 'ar' ? 'معاينة' : 'Scheduled'}</option>
                              <option value="closed">{lang === 'ar' ? 'مغلق بنجاح' : 'Closed'}</option>
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PROPERTIES TABLE */}
      {activeTab === 'properties' && (
        <div className="bg-white rounded-3xl p-6 border border-sidra-sand/40 shadow-luxury space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-sidra-charcoal">
              {lang === 'ar' ? 'قائمة العقارات والتحكم بالحالة' : 'Properties Management Table'}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-sidra-pearl text-sidra-charcoal font-bold uppercase border-b border-sidra-sand/30">
                <tr>
                  <th className="p-3 text-start">Ref ID</th>
                  <th className="p-3 text-start">{lang === 'ar' ? 'العقار' : 'Property'}</th>
                  <th className="p-3 text-start">{lang === 'ar' ? 'المنطقة' : 'Area'}</th>
                  <th className="p-3 text-start">{lang === 'ar' ? 'السعر' : 'Price'}</th>
                  <th className="p-3 text-start">{lang === 'ar' ? 'الغرض' : 'Purpose'}</th>
                  <th className="p-3 text-start">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                  <th className="p-3 text-start">{lang === 'ar' ? 'آخر تحقق' : 'Verified'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sidra-sand/20">
                {properties.map(p => (
                  <tr key={p.id} className="hover:bg-sidra-pearl/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-sidra-green">{p.id}</td>
                    <td className="p-3 font-semibold text-sidra-charcoal max-w-xs truncate">{p.title[lang]}</td>
                    <td className="p-3 text-sidra-charcoal-muted">{p.locationName[lang]}</td>
                    <td className="p-3 font-bold font-mono">
                      {new Intl.NumberFormat().format(p.price)} {t.common.currency}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.purpose === 'rent' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.purpose === 'rent' ? t.featured.rent : t.featured.sale}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">
                        {p.availability === 'available' ? (lang === 'ar' ? 'متاح' : 'Available') : (lang === 'ar' ? 'مؤجر' : 'Rented')}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-sidra-charcoal-muted">{p.lastVerified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
