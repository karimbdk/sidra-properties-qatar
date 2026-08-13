import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Percent, 
  ShieldAlert, 
  HelpCircle,
  ArrowUpRight
} from 'lucide-react';

export default function ROICalculator({ lang, t, onBookConsultation }) {
  const [purchasePrice, setPurchasePrice] = useState(2150000);
  const [monthlyRent, setMonthlyRent] = useState(14000);
  const [serviceFees, setServiceFees] = useState(12000);
  const [maintenancePercent, setMaintenancePercent] = useState(5); // 5% allowance

  // Math Calculations:
  const annualGrossRent = monthlyRent * 12;
  const maintenanceAllowance = (annualGrossRent * maintenancePercent) / 100;
  const totalAnnualCosts = serviceFees + maintenanceAllowance;
  const annualNetIncome = annualGrossRent - totalAnnualCosts;

  const grossYield = purchasePrice > 0 ? (annualGrossRent / purchasePrice) * 100 : 0;
  const netYield = purchasePrice > 0 ? (annualNetIncome / purchasePrice) * 100 : 0;
  const monthlyNetCashFlow = annualNetIncome / 12;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-QA' : 'en-US').format(Math.round(val));
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-sidra-sand/40 shadow-luxury space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-sidra-sand/30">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-sidra-green/10 flex items-center justify-center text-sidra-green">
              <Calculator className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-sidra-sand-dark uppercase tracking-wider">
              {lang === 'ar' ? 'أداة الاستثمار الذكية' : 'Smart Investment Tool'}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-sidra-green">
            {t.investment.calcTitle}
          </h3>
          <p className="text-xs text-sidra-charcoal-muted max-w-xl">
            {t.investment.calcSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] px-3 py-1.5 rounded-full bg-sidra-sand-light text-sidra-charcoal font-semibold border border-sidra-sand/40">
            🇶🇦 {lang === 'ar' ? 'معايير السوق العقاري القطري' : 'Qatar Real Estate Metrics'}
          </span>
        </div>
      </div>

      {/* Grid: Inputs (Left) and Results (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sliders & Inputs */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Purchase Price */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-sidra-charcoal">
              <span>{t.investment.purchasePrice}</span>
              <span className="font-mono text-sidra-green text-sm bg-sidra-pearl px-2.5 py-1 rounded-md border border-sidra-sand/30">
                {formatCurrency(purchasePrice)} {t.common.currency}
              </span>
            </div>
            <input
              type="range"
              min={500000}
              max={15000000}
              step={50000}
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(Number(e.target.value))}
              className="w-full h-2 bg-sidra-sand-light rounded-lg appearance-none cursor-pointer accent-sidra-green"
            />
            <div className="flex justify-between text-[10px] text-sidra-charcoal-muted">
              <span>500,000 {t.common.currency}</span>
              <span>15,000,000 {t.common.currency}</span>
            </div>
          </div>

          {/* Expected Monthly Rent */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-sidra-charcoal">
              <span>{t.investment.monthlyRent}</span>
              <span className="font-mono text-sidra-green text-sm bg-sidra-pearl px-2.5 py-1 rounded-md border border-sidra-sand/30">
                {formatCurrency(monthlyRent)} {t.common.currency}
              </span>
            </div>
            <input
              type="range"
              min={4000}
              max={80000}
              step={500}
              value={monthlyRent}
              onChange={(e) => setMonthlyRent(Number(e.target.value))}
              className="w-full h-2 bg-sidra-sand-light rounded-lg appearance-none cursor-pointer accent-sidra-green"
            />
            <div className="flex justify-between text-[10px] text-sidra-charcoal-muted">
              <span>4,000 {t.common.currency}</span>
              <span>80,000 {t.common.currency}</span>
            </div>
          </div>

          {/* Service Charges */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-sidra-charcoal">
              <span>{t.investment.serviceCharges}</span>
              <span className="font-mono text-sidra-charcoal text-sm bg-sidra-pearl px-2.5 py-1 rounded-md border border-sidra-sand/30">
                {formatCurrency(serviceFees)} {t.common.currency}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50000}
              step={1000}
              value={serviceFees}
              onChange={(e) => setServiceFees(Number(e.target.value))}
              className="w-full h-2 bg-sidra-sand-light rounded-lg appearance-none cursor-pointer accent-sidra-green"
            />
          </div>

          {/* Maintenance / Vacancy Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-sidra-charcoal">
              <span>{t.investment.maintenanceRate} (%)</span>
              <span className="font-mono text-sidra-charcoal text-sm bg-sidra-pearl px-2.5 py-1 rounded-md border border-sidra-sand/30">
                {maintenancePercent}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={15}
              step={1}
              value={maintenancePercent}
              onChange={(e) => setMaintenancePercent(Number(e.target.value))}
              className="w-full h-2 bg-sidra-sand-light rounded-lg appearance-none cursor-pointer accent-sidra-green"
            />
          </div>

        </div>

        {/* Results Card (Right) */}
        <div className="lg:col-span-5 bg-sidra-pearl rounded-2xl p-6 border border-sidra-sand/40 space-y-6">
          
          <div className="space-y-4">
            
            {/* Net Yield (Highlighted Metric) */}
            <div className="p-5 rounded-xl bg-sidra-green text-white shadow-md space-y-1">
              <span className="text-xs text-sidra-sand uppercase tracking-wider block font-semibold">
                {t.investment.netYield}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {netYield.toFixed(2)}%
                </span>
                <span className="text-xs text-sidra-sand font-medium">/ {lang === 'ar' ? 'سنوياً' : 'per annum'}</span>
              </div>
              <p className="text-[11px] text-white/80 pt-1">
                {lang === 'ar' ? 'العائد الصافي بعد خصم رسوم الخدمة ومخصص الصيانة والإشغال' : 'Net return after deducting all service charges & maintenance allowances'}
              </p>
            </div>

            {/* Gross Yield & Net Annual Income Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white border border-sidra-sand/30 space-y-1">
                <span className="text-[11px] text-sidra-charcoal-muted block font-medium">
                  {t.investment.grossYield}
                </span>
                <span className="text-xl font-bold text-sidra-charcoal">
                  {grossYield.toFixed(2)}%
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white border border-sidra-sand/30 space-y-1">
                <span className="text-[11px] text-sidra-charcoal-muted block font-medium">
                  {lang === 'ar' ? 'صافي شهري' : 'Net Monthly'}
                </span>
                <span className="text-xl font-bold text-sidra-green">
                  {formatCurrency(monthlyNetCashFlow)} <span className="text-xs">{t.common.currency}</span>
                </span>
              </div>
            </div>

            {/* Total Annual Net Income */}
            <div className="p-4 rounded-xl bg-white border border-sidra-sand/30 flex items-center justify-between text-xs">
              <span className="text-sidra-charcoal font-semibold">{t.investment.annualNetIncome}</span>
              <span className="text-sm font-extrabold text-sidra-green font-mono">
                {formatCurrency(annualNetIncome)} {t.common.currency}
              </span>
            </div>

          </div>

          <button
            onClick={onBookConsultation}
            className="w-full py-3 px-4 rounded-xl bg-sidra-burgundy hover:bg-sidra-burgundy-dark text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>{t.investment.ctaConsult}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <p className="text-[10px] text-sidra-charcoal-muted text-center leading-relaxed">
            {t.investment.disclaimer}
          </p>

        </div>

      </div>

    </div>
  );
}
