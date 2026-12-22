import { useMemo, useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { CATEGORIES } from '../../data/seedData';
import type { Poll, PollCategory, PollStatus } from '../../types/civic';
import { PollCard } from './PollCard';

interface PollsViewProps {
  polls: Poll[];
  userVotes: Record<string, string>;
  onOpenPoll: (poll: Poll) => void;
  compact?: boolean;
}

export function PollsView({ polls, userVotes, onOpenPoll, compact = false }: PollsViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PollStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | PollCategory>('all');

  const filteredPolls = useMemo(() => {
    const query = search.trim().toLowerCase();
    return polls.filter((poll) => {
      if (statusFilter !== 'all' && poll.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && poll.category !== categoryFilter) return false;
      if (query) {
        const matchTitle = poll.title.toLowerCase().includes(query);
        const matchSubtitle = poll.subtitle.toLowerCase().includes(query);
        const matchOption = poll.options.some((opt) => opt.title.toLowerCase().includes(query));
        if (!matchTitle && !matchSubtitle && !matchOption) return false;
      }
      return true;
    });
  }, [polls, search, statusFilter, categoryFilter]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
          <div className="relative md:col-span-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="poll-search" className="sr-only">
              Buscar enquete
            </label>
            <input
              id="poll-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar pauta ou opção..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={15} className="shrink-0 text-slate-400" aria-hidden="true" />
            <label htmlFor="poll-status-filter" className="sr-only">
              Filtrar por status
            </label>
            <select
              id="poll-status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as 'all' | PollStatus)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">Todos os status</option>
              <option value="open">Apenas abertas</option>
              <option value="closed">Apenas encerradas</option>
            </select>
          </div>

          <div>
            <label htmlFor="poll-category-filter" className="sr-only">
              Filtrar por categoria
            </label>
            <select
              id="poll-category-filter"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value as 'all' | PollCategory)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">Todas as categorias</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredPolls.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Nenhuma enquete encontrada.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Ajuste os filtros ou a busca para visualizar outras consultas públicas.
          </p>
        </div>
      ) : (
        <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
          {filteredPolls.map((poll) => (
            <PollCard
              key={poll.id}
              poll={poll}
              votedOptionId={userVotes[poll.id]}
              onOpen={onOpenPoll}
              compact={compact}
            />
          ))}
        </div>
      )}
    </div>
  );
}
