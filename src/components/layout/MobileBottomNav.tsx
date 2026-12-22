import type { ViewTab } from '../../types/civic';
import { NAV_ITEMS } from './Sidebar';

interface MobileBottomNavProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  embedded?: boolean;
}

export function MobileBottomNav({
  activeTab,
  onSelectTab,
  embedded = false,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navegação mobile"
      className={`${
        embedded ? 'sticky bottom-0' : 'fixed bottom-0 left-0 right-0 lg:hidden'
      } z-30 border-t border-slate-200/90 bg-white/95 px-1 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-lg dark:border-slate-800/90 dark:bg-slate-900/95`}
    >
      <ul className="grid grid-cols-5 gap-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon size={18} strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
                <span className="truncate">{item.shortLabel}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
