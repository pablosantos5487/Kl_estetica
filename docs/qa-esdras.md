# QA final — Site-amostra KL Estética

**Revisor:** Esdras (Revisor/QA) — equipe Web Impulse
**Data:** 11/12/2026
**Alvo:** `~/workspace/proactivity/kl-estetica-amostra-2026-12-11/` (`index.html`, `assets/css/style.css`, `assets/js/data.js`, `assets/js/script.js`)
**Docs de referência:** `docs/identidade-marca.md`, `docs/copy.md`, `docs/estrategia-conversao.md`, `docs/arquitetura.md`, `docs/conteudos-pendentes.md`, `README.md`
**Método:** servidor local Python (`python3 -m http.server`, porta 8123) + `curl` para status HTTP; `node --check` nos JS; teste de lógica do formulário em Node (sem enviar nada); navegador headless Chromium (Meta Chromium 158, via Puppeteer) em 360 px, 768 px e 1280 px, com cliques reais (menu mobile, filtros, comparador, formulário), medição de geometria (`getBoundingClientRect`) e screenshots; verificação sem JS; checagem de imagens (formato, dimensões, hash); cálculo de contraste WCAG.

> **Nenhuma correção foi aplicada ao site.** Os problemas abaixo foram apenas registrados, para o Neemias corrigir. Nada foi publicado, enviado ou contatado.

---

## Resumo executivo

### Veredito: **APROVADO COM RESSALVAS**

O site está completo e funcional: todas as 14 seções do briefing existem, todos os links testados funcionam, o formulário valida corretamente e monta a mensagem de WhatsApp como solicitação (nunca confirmação), não há dado inventado (preços, horários, formações, depoimentos e resultados reais estão ausentes ou marcados como "a confirmar"/demonstração), as 16 imagens são WebP válidas e únicas, e o conteúdo é totalmente visível sem JS.

**Porém há 2 defeitos visíveis em largura de tablet (641–1020 px) que precisam ser corrigidos antes de apresentar o site nessa faixa de tela:**

1. **(ALTO) Cartões de profissionais cortados a 768 px** — os chips de especialidades e o botão "Agendar com Kádina" são cortados na borda do cartão (`style.css:221-229`, `@media 1020px` não ajusta `.pro-card`).
2. **(ALTO) Hero sem margem lateral a 768 px** — título, subtítulo e botões encostam na borda da tela (`style.css:142` — `.hero-grid { padding: 72px 0 }` sobrescreve o padding lateral do `.container`).

Além disso, o **comparador antes/depois fica desalinhado em qualquer largura diferente de 860 px** (médio), e o **dourado `#B69A6A` sobre marfim tem contraste 2,51:1**, abaixo do WCAG AA para texto pequeno (médio).

O **bloqueador externo permanente** continua sendo o número de WhatsApp `+55 51 93905-129` (8 dígitos após o DDD — parece faltar um dígito), já documentado em `docs/conteudos-pendentes.md` item 1 e sinalizado no site em 5 lugares. O site **não deve ser apresentado como funcional** até a KL confirmar o número por escrito.

---

## Tabela de testes

| # | Item testado | Como foi testado | Resultado |
|---|---|---|---|
| 1.1 | Header + menu mobile | Clique real em `#menu-toggle` a 360 px; clique em link do menu | ✅ PASSOU — abre (`data-open="true"`, `aria-expanded="true"`, texto "Fechar") e fecha ao clicar num link |
| 1.2 | Hero | Inspeção + screenshot 360/768/1280 | ⚠️ RESSALVA — conteúdo correto, mas sem margem lateral a 768 px (ver A2) |
| 1.3 | Diferenciais (4 cartões) | Inspeção + screenshots | ✅ PASSOU |
| 1.4 | Procedimentos com filtros (15) | Clique em cada filtro; contagem de cartões visíveis | ✅ PASSOU — "Unhas" → 3 cartões, texto "3 procedimento(s) nesta categoria", `aria-pressed` correto; contadores Todos (15), Cílios e sobrancelhas (3), Cursos (1), Pele (3), Corpo e bem-estar (5), Unhas (3) |
| 1.5 | Profissionais (4) | Inspeção + screenshots 360/768/1280 | ⚠️ RESSALVA — conteúdo correto, mas layout corta chips e botão a 768 px (ver A1) |
| 1.6 | Resultados: comparador + galeria | Slider para 75% via `input` event; medição de geometria | ⚠️ RESSALVA — controle funciona (wrap 75%, handle 75%), mas imagens desalinhadas fora de 860 px (ver M1) |
| 1.7 | Sobre | Inspeção | ✅ PASSOU — história marcada "a confirmar", frase "Aqui, cuidamos de você de dentro para fora." vem da arte da própria clínica (`identidade-marca.md:19`) |
| 1.8 | Experiência/atendimento (3 passos) | Inspeção | ✅ PASSOU — deixa claro que a solicitação não garante o horário; horário e pagamento "a confirmar" |
| 1.9 | CTA final | Inspeção | ✅ PASSOU — com aviso de contato a confirmar |
| 1.10 | Localização/contato + mapa | Inspeção; iframe `google.com/maps?q=Rua Sete de Julho, 300…&output=embed` | ✅ PASSOU (iframe presente com `title`, `loading="lazy"`; renderização do mapa em si não verificada — ver § Não testado) |
| 1.11 | Footer | Inspeção | ✅ PASSOU — navegação, contato com "(a confirmar)", ano via JS (`#ano-atual`) |
| 1.12 | Formulário (estrutura) | Inspeção + teste em navegador | ✅ PASSOU — campos procedimento, profissional, nome, telefone, data, período, observações (opcional), checkbox "só valor" |
| 1.13 | Formulário (validação) | Submit vazio, telefone inválido, data passada | ✅ PASSOU — vazio: 6 erros com mensagens e foco no 1º erro; telefone "123": "Informe um telefone válido com DDD (somente números, com 10 ou 11 dígitos)."; data 01/01/2020: "Escolha uma data a partir de hoje."; nenhum abriu WhatsApp nos casos inválidos |
| 1.14 | Formulário (envio válido) | Preenchimento real + `window.open` interceptado (nada enviado de verdade) | ✅ PASSOU — URL gerada: `https://wa.me/555193905129?text=Olá! Quero agendar um horário na KL Estética.%0A%0AProcedimento: Limpeza de pele%0AProfissional: Tamiris Volkart%0ANome: Maria Silva%0ATelefone: (51) 99999-9999%0AData desejada: 20/12/2026%0APeríodo: Tarde%0A%0AAguardo a confirmação do horário. Obrigado(a)!`; box de sucesso exibido com o lembrete de que o horário só é confirmado após retorno da KL |
| 1.15 | Formulário (modo "só valor") | Checkbox marcado, submit sem data/período | ✅ PASSOU — `required` de data/período removido; mensagem gerada é "Olá! Gostaria de saber o valor de um procedimento na KL Estética. […] Aguardo o retorno. Obrigado(a)!" (sem data/período) |
| 1.16 | Pré-seleção pelos botões "Agendar" | Clique no botão do cartão "Alongamento de unhas — técnica molde F1" | ✅ PASSOU — formulário preenchido com procedimento `alongamento-unhas-f1` e profissional `nicolly-linden`, com rolagem e foco |
| 1.17 | Botão flutuante de WhatsApp | Geometria a 360/768/1280; checagem de sobreposição ao botão de envio | ✅ PASSOU — fixo em `right: 24px; bottom: 24px` (16 px a 360 px), 56×56 px, `aria-label` presente; não há sobreposição persistente ao botão de envio (o botão passa sob o flutuante apenas durante a rolagem, comportamento esperado) |
| 2.1 | Links WhatsApp | `grep` + `curl -I -L` | ✅ PASSOU — 8 links `wa.me/555193905129` (6 com texto pré-preenchido, 2 sem texto), todos consistentes com `data.js: whatsappNumero`; `curl` retorna HTTP 200 (redireciona para `api.whatsapp.com/send/?phone=555193905129…`). **Atenção:** o 200 só prova que o link resolve — não prova que o número existe/pertence à KL (ver C1) |
| 2.2 | Links Instagram | `grep` + `curl -I -L` | ✅ PASSOU — 3 links `https://www.instagram.com/kadinalinden_estetica`, HTTP 200 |
| 2.3 | Âncoras internas | `grep` de `href="#…"` × `id="…"` | ✅ PASSOU — 17 links de âncora (`#inicio`, `#procedimentos`, `#profissionais`, `#resultados`, `#sobre`, `#agendamento`, `#contato`); todos os destinos existem; sem links quebrados |
| 2.4 | Mapa (iframe) | Inspeção do `src` | ✅ PASSOU — URL do Google Maps Embed com o endereço correto; carregamento visual não verificado (ver § Não testado) |
| 2.5 | CSS/JS externos (CDN) | `curl -I` | ✅ PASSOU — GSAP 3.12.5 (3 arquivos, cdnjs) e Google Fonts retornam HTTP 200 via `curl`. No navegador headless deste ambiente falharam por `ERR_TUNNEL_CONNECTION_FAILED` (sem saída para internet no Chromium sandbox) — limitação do ambiente, não do site |
| 3.1 | HTTP 200 — todos os recursos locais | `curl` em servidor local porta 8123 | ✅ PASSOU — `index.html`, `style.css`, `data.js`, `script.js` e as 16 imagens: todos HTTP 200 |
| 3.2 | `node --check` | `node --check assets/js/data.js`, `script.js`, `backend/server.js` | ✅ PASSOU — sintaxe válida nos 3 arquivos |
| 3.3 | Erros de console / página | Captura via Puppeteer em 3 larguras | ✅ PASSOU — 0 `pageerror`; os únicos erros de console foram os 4 recursos de CDN bloqueados pelo sandbox (ver 2.5), nenhum erro de JS do site |
| 4.1 | Responsividade 360 px | Screenshot + `scrollWidth == clientWidth == 360`, sem overflow horizontal | ✅ PASSOU — sem overflow; menu mobile funciona; hero com margem de 20 px; botões do hero em largura total |
| 4.2 | Responsividade 768 px | Screenshot + geometria | ❌ FALHOU — ver A1 (profissionais cortados) e A2 (hero sem margem). `scrollWidth == clientWidth`, ou seja, não há rolagem horizontal — o conteúdo é cortado por `overflow: hidden`, não por overflow da página |
| 4.3 | Responsividade 1280 px | Screenshot + geometria | ✅ PASSOU — sem overflow, sem elementos fora da viewport; header completo com CTA visível; menu mobile oculto |
| 5.1 | Conteúdo inventado | Leitura integral do `index.html` × `docs/conteudos-pendentes.md` | ✅ PASSOU — nenhum preço, horário, duração, formação, depoimento ou resultado real; tudo "sob consulta"/"a confirmar"; aviso de WhatsApp presente na faixa de amostra, hero, CTA final, contato e rodapé |
| 5.2 | Resultados = demonstração | Inspeção | ✅ PASSOU — selo "Imagens ilustrativas — demonstração", caixa de aviso explícita, legendas "legenda após envio de foto real autorizada", comparador rotulado "Ilustração A/B — demonstração" com legenda de que não é antes/depois real |
| 5.3 | Imagens (16 WebP) | `file`, parser de cabeçalho WebP, hash MD5 | ✅ PASSOU — 16 arquivos WebP válidos, todos distintos por hash (sem duplicata de bytes); dimensões: procedimentos/resultados/ambiente 1920×1280, profissionais/hero 1280×1920, logo 1600×1600 |
| 5.4 | Reuso de imagens | Contagem de `src` no HTML | ⚠️ OBSERVAÇÃO — ver B1: mesma foto ilustra procedimentos diferentes (ex.: `procedimento-facial.webp` em Design de sobrancelhas, Bronzeamento a jato e Dermaplaning); aceitável como placeholder, mas enfraquece a apresentação |
| 5.5 | Alt text | Checagem de todas as 28 tags `<img>` no navegador | ✅ PASSOU — 0 imagens sem `alt`; todos os `alt`s descritivos e coerentes; após rolagem completa, as 28 imagens carregaram (`naturalWidth > 0`) |
| 5.6 | Consistência HTML × `data.js` | Script Node comparando ids | ✅ PASSOU — 15 procedimentos e 4 profissionais idênticos nos dois lados; categorias e contagens conferem (3/1/3/5/3) |
| 6.1 | SEO | Inspeção do `<head>` | ✅ PASSOU — `title`, `meta description`, `og:type/locale/title/description/image`, `theme-color`, `robots noindex, nofollow` (correto para amostra), 1 único `<h1>`, 9 `<h2>` em ordem lógica |
| 6.2 | Acessibilidade | Inspeção + teste no navegador | ⚠️ RESSALVA — `:focus-visible` presente; `aria-label`/`aria-pressed`/`aria-invalid`/`role="alert"` usados; contraste do texto principal 11,11:1; **mas** dourado `#B69A6A` sobre marfim 2,51:1 (ver M2) |
| 6.3 | Conteúdo visível sem JS | Navegador com JavaScript desabilitado | ✅ PASSOU — 29 elementos `[data-reveal]`, 0 invisíveis; `h1`, 15 cartões de procedimento e formulário visíveis; 0 ocorrências de `opacity: 0;` no CSS base (só `opacity: 0.75–0.92` decorativo); animações GSAP só via JS, com guarda para `prefers-reduced-motion` |
| 7.1 | Backend | Inspeção | ℹ️ INFO — `backend/` é esqueleto Express não usado pelo site atual; `node --check` OK; fora do escopo desta revisão |

---

## Problemas encontrados

### Crítico

**C1 — Número de WhatsApp parece incompleto (bloqueador externo, já documentado).**
O número exibido em todo o site é `+55 51 93905-129` (`wa.me/555193905129`): 8 dígitos após o DDD 51, quando o formato brasileiro é 9XXXX-XXXX (9 dígitos). O link resolve (HTTP 200), mas isso não prova que o número existe ou pertence à KL Estética.
- **Onde:** `index.html` (8 links `wa.me`), `assets/js/data.js:23-25` (`whatsappNumero`), hero, CTA final, contato, rodapé.
- **Ação:** confirmar o número correto **por escrito** com a KL e corrigir em todos os lugares antes de qualquer apresentação como site funcional. Já registrado em `docs/conteudos-pendentes.md` item 1; o site sinaliza o problema corretamente — por isso não é um defeito de construção, e sim o principal pendente externo.

### Alto

**A1 — Cartões de profissionais cortados em largura de tablet (~641–1020 px).**
A 768 px, o `.pro-grid` tem 2 colunas e cada `.pro-card` mantém `grid-template-columns: 200px 1fr`, deixando só ~146 px para o texto. O conteúdo mínimo do `.pro-body` estoura a largura do cartão e é cortado por `overflow: hidden`: chips de especialidades cortados na borda ("Extensão de cílios", "Design de sobrancelhas", "Dermaplan…"), e o botão "Agendar com Kádina" ultrapassa o cartão em 16 px (`btnRight 386` × `cardRight 370`) e é cortado. Medido: `.pro-body` com `right: 772` em viewport de 768 px. Confirmado visualmente em screenshot.
- **Onde:** `assets/css/style.css:220-229` (`.pro-grid`, `.pro-card`); o breakpoint de 1020 px (linha 392) não altera `.pro-card`; só o de 640 px (linha 422) muda para 1 coluna.
- **Sugestão de correção:** no breakpoint de 1020 px, mudar `.pro-grid` para 1 coluna OU `.pro-card` para `grid-template-columns: 1fr` (foto em cima, texto embaixo), como já acontece a ≤640 px.

**A2 — Hero sem margem lateral em largura de tablet (~641–1020 px).**
A 768 px, `.hero-text` e o `h1` começam em `left: 0` — título, subtítulo, endereço e botões encostam na borda da tela, com aparência de texto cortado. Causa: o elemento é `<div class="container hero-grid">` e `.hero-grid { padding: 72px 0 }` (linha 142) sobrescreve o `padding: 0 24px` do `.container` (mesma especificidade, regra posterior). A 360 px o problema não aparece porque o breakpoint de 640 px (no fim do arquivo) restaura o padding lateral; a 1280 px o `.container` está centralizado com `max-width: 1180px`, então também não aparece.
- **Onde:** `assets/css/style.css:142` (`.hero-grid { … padding: 72px 0; }`).
- **Sugestão de correção:** trocar para `padding: 72px 24px` ou separar as classes (`.hero > .container` com o grid interno), e conferir o mesmo padrão em outras seções que combinem `.container` com classe de grid.

### Médio

**M1 — Comparador antes/depois desalinhado fora de 860 px de largura.**
`.compare-after-wrap img { width: 860px }` (`style.css:260`) é fixo, enquanto a imagem "antes" usa `width: 100%` do contêiner (máx. 860 px). Medido a 768 px: contêiner 720 px, imagem "antes" 718 px, imagem "depois" 860 px — diferença de ~142 px (~20%), ou seja, as duas imagens mostram enquadramentos diferentes e a comparação não corresponde. A ≤640 px a regra vira `width: 100vw` (linha 431), que também não é igual à largura do contêiner (ex.: 360 px vs. ~320 px). Só alinha quando o contêiner tem exatamente 860 px (desktop largo).
- **Onde:** `assets/css/style.css:260` e `:431`; `index.html:386`.
- **Sugestão de correção:** `.compare-after-wrap img { width: 100%; }` com `height: 100%; object-fit: cover;` (ou largura igual à do contêiner via `100%` do wrap), removendo o `100vw` do breakpoint.

**M2 — Contraste do dourado abaixo do WCAG AA em textos pequenos.**
`--kl-gold-dark: #B69A6A` sobre `--kl-ivory: #FAF7F2` = **2,51:1** (AA exige 4,5:1 para texto normal e 3:1 para texto grande). Afeta: `eyebrow` (12 px, maiúsculas), `.proc-tag` (11 px), links (`a { color: var(--kl-gold-dark) }`), monograma da marca (30 px — falha até o critério de texto grande) e `h3` do rodapé. O dourado `#C5A477` sobre marrom (`#695548`) no CTA final é 2,99:1, também abaixo de 4,5:1 para o `eyebrow` de 12 px. Texto principal `#40352F` sobre marfim é 11,11:1 (ótimo) e botões marrom/marfim 6,56:1 (ótimo).
- **Onde:** `assets/css/style.css:11` (`--kl-gold-dark`), `:16` (`--kl-gold`), usos em `.eyebrow`, `.proc-tag`, `a`, `.brand-monogram`, `.pro-body h3`, `.cta-final .eyebrow`.
- **Sugestão de correção:** escurecer o dourado de texto para algo em torno de `#8A6D3B`–`#7A5C33` (testar até ≥4,5:1) mantendo o dourado claro só para elementos decorativos (linhas, ícones, bordas).

### Baixo

**B1 — Mesma foto ilustra procedimentos diferentes.**
`procedimento-facial.webp` aparece em 3 cartões (Design de sobrancelhas, Bronzeamento a jato, Dermaplaning); `procedimento-cilios.webp` e `procedimento-massoterapia.webp` em 3 cada; `detalhe-flores.webp` em 2 (Cromoterapia e Aromaterapia); `procedimento-unhas.webp` em 2; cada `resultado-*.webp` aparece 2× (comparador + galeria). Os `alt`s variam por uso, o que atenua, mas a repetição é perceptível ao rolar a grade — e o comparador usa `procedimento-cilios.webp` como "Ilustração A", a mesma foto do cartão de Extensão de cílios.
- **Onde:** `index.html` (procedimentos, resultados, comparador); `assets/imagens/`.
- **Ação:** aceitável para amostra com placeholders, mas vale gerar/variar as imagens antes da apresentação — ou, no mínimo, não repetir a mesma foto do comparador dentro da grade.

**B2 — `og:image` e `canonical` relativos/impróprios para compartilhamento.**
`og:image` usa caminho relativo (`assets/imagens/hero-kl-estetica.webp`, `index.html:14`) — redes sociais exigem URL absoluta para gerar o preview. O `canonical` aponta para o Instagram (`index.html:9`), o que é uma gambiarra compreensível para uma amostra sem domínio, mas deve ser trocado pelo domínio final na publicação.
- **Onde:** `index.html:9,14`.
- **Ação:** corrigir na publicação (URL absoluta no `og:image`; `canonical` com a URL final). Não bloqueia a amostra.

**B3 — Mensagem de sucesso do formulário não é limpa em nova tentativa.**
Após um envio válido, o box `#form-success` ("Solicitação enviada!") permanece visível mesmo se o usuário alterar os dados e fizer um novo submit inválido (observado no teste: após os testes de telefone inválido e data passada, o box de sucesso continuava exibido junto às mensagens de erro).
- **Onde:** `assets/js/script.js` (handler de `submit`, ~linhas 196–260); `index.html:546`.
- **Sugestão:** esconder `#form-success` (`success.hidden = true`) no início de cada submit, antes da validação.

**B4 — Arquivos `media-generation-*.json` dentro de `assets/imagens/`.**
16 arquivos JSON de metadado de geração de imagem (631 bytes cada) estão junto às imagens. Não afetam o site (nada os referencia), mas poluem a pasta que será entregue/hospedada.
- **Onde:** `assets/imagens/media-generation-*.json`.
- **Ação:** mover para `docs/` ou excluir antes de empacotar para o Wix/hospedagem.

### Observações (não são defeitos)

- **O1 —** A seção "Profissionais" tem cabeçalho fixado (pin) via ScrollTrigger só em telas ≥1021 px (`script.js`, `matchMedia("(min-width: 1021px)")`). Não foi possível testar o pin ao vivo (GSAP não carregou no sandbox) — ver § Não testado.
- **O2 —** O `select` de procedimento trunca nomes longos com reticências ("Alongamento de unhas — técnica mold…") — comportamento padrão de `<select>`, aceitável.
- **O3 —** O botão flutuante de WhatsApp passa por cima do conteúdo durante a rolagem (ex.: sobre um chip de especialidade) — comportamento esperado de botão fixo; não há sobreposição persistente ao botão de envio do formulário.
- **O4 —** `backend/` (esqueleto Express) não é usado pelo site; fora do escopo, sintaxe OK.

---

## Links testados

| Link | Onde aparece | Resultado |
|---|---|---|
| `https://wa.me/555193905129?text=Olá! Quero agendar um horário na KL Estética.` | header, hero, nota da seção de procedimentos, seção de resultados, CTA final, botão flutuante (6×) | ✅ HTTP 200 (via `api.whatsapp.com`); número a confirmar (C1) |
| `https://wa.me/555193905129` (sem texto) | contato, rodapé (2×) | ✅ HTTP 200; número a confirmar (C1) |
| `https://www.instagram.com/kadinalinden_estetica` | contato, rodapé (3×) | ✅ HTTP 200 |
| `#inicio`, `#procedimentos`, `#profissionais`, `#resultados`, `#sobre`, `#agendamento`, `#contato` | menu, hero, footer (17 ocorrências) | ✅ Todos os destinos existem |
| `assets/css/style.css`, `assets/js/data.js`, `assets/js/script.js` | `<head>` / fim do `<body>` | ✅ HTTP 200 |
| Google Fonts (Cormorant Garamond + Montserrat) | `<head>` | ✅ HTTP 200 via `curl` |
| GSAP 3.12.5 (gsap, ScrollTrigger, ScrollToPlugin — cdnjs) | fim do `<body>` | ✅ HTTP 200 via `curl` |
| Google Maps Embed (`q=Rua Sete de Julho, 300, Bom Pastor, Igrejinha - RS`) | `#contato` | ✅ URL presente e correta; renderização não verificada |

---

## O que ficou pendente / não testado

1. **Animações GSAP ao vivo** (reveal por seção, parallax do hero, pin do cabeçalho de "Profissionais", smooth scroll de âncoras): o Chromium headless deste ambiente não tem saída para a internet (`ERR_TUNNEL_CONNECTION_FAILED` nos CDNs), então o GSAP não carregou e `window.gsap` ficou `undefined`. O site se comporta corretamente sem ele (conteúdo 100% visível, sem JS o site funciona), e o código tem as guardas adequadas (`typeof window.gsap === "undefined"` + `prefers-reduced-motion`), mas o comportamento animado em si **não foi observado**. Recomendo um teste rápido num navegador comum com internet antes da apresentação.
2. **Renderização do mapa do Google** dentro do iframe: URL verificada, mas o mapa em si não foi visto carregado (mesmo motivo de rede do item 1).
3. **Número de WhatsApp real**: o link resolve, mas só a KL pode confirmar se `555193905129` é o número correto (C1). Não foi feito contato com a KL.
4. **Teste em dispositivo físico** (toque, teclado mobile, leitor de tela): os testes foram em Chromium headless com viewports simulados; gestos de toque no comparador (`pointerdown`/`pointermove`) foram verificados só por leitura de código.
5. **Backend Express** (`backend/server.js`): só `node --check`; o endpoint `/saude` não foi executado porque o backend não faz parte do site-amostra atual.

---

## Correções aplicadas

**Nenhuma.** Conforme a tarefa, nenhum conteúdo do site foi alterado — apenas registrado neste relatório.

---

## Arquivos de evidência (ambiente de teste, não entregar)

- Screenshots: `/tmp/kl-qa/shot-360-top.png`, `shot-768-top.png`, `shot-1280-top.png`, `shot-360-menu-open.png`, `shot-768-pro.png`, `shot-768-compare.png`, `shot-*-full.png`
- Dados brutos dos testes de navegador: `/tmp/kl-qa/qa-browser-report.json` (`test-out.json`)
- Scripts de teste: `/tmp/kl-qa/test.js`, `probe.js`, `probe2.js`, `probe3.js`, `probe4.js`

---

*Esdras (Revisor/QA) — 11/12/2026. Recomendação final: corrigir A1 e A2 (e, se possível, M1 e M2) e só então apresentar; o bloqueador C1 depende da KL e deve ser resolvido antes de qualquer demonstração como site funcional.*
