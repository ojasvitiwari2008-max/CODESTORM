import { useState, useEffect } from 'react';
import { Star, ShieldAlert, BellRing, CheckCircle2, History, Timer, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Contest {
  id: number;
  platform: string;
  name: string;
  date: string;
  time: string;
  duration: string;
  conflict?: boolean;
  start: string;
}

export default function Contests() {
  const [contests, setContests] = useState<Contest[]>([]);
  const [timeLeft, setTimeLeft] = useState({ hours: '00', minutes: '00', seconds: '00' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch contests from our backend proxy
    const fetchContests = async () => {
      try {
        const response = await fetch('/api/contests');
        const data = await response.json();
        if (data && data.objects) {
          const formattedContests = data.objects
            .map((c: any) => ({
              id: c.id,
              platform: c.resource,
              name: c.event,
              date: new Date(c.start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              time: new Date(c.start).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' GMT',
              duration: typeof c.duration === 'number' 
                ? `${Math.floor(c.duration / 3600)}h ${Math.floor((c.duration % 3600) / 60)}m`
                : c.duration,
              start: c.start
            }))
            .sort((a: any, b: any) => new Date(a.start).getTime() - new Date(b.start).getTime());
          
          setContests(formattedContests);
        }
      } catch (error) {
        console.error('Error fetching contests:', error);
        // Don't show fake data if API fails
        setContests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchContests();
    // Refresh every 5 minutes
    const interval = setInterval(fetchContests, 300000);
    return () => clearInterval(interval);
  }, []);

  const featuredContest = contests.length > 0 ? contests[0] : null;
  const remainingContests = contests.slice(1);

  useEffect(() => {
    if (!featuredContest) return;
    
    const targetDate = new Date(featuredContest.start);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        // If the contest has started, we might want to refresh to get the next one
        clearInterval(timer);
        setTimeLeft({ hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const totalSeconds = Math.floor(distance / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setTimeLeft({
        hours: hours.toString().padStart(2, '0'),
        minutes: minutes.toString().padStart(2, '0'),
        seconds: seconds.toString().padStart(2, '0')
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [featuredContest]);

  const getRelativeTime = (isoString: string) => {
    const now = new Date().getTime();
    const target = new Date(isoString).getTime();
    const diff = target - now;
    
    if (diff < 0) return 'Started';
    
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `In ${days} day${days > 1 ? 's' : ''}`;
    if (hours > 0) return `In ${hours} hour${hours > 1 ? 's' : ''}`;
    return 'Starting soon';
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <section className="glass-card relative overflow-hidden p-8 lg:p-12 transition-all duration-300">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600&h=600"
            alt="Hero Decorative"
            className="object-cover w-full h-full"
          />
        </div>
        <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-[10px] font-bold uppercase tracking-widest mb-6">
              <Star size={12} className="fill-current" />
              Featured Contest
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              {featuredContest ? featuredContest.name : 'No Upcoming Contests'}
            </h1>
            <p className="text-on-surface-variant max-w-md mb-8 text-lg">
              {featuredContest 
                ? `Starts on ${featuredContest.date} at ${featuredContest.time.replace(' GMT', '')} local time.`
                : 'Check back later for new programming competitions and hackathons.'}
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href={`https://clist.by/oauth/authorize/?response_type=code&client_id=${import.meta.env.VITE_CLIST_CLIENT_ID || 'fRtBUcdHLP4K7KdIRJDyTCOsJaKFF1ykZIeaOsOA'}&redirect_uri=${encodeURIComponent(import.meta.env.VITE_CLIST_REDIRECT_URI || 'http://localhost:3000/api/auth/callback/clist')}`}
                className="px-8 py-3 bg-secondary hover:bg-secondary/80 text-surface-container-lowest font-extrabold rounded-xl transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] active:scale-95 flex items-center gap-2"
              >
                Connect Clist
              </a>
              {featuredContest && (
                <button className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 transition-all active:scale-95">
                  View Details
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-col items-center lg:items-end">
            <div className="text-on-surface-variant uppercase text-xs font-bold tracking-[0.2em] mb-2">Starts In</div>
            <div className="font-mono text-5xl md:text-7xl font-black text-white flex gap-4 tracking-tighter">
              <span className="text-secondary drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">{timeLeft.hours}</span>
              <span className="text-white/20">:</span>
              <span className="text-secondary drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">{timeLeft.minutes}</span>
              <span className="text-white/20">:</span>
              <span className="text-secondary drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">{timeLeft.seconds}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 glass-card p-6 transition-all duration-300">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Upcoming Schedule</h3>
            <span className="text-on-surface-variant text-sm font-medium">{remainingContests.length} More Events</span>
          </div>
          <div className="space-y-3">
            {loading ? (
              <div className="flex justify-center py-10">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary"></div>
              </div>
            ) : remainingContests.length === 0 ? (
              <div className="text-center py-10 text-on-surface-variant">No other upcoming contests found.</div>
            ) : remainingContests.map((contest) => (
              <div key={contest.id} className="glass-card hover:border-secondary/30 transition-all group p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex flex-col items-center justify-center border border-secondary/20">
                    <span className="text-[10px] font-bold text-secondary uppercase leading-none mb-1">{contest.date.split(' ')[0]}</span>
                    <span className="text-lg font-black text-white leading-none">{contest.date.split(' ')[1]}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white group-hover:text-secondary transition-colors line-clamp-1">{contest.name}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-on-surface-variant flex items-center gap-1">
                        <Timer size={12} /> {contest.time.replace(' GMT', '')}
                      </span>
                      <span className="text-xs text-on-surface-variant flex items-center gap-1">
                        <Calendar size={12} /> {contest.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline-block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider bg-white/5 px-2 py-1 rounded">
                    {getRelativeTime(contest.start)}
                  </span>
                  <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-on-surface-variant hover:text-white hover:bg-white/10 transition-all">
                    <BellRing size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-4 glass-card p-6">
          <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { name: 'Longest Palindromic Substring', time: '15 mins ago', status: 'success' },
              { name: 'Container With Most Water', time: '1 hour ago', status: 'success' },
              { name: 'Regular Expression Matching', time: '3 hours ago', status: 'partial' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-on-surface">{item.name}</span>
                  <span className="text-[10px] text-on-surface-variant">{item.status === 'success' ? 'Solved' : 'Partial'} • {item.time}</span>
                </div>
                {item.status === 'success' ? (
                  <CheckCircle2 size={16} className="text-emerald-500" />
                ) : (
                  <History size={16} className="text-amber-500" />
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
