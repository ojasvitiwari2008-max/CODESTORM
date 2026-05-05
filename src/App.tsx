/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Screen } from '@/types';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Dashboard from '@/components/Dashboard';
import Problems from '@/components/Problems';
import Contests from '@/components/Contests';
import Leaderboard from '@/components/Leaderboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'problems':
        return <Problems />;
      case 'contests':
        return <Contests />;
      case 'leaderboard':
        return <Leaderboard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-surface-container-lowest text-on-surface">
      <Header currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      <Sidebar currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      
      <main className="flex-1 md:ml-64 pt-24 px-6 md:px-10 pb-12 overflow-x-hidden">
        <div className="max-w-[1400px] mx-auto">
          {renderScreen()}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest/40 backdrop-blur-xl border-t border-white/10 flex justify-around items-center py-3 z-50">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className={`flex flex-col items-center gap-1 ${currentScreen === 'dashboard' ? 'text-secondary' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('problems')}
          className={`flex flex-col items-center gap-1 ${currentScreen === 'problems' ? 'text-secondary' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined">code</span>
          <span className="text-[10px] font-bold">Solve</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('leaderboard')}
          className={`flex flex-col items-center gap-1 ${currentScreen === 'leaderboard' ? 'text-secondary' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined">leaderboard</span>
          <span className="text-[10px] font-bold">Rank</span>
        </button>
        <button 
          className="flex flex-col items-center gap-1 text-on-surface-variant"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px] font-bold">Menu</span>
        </button>
      </nav>
    </div>
  );
}

