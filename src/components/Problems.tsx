import { CheckCircle2, History, Bookmark, CalendarIcon, ChevronLeft, ChevronRight, Bolt } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Problems() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-white mb-2">Problem Discovery</h1>
        <p className="text-on-surface-variant font-medium">Master your syntax and optimize your logical flow.</p>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Suggested Problem Card */}
        <section className="col-span-12 lg:col-span-8">
          <div className="glass-card p-10 relative overflow-hidden group min-h-[380px] flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none bg-gradient-to-l from-secondary to-transparent"></div>
            <div className="relative z-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container/20 border border-secondary/30 text-secondary text-[10px] font-bold tracking-widest mb-6">
                SUGGESTED FOR YOU
              </span>
              <h2 className="text-5xl font-bold text-white mb-4">Valid Palindrome II</h2>
              <p className="text-on-surface-variant text-lg mb-8 max-w-xl">
                <span className="text-secondary font-semibold">Why this?</span> To improve your String Manipulation and Two-Pointer efficiency. Based on your recent performance in "Longest Palindromic Substring".
              </p>
              <div className="flex items-center gap-6">
                <button className="bg-secondary text-surface-container-lowest font-bold px-8 py-4 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-300">
                  Solve Now
                </button>
                <button className="flex items-center gap-2 text-white font-semibold hover:text-secondary transition-colors">
                  <Bookmark size={20} />
                  Save for later
                </button>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-[32px] border-white/5 rounded-full blur-2xl"></div>
          </div>
        </section>

        {/* Recent Activity Feed */}
        <section className="col-span-12 lg:col-span-4">
          <div className="glass-card p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
              <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
              <span className="text-sm text-white/40 hover:text-white cursor-pointer underline">View all</span>
            </div>
            <div className="space-y-4 flex-1">
              {[
                { platform: 'CC', name: 'Longest Common Subsequence', time: '12 min ago', status: 'success' },
                { platform: 'CF', name: 'Binary Search Tree', time: '2 hours ago', status: 'pending' },
                { platform: 'LC', name: 'Reverse Integer', time: 'Yesterday', status: 'failed' },
                { platform: 'LC', name: 'Two Sum', time: 'Yesterday', status: 'success' },
                { platform: 'CF', name: 'Network Topology', time: '3 days ago', status: 'history' },
              ].map((activity, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-secondary">
                      {activity.platform}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white group-hover:text-secondary transition-colors">{activity.name}</p>
                      <p className="text-[10px] text-white/40">{activity.time}</p>
                    </div>
                  </div>
                  {activity.status === 'success' && <CheckCircle2 size={16} className="text-emerald-500" />}
                  {activity.status === 'pending' && <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />}
                  {activity.status === 'failed' && <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />}
                  {activity.status === 'history' && <History size={16} className="text-white/20" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Daily Challenges */}
        <section className="col-span-12 mt-4">
          <div className="flex items-center gap-4 mb-6">
            <CalendarIcon size={20} className="text-secondary" />
            <h3 className="text-lg font-semibold text-white">Daily Challenges</h3>
            <div className="h-[1px] flex-1 bg-white/10 ml-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'LRU Cache', platform: 'LeetCode', diff: 'MEDIUM', tag: 'Data Structures', color: 'text-amber-400', border: 'border-cyan-500/30' },
              { title: 'Array Reconstruction', platform: 'Codeforces', diff: 'EASY', tag: 'Constructive', color: 'text-emerald-400' },
              { title: 'Starters 112: Prob F', platform: 'CodeChef', diff: 'HARD', tag: 'Graph Theory', color: 'text-rose-400' },
            ].map((challenge) => (
              <div key={challenge.title} className={cn("glass-card p-6 group cursor-pointer hover:bg-white/10 transition-all", challenge.border)}>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                    <History size={20} className="text-secondary" />
                  </div>
                  <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10", challenge.color)}>
                    {challenge.diff}
                  </span>
                </div>
                <h4 className="text-white font-bold text-lg mb-1 group-hover:text-secondary transition-colors">{challenge.title}</h4>
                <p className="text-white/40 text-xs mb-4">{challenge.platform} • {challenge.tag}</p>
                <div className="flex items-center gap-2 text-secondary text-xs font-bold">
                  <span>Ends in 4h</span>
                </div>
              </div>
            ))}
            <div className="glass-card p-6 border-dashed border-white/20 flex flex-col items-center justify-center text-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <span className="text-2xl text-white/40">+</span>
              </div>
              <p className="text-white font-semibold text-sm">Connect Platform</p>
              <p className="text-white/20 text-[10px] mt-1">Import your progress</p>
            </div>
          </div>
        </section>

        {/* Topics Section */}
        <section className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="glass-card p-6 col-span-1 md:col-span-2 bg-gradient-to-br from-white/5 to-transparent">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Popular Topics</h3>
              <div className="flex gap-2">
                <ChevronLeft size={20} className="text-white/40 hover:text-white cursor-pointer" />
                <ChevronRight size={20} className="text-white/40 hover:text-white cursor-pointer" />
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {['Graphs', 'Math', 'DP', 'Sorting'].map((topic) => (
                <div key={topic} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-secondary transition-colors cursor-pointer text-center">
                  <Bookmark size={20} className="text-secondary mx-auto mb-2" />
                  <p className="text-xs font-bold text-white">{topic}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 flex flex-col items-center justify-center bg-gradient-to-br from-cyan-900/10 to-transparent">
            <img 
              src="https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&q=80&w=300&h=300"
              alt="Neural Structure"
              className="w-32 h-32 rounded-2xl mb-4 object-cover shadow-2xl"
            />
            <h4 className="text-white font-bold text-center">Practice Mode</h4>
            <p className="text-on-surface-variant text-xs text-center mt-2 px-6">Enter an immersive environment for deep logic training.</p>
            <button className="mt-6 text-secondary text-[10px] font-black border-b border-secondary/40 pb-1 hover:border-secondary transition-all uppercase tracking-widest">
              START SESSION
            </button>
          </div>
        </section>
      </div>

      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-secondary text-surface-container-lowest shadow-[0_0_20px_rgba(14,165,233,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
        <Bolt className="fill-current" />
      </button>
    </div>
  );
}
