import { useState } from 'react';
import type { CreatePollInput, CreateSuggestionInput } from '../../hooks/useCivicStore';
import type { CivicState, Poll, RegionName, ViewTab } from '../../types/civic';
import { AdminView } from '../features/AdminView';
import { DashboardView } from '../features/DashboardView';
import { PollDetailModal } from '../features/PollDetailModal';
import { PollsView } from '../features/PollsView';
import { ResultsView } from '../features/ResultsView';
import { SuggestionsView } from '../features/SuggestionsView';
import { MobileBottomNav } from './MobileBottomNav';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

const TAB_TITLES: Record<ViewTab, string> = {
  dashboard: 'Início',
  polls: 'Enquetes Públicas',
  results: 'Resultados e Transparência',
  suggestions: 'Mural de Sugestões',
  admin: 'Gestão Pública',
};

interface AppShellProps {
  state: CivicState;
  isDark: boolean;
  onToggleTheme: () => void;
  onChangeRegion: (region: RegionName) => void;
  onVote: (pollId: string, optionId: string, region: RegionName, comment?: string) => void;
  onCreatePoll: (input: CreatePollInput) => void;
  onTogglePollStatus: (pollId: string) => void;
  onAddSuggestion: (input: CreateSuggestionInput) => void;
  onToggleUpvote: (id: string) => void;
  onResetDemo: () => void;
  isSplitView?: boolean;
  onToggleSplitView?: () => void;
  embeddedMobile?: boolean;
}

export function AppShell({
  state,
  isDark,
  onToggleTheme,
  onChangeRegion,
  onVote,
  onCreatePoll,
  onTogglePollStatus,
  onAddSuggestion,
  onToggleUpvote,
  onResetDemo,
  isSplitView = false,
  onToggleSplitView,
  embeddedMobile = false,
}: AppShellProps) {
  const [activeTab, setActiveTab] = useState<ViewTab>('dashboard');
  const [selectedPollId, setSelectedPollId] = useState<string | null>(null);

  const selectedPoll: Poll | null =
    state.polls.find((poll) => poll.id === selectedPollId) ?? null;
  const openCount = state.polls.filter((poll) => poll.status === 'open').length;

  return (
    <div
      className={`flex min-w-0 flex-1 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 ${
        embeddedMobile ? 'h-full flex-col overflow-hidden' : 'min-h-screen'
      }`}
    >
      {!embeddedMobile && (
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} openCount={openCount} />
      )}

      <div className={`flex min-w-0 flex-1 flex-col ${embeddedMobile ? 'h-full overflow-hidden' : ''}`}>
        <TopHeader
          title={TAB_TITLES[activeTab]}
          region={state.citizenRegion}
          onChangeRegion={onChangeRegion}
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          isSplitView={isSplitView}
          onToggleSplitView={onToggleSplitView}
          embeddedMobile={embeddedMobile}
        />

        <main
          className={`flex-1 ${
            embeddedMobile
              ? 'thin-scroll overflow-y-auto p-3 pb-4'
              : 'mx-auto w-full max-w-6xl p-4 pb-24 sm:p-6 lg:pb-8'
          }`}
        >
          {activeTab === 'dashboard' && (
            <DashboardView
              polls={state.polls}
              userVotes={state.userVotes}
              suggestionsCount={state.suggestions.length}
              onOpenPoll={(poll) => setSelectedPollId(poll.id)}
              onNavigate={setActiveTab}
              compact={embeddedMobile}
              isSplitView={isSplitView}
            />
          )}
          {activeTab === 'polls' && (
            <PollsView
              polls={state.polls}
              userVotes={state.userVotes}
              onOpenPoll={(poll) => setSelectedPollId(poll.id)}
              compact={embeddedMobile}
            />
          )}
          {activeTab === 'results' && <ResultsView polls={state.polls} compact={embeddedMobile} />}
          {activeTab === 'suggestions' && (
            <SuggestionsView
              suggestions={state.suggestions}
              upvotedIds={state.upvotedSuggestionIds}
              defaultRegion={state.citizenRegion}
              onAddSuggestion={onAddSuggestion}
              onToggleUpvote={onToggleUpvote}
              compact={embeddedMobile}
            />
          )}
          {activeTab === 'admin' && (
            <AdminView
              polls={state.polls}
              onCreatePoll={onCreatePoll}
              onToggleStatus={onTogglePollStatus}
              onResetDemo={onResetDemo}
              compact={embeddedMobile}
            />
          )}
        </main>

        <MobileBottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          embedded={embeddedMobile}
        />
      </div>

      <PollDetailModal
        poll={selectedPoll}
        votedOptionId={selectedPoll ? state.userVotes[selectedPoll.id] : undefined}
        defaultRegion={state.citizenRegion}
        onClose={() => setSelectedPollId(null)}
        onVote={(pollId, optionId, region, comment) => {
          onVote(pollId, optionId, region, comment);
        }}
      />
    </div>
  );
}
