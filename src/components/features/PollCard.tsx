import { Calendar, CheckCircle2, ChevronRight, Users, Wallet } from 'lucide-react';
import type { Poll } from '../../types/civic';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  getCategoryBadgeClass,
  getLeadingOption,
  getTotalVotes,
} from '../../utils/formatters';
import { Badge } from '../ui/Badge';

interface PollCardProps {
  poll: Poll;
  votedOptionId?: string;
  onOpen: (poll: Poll) => void;
  compact?: boolean;
}

export function PollCard({ poll, votedOptionId, onOpen, compact = false }: PollCardProps) {
  const totalVotes = getTotalVotes(poll);
  const leading = getLeadingOption(poll);
  const leadingPct = totalVotes > 0 ? Math.round((leading.votes / totalVotes) * 100) : 0;
  const hasVoted = Boolean(votedOptionId);
  const isOpen = poll.status === 'open';

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-white ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      } shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800/70`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge className={getCategoryBadgeClass(poll.category)}>{poll.category}</Badge>
        <div className="flex items-center gap-1.5">
          {hasVoted && (
            <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CheckCircle2 size={12} aria-hidden="true" />
              Voto registrado
            </Badge>
          )}
          <Badge
            className={
              isOpen
                ? 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }
          >
            {isOpen ? 'Aberta' : 'Encerrada'}
          </Badge>
        </div>
      </div>

      <h3 className="mt-3 text-base font-bold leading-snug tracking-tight text-slate-900 dark:text-white">
        {poll.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {poll.subtitle}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
          <Wallet size={14} className="shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span className="truncate font-semibold">{formatCurrency(poll.totalBudget)}</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
          <Users size={14} className="shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <span className="truncate font-semibold">{formatNumber(totalVotes)} votos</span>
        </div>
      </div>

      {leading && (
        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-medium text-slate-600 dark:text-slate-400">
              {isOpen ? 'Liderando:' : 'Mais votada:'}
            </span>
            <span className="font-bold text-slate-900 dark:text-white">{leadingPct}%</span>
          </div>
          <p className="mt-0.5 truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
            {leading.title}
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${leadingPct}%`, backgroundColor: leading.color }}
            />
          </div>
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <Calendar size={13} aria-hidden="true" />
          Até {formatDate(poll.deadline)}
        </span>
        <button
          type="button"
          onClick={() => onOpen(poll)}
          className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:scale-95 ${
            isOpen && !hasVoted
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {isOpen && !hasVoted ? 'Votar agora' : 'Ver detalhes'}
          <ChevronRight size={14} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
