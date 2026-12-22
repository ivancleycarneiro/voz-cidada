# VozCidadã — Orçamento Participativo Municipal

Piloto acadêmico de **Civic Tech / Democracia Participativa** desenvolvido como projeto extensionista no curso de **Bacharelado em Ciência da Computação (Gran Faculdade)**, com **interface Web e Mobile simultâneas** (PWA responsivo + modo de demonstração lado a lado sincronizado em tempo real).

## Motivação

A ideia nasceu de uma conversa cotidiana em família sobre gastos públicos municipais — em especial a contratação de shows privados de alto valor — versus prioridades estruturais da cidade (como reforma de UBS, iluminação LED, acessibilidade urbana e laboratórios digitais escolares). O objetivo é oferecer uma ferramenta simples, acessível e transparente para que a população possa consultar custos, avaliar impactos e votar nas prioridades antes da tomada de decisão.

> **Importante:** Este repositório apresenta um **piloto funcional com dados simulados** para demonstração de conceito e validação visual. Não possui finalidade eleitoral oficial nem armazena dados pessoais reais.

## Funcionalidades do Piloto

- **Interface Web Desktop (`>= lg`)**: navegação por sidebar, dashboard de indicadores (KPIs), cards de enquetes, filtros por status e categoria, e gráficos interativos.
- **Interface Mobile / PWA (`< lg`)**: layout estilo aplicativo com barra de navegação inferior (*Bottom Tab Bar*), cabeçalho compacto e `manifest.webmanifest` instalável no celular.
- **Modo Simultâneo (`Web + Mobile`)**: botão no topo da versão desktop que abre uma prévia interativa de smartphone ao lado da tela Web, sincronizada em tempo real via estado compartilhado (`localStorage` + `BroadcastChannel`).
- **Comparação de Custos e Impactos**: cada opção exibe orçamento estimado, resumo do impacto social e ponto de atenção (*trade-off*).
- **Votação de Demonstração (1 voto por enquete)**: seleção de região, registro imediato e justificativa cidadã opcional enviada ao mural.
- **Resultados e Transparência**: gráficos dinâmicos (Recharts) por opção e por região da cidade + exportação em **CSV**.
- **Mural de Sugestões**: publicação de propostas e apoio (*upvote*) da comunidade.
- **Painel de Gestão Pública**: criação de novas enquetes (que aparecem instantaneamente nas telas Web e Mobile), encerramento/reabertura e restauração do piloto.
- **Dark Mode & Acessibilidade**: alternância de tema com alto contraste, `aria-label` em ícones interativos, `focus-visible`, labels semânticos e suporte a `prefers-reduced-motion`.

## Stack Tecnológica

- **React 18** + **TypeScript** (strict mode)
- **Vite 6**
- **Tailwind CSS 3**
- **Lucide React** (ícones consistentes)
- **Recharts** (gráficos responsivos)
- **PWA Web Manifest** + sincronização local (`localStorage` + `BroadcastChannel`)

## Estrutura do Projeto

```text
voz-cidada/
├── inputs/                  # Referências e dados de entrada
├── outputs/                 # Screenshots de verificação e relatório PDF final
├── tools/                   # Scripts auxiliares (captura de telas e geração do PDF)
├── agent/
│   ├── skills/SKILL.md      # Diretrizes de design, arquitetura e acessibilidade
│   ├── workflows/           # Workflows do agente
│   └── .env                 # Variáveis de ambiente (vazio e ignorado pelo Git)
├── .agent/                  # Configurações auxiliares do ambiente
├── public/                  # Ícone SVG e manifest PWA
├── src/
│   ├── components/
│   │   ├── ui/              # Badge, Toast
│   │   ├── layout/          # AppShell, Sidebar, TopHeader, MobileBottomNav
│   │   └── features/        # Dashboard, Polls, PollDetailModal, Results, Suggestions, Admin
│   ├── data/                # Dados simulados do piloto
│   ├── hooks/               # useCivicStore (sync Web/Mobile) e useTheme
│   ├── types/               # Contratos TypeScript
│   └── utils/               # Formatação BRL/datas e exportação CSV
└── README.md
```

## Como Executar Localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
npm run preview
```

## Evolução Futura (Roadmap para Produção Municipal)

Em uma implantação real por uma prefeitura, o piloto evoluiria com:
1. **Backend e Banco de Dados**: API REST/GraphQL em **FastAPI (Python) + PostgreSQL** com validação e auditoria de requisições.
2. **Identidade Cidadã e Antifraude**: integração com **Gov.br** (nível prata/ouro) ou verificação única de munícipe sem expor identidade no resultado público.
3. **LGPD e Segurança**: anonimização de votos, criptografia em trânsito e repouso, rate limiting e trilha de auditoria imutável.
4. **Acessibilidade Ampliada**: leitura assistiva (VLibras / contraste reforçado) e pontos presenciais assistidos em associações de bairro e CRAS para inclusão digital de idosos.
5. **Governança Pública**: caráter consultivo formalmente alinhado ao **PPA, LDO e LOA**, com prestação de contas das obras escolhidas.

## Autor

**Ivancley Carneiro de Deus**  
Graduando em Ciência da Computação — Gran Faculdade (Cascavel, PR)  
[LinkedIn](https://www.linkedin.com/in/ivancley-carneiro-de-deus/)
