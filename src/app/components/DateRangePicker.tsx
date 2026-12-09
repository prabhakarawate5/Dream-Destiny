import { Calendar } from 'lucide-react';
import { addDays, formatDate } from '../data/pricing';

interface Props {
  days: number;            // fixed package length – end date is calculated, so the price is always right
  value?: string;
  onDateChange: (checkIn: string, checkOut: string) => void;
}

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function DateRangePicker({ days, value = '', onDateChange }: Props) {
  const min = addDays(todayISO(), 2); // earliest start: 2 days from today
  const end = value ? addDays(value, days - 1) : '';
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-gray-700 mb-2">Trip start date</label>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="date" value={value} min={min} required
            onChange={(e) => e.target.value && onDateChange(e.target.value, addDays(e.target.value, days - 1))}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      {value && (
        <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg text-sm">
          <span className="text-gray-700">{days}-day package · ends</span>
          <span className="text-blue-600">{formatDate(end)}</span>
        </div>
      )}
    </div>
  );
}
