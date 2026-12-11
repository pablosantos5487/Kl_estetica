# Arquitetura — Site-amostra KL Estética

**Data:** 11/12/2026 · **Responsável:** Neemias (Sites) — equipe Web Impulse
**Status:** amostra — não publicada, não enviada à KL Estética.
**Fontes:** `docs/identidade-marca.md` (Daniel), `docs/copy.md` (Lucas), `docs/estrategia-conversao.md` (Jetro).

## 1. Estrutura do projeto

```
kl-estetica-amostra-2026-12-11/
├── index.html                  # Página única, semântica (todas as seções)
├── assets/
│   ├── css/style.css           # Toda a identidade visual (paleta exata)
│   ├── js/data.js              # Dados estruturados (fonte única p/ form/filtros)
│   ├── js/script.js            # Interações + animações GSAP
│   └── imagens/                # 16 WebP (placeholders ilustrativos)
├── docs/
│   ├── identidade-marca.md     # Daniel — paleta, tipografia, logo
│   ├── copy.md                 # Lucas — textos do site
│   ├── estrategia-conversao.md # Jetro — CTA único, jornada, riscos
│   ├── arquitetura.md          # Este documento
│   └── conteudos-pendentes.md  # Tudo que falta confirmar com a KL
├── backend/                    # Esqueleto futuro (não usado pelo site estático)
│   ├── server.js
│   ├── package.json
│   └── README.md
└── README.md                   # Como abrir/testar
```

## 2. Separação dados / visual

| Camada | Arquivo | Papel |
|---|---|---|
| Conteúdo estático | `index.html` | Cartões de procedimentos e profissionais escritos no HTML, para o conteúdo existir **mesmo sem JS** (nada de `opacity: 0` no CSS base). |
| Dados estruturados | `assets/js/data.js` (`window.KL_DATA`) | Clínica, categorias, 4 profissionais, 15 procedimentos, períodos, montagem da mensagem de WhatsApp. Alimenta os selects do formulário, os contadores dos filtros e a mensagem. |
| Visual | `assets/css/style.css` | Paleta exata (7 hex), Cormorant Garamond + Montserrat, botões pílula, cartões, responsivo. |
| Comportamento | `assets/js/script.js` | Menu mobile, filtros, pré-seleção de procedimento/profissional, comparador, formulário, GSAP. |

**Decisão documentada:** os cartões vivem no HTML e os dados no JS em duplicidade controlada — o HTML é a fonte de exibição (visível sem JS) e o `data.js` é a fonte de dados para o formulário/filtros. Ao editar um procedimento ou profissional, atualizar os dois lugares. Quando houver um build/bundler, o ideal é gerar os cartões a partir de `data.js`.

## 3. Fluxo do formulário de agendamento

1. O usuário escolhe procedimento (15 opções), profissional (4 + "Sem preferência"), nome, telefone com DDD, data (≥ hoje) e período.
2. Opção "Quero apenas saber o valor": data e período deixam de ser obrigatórios e a mensagem muda para pedido de valor, sem compromisso de agendar.
3. Validação em JS com as mensagens exatas de `docs/copy.md` (procedimento, profissional, nome curto, telefone 10/11 dígitos, data no passado, período).
4. Ao enviar, monta a mensagem exata da copy e abre `https://wa.me/555193905129?text=...` em nova aba.
5. Exibe na página: "Solicitação enviada! ... o horário só é confirmado após o retorno da KL Estética."
6. **O formulário é solicitação, nunca confirmação.** Não há disponibilidade em tempo real, reserva automática, banco de dados nem envio a servidor — o site é 100% estático.

Botões "Agendar" nos cartões de procedimento/profissional pré-selecionam o formulário e rolam até ele. Todos os CTAs primários usam o mesmo texto — "Agendar pelo WhatsApp" — e o mesmo link.

## 4. Animações (GSAP + ScrollTrigger, via CDN)

- **Bibliotecas:** GSAP 3.12.5, ScrollTrigger e ScrollToPlugin via cdnjs. Se o CDN falhar, o site segue 100% funcional sem animação.
- **Smooth scroll:** links de âncora animados com GSAP (offset de 84 px do header fixo).
- **Scroll reveal:** elementos com `data-reveal` entram com `y: 36` + fade — o estado inicial é aplicado **via `gsap.from()` em JS**, nunca no CSS, então sem JS nada some.
- **Parallax:** imagem do hero com `yPercent` atrelado ao scroll (`scrub`).
- **Seção fixada (pinned):** o cabeçalho de "Profissionais" fica fixo (`ScrollTrigger pin`) enquanto os cartões rolam — apenas em telas ≥ 1021 px.
- **Microinterações:** cartões entram em cascata; hover com elevação de 4 px (CSS).
- **`prefers-reduced-motion`:** com a preferência ativada, nenhuma animação GSAP é iniciada e o CSS desliga transições; o smooth scroll vira salto direto.

## 5. Mapa

Google Maps embed por endereço, sem API key:
`https://www.google.com/maps?q=Rua Sete de Julho, 300, Bom Pastor, Igrejinha - RS&output=embed`

## 6. Decisões e limites

- **Um só CTA primário** em todo o site: "Agendar pelo WhatsApp" (Jetro, §3). Secundário "Ver procedimentos" só no hero. Curso como bloco discreto, nunca no hero.
- **WhatsApp a confirmar em destaque:** o número +55 51 93905-129 (wa.me/555193905129) parece faltar um dígito. Há aviso discreto no hero, no CTA final, no contato e no rodapé, além da faixa de amostra no topo. **Não apresentar o site como funcional até a KL confirmar o número por escrito.**
- **Resultados = demonstração:** seção marcada com selo "Imagens ilustrativas — demonstração", aviso em caixa e legendas sem afirmação de resultado. O comparador antes/depois usa duas imagens de demonstração rotuladas "Ilustração A/B — demonstração" e deixa explícito que não é um antes/depois real.
- **Nada inventado:** sem preços (só "valores sob consulta"), sem horários, durações, formações, depoimentos, resultados reais ou disponibilidade. Itens pendentes usam "a confirmar" no site e estão listados em `docs/conteudos-pendentes.md`.
- **Acessibilidade:** foco visível, `aria-label`/`aria-pressed`/`aria-live`, `alt` em português em todas as imagens, `prefers-reduced-motion` respeitado, contraste texto `#40352F` sobre fundos claros.
- **Responsivo:** 360 px a desktop largo; menu mobile com CTA primário no header (desktop) e botão flutuante sem cobrir o botão de envio do formulário.
- **SEO básico:** `title`, `description`, Open Graph, `lang="pt-BR"`, `noindex, nofollow` (é amostra, não deve ser indexada).
- **Backend:** esqueleto em `backend/` apenas como preparação futura; o site atual não o usa. A rota de agendamento responde que o agendamento é via WhatsApp — não há integração real de agenda nem banco de dados.
