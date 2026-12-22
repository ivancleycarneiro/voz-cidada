import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react';
import { REGIONS } from '../../data/seedData';
import type { Poll, RegionName } from '../../types/civic';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  getCategoryBadgeClass,
  getTotalVotes,
} from '../../utils/formatters';
import { Badge } from '../ui/Badge';

interface PollDetailModalProps {
  poll: Poll | null;
  votedOptionId?: string;
  defaultRegion: RegionName;
  onClose: () => void;
  onVote: (pollId: string, optionId: string, region: RegionName, comment?: string) => void;
}

export function PollDetailModal({
  poll,
  votedOptionId,
  defaultRegion,
  onClose,
  onVote,
}: PollDetailModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  const [region, setRegion] = useState<RegionName>(defaultRegion);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setSelectedOptionId(votedOptionId ?? '');
    setRegion(defaultRegion);
    setComment('');
    setError('');
  }, [poll?.id, votedOptionId, defaultRegion]);

  useEffect(() => {
    if (!poll) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [poll, onClose]);

  if (!poll) return null;

  const totalVotes = getTotalVotes(poll);
  const hasVoted = Boolean(votedOptionId);
  const isOpen = poll.status === 'open';

  const handleConfirmVote = () => {
    if (!selectedOptionId) {
      setError('Selecione uma das opções acima antes de confirmar seu voto.');
      return;
    }
    setError('');
    onVote(poll.id, selectedOptionId, region, comment.trim() || undefined);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poll-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="thin-scroll max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white/95 p-5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={getCategoryBadgeClass(poll.category)}>{poll.category}</Badge>
              <Badge
                className={
                  isOpen
                    ? 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }
              >
                {isOpen ? 'Consulta Aberta' : 'Consulta Encerrada'}
              </Badge>
            </div>
            <h2
              id="poll-modal-title"
              className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-slate-900 dark:text-white sm:text-xl"
            >
              {poll.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da enquete"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {poll.subtitle}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Wallet size={14} className="text-emerald-600" aria-hidden="true" />
                Orçamento
              </p>
              <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {formatCurrency(poll.totalBudget)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <CheckCircle2 size={14} className="text-indigo-600" aria-hidden="true" />
                Participações
              </p>
              <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {formatNumber(totalVotes)} votos
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Calendar size={14} className="text-amber-600" aria-hidden="true" />
                Prazo final
              </p>
              <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {formatDate(poll.deadline)}
              </p>
            </div>
          </div>

          {poll.executionNote && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
              <strong className="font-semibold">Acompanhamento público: </strong>
              {poll.executionNote}
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {isOpen && !hasVoted ? 'Escolha uma prioridade:' : 'Resultado parcial consolidado:'}
            </h3>

            {poll.options.map((option) => {
              const pct = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
              const isSelected = selectedOptionId === option.id;
              const isUserVote = votedOptionId === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={!isOpen || hasVoted}
                  onClick={() => {
                    setSelectedOptionId(option.id);
                    setError('');
                  }}
                  className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-default ${
                    isUserVote
                      ? 'border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500 dark:border-emerald-600 dark:bg-emerald-950/40'
                      : isSelected
                        ? 'border-indigo-500 bg-indigo-50/60 ring-1 ring-indigo-500 dark:border-indigo-500 dark:bg-indigo-950/40'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                        {option.title}
                        {isUserVote && (
                          <Badge className="border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/70 dark:text-emerald-200">
                            Seu voto
                          </Badge>
                        )}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {option.description}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {pct}%
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {formatNumber(option.votes)} votos
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: option.color }}
                    />
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-2">
                    <div className="flex items-start gap-1.5 text-emerald-700 dark:text-emerald-400">
                      <Sparkles size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        <strong>Impacto:</strong> {option.impactSummary}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 text-amber-700 dark:text-amber-400">
                      <AlertTriangle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        <strong>Ponto de atenção:</strong> {option.tradeOff}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {isOpen && !hasVoted && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <div>
                <label
                  htmlFor="vote-region"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  <MapPin size={14} className="text-emerald-600" aria-hidden="true" />
                  Sua região (para estatística agregada do piloto)
                </label>
                <select
                  id="vote-region"
                  value={region}
                  onChange={(event) => setRegion(event.target.value as RegionName)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {REGIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vote-comment"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Justificativa ou sugestão opcional (será publicada no mural)
                </label>
                <textarea
                  id="vote-comment"
                  rows={2}
                  maxLength={280}
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Explique por que essa escolha faz sentido para o seu bairro..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleConfirmVote}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-95"
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Confirmar voto (piloto)
                </button>
              </div>
            </div>
          )}

          {hasVoted && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
              <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
              <span>
                Seu voto já foi computado nesta enquete e sincronizado em tempo real entre Web e Mobile.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
