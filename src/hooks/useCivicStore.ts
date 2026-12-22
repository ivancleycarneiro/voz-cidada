import { useCallback, useEffect, useRef, useState } from 'react';
import { INITIAL_CIVIC_STATE, OPTION_COLORS } from '../data/seedData';
import type {
  CitizenSuggestion,
  CivicState,
  Poll,
  PollCategory,
  RegionName,
} from '../types/civic';

const STORAGE_KEY = 'vozcidada_pilot_state_v1';
const CHANNEL_NAME = 'vozcidada_sync_channel_v1';

export interface CreatePollInput {
  title: string;
  subtitle: string;
  category: PollCategory;
  totalBudget: number;
  deadline: string;
  options: Array<{
    title: string;
    description: string;
    impactSummary: string;
    tradeOff: string;
  }>;
}

export interface CreateSuggestionInput {
  author: string;
  region: RegionName;
  category: PollCategory;
  message: string;
  pollId?: string;
}

function loadState(): CivicState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CIVIC_STATE;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'polls' in parsed &&
      Array.isArray((parsed as CivicState).polls) &&
      'suggestions' in parsed &&
      Array.isArray((parsed as CivicState).suggestions)
    ) {
      return parsed as CivicState;
    }
    return INITIAL_CIVIC_STATE;
  } catch (error) {
    console.warn('Unable to read saved pilot state, using defaults.', error);
    return INITIAL_CIVIC_STATE;
  }
}

export function useCivicStore() {
  const [state, setState] = useState<CivicState>(loadState);
  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const hasBroadcast = typeof BroadcastChannel !== 'undefined';
    if (hasBroadcast) {
      const channel = new BroadcastChannel(CHANNEL_NAME);
      channelRef.current = channel;
      channel.onmessage = (event: MessageEvent<CivicState>) => {
        if (event.data && Array.isArray(event.data.polls)) {
          setState(event.data);
        }
      };
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue) as CivicState;
          if (parsed && Array.isArray(parsed.polls)) {
            setState(parsed);
          }
        } catch (error) {
          console.warn('Failed to sync storage event.', error);
        }
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      channelRef.current?.close();
      channelRef.current = null;
    };
  }, []);

  const commitState = useCallback((updater: (prev: CivicState) => CivicState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (error) {
        console.warn('Unable to persist pilot state.', error);
      }
      channelRef.current?.postMessage(next);
      return next;
    });
  }, []);

  const setCitizenRegion = useCallback(
    (region: RegionName) => {
      commitState((prev) => ({ ...prev, citizenRegion: region }));
    },
    [commitState],
  );

  const castVote = useCallback(
    (pollId: string, optionId: string, region?: RegionName) => {
      let voted = false;
      commitState((prev) => {
        const poll = prev.polls.find((item) => item.id === pollId);
        if (!poll || poll.status !== 'open' || prev.userVotes[pollId]) {
          return prev;
        }
        const selectedRegion = region ?? prev.citizenRegion;
        voted = true;
        return {
          ...prev,
          citizenRegion: selectedRegion,
          userVotes: {
            ...prev.userVotes,
            [pollId]: optionId,
          },
          polls: prev.polls.map((item) => {
            if (item.id !== pollId) return item;
            return {
              ...item,
              options: item.options.map((opt) =>
                opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt,
              ),
              regionVotes: {
                ...item.regionVotes,
                [selectedRegion]: (item.regionVotes[selectedRegion] ?? 0) + 1,
              },
            };
          }),
        };
      });
      return voted;
    },
    [commitState],
  );

  const createPoll = useCallback(
    (input: CreatePollInput): Poll => {
      const now = new Date();
      const pollId = `poll-${now.getTime()}`;
      const newPoll: Poll = {
        id: pollId,
        title: input.title.trim(),
        subtitle: input.subtitle.trim(),
        category: input.category,
        status: 'open',
        totalBudget: input.totalBudget,
        deadline: input.deadline,
        createdAt: now.toISOString().slice(0, 10),
        options: input.options.map((opt, idx) => ({
          id: `${pollId}-opt-${idx + 1}`,
          title: opt.title.trim(),
          description: opt.description.trim(),
          estimatedCost: input.totalBudget,
          impactSummary: opt.impactSummary.trim() || 'Impacto direto para a comunidade local.',
          tradeOff: opt.tradeOff.trim() || 'Sujeito à priorização orçamentária do exercício.',
          votes: 0,
          color: OPTION_COLORS[idx % OPTION_COLORS.length],
        })),
        regionVotes: {
          Centro: 0,
          'Região Norte': 0,
          'Região Sul': 0,
          'Região Leste': 0,
          'Região Oeste': 0,
        },
      };

      commitState((prev) => ({
        ...prev,
        polls: [newPoll, ...prev.polls],
      }));
      return newPoll;
    },
    [commitState],
  );

  const togglePollStatus = useCallback(
    (pollId: string) => {
      commitState((prev) => ({
        ...prev,
        polls: prev.polls.map((poll) => {
          if (poll.id !== pollId) return poll;
          const nextStatus = poll.status === 'open' ? 'closed' : 'open';
          return {
            ...poll,
            status: nextStatus,
            executionNote:
              nextStatus === 'closed'
                ? poll.executionNote ??
                  'Consulta encerrada no piloto. Resultado consolidado pronto para publicação transparente.'
                : undefined,
          };
        }),
      }));
    },
    [commitState],
  );

  const addSuggestion = useCallback(
    (input: CreateSuggestionInput): CitizenSuggestion => {
      const suggestion: CitizenSuggestion = {
        id: `sug-${Date.now()}`,
        pollId: input.pollId,
        author: input.author.trim() || 'Cidadão participante',
        region: input.region,
        category: input.category,
        message: input.message.trim(),
        createdAt: new Date().toISOString(),
        upvotes: 1,
      };
      commitState((prev) => ({
        ...prev,
        suggestions: [suggestion, ...prev.suggestions],
        upvotedSuggestionIds: [...prev.upvotedSuggestionIds, suggestion.id],
      }));
      return suggestion;
    },
    [commitState],
  );

  const toggleSuggestionUpvote = useCallback(
    (suggestionId: string) => {
      commitState((prev) => {
        const alreadyUpvoted = prev.upvotedSuggestionIds.includes(suggestionId);
        return {
          ...prev,
          upvotedSuggestionIds: alreadyUpvoted
            ? prev.upvotedSuggestionIds.filter((id) => id !== suggestionId)
            : [...prev.upvotedSuggestionIds, suggestionId],
          suggestions: prev.suggestions.map((sug) =>
            sug.id === suggestionId
              ? { ...sug, upvotes: Math.max(0, sug.upvotes + (alreadyUpvoted ? -1 : 1)) }
              : sug,
          ),
        };
      });
    },
    [commitState],
  );

  const resetDemoData = useCallback(() => {
    commitState(() => INITIAL_CIVIC_STATE);
  }, [commitState]);

  return {
    state,
    setCitizenRegion,
    castVote,
    createPoll,
    togglePollStatus,
    addSuggestion,
    toggleSuggestionUpvote,
    resetDemoData,
  };
}
