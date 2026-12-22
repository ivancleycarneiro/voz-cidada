import { MapPin, Moon, Smartphone, Sun, Vote } from 'lucide-react';
import { REGIONS } from '../../data/seedData';
import type { RegionName } from '../../types/civic';

interface TopHeaderProps {
  title: string;
  region: RegionName;
  onChangeRegion: (region: RegionName) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isSplitView?: boolean;
  onToggleSplitView?: () => void;
  embeddedMobile?: boolean;
}

export function TopHeader({
  title,
  region,
  onChangeRegion,
  isDark,
  onToggleTheme,
  isSplitView = false,
  onToggleSplitView,
  embeddedMobile = false,
}: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-lg dark:border-slate-800/80 dark:bg-slate-900/85 sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-indigo-600 text-white ${
            embeddedMobile ? 'flex' : 'lg:hidden'
          }`}
        >
          <Vote size={17} strokeWidth={2.2} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
            {title}
          </h1>
          <p className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Piloto Municipal • Cascavel (PR)
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {!embeddedMobile && (
          <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 sm:flex dark:border-slate-700 dark:bg-slate-800">
            <MapPin size={14} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <label htmlFor="citizen-region-select" className="sr-only">
              Sua região
            </label>
            <select
              id="citizen-region-select"
              value={region}
              onChange={(event) => onChangeRegion(event.target.value as RegionName)}
              className="bg-transparent text-xs font-medium text-slate-700 outline-none dark:text-slate-200"
            >
              {REGIONS.map((item) => (
                <option key={item} value={item} className="dark:bg-slate-900">
                  {item}
                </option>
              ))}
            </select>
          </div>
        )}

        {onToggleSplitView && !embeddedMobile && (
          <button
            type="button"
            onClick={onToggleSplitView}
            className={`hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 xl:inline-flex ${
              isSplitView
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm hover:bg-indigo-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Smartphone size={15} aria-hidden="true" />
            {isSplitView ? 'Fechar Mobile' : 'Web + Mobile'}
          </button>
        )}

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
