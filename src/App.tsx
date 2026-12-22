import { useCallback, useEffect, useState } from 'react';
import { Smartphone } from 'lucide-react';
import { AppShell } from './components/layout/AppShell';
import { Toast, type ToastMessage } from './components/ui/Toast';
import {
  useCivicStore,
  type CreatePollInput,
  type CreateSuggestionInput,
} from './hooks/useCivicStore';
import { useTheme } from './hooks/useTheme';
import type { RegionName } from './types/civic';

export default function App() {
  const {
    state,
    setCitizenRegion,
    castVote,
    createPoll,
    togglePollStatus,
    addSuggestion,
    toggleSuggestionUpvote,
    resetDemoData,
  } = useCivicStore();
  const { isDark, toggleTheme } = useTheme();
  const [isSplitView, setIsSplitView] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string, variant: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now(), text, variant });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleVote = useCallback(
    (pollId: string, optionId: string, region: RegionName, comment?: string) => {
      const ok = castVote(pollId, optionId, region);
      if (!ok) {
        showToast('Seu voto já havia sido registrado nesta enquete.', 'info');
        return;
      }
      if (comment) {
        const poll = state.polls.find((item) => item.id === pollId);
        addSuggestion({
          pollId,
          author: 'Cidadão participante',
          region,
          category: poll?.category ?? 'Cultura e Lazer',
          message: comment,
        });
      }
      showToast('Voto computado e sincronizado entre Web e Mobile!', 'success');
    },
    [castVote, addSuggestion, state.polls, showToast],
  );

  const handleCreatePoll = useCallback(
    (input: CreatePollInput) => {
      createPoll(input);
      showToast('Nova consulta pública publicada nas interfaces Web e Mobile!', 'success');
    },
    [createPoll, showToast],
  );

  const handleToggleStatus = useCallback(
    (pollId: string) => {
      togglePollStatus(pollId);
      showToast('Status da consulta atualizado com sucesso.', 'info');
    },
    [togglePollStatus, showToast],
  );

  const handleAddSuggestion = useCallback(
    (input: CreateSuggestionInput) => {
      addSuggestion(input);
      showToast('Sugestão publicada no mural da comunidade!', 'success');
    },
    [addSuggestion, showToast],
  );

  const handleResetDemo = useCallback(() => {
    resetDemoData();
    showToast('Dados do ambiente piloto restaurados.', 'info');
  }, [resetDemoData, showToast]);

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <div className={`min-w-0 flex-1 ${isSplitView ? 'xl:overflow-hidden' : ''}`}>
        <AppShell
          state={state}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onChangeRegion={setCitizenRegion}
          onVote={handleVote}
          onCreatePoll={handleCreatePoll}
          onTogglePollStatus={handleToggleStatus}
          onAddSuggestion={handleAddSuggestion}
          onToggleUpvote={toggleSuggestionUpvote}
          onResetDemo={handleResetDemo}
          isSplitView={isSplitView}
          onToggleSplitView={() => setIsSplitView((prev) => !prev)}
        />
      </div>

      {isSplitView && (
        <aside
          aria-label="Prévia simultânea do aplicativo mobile"
          className="hidden xl:flex xl:w-[412px] xl:shrink-0 xl:flex-col xl:items-center xl:justify-start xl:border-l xl:border-slate-200 xl:bg-gradient-to-b xl:from-slate-100 xl:to-slate-200/70 xl:p-5 dark:xl:border-slate-800 dark:xl:from-slate-900 dark:xl:to-slate-950"
        >
          <div className="sticky top-5 flex flex-col items-center">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300">
              <Smartphone size={14} aria-hidden="true" />
              App Mobile — Tempo Real
            </div>

            <div className="relative h-[680px] w-[356px] rounded-[44px] border-[10px] border-slate-900 bg-slate-900 p-1 shadow-2xl dark:border-slate-700 dark:bg-slate-800">
              <div className="pointer-events-none absolute left-1/2 top-2.5 z-40 h-5 w-28 -translate-x-1/2 rounded-full bg-slate-900 dark:bg-slate-950" />
              <div className="h-full w-full overflow-hidden rounded-[32px] bg-slate-50 pt-6 dark:bg-slate-950">
                <AppShell
                  state={state}
                  isDark={isDark}
                  onToggleTheme={toggleTheme}
                  onChangeRegion={setCitizenRegion}
                  onVote={handleVote}
                  onCreatePoll={handleCreatePoll}
                  onTogglePollStatus={handleToggleStatus}
                  onAddSuggestion={handleAddSuggestion}
                  onToggleUpvote={toggleSuggestionUpvote}
                  onResetDemo={handleResetDemo}
                  embeddedMobile
                />
              </div>
            </div>

            <p className="mt-3 max-w-xs text-center text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              Vote no celular ou publique uma enquete na web: ambas as interfaces compartilham o
              mesmo estado instantaneamente.
            </p>
          </div>
        </aside>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
