---
name: Modern Web Interface Design
description: >
  Guia completo para criação de interfaces web profissionais, modernas,
  premium, acessíveis e responsivas utilizando Tailwind CSS, Lucide React
  e boas práticas modernas de desenvolvimento frontend.
---

# Modern Web Interface Design — VozCidadã

Este documento estabelece as diretrizes obrigatórias de interface, arquitetura, acessibilidade e qualidade adotadas no projeto **VozCidadã** (piloto de orçamento participativo e consulta pública municipal com interface Web e Mobile simultâneas).

## 1. Idioma e Convenções
- Respostas, documentações, comentários e textos de interface em **português do Brasil (pt-BR)**.
- Código, nomes de variáveis, funções, componentes, arquivos e diretórios em **inglês**, seguindo as convenções de React + TypeScript.
- Decisões técnicas relevantes devem ser justificadas com clareza.

## 2. Design Visual e Paleta
- Hierarquia visual clara, tipografia moderna (**Inter**), espaçamento consistente com a escala do Tailwind CSS.
- Paleta sofisticada: tons neutros (**Slate**) combinados com **Emerald** (confiança pública e participação cidadã) e **Indigo** (tecnologia e governança).
- Profundidade visual moderada (`shadow-sm`, `shadow-md`, bordas sutis e glassmorphism apenas em cabeçalhos/modais/navegação flutuante).
- Suporte a **Dark Mode** com contraste verificado em todos os estados (`hover`, `focus`, `disabled`, inputs).

## 3. Responsividade Simultânea (Web + Mobile)
- **Web Desktop (`>= lg`)**: layout em sidebar + dashboard com grid responsivo (`md:grid-cols-2`, `lg:grid-cols-3`, `lg:grid-cols-4`).
- **Mobile (`< lg`)**: experiência estilo aplicativo nativo com cabeçalho compacto e **barra de navegação inferior (Bottom Navigation)** + manifest PWA instalável.
- **Modo Apresentação (Web + Mobile Simultâneo)**: visualização lado a lado no desktop com sincronização em tempo real via `localStorage` e `BroadcastChannel`.

## 4. Interatividade, Estados e Acessibilidade (A11y)
- Todos os botões e links com estados `default`, `hover`, `focus-visible`, `active`, `disabled` e feedback visual (`loading`, `success`, `error`, `empty`).
- Respeito a `prefers-reduced-motion`.
- **Lucide React** para ícones (`size={16|20|24}`, `strokeWidth={2}`, `aria-hidden="true"` em ícones decorativos).
- Botões somente com ícone obrigatoriamente com `aria-label`.
- Labels explícitos em todos os inputs, HTML semântico e uso de `<button>` em vez de `<div>` clicáveis.

## 5. Arquitetura e Código Limpo
- Separação clara de responsabilidades:
  - `src/types/` — tipos e interfaces TypeScript rigorosos (sem `any`).
  - `src/data/` — dados iniciais simulados claramente rotulados como piloto.
  - `src/hooks/` — gerenciamento de estado, tema, persistência e sincronização em tempo real.
  - `src/utils/` — formatação (moeda, datas), validação e exportação CSV/JSON.
  - `src/components/ui/`, `layout/`, `features/` — componentes pequenos e reutilizáveis.
- Validação de dados em formulários (criação de enquete, voto e sugestões).
- Nenhum segredo ou token em código; `agent/.env` permanece vazio e fora do Git.

## 6. Estrutura de Diretórios
- `inputs/`: referências e entradas do projeto (nunca recebe saídas geradas).
- `outputs/`: somente arquivos gerados (screenshots de verificação e relatório PDF final).
- `tools/`: scripts auxiliares (captura de telas e geração do PDF).
- `agent/`: configuração principal, `skills/SKILL.md`, `workflows/` e `.env`.
- `.agent/`: configurações e skills auxiliares do ambiente.

## 7. Prioridade Geral
`Correção → Segurança → Manutenibilidade → Acessibilidade → Performance → Experiência do Usuário → Estética`
