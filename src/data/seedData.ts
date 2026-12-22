import type { CivicState, PollCategory, RegionName } from '../types/civic';

export const REGIONS: RegionName[] = [
  'Centro',
  'Região Norte',
  'Região Sul',
  'Região Leste',
  'Região Oeste',
];

export const CATEGORIES: PollCategory[] = [
  'Cultura e Lazer',
  'Saúde',
  'Educação',
  'Infraestrutura',
  'Mobilidade',
];

export const OPTION_COLORS = ['#059669', '#4f46e5', '#0284c7', '#d97706', '#e11d48'];

export const INITIAL_CIVIC_STATE: CivicState = {
  citizenRegion: 'Centro',
  userVotes: {},
  upvotedSuggestionIds: [],
  polls: [
    {
      id: 'poll-aniversario-cidade',
      title: 'Destino da verba extraordinária de aniversário da cidade',
      subtitle:
        'A prefeitura reservou R$ 1.500.000 de receita extraordinária. Qual investimento deve ter prioridade para a população?',
      category: 'Cultura e Lazer',
      status: 'open',
      totalBudget: 1500000,
      deadline: '2027-01-30',
      createdAt: '2026-12-18',
      featured: true,
      options: [
        {
          id: 'opt-show-privado',
          title: 'Show privado de grande porte',
          description:
            'Contratação de atração nacional para festa aberta no parque central durante o aniversário do município.',
          estimatedCost: 1500000,
          impactSummary: 'Alto apelo imediato e movimentação pontual do comércio local em uma noite.',
          tradeOff: 'Benefício concentrado em um único dia, sem retorno estrutural permanente.',
          votes: 184,
          color: '#d97706',
        },
        {
          id: 'opt-reforma-ubs',
          title: 'Reforma de 3 Unidades Básicas de Saúde (UBS)',
          description:
            'Adequação de acessibilidade, climatização, pintura e renovação de consultórios em três postos prioritários.',
          estimatedCost: 1500000,
          impactSummary: 'Melhora contínua para mais de 18 mil atendimentos mensais ao longo de anos.',
          tradeOff: 'Menor visibilidade festiva imediata, porém alto retorno social permanente.',
          votes: 642,
          color: '#059669',
        },
        {
          id: 'opt-iluminacao-led',
          title: 'Iluminação LED em 12 bairros e praças',
          description:
            'Substituição de luminárias antigas por LED em corredores escolares, pontos de ônibus e praças comunitárias.',
          estimatedCost: 1500000,
          impactSummary: 'Mais segurança noturna e redução estimada de até 40% no consumo elétrico.',
          tradeOff: 'Cobre inicialmente apenas os trechos mapeados como prioritários.',
          votes: 358,
          color: '#4f46e5',
        },
        {
          id: 'opt-labs-escolas',
          title: 'Laboratórios digitais e climatização escolar',
          description:
            'Instalação de ar-condicionado e kits de informática educacional em 6 escolas municipais.',
          estimatedCost: 1500000,
          impactSummary: 'Inclusão digital e conforto térmico para cerca de 2.400 estudantes.',
          tradeOff: 'Exige manutenção contínua e capacitação técnica dos professores.',
          votes: 291,
          color: '#0284c7',
        },
      ],
      regionVotes: {
        Centro: 342,
        'Região Norte': 318,
        'Região Sul': 287,
        'Região Leste': 279,
        'Região Oeste': 249,
      },
    },
    {
      id: 'poll-mobilidade-acessivel',
      title: 'Prioridade de mobilidade e acessibilidade urbana',
      subtitle:
        'Escolha qual melhoria de transporte e circulação deve receber o lote de R$ 800.000 no próximo semestre.',
      category: 'Mobilidade',
      status: 'open',
      totalBudget: 800000,
      deadline: '2027-02-15',
      createdAt: '2026-12-10',
      options: [
        {
          id: 'opt-calcadas',
          title: 'Calçadas acessíveis e piso tátil',
          description:
            'Reforma de passeios com rampas padronizadas e piso tátil próximo a escolas, UBS e pontos de ônibus.',
          estimatedCost: 800000,
          impactSummary: 'Autonomia segura para idosos, cadeirantes, carrinhos de bebê e pessoas com baixa visão.',
          tradeOff: 'Obras distribuídas em trechos específicos podem gerar desvios temporários.',
          votes: 412,
          color: '#059669',
        },
        {
          id: 'opt-abrigos',
          title: 'Abrigos de ônibus com painel informativo',
          description:
            'Instalação de 20 novos pontos cobertos com iluminação solar e previsão digital de chegada.',
          estimatedCost: 800000,
          impactSummary: 'Mais conforto em dias de chuva e informação em tempo real para passageiros.',
          tradeOff: 'Abrange somente os corredores de maior fluxo na primeira etapa.',
          votes: 267,
          color: '#4f46e5',
        },
        {
          id: 'opt-ciclovias',
          title: 'Ampliação e sinalização de ciclovias',
          description:
            'Expansão de 6 km de malha cicloviária conectando bairros residenciais ao eixo central.',
          estimatedCost: 800000,
          impactSummary: 'Alternativa saudável e econômica de deslocamento diário.',
          tradeOff: 'Requer adaptação de vagas de estacionamento em vias mais estreitas.',
          votes: 173,
          color: '#0284c7',
        },
      ],
      regionVotes: {
        Centro: 215,
        'Região Norte': 174,
        'Região Sul': 161,
        'Região Leste': 158,
        'Região Oeste': 144,
      },
    },
    {
      id: 'poll-cultura-local',
      title: 'Fundo Municipal de Cultura e Lazer Comunitário',
      subtitle:
        'Como aplicar R$ 450.000 destinados ao incentivo cultural, esporte amador e convivência nos bairros?',
      category: 'Cultura e Lazer',
      status: 'open',
      totalBudget: 450000,
      deadline: '2027-02-28',
      createdAt: '2026-12-12',
      options: [
        {
          id: 'opt-artistas-locais',
          title: 'Festival gratuito com artistas locais',
          description:
            'Programação distribuída em três finais de semana com músicos, grupos de dança e feiras gastronômicas da cidade.',
          estimatedCost: 450000,
          impactSummary: 'Valoriza talentos locais e distribui renda para pequenos empreendedores e artesãos.',
          tradeOff: 'Alcance focado nas datas do evento.',
          votes: 229,
          color: '#4f46e5',
        },
        {
          id: 'opt-quadras',
          title: 'Revitalização de 5 quadras e parques',
          description:
            'Troca de alambrados, pintura de pisos esportivos e brinquedos acessíveis em praças de bairro.',
          estimatedCost: 450000,
          impactSummary: 'Espaços gratuitos de lazer e esporte ativos todos os dias do ano.',
          tradeOff: 'Não inclui programação artística monitorada.',
          votes: 386,
          color: '#059669',
        },
        {
          id: 'opt-oficinas',
          title: 'Oficinas de inclusão digital e cultura',
          description:
            'Cursos gratuitos de informática básica para idosos, fotografia, música e teatro para jovens.',
          estimatedCost: 450000,
          impactSummary: 'Capacitação contínua e aproximação entre gerações.',
          tradeOff: 'Número limitado de vagas por turma semestral.',
          votes: 198,
          color: '#d97706',
        },
      ],
      regionVotes: {
        Centro: 182,
        'Região Norte': 176,
        'Região Sul': 164,
        'Região Leste': 152,
        'Região Oeste': 139,
      },
    },
    {
      id: 'poll-saude-equipamentos',
      title: 'Aquisição de equipamentos para atendimento em UBS',
      subtitle:
        'Consulta pública encerrada para priorizar a compra de novos equipamentos clínicos de atenção básica.',
      category: 'Saúde',
      status: 'closed',
      totalBudget: 620000,
      deadline: '2026-11-30',
      createdAt: '2026-11-01',
      executionNote:
        'Proposta vencedora encaminhada para licitação participativa com acompanhamento público previsto no Portal da Transparência.',
      options: [
        {
          id: 'opt-eletro',
          title: 'Eletrocardiógrafos e monitores multiparâmetro',
          description: 'Renovação dos aparelhos de triagem cardíaca e sinais vitais nas unidades mais movimentadas.',
          estimatedCost: 620000,
          impactSummary: 'Agiliza diagnósticos iniciais e reduz encaminhamentos desnecessários.',
          tradeOff: 'Demanda manutenção preventiva periódica.',
          votes: 534,
          color: '#059669',
        },
        {
          id: 'opt-odonto',
          title: 'Cadeiras e kits odontológicos',
          description: 'Modernização das salas de atendimento odontológico em 4 postos de bairro.',
          estimatedCost: 620000,
          impactSummary: 'Aumenta a oferta semanal de consultas preventivas.',
          tradeOff: 'Focado apenas em unidades que já possuem equipe completa.',
          votes: 241,
          color: '#0284c7',
        },
      ],
      regionVotes: {
        Centro: 190,
        'Região Norte': 165,
        'Região Sul': 142,
        'Região Leste': 148,
        'Região Oeste': 130,
      },
    },
  ],
  suggestions: [
    {
      id: 'sug-1',
      pollId: 'poll-aniversario-cidade',
      author: 'Mariana Souza',
      region: 'Região Norte',
      category: 'Saúde',
      message:
        'Não sou contra eventos culturais, mas gastar R$ 1,5 milhão em um único show enquanto há postos precisando de reforma não faz sentido. Cultura pode valorizar artistas locais com custo muito menor.',
      createdAt: '2026-12-20T10:15:00Z',
      upvotes: 48,
    },
    {
      id: 'sug-2',
      pollId: 'poll-aniversario-cidade',
      author: 'Carlos Henrique',
      region: 'Região Sul',
      category: 'Infraestrutura',
      message:
        'A iluminação LED nas praças e pontos de ônibus ajuda diretamente quem volta do trabalho e da faculdade à noite. Deveria entrar como prioridade fixa no orçamento anual.',
      createdAt: '2026-12-20T14:40:00Z',
      upvotes: 36,
    },
    {
      id: 'sug-3',
      pollId: 'poll-cultura-local',
      author: 'Ana Paula Ribeiro',
      region: 'Centro',
      category: 'Cultura e Lazer',
      message:
        'Um festival com bandas e talentos da própria cidade gera renda local e ainda sobra orçamento para investir em quadras esportivas e oficinas para idosos.',
      createdAt: '2026-12-21T09:20:00Z',
      upvotes: 29,
    },
    {
      id: 'sug-4',
      pollId: 'poll-mobilidade-acessivel',
      author: 'João Pedro Lima',
      region: 'Região Oeste',
      category: 'Mobilidade',
      message:
        'Disponibilizar atendimento presencial em associações de bairro para ajudar idosos a votarem também tornaria o app realmente inclusivo.',
      createdAt: '2026-12-21T16:05:00Z',
      upvotes: 41,
    },
  ],
};
