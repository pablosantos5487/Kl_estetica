# KL Estética — Site-amostra

Site-amostra criado pela **Web Impulse** para apresentação à KL Estética (Igrejinha/RS). **Não publicado, não enviado à KL Estética.**

> ⚠ **Atenção — número de WhatsApp a confirmar:** o número informado é +55 51 93905-129 (`wa.me/555193905129`) e parece faltar um dígito. O site exibe um aviso discreto sobre isso. **Não apresentar o site como funcional até a KL confirmar o número correto por escrito** — ver `docs/conteudos-pendentes.md`.

## Como abrir / testar

**Opção 1 — abrir direto (mais simples):**
Abra o arquivo `index.html` no navegador (duplo clique). O site é estático e funciona assim. O mapa do Google e as fontes/GSAP do CDN precisam de internet.

**Opção 2 — servidor local (recomendado para testar como ficará hospedado):**
```bash
cd kl-estetica-amostra-2026-12-11
python3 -m http.server 8000
# abrir http://localhost:8000
```
Ou, com Node: `npx serve .`

**Backend (opcional, futuro):** o site atual não usa o `backend/`. Para rodar o esqueleto:
```bash
cd backend && npm install && npm start   # http://localhost:3000/saude
```

## Estrutura

```
├── index.html                  # Página única com todas as seções
├── assets/
│   ├── css/style.css           # Identidade visual (paleta exata de Daniel)
│   ├── js/data.js              # Dados: profissionais, procedimentos, WhatsApp
│   ├── js/script.js            # Menu, filtros, comparador, formulário, GSAP
│   └── imagens/                # 16 imagens WebP (placeholders ilustrativos)
├── docs/
│   ├── identidade-marca.md     # Daniel (Marca)
│   ├── copy.md                 # Lucas (Conteúdo)
│   ├── estrategia-conversao.md # Jetro (Estratégia)
│   ├── arquitetura.md          # Estrutura, fluxo do formulário, animações
│   └── conteudos-pendentes.md  # Tudo que falta confirmar com a KL
├── backend/                    # Esqueleto Express (preparação futura)
└── README.md
```

## Seções

Header com menu mobile · Hero · Diferenciais (4 cartões) · Procedimentos com filtros por categoria (15 procedimentos) · Profissionais (4, com destaque progressivo e seção fixada no desktop) · Resultados com comparador antes/depois (demonstração) e galeria · Sobre · Experiência/atendimento (3 passos) · CTA final · Formulário de agendamento (solicitação via WhatsApp) · Localização/contato com mapa · Footer · Botão flutuante de WhatsApp.

## Como substituir imagens e dados

- **Imagens:** troque os arquivos em `assets/imagens/` mantendo os **mesmos nomes** (ex.: `resultado-pele.webp`). Use WebP, mesmas proporções aproximadas (procedimentos/resultados 1920×1280; profissionais 1280×1920; hero 1280×1920). Atualize o `alt` no `index.html` se o conteúdo da foto mudar.
- **Dados (procedimentos/profissionais):** edite `assets/js/data.js` **e** os cartões correspondentes no `index.html` (os cartões são estáticos para o conteúdo existir sem JS) — ver `docs/arquitetura.md`, §2.
- **WhatsApp:** troque `whatsappNumero` em `data.js` e **todos** os links `wa.me/...` no `index.html`; depois remova os avisos "a confirmar" do site e de `docs/conteudos-pendentes.md`.
- **Preços/horários:** só incluir após confirmação da KL; até lá, o site exibe "valores sob consulta no WhatsApp" e "a confirmar".

## O que o site NÃO faz

- Não confirma agendamento: o formulário apenas monta a mensagem e abre o WhatsApp; a confirmação é feita pela KL na conversa.
- Não tem disponibilidade em tempo real, banco de dados ou envio a servidor.
- Não exibe preços, horários, durações, depoimentos ou resultados reais — nada disso foi confirmado.
