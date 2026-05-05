import { Search, Bell, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Screen } from '@/types';

interface HeaderProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function Header({ currentScreen, onNavigate }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 h-16 bg-surface-container-lowest/40 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-6">
      <div className="flex items-center gap-8">
        <span className="text-xl font-black tracking-tighter text-white uppercase flex items-center gap-2">
          <span className="w-2 h-6 bg-secondary rounded-full shadow-[0_0_12px_#89ceff]"></span>
          CODESTORM
        </span>
        <nav className="hidden md:flex gap-6">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('dashboard');
            }}
            className={cn(
              "py-1 transition-all duration-300 px-2 rounded",
              currentScreen === 'dashboard'
                ? "text-white font-bold border-b-2 border-secondary"
                : "text-on-surface-variant font-medium hover:bg-white/5 hover:text-white"
            )}
          >
            Overview
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contests');
            }}
            className={cn(
              "py-1 transition-all duration-300 px-2 rounded",
              currentScreen === 'contests'
                ? "text-white font-bold border-b-2 border-secondary"
                : "text-on-surface-variant font-medium hover:bg-white/5 hover:text-white"
            )}
          >
            Contests
          </a>
          <a
            href="#"
            className="text-on-surface-variant font-medium hover:bg-white/5 hover:text-white px-2 py-1 rounded transition-all duration-300"
          >
            Collaborate
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search size={20} className="text-on-surface-variant group-hover:text-white cursor-pointer transition-colors" />
        </div>
        <Bell size={20} className="text-on-surface-variant hover:text-white cursor-pointer transition-colors" />
        <Terminal size={20} className="text-on-surface-variant hover:text-white cursor-pointer transition-colors" />
        <div className="w-8 h-8 rounded-full border border-secondary/30 overflow-hidden ring-2 ring-secondary/10">
          <img
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100&h=100"
            alt="User"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
