import { Users, Flag, Star, TrendingUp, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Leaderboard() {
  const ranks = [
    { rank: 1, name: 'hyper_coder', points: '24,580', level: 'Grandmaster', attended: 142, img: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=100&h=100', glow: 'border-yellow-500/50 shadow-[0_0_15px_rgba(255,215,0,0.15)] bg-yellow-500/5', rankColor: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' },
    { rank: 2, name: 'algo_queen', points: '23,910', level: 'Master', attended: 128, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100', glow: 'border-slate-400/50 shadow-[0_0_15px_rgba(192,192,192,0.15)]', rankColor: 'bg-slate-400/10 text-slate-300 border-slate-400/30' },
    { rank: 3, name: 'binary_bot', points: '22,450', level: 'Master', attended: 115, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100', glow: 'border-amber-700/50 shadow-[0_0_15px_rgba(205,127,50,0.15)]', rankColor: 'bg-orange-700/10 text-orange-500 border-orange-700/30' },
    { rank: 4, name: 'dev_guru_99', points: '21,800', level: 'Candidate Master', attended: 98, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100' },
    { rank: 5, name: 'stack_overflowed', points: '21,120', level: 'Candidate Master', attended: 104, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100' },
    { rank: 6, name: 'lambda_lambda', points: '20,540', level: 'Expert', attended: 87, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Global Ranking</h1>
          <p className="text-on-surface-variant flex items-center gap-2">
            <Users size={16} className="text-secondary" />
            Total Participants: 12,450
          </p>
        </div>
        <div className="flex p-1 bg-surface-container-highest/80 rounded-xl border border-white/10 backdrop-blur-md w-fit">
          <button className="px-6 py-2 rounded-lg bg-secondary text-surface font-bold shadow-lg shadow-secondary/20 transition-all duration-300">
            Global
          </button>
          <button className="px-6 py-2 rounded-lg text-on-surface-variant hover:text-white transition-all duration-300">
            Friends Only
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-12 px-8 py-3 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest border-b border-white/5">
          <div className="col-span-1">Rank</div>
          <div className="col-span-4">Developer</div>
          <div className="col-span-2 text-center">Region</div>
          <div className="col-span-2 text-center">Attended</div>
          <div className="col-span-3 text-right pr-4">Unified Score</div>
        </div>

        {ranks.map((item) => (
          <div 
            key={item.rank} 
            className={cn(
              "group relative grid grid-cols-12 items-center px-8 py-4 glass-card rounded-[20px] transition-all",
              item.glow || ""
            )}
          >
            <div className="col-span-1">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-black text-lg border", item.rankColor || "text-on-surface-variant border-white/5")}>
                {item.rank}
              </div>
            </div>
            <div className="col-span-4 flex items-center gap-4">
              <img 
                src={item.img} 
                className={cn("w-12 h-12 rounded-xl object-cover", item.rank <= 3 ? "border-2" : "border border-white/10")} 
                alt={item.name} 
              />
              <div>
                <div className="text-white font-bold text-lg">{item.name}</div>
                <div className="text-[10px] flex items-center gap-1 text-on-surface-variant font-mono uppercase">
                  {item.rank === 1 && <Star size={10} className="text-yellow-500 fill-current" />}
                  {item.level}
                </div>
              </div>
            </div>
            <div className="col-span-2 flex justify-center">
              <Flag size={18} className="text-on-surface-variant" />
            </div>
            <div className="col-span-2 text-center font-mono text-on-surface">{item.attended}</div>
            <div className="col-span-3 text-right pr-4">
              <div className={cn("font-black text-2xl tracking-tighter", item.rank === 1 ? "text-yellow-400" : "text-white")}>
                {item.points}
              </div>
              {item.rank === 1 && <div className="text-[10px] text-on-surface-variant uppercase tracking-tighter">codestorm points</div>}
            </div>
          </div>
        ))}
      </div>

      {/* User Status Bar */}
      <div className="fixed bottom-0 left-64 right-0 p-4 z-40">
        <div className="glass-card bg-surface-container-highest/60 border-secondary/40 rounded-2xl h-24 px-10 flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.6)]">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="text-secondary font-black text-3xl">#1,284</div>
              <div className="h-8 w-[1px] bg-white/10"></div>
            </div>
            <div className="flex items-center gap-3">
              <img 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100&h=100" 
                className="w-12 h-12 rounded-full border-2 border-secondary object-cover" 
                alt="Me" 
              />
              <div>
                <div className="text-white font-bold text-lg">Ryan_RJ <span className="text-xs text-secondary font-medium ml-2 font-mono tracking-tighter">(You)</span></div>
                <div className="flex items-center gap-2">
                  <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] border border-emerald-500/20 font-bold flex items-center gap-1">
                     <TrendingUp size={10} /> ▲ 42
                  </div>
                  <div className="text-[10px] text-on-surface-variant font-mono uppercase">Specialist</div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-12">
            <div className="text-center">
              <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-1">Weekly Growth</div>
              <div className="text-emerald-400 font-bold font-mono">+12.4%</div>
            </div>
            <div className="text-right">
              <div className="text-white font-black text-3xl tracking-tighter">8,420</div>
              <div className="text-[10px] text-secondary uppercase font-bold tracking-widest">Current Score</div>
            </div>
            <button className="bg-secondary hover:bg-secondary/80 text-surface font-black px-8 py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-secondary/20">
              ANALYZE RANK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
