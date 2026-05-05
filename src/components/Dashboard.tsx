import { TrendingUp, Flame, ChevronDown, BarChart3 } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';

const data = [
  { name: 'JAN', value: 80 },
  { name: 'FEB', value: 65 },
  { name: 'MAR', value: 75 },
  { name: 'APR', value: 85 },
  { name: 'MAY', value: 100 },
];

export default function Dashboard() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Global Performance Overview</h1>
        <p className="text-on-surface-variant font-medium">Unified analytics across all competitive platforms.</p>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {/* Performance Area Chart */}
        <section className="glass-card rounded-2xl p-8 relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/15 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="flex justify-between items-start mb-10 relative z-10">
            <div>
              <span className="text-[10px] text-secondary uppercase tracking-[0.2em] font-bold">Platform Sync Status: Optimized</span>
              <h2 className="text-lg font-semibold text-white mt-1">Contest Performance Analytics</h2>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 text-white text-xs font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-all backdrop-blur-md">
              All Platforms <ChevronDown size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <div className="md:col-span-4 flex flex-col justify-center border-r border-white/10 pr-8">
              <span className="text-[10px] text-on-surface-variant uppercase mb-2 font-bold tracking-wider">Normalized Global Power Score</span>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-bold text-white tracking-tighter drop-shadow-[0_0_15px_rgba(137,206,255,0.2)]">2,450</span>
                <span className="text-secondary flex items-center text-sm font-bold">
                  <TrendingUp size={14} className="mr-1" /> +124
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div>
                  <p className="text-[10px] text-on-surface-variant mb-1 font-semibold uppercase">Rating</p>
                  <p className="text-white font-bold">2,108</p>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant mb-1 font-semibold uppercase">Ranking</p>
                  <p className="text-white font-bold">#1,284</p>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant mb-1 font-semibold uppercase">Attended</p>
                  <p className="text-white font-bold flex items-center gap-1">
                    <Flame size={14} className="text-amber-400 fill-current" /> 14
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#89ceff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#89ceff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(5, 20, 36, 0.8)', borderColor: 'rgba(137, 206, 255, 0.2)', color: '#fff' }}
                    itemStyle={{ color: '#89ceff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#89ceff" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 glass-card rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px]">
            <div className="relative w-64 h-64">
              <svg className="w-full h-full -rotate-90">
                <circle cx="128" cy="128" r="110" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="20" />
                <circle cx="128" cy="128" r="110" fill="transparent" stroke="#00a2e6" strokeWidth="20" strokeDasharray="691" strokeDashoffset="300" strokeLinecap="round" />
                <circle cx="128" cy="128" r="110" fill="transparent" stroke="#89ceff" strokeWidth="20" strokeDasharray="691" strokeDashoffset="600" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-white">44 <span className="text-on-surface-variant text-xl">/ 3920</span></span>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-1">Total Solved</span>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-secondary/15 rounded-full border border-secondary/30">
              <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_#89ceff]"></span>
              <span className="text-sm text-white font-medium">1 Attempting Currently</span>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Easy', value: '22/941', color: 'text-emerald-400', border: 'hover:border-emerald-500/50' },
                { label: 'Medium', value: '18/2204', color: 'text-amber-400', border: 'hover:border-amber-500/50' },
                { label: 'Hard', value: '4/775', color: 'text-rose-400', border: 'hover:border-rose-500/50' },
              ].map((diff) => (
                <div key={diff.label} className={cn("glass-card bg-white/5 p-5 rounded-2xl border border-white/10 transition-all group relative", diff.border)}>
                  <span className={cn("text-[10px] uppercase mb-1 block font-bold", diff.color)}>{diff.label}</span>
                  <p className="text-xl font-semibold text-white">{diff.value}</p>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-8 flex-1">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-lg font-semibold text-white">Language Distribution</h3>
                <BarChart3 size={20} className="text-on-surface-variant/30" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="#89ceff" strokeWidth="12" strokeDasharray="440" strokeDashoffset="0" strokeOpacity="0.8" />
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="#00a2e6" strokeWidth="12" strokeDasharray="440" strokeDashoffset="120" strokeOpacity="0.9" />
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="#dce1fb" strokeWidth="12" strokeDasharray="440" strokeDashoffset="280" strokeOpacity="1" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-white text-[10px] font-bold uppercase tracking-widest">Langs</span>
                    <span className="text-secondary text-2xl font-black">4</span>
                  </div>
                </div>
                <div className="space-y-5">
                  {[
                    { lang: 'C++', percent: 68, color: 'bg-secondary' },
                    { lang: 'Python', percent: 18, color: 'bg-secondary-container' },
                    { lang: 'Java', percent: 10, color: 'bg-primary' },
                    { lang: 'Kotlin', percent: 4, color: 'bg-primary-fixed-dim' },
                  ].map((item) => (
                    <div key={item.lang}>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-white/90 font-bold">{item.lang}</span>
                        <span className="text-on-surface-variant/70 font-mono font-bold">{item.percent}%</span>
                      </div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full shadow-[0_0_10px_rgba(137,206,255,0.6)]", item.color)} 
                          style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
