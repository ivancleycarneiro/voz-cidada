import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Trophy } from 'lucide-react';
import { REGIONS } from '../../data/seedData';
import type { Poll } from '../../types/civic';
import {
  exportPollsToCsv,
  formatCurrency,
  formatNumber,
  getLeadingOption,
  getTotalVotes,
} from '../../utils/formatters';

interface ResultsViewProps {
  polls: Poll[];
  compact?: boolean;
}

export function ResultsView({ polls, compact = false }: ResultsViewProps) {
  const [selectedPollId, setSelectedPollId] = useState<string>(polls[0]?.id ?? '');
  const activePoll = polls.find((poll) => poll.id === selectedPollId) ?? polls[0];

  if (!activePoll) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        Nenhuma consulta disponível para exibição de resultados.
      </div>
    );
  }

  const totalVotes = getTotalVotes(activePoll);
  const leading = getLeadingOption(activePoll);

  const optionData = activePoll.options.map((opt) => ({
    name: opt.title.length > 22 ? `${opt.title.slice(0, 22)}…` : opt.title,
    fullName: opt.title,
    votes: opt.votes,
    pct: totalVotes > 0 ? Number(((opt.votes / totalVotes) * 100).toFixed(1)) : 0,
    color: opt.color,
  }));

  const regionData = REGIONS.map((region) => ({
    region: region.replace('Região ', ''),
    fullRegion: region,
    votes: activePoll.regionVotes[region] ?? 0,
  }));

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="results-poll-select"
            className="mb-1 block text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            Selecione a consulta para análise
          </label>
          <select
            id="results-poll-select"
            value={activePoll.id}
            onChange={(event) => setSelectedPollId(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {polls.map((poll) => (
              <option key={poll.id} value={poll.id}>
                {poll.title}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => exportPollsToCsv(polls)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Download size={15} aria-hidden="true" />
          Exportar CSV
        </button>
      </div>

      {leading && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800/80 dark:bg-emerald-950/40 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Trophy size={19} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                Prioridade mais votada ({formatCurrency(activePoll.totalBudget)})
              </p>
              <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                {leading.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {formatNumber(leading.votes)} de {formatNumber(totalVotes)} votos (
                {totalVotes > 0 ? Math.round((leading.votes / totalVotes) * 100) : 0}% do total).
              </p>
            </div>
          </div>
        </div>
      )}

      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 xl:grid-cols-2'}`}>
        {/* Distribution Bar/Pie */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Distribuição dos votos por opção
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Comparativo direto entre as alternativas do orçamento consultado.
          </p>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={optionData}
                  dataKey="votes"
                  nameKey="fullName"
                  innerRadius={compact ? 42 : 58}
                  outerRadius={compact ? 72 : 90}
                  paddingAngle={3}
                  isAnimationActive={false}
                >
                  {optionData.map((entry) => (
                    <Cell key={entry.fullName} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${formatNumber(value)} votos`, 'Total']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="mt-2 space-y-2">
            {optionData.map((entry) => (
              <li key={entry.fullName} className="flex items-center justify-between gap-2 text-xs">
                <span className="flex min-w-0 items-center gap-2 text-slate-700 dark:text-slate-300">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="truncate">{entry.fullName}</span>
                </span>
                <span className="shrink-0 font-semibold text-slate-900 dark:text-white">
                  {formatNumber(entry.votes)} ({entry.pct}%)
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Regional Participation */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Participação por região da cidade
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Dados agregados para apoiar inclusão territorial nos bairros.
          </p>

          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="region" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(value: number) => [`${formatNumber(value)} votos`, 'Participações']}
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.fullRegion ?? ''
                  }
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="votes" fill="#4f46e5" radius={[8, 8, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
