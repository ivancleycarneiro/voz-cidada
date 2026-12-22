"""Generate the final PDF documentation report for VozCidadã (< 5 MB)."""

from __future__ import annotations

import base64
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = PROJECT_ROOT / "outputs"
PDF_PATH = OUTPUT_DIR / "Relatorio_Projeto_VozCidada.pdf"


def image_to_data_uri(path: Path, max_width: int = 1200, quality: int = 82) -> str:
    """Compress PNG screenshot to JPEG data URI to keep PDF crisp and well below 5 MB."""
    with Image.open(path) as img:
        rgb = img.convert("RGB")
        if rgb.width > max_width:
            ratio = max_width / rgb.width
            rgb = rgb.resize((max_width, int(rgb.height * ratio)), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        rgb.save(buf, format="JPEG", quality=quality, optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/jpeg;base64,{b64}"


def build_html() -> str:
    img_dashboard = image_to_data_uri(OUTPUT_DIR / "01_web_dashboard.png", max_width=1300, quality=82)
    img_split = image_to_data_uri(OUTPUT_DIR / "02_web_mobile_simultaneo.png", max_width=1300, quality=82)
    img_mobile = image_to_data_uri(OUTPUT_DIR / "03_mobile_app.png", max_width=650, quality=84)
    img_vote = image_to_data_uri(OUTPUT_DIR / "06_mobile_votacao.png", max_width=650, quality=84)
    img_results = image_to_data_uri(OUTPUT_DIR / "04_web_resultados.png", max_width=1300, quality=82)
    img_dark = image_to_data_uri(OUTPUT_DIR / "05_web_dark_mode.png", max_width=1100, quality=80)

    return f"""<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Relatório Técnico — Projeto VozCidadã</title>
  <style>
    @page {{
      size: A4;
      margin: 12mm 13mm 12mm 13mm;
    }}
    * {{
      box-sizing: border-box;
    }}
    body {{
      font-family: 'Segoe UI', Inter, system-ui, -apple-system, sans-serif;
      color: #0f172a;
      line-height: 1.42;
      font-size: 9pt;
      margin: 0;
    }}
    .page-break {{
      page-break-before: always;
    }}
    .cover {{
      min-height: 268mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 28px 30px;
      background: linear-gradient(155deg, #0f172a 0%, #064e3b 58%, #312e81 100%);
      color: #f8fafc;
    }}
    .cover-badge {{
      display: inline-block;
      border: 1px solid rgba(255,255,255,0.22);
      background: rgba(255,255,255,0.1);
      color: #a7f3d0;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 8.5pt;
      font-weight: 600;
      letter-spacing: 0.03em;
    }}
    .cover h1 {{
      font-size: 30pt;
      line-height: 1.1;
      margin: 18px 0 10px 0;
      letter-spacing: -0.02em;
    }}
    .cover h2 {{
      font-size: 13.5pt;
      font-weight: 400;
      color: #d1fae5;
      margin: 0 0 18px 0;
      max-width: 90%;
    }}
    .cover-desc {{
      font-size: 10.2pt;
      color: #e2e8f0;
      max-width: 88%;
      line-height: 1.6;
    }}
    .cover-meta {{
      border-top: 1px solid rgba(255,255,255,0.2);
      padding-top: 16px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px 24px;
      font-size: 9pt;
    }}
    .cover-meta strong {{
      display: block;
      color: #6ee7b7;
      font-size: 7.8pt;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 2px;
    }}
    h2.section-title {{
      font-size: 13pt;
      color: #0f172a;
      border-left: 4px solid #059669;
      padding-left: 10px;
      margin: 12px 0 7px 0;
      letter-spacing: -0.01em;
    }}
    h2.section-title:first-child {{
      margin-top: 0;
    }}
    h3 {{
      font-size: 9.8pt;
      color: #065f46;
      margin: 9px 0 4px 0;
    }}
    p {{
      margin: 0 0 6px 0;
      text-align: justify;
    }}
    ul {{
      margin: 3px 0 7px 0;
      padding-left: 17px;
    }}
    li {{
      margin-bottom: 2.5px;
    }}
    .callout {{
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      border-radius: 10px;
      padding: 10px 14px;
      margin: 10px 0;
      font-size: 9.2pt;
      color: #064e3b;
    }}
    .callout-indigo {{
      background: #eef2ff;
      border: 1px solid #c7d2fe;
      color: #1e1b4b;
    }}
    .grid-2 {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin: 6px 0;
    }}
    .card {{
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 6px 9px;
      background: #f8fafc;
    }}
    .card h4 {{
      margin: 0 0 2px 0;
      font-size: 9pt;
      color: #0f172a;
    }}
    .card p {{
      margin: 0;
      font-size: 8.2pt;
      color: #475569;
      text-align: left;
      line-height: 1.32;
    }}
    table {{
      width: 100%;
      border-collapse: collapse;
      margin: 5px 0 6px 0;
      font-size: 8pt;
    }}
    th, td {{
      border: 1px solid #cbd5e1;
      padding: 3.5px 6px;
      text-align: left;
      vertical-align: top;
    }}
    tr {{
      page-break-inside: avoid;
    }}
    th {{
      background: #0f172a;
      color: #ffffff;
      font-weight: 600;
    }}
    tr:nth-child(even) td {{
      background: #f8fafc;
    }}
    .figure {{
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 6px;
      background: #ffffff;
      margin: 7px 0;
      page-break-inside: avoid;
      text-align: center;
    }}
    .figure img {{
      width: 100%;
      height: auto;
      display: block;
      margin: 0 auto;
      border-radius: 6px;
    }}
    .figure-compact img {{
      width: auto;
      max-width: 100%;
      max-height: 76mm;
    }}
    .figure-tall img {{
      width: auto;
      max-width: 100%;
      max-height: 102mm;
    }}
    .figure-mobile-pair {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin: 0 0 8px 0;
      page-break-inside: avoid;
    }}
    .figure-mobile-pair .figure {{
      margin: 0;
      text-align: center;
    }}
    .figure-mobile-pair img {{
      max-height: 82mm;
      width: auto;
      margin: 0 auto;
    }}
    .caption {{
      font-size: 7.8pt;
      color: #475569;
      margin: 4px 0 0 0;
      text-align: center;
    }}
    .arch-box {{
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      background: #f8fafc;
      padding: 6px 8px;
      margin: 6px 0;
      text-align: center;
    }}
    .arch-box svg {{
      height: 33mm;
      width: auto;
      max-width: 100%;
      display: block;
      margin: 0 auto;
    }}
    .bullets-compact {{
      font-size: 8.3pt;
      line-height: 1.35;
      margin: 2px 0 0 0;
    }}
    .footer-note {{
      margin-top: 14px;
      padding-top: 8px;
      border-top: 1px solid #cbd5e1;
      font-size: 8.2pt;
      color: #64748b;
      text-align: center;
    }}
    code {{
      background: #f1f5f9;
      padding: 1px 5px;
      border-radius: 4px;
      font-family: Consolas, monospace;
      font-size: 8.5pt;
      color: #0f172a;
    }}
  </style>
</head>
<body>

  <!-- CAPA -->
  <section class="cover">
    <div>
      <span class="cover-badge">ATIVIDADE EXTENSIONISTA • FASE 3 — PROJETO</span>
      <h1>VozCidadã</h1>
      <h2>Piloto de Orçamento Participativo e Consultas Públicas Municipais com Interface Web e Mobile Simultâneas</h2>
      <p class="cover-desc">
        Documentação técnica e conceitual do protótipo funcional desenvolvido para aproximar cidadãos e gestão pública municipal na priorização transparente de investimentos, comparando custos, impactos sociais e alternativas orçamentárias em tempo real.
      </p>
    </div>

    <div class="cover-meta">
      <div>
        <strong>Autor</strong>
        Ivancley Carneiro de Deus
      </div>
      <div>
        <strong>Curso / Instituição</strong>
        Bacharelado em Ciência da Computação — Gran Faculdade
      </div>
      <div>
        <strong>Município / Referência</strong>
        Cascavel, Paraná (PR) — Dados Simulados (Piloto)
      </div>
      <div>
        <strong>Data de Entrega</strong>
        Dezembro de 2026
      </div>
      <div>
        <strong>Stack Principal</strong>
        React 18 • TypeScript • Tailwind CSS • Recharts • PWA
      </div>
      <div>
        <strong>Perfil Profissional</strong>
        linkedin.com/in/ivancley-carneiro-de-deus
      </div>
      <div>
        <strong>Repositório GitHub</strong>
        <a href="https://github.com/ivancleycarneiro/voz-cidada" style="color:#a7f3d0;text-decoration:none;">github.com/ivancleycarneiro/voz-cidada</a>
      </div>
      <div>
        <strong>Publicação no LinkedIn</strong>
        <a href="https://www.linkedin.com/feed/update/urn:li:activity:7541221865676230656/" style="color:#a7f3d0;text-decoration:none;">Ver post oficial publicado</a>
      </div>
    </div>
  </section>

  <!-- SEÇÃO 1 E 2 -->
  <div class="page-break"></div>

  <h2 class="section-title">1. Identificação do Problema Social e Conceituação</h2>
  <p>
    A concepção do <strong>VozCidadã</strong> surgiu de uma situação real e cotidiana: uma conversa em família, com minha filha, sobre o uso de recursos públicos municipais — especialmente a contratação de shows privados de alto custo — diante de demandas permanentes da população, como reforma de Unidades Básicas de Saúde (UBS), iluminação pública em LED, acessibilidade de calçadas e infraestrutura digital em escolas.
  </p>
  <p>
    Embora o cidadão contribua diretamente por meio de impostos, raramente dispõe de um canal simples, claro e acessível para visualizar quanto cada escolha custa, compreender seus impactos e manifestar sua prioridade antes da decisão final. Como consequência, decisões importantes acabam gerando insatisfação, sensação de distanciamento político e baixa transparência percebida.
  </p>

  <div class="grid-2">
    <div class="card">
      <h4>Objetivo Geral</h4>
      <p>Apresentar um piloto funcional (MVP) de participação cidadã que permita consultar, comparar custos/benefícios e votar nas prioridades de investimento do município de forma intuitiva e simultânea em Web e Mobile.</p>
    </div>
    <div class="card">
      <h4>Público Beneficiado</h4>
      <p>Moradores de todas as regiões da cidade (jovens, adultos, trabalhadores e idosos), associações de bairro e gestores municipais interessados em decisões mais transparentes e legitimadas.</p>
    </div>
    <div class="card">
      <h4>Impacto Social Esperado</h4>
      <p>Estimular o engajamento cívico, ampliar a educação fiscal em linguagem simples, promover inclusão digital com interface mobile acessível e fortalecer a confiança entre comunidade e prefeitura.</p>
    </div>
    <div class="card">
      <h4>Escopo do Piloto</h4>
      <p>Protótipo demonstrativo com dados simulados e transparência explícita sobre os requisitos técnicos e legais necessários para uma futura implantação oficial (Gov.br, LGPD, PPA/LDO/LOA).</p>
    </div>
  </div>

  <h2 class="section-title">2. Desenvolvimento Técnico e Arquitetura</h2>
  <p>
    Para atender ao propósito de <strong>interface Web e Mobile simultâneas</strong> sem exigir instalação complexa ou servidores de alto custo nesta fase piloto, foi adotada uma arquitetura moderna baseada em aplicação web progressiva (<strong>PWA</strong>) responsiva. O código foi estruturado em módulos claros com tipagem rigorosa em TypeScript e aderência às boas práticas de acessibilidade (A11y).
  </p>

  <div class="arch-box">
    <svg width="100%" viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de arquitetura do piloto VozCidadã">
      <rect x="10" y="20" width="145" height="96" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
      <text x="82" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Web Desktop</text>
      <text x="82" y="66" text-anchor="middle" font-size="8.8" fill="#334155">Sidebar + Dashboard</text>
      <text x="82" y="80" text-anchor="middle" font-size="8.8" fill="#334155">Gestão e Gráficos</text>
      <text x="82" y="96" text-anchor="middle" font-size="8" fill="#047857">&gt;= 1024px (lg)</text>

      <rect x="185" y="20" width="145" height="96" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
      <text x="257" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Mobile / PWA</text>
      <text x="257" y="66" text-anchor="middle" font-size="8.8" fill="#334155">Bottom Tab Navigation</text>
      <text x="257" y="80" text-anchor="middle" font-size="8.8" fill="#334155">Manifest Instalável</text>
      <text x="257" y="96" text-anchor="middle" font-size="8" fill="#4338ca">&lt; 1024px + Split View</text>

      <rect x="360" y="20" width="150" height="96" rx="10" fill="#0f172a" stroke="#0f172a" stroke-width="1.5"/>
      <text x="435" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Estado Compartilhado</text>
      <text x="435" y="64" text-anchor="middle" font-size="8.5" fill="#cbd5e1">useCivicStore (React)</text>
      <text x="435" y="79" text-anchor="middle" font-size="8.5" fill="#6ee7b7">BroadcastChannel</text>
      <text x="435" y="94" text-anchor="middle" font-size="8.5" fill="#a5b4fc">localStorage (Tempo Real)</text>

      <rect x="540" y="20" width="130" height="96" rx="10" fill="#f8fafc" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/>
      <text x="605" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Evolução Futura</text>
      <text x="605" y="64" text-anchor="middle" font-size="8.2" fill="#475569">API FastAPI (Python)</text>
      <text x="605" y="78" text-anchor="middle" font-size="8.2" fill="#475569">PostgreSQL + Auditoria</text>
      <text x="605" y="92" text-anchor="middle" font-size="8.2" fill="#475569">Gov.br &amp; LGPD</text>

      <line x1="155" y1="68" x2="185" y2="68" stroke="#059669" stroke-width="1.8"/>
      <line x1="330" y1="68" x2="360" y2="68" stroke="#4f46e5" stroke-width="1.8"/>
      <line x1="510" y1="68" x2="540" y2="68" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/>
      <text x="340" y="135" text-anchor="middle" font-size="8.2" fill="#64748b">Fluxo de sincronização instantânea entre Web Desktop e App Mobile no modo demonstração.</text>
    </svg>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 24%;">Camada / Recurso</th>
        <th style="width: 28%;">Tecnologia Utilizada</th>
        <th>Papel no Piloto VozCidadã</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Interface &amp; Componentização</td>
        <td>React 18 + TypeScript + Vite</td>
        <td>Componentes reutilizáveis (<code>AppShell</code>, <code>PollCard</code>, <code>PollDetailModal</code>), tipagem estrita e build otimizado.</td>
      </tr>
      <tr>
        <td>Design System &amp; Responsividade</td>
        <td>Tailwind CSS 3 + Dark Mode</td>
        <td>Layout responsivo simultâneo (sidebar no desktop + bottom navigation no mobile) com alto contraste e modo escuro.</td>
      </tr>
      <tr>
        <td>Iconografia &amp; Acessibilidade</td>
        <td>Lucide React + A11y</td>
        <td>Ícones consistentes com <code>aria-hidden</code>, rótulos semânticos, foco visível (<code>focus-visible</code>) e suporte a <code>prefers-reduced-motion</code>.</td>
      </tr>
      <tr>
        <td>Visualização de Dados</td>
        <td>Recharts + Exportação CSV</td>
        <td>Gráfico de rosca (distribuição por opção), gráfico de barras (participação por região) e download CSV em UTF-8.</td>
      </tr>
      <tr>
        <td>Sincronização Simultânea</td>
        <td>BroadcastChannel + localStorage</td>
        <td>Permite votar no celular (ou prévia mobile) e ver o resultado atualizar instantaneamente na tela Web.</td>
      </tr>
    </tbody>
  </table>

  <h3>Principais Funcionalidades Implementadas</h3>
  <ul class="bullets-compact">
    <li><strong>Enquetes com transparência de custo e trade-offs:</strong> destaque para a pauta de R$ 1.500.000 comparando <em>show privado</em> versus <em>reforma de 3 UBS</em>, <em>iluminação LED em 12 bairros</em> e <em>laboratórios digitais escolares</em>.</li>
    <li><strong>Modo Apresentação Simultânea (Web + Mobile):</strong> botão no topo da versão desktop que exibe um smartphone interativo ao lado do painel Web, compartilhando o mesmo estado em tempo real.</li>
    <li><strong>Mural de Sugestões Cidadãs:</strong> publicação de propostas com validação de entrada, identificação por região/tema e sistema de apoio (<em>upvote</em>).</li>
    <li><strong>Painel de Gestão Pública:</strong> criação dinâmica de novas enquetes, encerramento/reabertura, exportação de resultados em CSV e restauração rápida dos dados de demonstração.</li>
  </ul>

  <!-- SEÇÃO 3: EVIDÊNCIAS VISUAIS -->
  <div class="page-break"></div>

  <h2 class="section-title">3. Evidências Visuais do Piloto em Funcionamento</h2>
  <p>
    Todas as telas abaixo foram capturadas diretamente da versão de produção compilada do projeto (<code>npm run build</code>), sem erros de execução, comprovando o funcionamento simultâneo nas resoluções Web Desktop (1440×900) e Mobile (390×844).
  </p>

  <div class="figure figure-tall">
    <img src="{img_dashboard}" alt="Dashboard Web do VozCidadã" />
    <p class="caption">Figura 1 — Interface Web Desktop (Início): indicadores de orçamento em consulta, votos computados, pautas em destaque e aviso de transparência do ambiente piloto.</p>
  </div>

  <div class="figure figure-tall">
    <img src="{img_split}" alt="Modo simultâneo Web e Mobile do VozCidadã" />
    <p class="caption">Figura 2 — Modo de apresentação simultânea (Web + Mobile): a prévia interativa de aplicativo mobile opera sincronizada em tempo real com o painel desktop.</p>
  </div>

  <div class="page-break"></div>

  <div class="figure-mobile-pair">
    <div class="figure">
      <img src="{img_mobile}" alt="App Mobile do VozCidadã" />
      <p class="caption">Figura 3 — Interface Mobile nativa (390×844) com barra de navegação inferior (Início, Enquetes, Gráficos, Mural e Gestão).</p>
    </div>
    <div class="figure">
      <img src="{img_vote}" alt="Modal de votação no Mobile" />
      <p class="caption">Figura 4 — Modal de votação no celular exibindo orçamento, impacto social, ponto de atenção e barra de progresso parcial.</p>
    </div>
  </div>

  <div class="figure figure-compact">
    <img src="{img_results}" alt="Resultados e Gráficos do VozCidadã" />
    <p class="caption">Figura 5 — Painel de Resultados e Transparência: distribuição dos votos por alternativa, participação territorial por região da cidade e botão para exportação em CSV.</p>
  </div>

  <div class="figure figure-compact">
    <img src="{img_dark}" alt="Dark Mode do VozCidadã" />
    <p class="caption">Figura 6 — Suporte completo a Dark Mode com contraste preservado e hierarquia visual consistente.</p>
  </div>

  <!-- SEÇÃO 4 E 5 -->
  <div class="page-break"></div>

  <h2 class="section-title">4. Organização no GitHub, Divulgação no LinkedIn e Roadmap</h2>

  <h3>4.1 Estrutura do Repositório no GitHub</h3>
  <p>
    O código-fonte e a documentação do projeto estão publicados em <a href="https://github.com/ivancleycarneiro/voz-cidada" style="color:#047857;font-weight:600;">github.com/ivancleycarneiro/voz-cidada</a>, em pasta dedicada (<code>voz-cidada/</code>) com código limpo, <code>README.md</code> detalhado, <code>.gitignore</code> adequado e separação entre entradas, saídas, scripts auxiliares e documentação:
  </p>
  <ul>
    <li><code>src/components/ui</code>, <code>layout</code> e <code>features</code>: componentização modular (separando apresentação, navegação e regras).</li>
    <li><code>src/hooks/useCivicStore.ts</code> e <code>useTheme.ts</code>: persistência local, sincronização entre janelas e tema.</li>
    <li><code>src/data/seedData.ts</code>: base de dados simulada com 4 enquetes realistas (3 abertas e 1 encerrada) e mural de sugestões.</li>
    <li><code>public/manifest.webmanifest</code> e <code>public/icon.svg</code>: configuração PWA instalável em dispositivos móveis.</li>
    <li><code>tools/</code>: scripts de verificação automatizada (Playwright) e geração deste relatório em PDF.</li>
    <li><code>outputs/</code>: evidências visuais e relatório final compilado.</li>
  </ul>

  <h3>4.2 Publicação Realizada no LinkedIn</h3>
  <p>
    Conforme as orientações da Fase 3, o projeto foi publicado no LinkedIn contando a reflexão que originou a ideia (altos gastos com shows privados em cidades com carência de estrutura básica), apresentando a proposta de enquetes temporárias para aproximar cidadãos e gestão municipal, as telas reais do aplicativo (Web + Mobile simultâneo, resultados e Dark Mode) e o convite à comunidade para sugerir evoluções como geolocalização de problemas urbanos:
  </p>
  <p style="margin-bottom:8px;">
    <strong>Link da publicação:</strong>
    <a href="https://www.linkedin.com/feed/update/urn:li:activity:7541221865676230656/" style="color:#047857;font-weight:600;word-break:break-all;">https://www.linkedin.com/feed/update/urn:li:activity:7541221865676230656/</a>
  </p>

  <h3>4.3 Evolução Futura (Requisitos para Produção Municipal)</h3>
  <div class="callout callout-indigo">
    Para sair do ambiente piloto e atender uma prefeitura em produção, a solução precisaria evoluir em cinco pilares essenciais:
    <ul>
      <li><strong>Backend e Persistência:</strong> API REST em <strong>FastAPI (Python) + PostgreSQL</strong>, com controle de concorrência, validação de entrada e logs de auditoria.</li>
      <li><strong>Autenticação e Integridade:</strong> login cidadão único via <strong>Gov.br</strong> para impedir votos duplicados ou automatizados (bots).</li>
      <li><strong>Privacidade e Segurança (LGPD):</strong> anonimização do voto (separando quem votou de qual opção foi escolhida), HTTPS/criptografia e proteção contra abuso.</li>
      <li><strong>Inclusão Presencial e Digital:</strong> integração com recursos de acessibilidade (leitores de tela/VLibras) e pontos de apoio assistidos para idosos em associações de bairro.</li>
      <li><strong>Geolocalização Cidadã:</strong> registro e acompanhamento de problemas urbanos (iluminação, buracos, acessibilidade, saúde) georreferenciados no mapa pela própria população.</li>
      <li><strong>Governança Orçamentária:</strong> uso consultivo formalmente conectado aos instrumentos públicos (PPA, LDO e LOA), com painel de acompanhamento da execução das obras escolhidas.</li>
    </ul>
  </div>

  <h2 class="section-title">5. Conclusão e Aprendizados</h2>
  <p>
    O desenvolvimento do piloto <strong>VozCidadã</strong> demonstrou na prática como a Ciência da Computação pode transformar problemas percebidos no cotidiano em ferramentas úteis, acessíveis e de fácil compreensão para a sociedade. A partir de uma ideia simples, foi possível construir uma aplicação responsiva completa, com experiência simultânea em Web e Mobile, visualização de dados e gestão de consultas.
  </p>
  <p>
    Do ponto de vista técnico, o projeto consolidou competências em React, TypeScript, Tailwind CSS, design responsivo, acessibilidade, visualização de dados e sincronização em tempo real no navegador. Do ponto de vista comportamental e social, reforçou habilidades de empatia, pensamento crítico sobre políticas públicas, clareza na comunicação e responsabilidade ética ao diferenciar claramente o que é um protótipo demonstrativo dos requisitos reais de segurança e legislação.
  </p>

  <div class="callout">
    <strong>Nota de Transparência:</strong> Todos os valores, enquetes, votos e comentários exibidos neste piloto são fictícios e utilizados exclusivamente para fins acadêmicos e de demonstração de conceito na Gran Faculdade.
  </div>

  <div class="footer-note">
    Projeto VozCidadã • Bacharelado em Ciência da Computação — Gran Faculdade • Ivancley Carneiro de Deus • Dezembro/2026
  </div>
</body>
</html>
"""


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    html_content = build_html()
    html_path = OUTPUT_DIR / "_relatorio_preview.html"
    html_path.write_text(html_content, encoding="utf-8")

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto(html_path.as_uri(), wait_until="load")
        page.pdf(
            path=str(PDF_PATH),
            format="A4",
            print_background=True,
            display_header_footer=False,
        )
        browser.close()

    html_path.unlink(missing_ok=True)
    size_mb = PDF_PATH.stat().st_size / (1024 * 1024)
    print(f"PDF generated: {PDF_PATH}")
    print(f"Size: {size_mb:.2f} MB (limit: 5.00 MB)")


if __name__ == "__main__":
    main()
