export type PollCategory =
  | 'Cultura e Lazer'
  | 'Saúde'
  | 'Educação'
  | 'Infraestrutura'
  | 'Mobilidade';

export type PollStatus = 'open' | 'closed';

export type RegionName =
  | 'Centro'
  | 'Região Norte'
  | 'Região Sul'
  | 'Região Leste'
  | 'Região Oeste';

export type ViewTab = 'dashboard' | 'polls' | 'results' | 'suggestions' | 'admin';

export interface PollOption {
  id: string;
  title: string;
  description: string;
  estimatedCost: number;
  impactSummary: string;
  tradeOff: string;
  votes: number;
  color: string;
}

export interface Poll {
  id: string;
  title: string;
  subtitle: string;
  category: PollCategory;
  status: PollStatus;
  totalBudget: number;
  deadline: string;
  createdAt: string;
  featured?: boolean;
  executionNote?: string;
  options: PollOption[];
  regionVotes: Record<RegionName, number>;
}

export interface CitizenSuggestion {
  id: string;
  pollId?: string;
  author: string;
  region: RegionName;
  category: PollCategory;
  message: string;
  createdAt: string;
  upvotes: number;
}

export interface CivicState {
  polls: Poll[];
  suggestions: CitizenSuggestion[];
  userVotes: Record<string, string>;
  upvotedSuggestionIds: string[];
  citizenRegion: RegionName;
}
