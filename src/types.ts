export type Screen = 'dashboard' | 'problems' | 'contests' | 'leaderboard' | 'settings';

export interface Breadcrumb {
  label: string;
  href?: string;
  active?: boolean;
}
