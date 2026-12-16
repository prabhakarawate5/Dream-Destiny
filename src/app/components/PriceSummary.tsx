import { ShieldCheck } from 'lucide-react';
import { PriceBreakdown, formatINR } from '../data/pricing';

export function PriceSummary({ p, showTrust = true }: { p: PriceBreakdown; showTrust?: boolean }) {
  const row = 'flex justify-between text-sm py-1.5';
  const seasonDiff = (p.seasonPerPerson - p.basePerPerson) * p.guests;
  return (
    <div>
      <div className={row}><span className="text-gray-600">Package price ({formatINR(p.basePerPerson)} × {p.guests})</span><span>{formatINR(p.basePerPerson * p.guests)}</span></div>
      {p.seasonPct !== 0 && (
        <div className={row}>
          <span className="text-gray-600">{p.season} rate ({p.seasonPct > 0 ? '+' : ''}{p.seasonPct}%)</span>
          <span className={seasonDiff < 0 ? 'text-green-600' : ''}>{seasonDiff < 0 ? '−' : '+'}{formatINR(Math.abs(seasonDiff))}</span>
        </div>
      )}
      {p.groupDiscount > 0 && (
        <div className={row}><span className="text-green-700">Group discount ({p.groupDiscountPct}%)</span><span className="text-green-700">−{formatINR(p.groupDiscount)}</span></div>
      )}
      {p.dealDiscount > 0 && (
        <div className={row}><span className="text-green-700">Deal discount ({p.dealPct}%)</span><span className="text-green-700">−{formatINR(p.dealDiscount)}</span></div>
      )}
      <div className={row}><span className="text-gray-600">GST ({Math.round(p.gstRate * 100)}%)</span><span>+{formatINR(p.gst)}</span></div>
      <div className="flex justify-between items-baseline pt-3 mt-2 border-t border-gray-300">
        <span className="text-gray-900">Total payable</span>
        <span className="text-blue-600 text-2xl">{formatINR(p.total)}</span>
      </div>
      <p className="text-xs text-gray-500 text-right mt-1">≈ {formatINR(p.perPersonAllIn)} per person, all taxes included</p>
      {showTrust && (
        <div className="mt-4 flex gap-2 text-xs text-gray-600 bg-green-50 border border-green-200 rounded-lg p-3">
          <ShieldCheck className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
          <span>Final price. No booking fee, no payment fee, no hidden charges. Free cancellation up to 24 hours before departure.</span>
        </div>
      )}
    </div>
  );
}
