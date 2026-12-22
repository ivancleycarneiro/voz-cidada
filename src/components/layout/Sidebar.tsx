import {
  BarChart3,
  Home,
  MessageSquareText,
  Settings2,
  Vote,
  ShieldCheck,
} from 'lucide-react';
import type { ViewTab } from '../../types/civic';

export const NAV_ITEMS: Array<{
  id: ViewTab;
  label: string;
  shortLabel: string;
  icon: typeof Home;
}> = [
  { id: 'dashboard', label: 'Início', shortLabel: 'Início', icon: Home },
  { id: 'polls', label: 'Enquetes', shortLabel: 'Enquetes', icon: Vote },
  { id: 'results', label: 'Resultados', shortLabel: 'Gráficos', icon: BarChart3 },
  { id: 'suggestions', label: 'Sugestões', shortLabel: 'Mural', icon: MessageSquareText },
  { id: 'admin', label: 'Gestão Pública', shortLabel: 'Gestão', icon: Settings2 },
];

interface SidebarProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  openCount: number;
}

export function Sidebar({ activeTab, onSelectTab, openCount }: SidebarProps) {
  return (
    <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white lg:dark:border-slate-800 lg:dark:bg-slate-900">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6 dark:border-slate-800">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-indigo-600 text-white shadow-sm">
          <Vote size={20} strokeWidth={2.2} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-base font-bold tracking-tight text-slate-900 dark:text-white">
            VozCidadã
          </p>
          <p className="truncate text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
            Orçamento Participativo
          </p>
        </div>
      </div>

      <nav aria-label="Navegação principal" className="flex-1 space-y-1 p-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700 shadow-sm dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon size={18} strokeWidth={isActive ? 2.2 : 2} aria-hidden="true" />
                {item.label}
              </span>
              {item.id === 'polls' && openCount > 0 && (
                <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {openCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="m-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-start gap-2.5">
          <ShieldCheck
            size={18}
            className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white">
              Ambiente Piloto
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              Dados simulados para demonstração acadêmica. Evolução futura prevê login Gov.br e LGPD.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
