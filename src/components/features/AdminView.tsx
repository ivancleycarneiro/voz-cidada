import { useState } from 'react';
import {
  Download,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  Unlock,
} from 'lucide-react';
import { CATEGORIES } from '../../data/seedData';
import type { CreatePollInput } from '../../hooks/useCivicStore';
import type { Poll, PollCategory } from '../../types/civic';
import {
  exportPollsToCsv,
  formatCurrency,
  formatDate,
  formatNumber,
  getTotalVotes,
} from '../../utils/formatters';
import { Badge } from '../ui/Badge';

interface AdminViewProps {
  polls: Poll[];
  onCreatePoll: (input: CreatePollInput) => void;
  onToggleStatus: (pollId: string) => void;
  onResetDemo: () => void;
  compact?: boolean;
}

interface DraftOption {
  title: string;
  description: string;
}

export function AdminView({
  polls,
  onCreatePoll,
  onToggleStatus,
  onResetDemo,
  compact = false,
}: AdminViewProps) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<PollCategory>('Infraestrutura');
  const [budget, setBudget] = useState('500000');
  const [deadline, setDeadline] = useState('2027-03-30');
  const [options, setOptions] = useState<DraftOption[]>([
    { title: '', description: '' },
    { title: '', description: '' },
  ]);
  const [error, setError] = useState('');

  const handleOptionChange = (index: number, field: keyof DraftOption, value: string) => {
    setOptions((prev) =>
      prev.map((opt, idx) => (idx === index ? { ...opt, [field]: value } : opt)),
    );
  };

  const handleAddOption = () => {
    if (options.length >= 5) return;
    setOptions((prev) => [...prev, { title: '', description: '' }]);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const numericBudget = Number(budget);
    const validOptions = options.filter((opt) => opt.title.trim().length > 0);

    if (title.trim().length < 6) {
      setError('Informe um título claro com pelo menos 6 caracteres.');
      return;
    }
    if (!Number.isFinite(numericBudget) || numericBudget <= 0) {
      setError('Informe um orçamento válido maior que zero.');
      return;
    }
    if (validOptions.length < 2) {
      setError('Cadastre pelo menos duas opções para a consulta pública.');
      return;
    }

    setError('');
    onCreatePoll({
      title,
      subtitle:
        subtitle.trim() ||
        'Consulta pública criada pelo painel de gestão municipal do piloto VozCidadã.',
      category,
      totalBudget: numericBudget,
      deadline,
      options: validOptions.map((opt) => ({
        title: opt.title,
        description: opt.description || 'Alternativa submetida à priorização popular.',
        impactSummary: 'Impacto avaliado junto à comunidade local.',
        tradeOff: 'Dependência de aprovação no orçamento municipal.',
      })),
    });

    setTitle('');
    setSubtitle('');
    setBudget('500000');
    setOptions([
      { title: '', description: '' },
      { title: '', description: '' },
    ]);
  };

  return (
    <div className={`grid gap-6 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-5'}`}>
      <section className={compact ? '' : 'lg:col-span-2'}>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Nova consulta pública
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Ao publicar, a enquete aparece imediatamente nas telas Web e Mobile.
            </p>
          </div>

          <div>
            <label
              htmlFor="admin-poll-title"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Título da enquete
            </label>
            <input
              id="admin-poll-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex.: Reforma da praça central vs. área de lazer"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="admin-poll-subtitle"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Resumo objetivo
            </label>
            <textarea
              id="admin-poll-subtitle"
              rows={2}
              value={subtitle}
              onChange={(event) => setSubtitle(event.target.value)}
              placeholder="Explique o valor disponível e o critério de decisão..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="admin-poll-category"
                className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Categoria
              </label>
              <select
                id="admin-poll-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as PollCategory)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="admin-poll-budget"
                className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Orçamento (R$)
              </label>
              <input
                id="admin-poll-budget"
                type="number"
                min={1000}
                step={1000}
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-poll-deadline"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Prazo de encerramento
            </label>
            <input
              id="admin-poll-deadline"
              type="date"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Opções de investimento
              </span>
              {options.length < 5 && (
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                >
                  <Plus size={14} aria-hidden="true" />
                  Adicionar opção
                </button>
              )}
            </div>

            {options.map((option, index) => (
              <div
                key={index}
                className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label={`Título da opção ${index + 1}`}
                    value={option.title}
                    onChange={(event) => handleOptionChange(index, 'title', event.target.value)}
                    placeholder={`Opção ${index + 1} (ex.: Reforma de praças)`}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  {options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(index)}
                      aria-label={`Remover opção ${index + 1}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  aria-label={`Descrição da opção ${index + 1}`}
                  value={option.description}
                  onChange={(event) => handleOptionChange(index, 'description', event.target.value)}
                  placeholder="Breve descrição do benefício esperado"
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            ))}
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:scale-95"
          >
            <Plus size={16} aria-hidden="true" />
            Publicar consulta
          </button>
        </form>
      </section>

      <section className={compact ? 'space-y-4' : 'space-y-4 lg:col-span-3'}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Enquetes gerenciadas ({polls.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => exportPollsToCsv(polls)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Download size={14} aria-hidden="true" />
              CSV
            </button>
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Resetar piloto
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {polls.map((poll) => {
            const isOpen = poll.status === 'open';
            return (
              <div
                key={poll.id}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      className={
                        isOpen
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }
                    >
                      {isOpen ? 'Aberta' : 'Encerrada'}
                    </Badge>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {formatCurrency(poll.totalBudget)} • {formatNumber(getTotalVotes(poll))} votos
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {poll.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Prazo: {formatDate(poll.deadline)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleStatus(poll.id)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {isOpen ? (
                    <>
                      <Lock size={14} aria-hidden="true" />
                      Encerrar
                    </>
                  ) : (
                    <>
                      <Unlock size={14} aria-hidden="true" />
                      Reabrir
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
