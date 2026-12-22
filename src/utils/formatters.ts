import type { Poll, PollCategory } from '../types/civic';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value);
}

export function formatDate(isoDate: string): string {
  const normalized = isoDate.includes('T') ? isoDate : `${isoDate}T12:00:00`;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function getTotalVotes(poll: Poll): number {
  return poll.options.reduce((sum, opt) => sum + opt.votes, 0);
}

export function getLeadingOption(poll: Poll) {
  return [...poll.options].sort((a, b) => b.votes - a.votes)[0];
}

export function getCategoryBadgeClass(category: PollCategory): string {
  switch (category) {
    case 'Saúde':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
    case 'Educação':
      return 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800';
    case 'Infraestrutura':
      return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800';
    case 'Mobilidade':
      return 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800';
    case 'Cultura e Lazer':
    default:
      return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
  }
}

export function exportPollsToCsv(polls: Poll[]): void {
  const headers = [
    'Enquete',
    'Categoria',
    'Status',
    'Orçamento Total (BRL)',
    'Prazo',
    'Opção',
    'Custo Estimado (BRL)',
    'Votos',
    'Percentual (%)',
  ];

  const rows: string[] = [headers.join(';')];
  for (const poll of polls) {
    const total = Math.max(getTotalVotes(poll), 1);
    for (const option of poll.options) {
      const pct = ((option.votes / total) * 100).toFixed(1).replace('.', ',');
      rows.push(
        [
          `"${poll.title.replace(/"/g, '""')}"`,
          `"${poll.category}"`,
          poll.status === 'open' ? 'Aberta' : 'Encerrada',
          poll.totalBudget.toString(),
          poll.deadline,
          `"${option.title.replace(/"/g, '""')}"`,
          option.estimatedCost.toString(),
          option.votes.toString(),
          pct,
        ].join(';'),
      );
    }
  }

  const blob = new Blob([`\uFEFF${rows.join('\n')}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `vozcidada-resultados-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
