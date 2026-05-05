import { Bolt, LayoutDashboard, Code2, Trophy, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Screen } from '@/types';

interface SidebarProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function Sidebar({ currentScreen, onNavigate }: SidebarProps) {
  const navItems = [
    { id: 'dashboard' as Screen, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'problems' as Screen, label: 'Problems', icon: Code2 },
    { id: 'leaderboard' as Screen, label: 'Rankings', icon: Trophy },
    { id: 'settings' as Screen, label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-surface-container-lowest/30 backdrop-blur-2xl border-r border-white/10 py-8 z-40 hidden md:flex flex-col">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary to-secondary-container flex items-center justify-center shadow-[0_0_15px_rgba(137,206,255,0.4)]">
          <Bolt className="text-surface font-bold fill-current" />
        </div>
        <div>
          <p className="text-lg font-bold text-white leading-none tracking-tight">NEURAL_LINK</p>
          <p className="text-[10px] text-secondary uppercase tracking-widest mt-1 font-bold">Rank: 1284</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 px-3">
        {navItems.map((item) => (
          <a
            key={item.id}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (item.id !== 'settings') onNavigate(item.id);
            }}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 border",
              currentScreen === item.id
                ? "bg-secondary/10 text-white border-secondary/20 shadow-[0_0_10px_rgba(137,206,255,0.1)]"
                : "text-on-surface-variant border-transparent hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon size={20} />
            <span className="font-semibold">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="px-4 mt-auto">
        <div className="p-4 rounded-xl bg-secondary/5 border border-secondary/20 text-center">
          <p className="text-on-surface-variant text-xs mb-3 font-medium">Reach Legend Status</p>
          <button className="w-full py-2 px-4 rounded-lg bg-secondary text-surface font-black text-xs hover:bg-white transition-colors duration-300 shadow-lg shadow-secondary/30 uppercase tracking-wider">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </aside>
  );
}
