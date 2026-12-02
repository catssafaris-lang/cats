import { Sun, Cloud, Leaf } from 'lucide-react';

const seasons = [
  { name: 'Low Season', months: '6 Jan – 30 Apr', icon: Leaf, color: 'text-green-600', bg: 'bg-green-50 border-green-200', desc: 'Our best-value rates. January to March is usually warm and dry with good game viewing; the long rains commonly begin in April, bringing green landscapes and fewer vehicles. Calving in the southern Serengeti (Tanzania) is usually around January to March, depending on rainfall.' },
  { name: 'High Season', months: '1 May – 30 Jun & 1 Nov – 19 Dec', icon: Cloud, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', desc: 'May can still be wet; June turns drier as the bush thins. November brings the short rains, usually as brief afternoon showers. Good game viewing with fewer visitors than peak season.' },
  { name: 'Peak Season', months: '1 Jul – 31 Oct, 20 Dec – 5 Jan & Easter', icon: Sun, color: 'text-red-600', bg: 'bg-red-50 border-red-200', desc: 'Dry-season game viewing and the Great Migration, which is usually in the Masai Mara from about July to October (timing depends on rainfall). Includes the Christmas, New Year and Easter holidays, when supplements apply. Peak-season bookings are non-refundable under our Booking Terms.' },
];

export default function SeasonGuide() {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-stone-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Safari Season Guide</h2>
      <div className="grid gap-4">
        {seasons.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.name} className={`rounded-xl p-4 border ${s.bg}`}>
              <div className="flex items-center gap-2 mb-1">
                <Icon className={`w-5 h-5 ${s.color}`} />
                <span className="font-bold text-gray-900">{s.name}</span>
                <span className="text-xs text-gray-500 ml-auto">{s.months}</span>
              </div>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
