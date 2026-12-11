# Identidade da Marca — KL Estética (site-amostra)

> **Função deste documento:** guia de identidade visual para o desenvolvedor do site-amostra da KL Estética. Não é copy final, não é layout, não é material de divulgação. Tudo aqui parte do briefing e das referências visuais fornecidas — nada foi inventado sobre a clínica.
>
> **Elaborado por:** Daniel (Marca) — equipe Web Impulse · 11/12/2026
> **Status:** amostra — aguardar aprovação da KL Estética antes de qualquer uso público.

---

## 1. Essência da marca

| Item | Definição |
|---|---|
| **Negócio** | KL Estética — clínica de estética e beleza, Igrejinha/RS |
| **Endereço** | Rua Sete de Julho, 300 — Bom Pastor, Igrejinha/RS |
| **Instagram** | @kadinalinden_estetica |
| **Equipe** | Kádina Linden, Tamiris Volkart, Poliana Linden e Nicolly Linden (quatro profissionais) |
| **Personalidade** | Delicada, feminina, elegante, sofisticada — sem ser fria nem distante |
| **Promessa percebida (da própria arte da clínica)** | "Beleza que realça sua essência" / "Aqui, cuidamos de você de dentro para fora" |
| **Tom** | Acolhedor e premium: voz suave, confiante, nunca gritada; nada de urgência, desconto ou apelo agressivo |

**Posicionamento em uma frase:** uma clínica de bairro com padrão de spa de luxo — proximidade de Igrejinha, acabamento de alto padrão.

**Referências observadas (inspiração, não cópia):** Montclair, Lumina e Lumère (clínicas de estética com hero editorial, fundo claro, serifada e dourado contido); página de links do Studio Suelen Bezerra (monograma em oval, small caps espaçadas, divisor fino com losango); e o próprio material da KL no Instagram (monograma KL dourado + "estética" em caixa-baixa espaçada, cartões das quatro profissionais com ícones dourados em círculo).

---

## 2. Paleta — cores exatas

Usar **somente** estes valores. Não aproximar, não usar dourado amarelo (#FFD700), rosa choque, preto puro (#000000) ou branco puro (#FFFFFF) em grandes áreas.

| Nome | Hex | Função principal |
|---|---|---|
| **Off-white / Marfim** | `#FAF7F2` | Fundo base de todas as seções. O site respira sobre ele. |
| **Bege claro** | `#EDE3D9` | Fundo alternado de seções, fundos de cartões secundários, áreas de destaque suave. |
| **Nude / Bege rosado** | `#D9C3B4` | Detalhes, bordas suaves, fundos de ícones, divisores mais presentes, hover de cartões. |
| **Dourado champagne (principal)** | `#C5A477` | Cor de destaque: botões principais, ícones, linhas, sublinhados, preços/rótulos de ênfase, monograma. |
| **Dourado escuro** | `#B69A6A` | Texto de destaque sobre fundo claro (nomes das profissionais, rótulos em small caps), hover do dourado principal, detalhes do logotipo. Nunca usar como fundo de botão com texto branco (contraste insuficiente). |
| **Marrom suave** | `#695548` | Botões secundários/CTA de ação (ex.: "Agendar avaliação"), ícones em fundo claro, rodapé, textos de ênfase escura. É o "preto" da marca — nunca usar preto puro. |
| **Texto** | `#40352F` | Texto corrido, títulos em marrom (quando não forem dourados), legendas. Marrom bem escuro, quente — nunca cinza frio nem preto. |

### Regras de uso da paleta

1. **Proporção alvo por página:** ~70% `#FAF7F2` / `#EDE3D9` (fundos), ~20% `#D9C3B4` (detalhes e cartões), ~10% dourado + marrom (destaques e ações). O dourado é tempero, não base: se uma seção parecer "dourada", há dourado demais.
2. **Contraste obrigatório:** texto corrido sempre `#40352F` sobre `#FAF7F2` ou `#EDE3D9`. Texto branco só sobre `#695548` (botão marrom) ou sobre foto com overlay escuro suficiente. Nunca texto `#C5A477` ou `#B69A6A` em corpo de texto pequeno — dourado é para títulos curtos, rótulos e detalhes, não para leitura longa.
3. **Botões:**
   - **Primário (ação principal):** fundo `#695548`, texto `#FAF7F2`, sem borda. Hover: fundo `#40352F`.
   - **Secundário (ação dourada):** fundo `#C5A477`, texto `#FAF7F2`. Hover: fundo `#B69A6A`. Usar com moderação — no máximo um por seção.
   - **Terciário (link/texto):** texto `#B69A6A` com sublinhado fino de 1px `#C5A477`, sem fundo.
4. **Gradientes:** proibidos, exceto um gradiente linear sutil de `#FAF7F2` → `#EDE3D9` como fundo de seção (transição vertical suave). Nunca gradiente dourado, nunca gradiente colorido.
5. **Fundos escuros:** o rodapé e, no máximo, uma faixa de destaque podem usar `#695548` com texto `#FAF7F2` e detalhes `#C5A477`. Não há seção preta no site.
6. **Fotos:** nunca aplicar filtro de cor, overlay colorido ou duotone sobre fotos. Overlay permitido apenas para legibilidade de texto sobre foto: `#40352F` a 35–45% de opacidade, uniforme.

### Variáveis CSS (copiar e colar)

```css
:root {
  --kl-ivory: #FAF7F2;
  --kl-beige: #EDE3D9;
  --kl-nude: #D9C3B4;
  --kl-gold: #C5A477;
  --kl-gold-dark: #B69A6A;
  --kl-brown: #695548;
  --kl-text: #40352F;
}
```

---

## 3. Tipografia

### Famílias

| Papel | Fonte | Fallback | Onde usar |
|---|---|---|---|
| **Títulos display** | **Cormorant Garamond** (peso 500/600) | `Playfair Display`, Georgia, serif | H1 do hero, títulos de seção, nomes das profissionais, citações |
| **Títulos (alternativa)** | **Playfair Display** (peso 500/600) | Georgia, serif | Usar apenas se Cormorant Garamond não carregar ou para um segundo nível de título — nunca misturar as duas no mesmo título |
| **Textos e interface** | **Montserrat** (400/500/600) | `DM Sans`, system-ui, sans-serif | Corpo de texto, botões, navegação, legendas, formulários |
| **Textos (alternativa)** | **DM Sans** (400/500/700) | system-ui, sans-serif | Aceitável como substituta de Montserrat em corpo de texto, se necessário — escolher uma e manter em todo o site |

**Regra de ouro:** uma serifada (Cormorant Garamond) + uma sem serifa (Montserrat). Nunca três fontes na mesma página. Nunca usar fonte script/cursiva em títulos principais — itálico serifado pode aparecer apenas como palavra de ênfase dentro de um título (ex.: uma palavra em itálico dourado, como na arte da clínica), nunca a frase inteira.

### Hierarquia e tamanhos sugeridos (desktop / mobile)

| Elemento | Fonte | Tamanho | Peso | Cor | Espaçamento |
|---|---|---|---|---|---|
| **H1 (hero)** | Cormorant Garamond | 56–64 px / 40–44 px | 500 | `#40352F` (com 1 palavra de ênfase em `#B69A6A` itálico, opcional) | line-height 1.1; letter-spacing 0 |
| **H2 (títulos de seção)** | Cormorant Garamond | 36–42 px / 30–32 px | 500 | `#40352F` | line-height 1.2 |
| **H3 (subtítulos / nomes)** | Cormorant Garamond | 24–28 px / 22 px | 600 | `#B69A6A` (nomes) ou `#40352F` | line-height 1.3 |
| **Rótulo / eyebrow (small caps acima do título)** | Montserrat | 11–12 px | 600 | `#B69A6A` | **letter-spacing 0.25em (2,5–3 px)**; sempre em caixa alta; sempre acompanhado de uma linha dourada fina (ver §6) |
| **Corpo de texto** | Montserrat | 16–17 px / 16 px | 400 | `#40352F` | line-height 1.7 |
| **Texto pequeno / legendas** | Montserrat | 13–14 px | 400 | `#40352F` com 75% de opacidade | line-height 1.6 |
| **Botões** | Montserrat | 13–14 px | 600 | `#FAF7F2` | **letter-spacing 0.12em**; caixa alta |
| **Navegação** | Montserrat | 13 px | 500 | `#40352F` | letter-spacing 0.08em; caixa alta ou capitalizada — manter um só padrão |

### Regras tipográficas

- Títulos sempre em caixa normal (primeira letra maiúscula), nunca tudo em caixa alta — exceto rótulos/eyebrows e botões, que são sempre em caixa alta espaçada.
- Nunca justificar texto; alinhar à esquerda (ou centralizado apenas em hero e em seções de depoimento/citação).
- Máximo de 65–70 caracteres por linha em corpo de texto.
- Negrito (700) só em Montserrat e só para ênfase curta; títulos serifados não usam negrito pesado — a elegância vem do peso 500/600 e do tamanho.

---

## 4. Logotipo KL

### O que já existe (preservar)

O logotipo real da clínica, visto no Instagram e na arte das quatro profissionais, é:

- **Monograma "KL"** em serifada clássica (estilo Times/Cormorant), dourado champagne, letras grandes e elegantes.
- **"estética"** abaixo, em caixa-baixa, com letras bem espaçadas (tracking largo), dourado, em tamanho bem menor que o monograma.
- Frequentemente acompanhado de **duas linhas finas douradas** laterais ao "estética" (— estética —).

**O desenvolvedor deve reproduzir essa estrutura em texto/CSS (não redesenhar um logo novo):** `KL` em Cormorant Garamond 600, cor `#C5A477` (ou `#B69A6A` sobre fundo claro para mais contraste), com `estética` em Montserrat 500, caixa-baixa, letter-spacing 0.45em, cor `#B69A6A`, e linhas de 1px `#C5A477` dos lados.

### Versões

| Versão | Uso | Especificação |
|---|---|---|
| **Clara (principal)** | Sobre `#FAF7F2` e `#EDE3D9` | Monograma `#B69A6A`, "estética" `#B69A6A`, linhas `#C5A477` |
| **Escura** | Sobre `#695548` (rodapé / faixa escura) | Monograma `#C5A477`, "estética" `#C5A477`, linhas `#C5A477` |
| **Sobre foto** | Apenas sobre foto clara e lisa, com overlay `#40352F` a 35% | Monograma `#FAF7F2`, "estética" `#FAF7F2`, linhas `#FAF7F2` — evitar sempre que possível; preferir a versão clara sobre fundo sólido |

### Espaçamento e área de respiro

- **Área mínima de respiro:** ao redor do logotipo, deixar livre em todos os lados uma distância igual à altura da letra "K" do monograma. Nada (texto, botão, foto, borda) entra nessa área.
- **Tamanho mínimo:** monograma nunca menor que 32 px de altura na tela; versão de rodapé nunca menor que 24 px.
- **Proporção:** nunca alterar a proporção entre "KL" e "estética" — o monograma é sempre o elemento dominante; "estética" tem cerca de 1/5 da altura do monograma.
- **Alinhamento:** sempre centralizado quando usado como marca principal (hero/rodapé); à esquerda apenas na barra de navegação, em tamanho reduzido.

### O que NÃO fazer com o logotipo

1. Não trocar o dourado por outra cor (rosa, preto, branco sobre fundo claro, gradiente).
2. Não colocar sombra, contorno, brilho, relevo 3D ou efeito metálico espelhado.
3. Não esticar, comprimir, rotacionar ou inclinar.
4. Não trocar a fonte do monograma por uma sem serifa, script ou fonte decorativa.
5. Não escrever "KL" em caixa-baixa nem "ESTÉTICA" em caixa alta.
6. Não colocar o logotipo sobre foto movimentada, textura ou fundo com pouco contraste.
7. Não criar variações com símbolos novos (flor, coroa, borboleta, olho) acoplados ao monograma — os ícones de serviço vivem separados, nos cartões (§6).
8. Não usar o monograma sozinho como "selo" repetido em todas as seções — uma vez no topo, uma vez no rodapé, basta.

---

## 5. Direção fotográfica editorial

### Princípio

Fotos de gente real, pele real, luz real. O site deve parecer uma revista de beleza discreta — não um catálogo de procedimentos nem um feed de filtros.

### Regras

- **Luz:** suave e difusa, de preferência luz natural de janela ou luz quente de interior (como a iluminação da própria clínica nas referências). Sombras suaves; nunca flash direto, nunca luz dura de teto, nunca contraluz estourado.
- **Tons:** quentes e naturais. Brancos levemente creme, nunca branco azulado/frio. Tons de pele fiéis — sem clarear, sem bronzear artificialmente, sem uniformizar a pele até parecer plástico.
- **Pele:** textura visível e natural (poros, sardas, linhas finas podem aparecer). Retoque permitido apenas para remover distrações pontuais (fio de cabelo fora do lugar, reflexo); proibido suavizar a pele até apagar a textura, afinar rostos ou alterar formato de lábios/olhos.
- **Enquadramento:** closes editoriais (rosto, olhar, lábios, mãos/unhas) como nas referências Lumina/Lumère e no próprio Instagram da KL; meio-corpo para as profissionais; ambiente da clínica em plano aberto e arrumado. Preferir fundos lisos, claros e desfocados — nunca fundo bagunçado, espelho sujo, objetos cortados na borda.
- **Roupas e produção:** tons neutros (bege, branco, marrom, nude) combinando com a paleta; maquiagem natural; cabelo solto ou preso de forma simples. Nada de estampa chamativa, neon ou logotipo de outra marca visível.
- **Antes/depois:** se houver, usar apenas fotos reais da clínica, com mesma luz, mesmo ângulo e mesmo enquadramento nos dois lados, com divisor fino central (como na referência Montclair) e sem retoque diferente entre as fotos. Nunca usar foto de banco de imagem como "resultado".
- **Fotos das profissionais:** retratos individuais em luz e fundo consistentes entre as quatro (mesma sessão, mesmo tratamento de cor). Não misturar estilos (uma em estúdio, outra em selfie).
- **O que não usar:** fotos de banco de imagem genéricas de modelos com aparência artificial, pele plastificada por filtro, cílios/lábios exagerados por edição, fotos com marca d'água, prints de celular, imagens com texto embutido.

### Tratamento técnico

- Formato: cantos arredondados conforme §6 (16–20 px em cartões; 50% em retratos circulares pequenos).
- Proporção sugerida: 4:5 para closes editoriais, 3:4 para retratos das profissionais, 16:9 apenas para foto do ambiente.
- Compressão leve, sem perda visível; nunca esticar foto fora da proporção original (usar `object-fit: cover`).
- Todas as fotos com `alt` descritivo em português.

---

## 6. Espaçamento, cantos, sombras, linhas e detalhes dourados

### Espaçamento (ritmo vertical)

- **Seções:** padding vertical de 96–120 px no desktop / 64–80 px no mobile. Entre seções, alternar fundo `#FAF7F2` e `#EDE3D9` para marcar o ritmo sem linhas grossas.
- **Entre título de seção e conteúdo:** 16 px (eyebrow → H2) e 24 px (H2 → texto introdutório); 48–64 px entre a introdução e o primeiro cartão/grade.
- **Entre elementos de texto:** margem inferior de 16 px em parágrafos; 8 px entre rótulo e título.
- **Grade de cartões:** gap de 24–32 px; nunca menos de 24 px — o "respiro" é parte da identidade.
- **Container:** largura máxima 1140–1200 px, com padding lateral de 24 px (mobile) / 32 px (desktop).

### Cantos (border-radius)

- **Cartões de serviço/profissional:** 16–20 px.
- **Botões:** 999 px (totalmente arredondados — "pílula"), conforme as referências Lumina/Lumère.
- **Fotos em cartões:** 16 px (acompanhar o cartão) ou 50% em retratos circulares pequenos (avatars, ícones de depoimento).
- **Inputs de formulário:** 12 px.
- **Nunca:** cantos retos (0 px) em cartões e botões; nunca radius maior que 24 px em cartões grandes (vira "bolha").

### Sombras

- **Sombra padrão de cartão:** `0 8px 30px rgba(105, 85, 72, 0.08)` — marrom suave, quase invisível; o cartão flutua, não "pesa".
- **Sombra de hover:** `0 16px 40px rgba(105, 85, 72, 0.12)` + elevação de 4 px (`translateY(-4px)`), transição de 0.3s.
- **Sombra de botão:** nenhuma — botões são planos. Sombra só em cartões e no menu mobile.
- **Nunca:** sombra preta forte, sombra colorida, sombra interna (inset) ou múltiplas sombras empilhadas.

### Linhas e divisores

- **Divisor de seção:** linha horizontal de 1 px, cor `#D9C3B4`, largura máxima 120 px, centralizada abaixo do H2 — ou, no padrão da clínica, uma linha curta dourada de 48–64 px, 1 px, `#C5A477`, com um pequeno losango/diamante dourado (◆, 6–8 px) no centro, como na página de referência do Studio Suelen Bezerra.
- **Divisor entre itens de lista:** 1 px `#EDE3D9`.
- **Bordas de cartão:** 1 px `#EDE3D9` (ou sem borda, com sombra suave — escolher um padrão e manter).
- **Nunca:** linhas grossas (2 px+), linhas tracejadas, linhas pretas ou douradas ocupando a largura total da tela.

### Ícones

- Traço fino (1,5 px), cor `#B69A6A`, estilo linear/minimalista (olho/cílios, gota, flor de lótus, mão, esmalte — um por serviço, como na arte das quatro profissionais).
- Ícone dentro de círculo fino dourado (borda 1 px `#C5A477`, fundo `#FAF7F2` ou `#EDE3D9`), 56–64 px de diâmetro nos cartões.
- Nunca ícone sólido/preenchido, colorido, com sombra ou em estilo cartoon/emoji.

### Detalhes dourados (usar com parcimônia)

- **Permitido:** linha curta sob o eyebrow, losango separador, borda fina de círculo de ícone, sublinhado de link, detalhe de 1 palavra itálica dourada no H1, moldura fina (1 px) ao redor de foto de destaque.
- **Regra:** no máximo 2 detalhes dourados por seção. Se tudo é dourado, nada é dourado.
- **Proibido:** glitter, brilho animado, dourado metálico espelhado, moldura dourada grossa, fundo dourado, texto inteiro dourado.

### Botões flutuantes / WhatsApp

- Botão flutuante de WhatsApp (se houver): círculo de 56 px, fundo `#695548`, ícone branco, sombra suave `0 8px 24px rgba(105,85,72,0.25)`, canto inferior direito, 24 px das bordas. Nunca verde-WhatsApp — a cor da marca prevalece sobre a cor da plataforma.

---

## 7. O que deve ser evitado (lista de veto)

1. Cores fora da paleta: rosa choque, lilás, azul, verde, preto puro, branco puro em grandes áreas, dourado amarelo.
2. Gradientes coloridos ou dourados; fundos com textura, mármore exagerado ou brilho.
3. Fontes fora das definidas; mais de duas famílias por página; script/cursiva em títulos; caixa alta em títulos longos.
4. Logotipo redesenhado, recolorido, com efeitos, distorcido ou sobre fundo sem contraste.
5. Fotos de banco de imagem genéricas, pele plastificada, filtros pesados, antes/depois com luz ou ângulo diferentes.
6. Cantos retos em cartões/botões; sombras pretas fortes; bordas grossas; linhas tracejadas.
7. Dourado em excesso: fundo dourado, texto longo dourado, glitter, brilho animado, moldura grossa.
8. Ícones coloridos, sólidos, cartoon ou emoji no lugar de ícones lineares dourados.
9. Textos em caixa alta longa, texto justificado, parágrafos com mais de 70 caracteres por linha.
10. Urgência comercial visual: selos "PROMOÇÃO", contadores, cores de alerta, botões piscando, pop-ups agressivos.
11. Copiar layouts inteiros das referências (Montclair, Lumina, Lumère, Suelen Bezerra) — elas são inspiração de atmosfera, não modelo a replicar.
12. Inventar dados da clínica: preços, serviços, horários, depoimentos, resultados ou formações que não constem no briefing ou no material da própria KL. Itens sem confirmação usam marcador [CONFIRMAR] e não entram na versão final sem aprovação.

---

## 8. Checklist rápido para o desenvolvedor

- [ ] Paleta aplicada somente com os 7 hex exatos (§2) — verificar com inspetor de cores antes de entregar.
- [ ] Cormorant Garamond nos títulos + Montserrat nos textos; Playfair Display/DM Sans só como fallback/substituta única.
- [ ] Logotipo KL reproduzido conforme §4 (monograma + "estética" espaçada + linhas finas), versões clara/escura corretas, área de respiro respeitada.
- [ ] Eyebrow em small caps dourado + linha/losango em todas as seções.
- [ ] Botões em pílula (999 px): primário marrom, secundário dourado, terciário com sublinhado fino.
- [ ] Cartões com radius 16–20 px e sombra marrom suave; hover com elevação de 4 px.
- [ ] Fotos com tratamento editorial (§5): luz suave, tons quentes, pele natural — nenhuma foto com filtro ou pele plastificada.
- [ ] Seções com padding 96–120 px (desktop) e fundos alternados `#FAF7F2` / `#EDE3D9`.
- [ ] Nenhum item da lista de veto (§7) presente na página.
- [ ] Responsivo: tamanhos mobile da tabela de tipografia aplicados; grade de cartões empilha em 1 coluna; logotipo nunca menor que 32 px de altura.
- [ ] Acessibilidade: contraste texto/fundo verificado (texto `#40352F` sobre fundos claros; branco só sobre `#695548`); foco visível nos botões/links (outline 2 px `#C5A477`).

---

*Documento de identidade — Daniel (Marca). Qualquer mudança de cor, fonte ou logotipo precisa passar por Daniel antes de ser aplicada ao site-amostra.*
