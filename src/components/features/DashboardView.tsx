import {
  ArrowRight,
  CheckCircle2,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Users,
  Vote,
  Wallet,
} from 'lucide-react';
import type { Poll, ViewTab } from '../../types/civic';
import { formatCurrency, formatNumber, getTotalVotes } from '../../utils/formatters';
import { PollCard } from './PollCard';

interface DashboardViewProps {
  polls: Poll[];
  userVotes: Record<string, string>;
  suggestionsCount: number;
  onOpenPoll: (poll: Poll) => void;
  onNavigate: (tab: ViewTab) => void;
  compact?: boolean;
  isSplitView?: boolean;
}

export function DashboardView({
  polls,
  userVotes,
  suggestionsCount,
  onOpenPoll,
  onNavigate,
  compact = false,
  isSplitView = false,
}: DashboardViewProps) {
  const openPolls = polls.filter((poll) => poll.status === 'open');
  const totalBudgetInReview = openPolls.reduce((sum, poll) => sum + poll.totalBudget, 0);
  const totalVotes = polls.reduce((sum, poll) => sum + getTotalVotes(poll), 0);
  const userVoteCount = Object.keys(userVotes).length;
  const featuredPoll = polls.find((poll) => poll.featured) ?? openPolls[0] ?? polls[0];

  const kpis = [
    {
      label: 'Orçamento em consulta',
      value: formatCurrency(totalBudgetInReview),
      helper: `${openPolls.length} enquetes abertas`,
      icon: Wallet,
      accent: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
    {
      label: 'Votos computados',
      value: formatNumber(totalVotes),
      helper: 'Base piloto simulada',
      icon: Users,
      accent: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-400',
    },
    {
      label: 'Suas participações',
      value: `${userVoteCount}/${openPolls.length || polls.length}`,
      helper: userVoteCount > 0 ? 'Obrigado por participar!' : 'Escolha uma enquete',
      icon: CheckCircle2,
      accent: 'text-sky-600 bg-sky-50 dark:bg-sky-950/60 dark:text-sky-400',
    },
    {
      label: 'Sugestões no mural',
      value: formatNumber(suggestionsCount),
      helper: 'Ideias da comunidade',
      icon: TrendingUp,
      accent: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-indigo-950 p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-10 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-200 backdrop-blur-sm">
            <Landmark size={13} aria-hidden="true" />
            Democracia Participativa • Piloto Web &amp; Mobile
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Sua cidade decide melhor quando a população participa.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
            Compare custos, entenda o impacto social de cada gasto — como shows privados versus
            reforma de UBS, iluminação LED e escolas — e vote de forma simples e transparente.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => (featuredPoll ? onOpenPoll(featuredPoll) : onNavigate('polls'))}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-95"
            >
              <Vote size={17} aria-hidden="true" />
              Votar na pauta em destaque
            </button>
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Ver resultados
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section
        aria-label="Indicadores do piloto"
        className={`grid gap-4 ${
          compact
            ? 'grid-cols-2'
            : isSplitView
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
        }`}
      >
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </p>
                <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${kpi.accent}`}>
                  <Icon size={16} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2.5 truncate text-xl font-bold tracking-tight text-slate-900 dark:text-white xl:text-2xl">
                {kpi.value}
              </p>
              <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{kpi.helper}</p>
            </div>
          );
        })}
      </section>

      {/* Featured + Active Polls */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Consultas em destaque
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              Analise os valores estimados e escolha a prioridade para o município.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('polls')}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Ver todas
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
          {polls.slice(0, 2).map((poll) => (
            <PollCard
              key={poll.id}
              poll={poll}
              votedOptionId={userVotes[poll.id]}
              onOpen={onOpenPoll}
              compact={compact}
            />
          ))}
        </div>
      </section>

      {/* Transparency note */}
      <section className="rounded-2xl border border-indigo-200/70 bg-indigo-50/70 p-4 dark:border-indigo-900/70 dark:bg-indigo-950/30 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <ShieldCheck size={18} aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-indigo-950 dark:text-indigo-200">
              Transparência e Evolução para Produção
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-indigo-900/80 dark:text-indigo-300/90">
              Neste piloto acadêmico, os votos e enquetes são sincronizados localmente em tempo real
              entre as interfaces Web e Mobile. Em uma implantação real municipal, o sistema prevê
              autenticação cidadã via Gov.br, conformidade total com a LGPD, auditoria criptográfica
              e consulta vinculada ao PPA, LDO e LOA.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
