import { useState } from 'react';
import { MapPin, Send, ThumbsUp } from 'lucide-react';
import { CATEGORIES, REGIONS } from '../../data/seedData';
import type { CitizenSuggestion, PollCategory, RegionName } from '../../types/civic';
import type { CreateSuggestionInput } from '../../hooks/useCivicStore';
import { formatDate, getCategoryBadgeClass } from '../../utils/formatters';
import { Badge } from '../ui/Badge';

interface SuggestionsViewProps {
  suggestions: CitizenSuggestion[];
  upvotedIds: string[];
  defaultRegion: RegionName;
  onAddSuggestion: (input: CreateSuggestionInput) => void;
  onToggleUpvote: (id: string) => void;
  compact?: boolean;
}

export function SuggestionsView({
  suggestions,
  upvotedIds,
  defaultRegion,
  onAddSuggestion,
  onToggleUpvote,
  compact = false,
}: SuggestionsViewProps) {
  const [author, setAuthor] = useState('');
  const [region, setRegion] = useState<RegionName>(defaultRegion);
  const [category, setCategory] = useState<PollCategory>('Saúde');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (message.trim().length < 15) {
      setError('Escreva uma sugestão com pelo menos 15 caracteres para contribuir com o debate.');
      return;
    }
    setError('');
    onAddSuggestion({
      author: author.trim() || 'Cidadão participante',
      region,
      category,
      message: message.trim(),
    });
    setAuthor('');
    setMessage('');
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
              Envie uma sugestão cidadã
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Proponha melhorias ou justifique prioridades para o município.
            </p>
          </div>

          <div>
            <label
              htmlFor="sug-author"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Seu nome (opcional)
            </label>
            <input
              id="sug-author"
              type="text"
              maxLength={60}
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Ex.: Ivancley C."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sug-region"
                className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Região
              </label>
              <select
                id="sug-region"
                value={region}
                onChange={(event) => setRegion(event.target.value as RegionName)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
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
                htmlFor="sug-category"
                className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Tema
              </label>
              <select
                id="sug-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as PollCategory)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="sug-message"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Sua proposta ou opinião
            </label>
            <textarea
              id="sug-message"
              rows={4}
              maxLength={320}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (error) setError('');
              }}
              placeholder="Descreva onde o investimento faria mais diferença..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span>{error ? '' : 'Linguagem respeitosa e construtiva.'}</span>
              <span>{message.length}/320</span>
            </div>
            {error && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-95"
          >
            <Send size={16} aria-hidden="true" />
            Publicar sugestão
          </button>
        </form>
      </section>

      <section className={compact ? 'space-y-3' : 'space-y-3 lg:col-span-3'}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Mural da comunidade ({suggestions.length})
        </h3>
        {suggestions.map((suggestion) => {
          const isUpvoted = upvotedIds.includes(suggestion.id);
          return (
            <article
              key={suggestion.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={getCategoryBadgeClass(suggestion.category)}>
                    {suggestion.category}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin size={12} aria-hidden="true" />
                    {suggestion.region}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">
                  {formatDate(suggestion.createdAt)}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {suggestion.message}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {suggestion.author}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleUpvote(suggestion.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isUpvoted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <ThumbsUp size={13} aria-hidden="true" />
                  Apoiar ({suggestion.upvotes})
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
