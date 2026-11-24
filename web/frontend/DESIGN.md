---
name: ExplicaAI
description: Biblioteca editorial de reuniões transcritas, com leitura em três profundidades.
colors:
  lilac-paper: '#f7f5fb'
  pure-surface: '#ffffff'
  violet-mist: '#f4f0fc'
  violet-soft: '#ece4fa'
  violet-line: '#d9cdf0'
  violet: '#5b21b6'
  violet-deep: '#45148f'
  ink: '#191524'
  ink-soft: '#3e3652'
  muted: '#675e79'
  hairline: '#e4ddf0'
  hairline-strong: '#d3c9e6'
  mint: '#0f7b66'
  mint-soft: '#dcf4ec'
  danger: '#b42318'
  danger-soft: '#fdecea'
  danger-line: '#efb3ac'
  danger-ink: '#7a2018'
  danger-hover: '#8f1c12'
  focus: '#7c3aed'
  on-accent: '#ffffff'
  selection: '#d9c8f8'
  selection-ink: '#2a1454'
  scroll-thumb: '#cfc3e3'
  violet-soft-hover: '#e2d7f8'
  waveform: '#c6b1ec'
  brand-ink: '#fbf9ff'
typography:
  display:
    fontFamily: 'Literata, ui-serif, Georgia, serif'
    fontSize: '48px'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.025em'
  reading-display:
    fontFamily: 'Literata, ui-serif, Georgia, serif'
    fontSize: '52px'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.028em'
  display-compact:
    fontFamily: 'Literata, ui-serif, Georgia, serif'
    fontSize: '34px'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.025em'
  headline:
    fontFamily: 'Literata, ui-serif, Georgia, serif'
    fontSize: '28px'
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: '-0.02em'
  title:
    fontFamily: 'Literata, ui-serif, Georgia, serif'
    fontSize: '23px'
    fontWeight: 500
    lineHeight: 1.28
    letterSpacing: '-0.015em'
  subhead:
    fontFamily: 'Literata, ui-serif, Georgia, serif'
    fontSize: '20px'
    fontWeight: 500
    lineHeight: 1.35
  reading:
    fontFamily: 'Literata, ui-serif, Georgia, serif'
    fontSize: '18px'
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: '14px'
    fontWeight: 500
    lineHeight: 1.5
  caption:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: '13px'
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: '12px'
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: '0.14em'
  micro:
    fontFamily: 'Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif'
    fontSize: '11px'
    fontWeight: 500
    lineHeight: 1.5
rounded:
  micro: '4px'
  sm: '12px'
  md: '16px'
  full: '999px'
spacing:
  xxs: '4px'
  xs: '8px'
  sm: '12px'
  md: '16px'
  lg: '20px'
  xl: '24px'
  xxl: '32px'
  page: '48px'
  section: '72px'
components:
  button-primary:
    backgroundColor: '{colors.violet}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.full}'
    padding: '11px 18px'
    typography: '{typography.ui}'
  button-primary-hover:
    backgroundColor: '{colors.violet-deep}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.full}'
  button-secondary:
    backgroundColor: '{colors.violet-soft}'
    textColor: '{colors.violet-deep}'
    rounded: '{rounded.full}'
    padding: '11px 18px'
  button-quiet:
    textColor: '{colors.ink-soft}'
    rounded: '{rounded.full}'
    padding: '11px 18px'
  filter-chip:
    textColor: '{colors.muted}'
    rounded: '{rounded.full}'
    padding: '7px 12px'
    typography: '{typography.caption}'
  filter-chip-active:
    backgroundColor: '{colors.violet-soft}'
    textColor: '{colors.violet-deep}'
    rounded: '{rounded.full}'
    padding: '7px 12px'
  search-field:
    backgroundColor: '{colors.violet-mist}'
    textColor: '{colors.ink}'
    rounded: '{rounded.full}'
    height: '44px'
    padding: '0 16px 0 44px'
  acquisition-band:
    backgroundColor: '{colors.pure-surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
    padding: '26px 30px 22px'
  index-entry:
    textColor: '{colors.ink}'
    rounded: '{rounded.sm}'
    padding: '22px 16px 22px 8px'
  status-ready:
    textColor: '{colors.mint}'
    rounded: '{rounded.full}'
    typography: '{typography.caption}'
---

# Sistema de design: ExplicaAI

## Overview

**Estrela do Norte: "A biblioteca de reuniões"**

O ExplicaAI se apresenta como uma estante de leituras, não como um painel de controle. A tela é feita de papel lavanda, filetes finos e texto — a interface recua para que os títulos das reuniões e o conteúdo transcrito conduzam. Nada flutua; nada compete com a leitura.

A densidade é editorial: datas grandes em serifa, metadados discretos em sans, muito ar entre uma entrada e outra. O violeta aparece como tinta de ação e de progresso; a menta marca conclusão. O visitante deve reconhecer, sem instrução, que pode enviar um áudio e que cada reunião se abre em três profundidades.

A referência de clima visual fornecida (violeta/lavanda, menta, superfícies macias) foi mantida como cor e voz. A estrutura de dashboard dessa referência — barra lateral, cartões de métrica e coluna de widgets — foi recusada de propósito.

**Características-chave:**
- Papel lavanda contínuo; superfícies brancas apenas onde há conteúdo a conter.
- Serifa editorial (Literata) para títulos e leitura; sans (Schibsted Grotesk) para controles e metadados.
- Zero sombras: hierarquia feita de filetes de 1px e camadas tonais.
- Um único acento de ação (violeta) e um único acento de conclusão (menta).
- Assinatura: o fio de forma de onda da faixa de envio, que se desenha e vira a trilha Recebido → Transcrito → Resumido.

## Colors

Uma paleta de papel lavanda com dois acentos funcionais: violeta para ação e andamento, menta para conclusão.

### Primary
- **Violeta de ação** (`#5b21b6`): botão primário, sublinhado da camada ativa, barra de progresso e marcadores de lista. É a única cor de comando da interface.
- **Violeta profundo** (`#45148f`): estado hover do botão primário, títulos em hover e falantes na transcrição. Nunca usado como fundo de página.
- **Névoa violeta** (`#f4f0fc`) e **violeta suave** (`#ece4fa`): fundo da busca, painel da forma de onda, chips ativos e botões secundários. São camadas tonais, não cartões decorativos.
- **Linha violeta** (`#d9cdf0`) e **violeta suave hover** (`#e2d7f8`): realce de borda e hover de superfícies violeta.

### Secondary
- **Menta de conclusão** (`#0f7b66`): estado "Concluído", etapas cumpridas e marcas de decisão. Nunca sinaliza ação; sinaliza que algo terminou.
- **Menta clara** (`#dcf4ec`): reservado a confirmações e realces de sucesso.

### Neutral
- **Tinta** (`#191524`): títulos, texto de leitura e o filete forte que fecha o cabeçalho do índice.
- **Tinta suave** (`#3e3652`): texto de interface e corpo secundário.
- **Mudo** (`#675e79`): metadados, legendas, placeholders e rótulos de seção.
- **Filete** (`#e4ddf0`) e **filete forte** (`#d3c9e6`): divisórias de 1px e contornos de superfície. Substituem sombras.
- **Papel lavanda** (`#f7f5fb`): fundo de tudo, inclusive do masthead fixo.
- **Superfície pura** (`#ffffff`): apenas a faixa de envio, o campo de busca em foco e avisos.
- **Perigo** (`#b42318`, `#fdecea`, `#efb3ac`, `#7a2018`, `#8f1c12`): exclusão e erro de formato, sempre com verbo explícito ("Apagar").
- **Foco** (`#7c3aed`): anel de foco visível de 2px.
- **Seleção** (`#d9c8f8` sobre `#2a1454`): seleção de texto no navegador.

### Named Rules
**A Regra do Acento Único.** O violeta é a única cor de ação. Se um elemento pede clique, ele é violeta; se não pede, não é.

**A Regra do Verde que Só Conclui.** A menta nunca aparece em botões, links ou controles. Ela só confirma que algo terminou.

## Typography

**Fonte de display:** Literata (com `ui-serif, Georgia, serif`)
**Fonte de corpo:** Schibsted Grotesk (com `ui-sans-serif, system-ui, sans-serif`)
**Fonte de rótulo:** Schibsted Grotesk em caixa alta com tracking aberto.

**Caráter:** a serifa carrega a voz de leitura e dá às reuniões um ar de publicação; a sans segura os controles com precisão e impede que a tela vire revista. A combinação é editorial sem ser nostálgica.

### Hierarchy
- **Display** (500, `clamp(34px, 4vw, 48px)`, 1.08): título da biblioteca; na leitura, `clamp(34px, 4.4vw, 52px)` com tracking `-0.028em`.
- **Headline** (500, 28px, 1.16): título da faixa de envio e cabeçalho do índice.
- **Title** (500, 23px, 1.28): título de cada entrada do índice, subtítulos do resumo médio e do bloco de decisões.
- **Subhead** (500, 20px, 1.35): título de estado de processamento e destaques de leitura breve.
- **Reading** (400, 18px, 1.7): parágrafos do resumo médio, pontos do breve e falas da transcrição. Medida máxima de 68ch.
- **Body** (400, 16px, 1.5): apresentação da biblioteca e texto corrido de interface. Medida máxima de 62ch.
- **UI** (400–600, 14px, 1.5): botões, links de navegação, filtros e texto de apoio.
- **Caption** (400, 13px, 1.5): metadados de entrada, byline e contagens.
- **Label** (600, 12px, 1.4, caixa alta, tracking `0.14em`): rótulos de seção ("Ficha") e mês da data.
- **Micro** (500, 11px, 1.5): nota de demonstração e contagens dentro de filtros.

### Named Rules
**A Regra das Duas Vozes.** Serifa só para o que se lê; sans só para o que se opera. Nunca use a serifa em botão, filtro ou metadado.

**A Regra da Data Primeiro.** No índice, a data é o primeiro sinal visual da entrada — maior que o título em corpo, sempre em serifa tabular.

## Layout

A página vive numa coluna central de 1200px com 32px de respiro lateral (18px abaixo de 720px). O masthead é fixo, com marca à esquerda, busca central e ação à direita; abaixo de 980px a busca desce para uma segunda linha.

A biblioteca empilha três blocos: introdução (máx. 780px), faixa de envio em largura total (duas colunas: texto e forma de onda) e índice. O índice é uma lista de linhas com data de 62px, corpo flexível e estado à direita; abaixo de 720px a coluna de estado desce para a segunda linha. O cabeçalho do índice é fechado por um filete de 1px na cor da tinta.

A leitura usa duas colunas: ficha de 196px fixa à esquerda e corpo de leitura de até 760px (68ch) à direita, com 56px entre elas. Abaixo de 980px a ficha vira uma faixa horizontal acima do corpo.

O ritmo vertical é generoso: 44px antes do título da biblioteca, 28px entre título e apresentação, 48px entre a faixa e o índice, 22px de padding em cada linha do índice, 72px no pé da página. Breakpoints: 1200px (largura máxima), 980px (colunas colapsam), 720px (masthead compacto e linhas empilhadas), 380px (ajuste do masthead).

### Named Rules
**A Regra do Papel Contínuo.** O fundo é sempre o mesmo papel lavanda. Superfícies brancas só existem para conter um conteúdo interativo; nunca para decorar uma seção.

## Elevation & Depth

Este sistema é plano por decisão. Não há `box-shadow` em nenhum elemento. Profundidade vem de três recursos: camadas tonais (papel → névoa violeta → branco), filetes de 1px nas cores de linha e o peso tipográfico. Um cartão que precisa se destacar ganha borda, não sombra.

### Named Rules
**A Regra do Filete.** Se você sentir vontade de adicionar uma sombra, adicione um filete de 1px. Se ainda faltar separação, mude o tom do fundo.

## Shapes

A forma combina duas geometrias: controles em pílula (`999px`) e superfícies em canto suave (`16px`). Linhas do índice, avisos e confirmações usam `12px`; o anel de foco usa `4px`. Nada é cortado em diagonal, nada tem canto vivo.

As barras da forma de onda são pílulas verticais de 2–5px; os marcadores de etapa e de estado são círculos de 7px. O filete horizontal é a forma divisória universal.

### Named Rules
**A Regra da Pílula para Comando.** Todo controle clicável é pílula. Toda superfície que contém conteúdo é canto suave.

## Components

### Buttons
- **Shape:** pílula completa (`999px`), altura derivada de 11px de padding vertical.
- **Primary:** fundo violeta, texto branco, 11px × 18px, ícone de 17px quando houver. É o único botão de ação principal da tela.
- **Hover / Focus:** escurece para violeta profundo em 180ms; foco com anel de 2px na cor de foco e offset de 3px.
- **Secondary:** fundo violeta suave com texto violeta profundo; usado para "Enviar outro áudio" e para o atalho do masthead.
- **Quiet:** contorno de 1px na linha forte com texto tinta suave; hover troca borda e texto para violeta. Nunca tem fundo em repouso.
- **Danger:** texto mudo que ganha fundo rosa claro e texto de perigo no hover; a confirmação destrutiva usa fundo de perigo sólido.

### Chips
- **Style:** pílula sem borda; texto mudo e contagem em micro. O chip ativo ganha fundo violeta suave, texto violeta profundo e peso 600.
- **State:** usados apenas para filtrar o índice (Todas / Prontos / Em processamento), com `aria-pressed`.

### Cards / Containers
- **Corner Style:** 16px (`md`).
- **Background:** branco puro sobre o papel lavanda.
- **Shadow Strategy:** nenhuma sombra; ver Elevation & Depth.
- **Border:** 1px na linha forte; quando arrastando, a borda vira violeta; em erro, vira a linha de perigo.
- **Internal Padding:** 26px × 30px na faixa de envio.

### Inputs / Fields
- **Style:** campo de busca em pílula, fundo névoa violeta sem borda, altura 44px, ícone à esquerda com 44px de recuo.
- **Focus:** fundo branco e borda violeta de 1px; o placeholder permanece na cor muda.
- **Error / Disabled:** o campo não tem estado de erro; erros de arquivo aparecem na faixa de envio, não no campo.

### Navigation
- **Style:** masthead fixo com marca (símbolo de 22px + nome em 19px/600), busca central e ação à direita. Na leitura, a busca dá lugar ao link "← Biblioteca" em 14px/500.
- **Default / Hover:** links em tinta suave; hover em violeta, sem sublinhado.
- **Mobile:** abaixo de 980px a busca ocupa a segunda linha; abaixo de 380px o nome da marca e o botão reduzem para caber em uma linha.

### Faixa de envio (assinatura)
A faixa de envio é o único bloco com duas colunas e fundo branco. À esquerda ficam título, instrução, botão e nota de demonstração; à direita, o fio de forma de onda sobre névoa violeta, com os formatos aceitos ou a trilha de etapas. Durante o envio, as barras pulsam em violeta e as etapas concluídas passam para menta. Arrastar um arquivo tinge a forma de onda de menta e a borda da faixa de violeta.

### Entrada do índice
Linha de lista, não cartão: data em serifa de 28px, título em serifa de 23px, metadados em 13px e estado à direita com ponto colorido. Hover pinta a linha de névoa violeta, move a seta 3px e escurece o título. Em processamento, uma barra de 3px e a etapa atual aparecem sob os metadados.

## Do's and Don'ts

### Do:
- **Do** manter o papel lavanda como fundo de todas as rotas e o masthead fixo na mesma cor.
- **Do** usar filetes de 1px (`#e4ddf0` ou `#d3c9e6`) para separar; o cabeçalho do índice e o fim da leitura usam tinta (`#191524`).
- **Do** reservar o violeta para ação/progresso e a menta para conclusão.
- **Do** compor o índice como lista com data à esquerda, nunca como grade de cartões.
- **Do** manter a medida de leitura entre 65ch e 75ch e a medida de interface em 62ch.
- **Do** rotular qualquer conteúdo sintético como demonstração local.

### Don't:
- **Don't** adicionar sombras, desfoques ou elevação; a hierarquia é tonal e linear.
- **Don't** introduzir barra lateral, cartões de métrica ou coluna de widgets — a recusa ao dashboard é deliberada.
- **Don't** usar a menta em botões, links ou filtros.
- **Don't** usar a serifa em controles, chips, botões ou metadados.
- **Don't** criar um segundo tom de ação; o violeta é o único.
- **Don't** aplicar gradientes, vidro fosco ou bordas arredondadas acima de 16px fora dos controles em pílula.
