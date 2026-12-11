/**
 * KL Estética — dados do site-amostra
 * ============================================================
 * Fonte única de dados estruturados do site.
 *
 * REGRAS:
 * - Só entram aqui dados REAIS confirmados no briefing/copy
 *   (nomes, serviços, endereço, Instagram, WhatsApp informado).
 * - Nada de preços, horários, durações, formações, depoimentos
 *   ou resultados reais: esses dados NÃO EXISTEM aqui porque
 *   não foram confirmados pela KL Estética.
 * - O HTML exibe os cartões de procedimentos/profissionais de
 *   forma estática (para o conteúdo existir mesmo sem JS);
 *   este arquivo alimenta o formulário, os filtros (contadores)
 *   e a montagem da mensagem de WhatsApp. Manter os dois em
 *   sincronia ao editar — ver docs/arquitetura.md.
 * - WhatsApp: número INFORMADO, A CONFIRMAR (parece faltar um
 *   dígito). Ver docs/conteudos-pendentes.md, item 1.
 */

const KL_DATA = {
  clinica: {
    nome: "KL Estética",
    slogan: "Beleza que realça sua essência.",
    endereco: "Rua Sete de Julho, 300, Bom Pastor, Igrejinha/RS",
    enderecoCurto: "Rua Sete de Julho, 300 — Bom Pastor, Igrejinha/RS",
    instagramHandle: "@kadinalinden_estetica",
    instagramUrl: "https://www.instagram.com/kadinalinden_estetica",
    // Número informado no briefing — A CONFIRMAR (parece faltar um dígito).
    whatsappDisplay: "+55 51 93905-129",
    whatsappNumero: "555193905129",
    get whatsappUrl() {
      return `https://wa.me/${this.whatsappNumero}`;
    },
  },

  categorias: [
    { id: "todos", rotulo: "Todos" },
    { id: "cilios-sobrancelhas", rotulo: "Cílios e sobrancelhas" },
    { id: "cursos", rotulo: "Cursos" },
    { id: "pele", rotulo: "Pele" },
    { id: "corpo", rotulo: "Corpo e bem-estar" },
    { id: "unhas", rotulo: "Unhas" },
  ],

  profissionais: [
    {
      id: "kadina-linden",
      nome: "Kádina Linden",
      foto: "assets/imagens/profissional-kadina-linden.webp",
      fotoAlt: "Retrato ilustrativo da profissional Kádina Linden",
      especialidades: [
        "Extensão de cílios",
        "Cursos de extensão de cílios",
        "Design de sobrancelhas",
        "Micropigmentação labial",
      ],
      apresentacao:
        "Kádina é responsável pelos procedimentos de cílios, sobrancelhas e micropigmentação labial da KL Estética, e também ministra cursos de extensão de cílios.",
    },
    {
      id: "tamiris-volkart",
      nome: "Tamiris Volkart",
      foto: "assets/imagens/profissional-tamiris-volkart.webp",
      fotoAlt: "Retrato ilustrativo da profissional Tamiris Volkart",
      especialidades: [
        "Bronzeamento a jato",
        "Limpeza de pele",
        "Dermaplaning",
      ],
      apresentacao:
        "Tamiris é responsável pelos cuidados com a pele na KL Estética: bronzeamento a jato, limpeza de pele e dermaplaning.",
    },
    {
      id: "poliana-linden",
      nome: "Poliana Linden",
      foto: "assets/imagens/profissional-poliana-linden.webp",
      fotoAlt: "Retrato ilustrativo da profissional Poliana Linden",
      especialidades: [
        "Massagem relaxante",
        "Drenagem linfática",
        "Massagem terapêutica",
        "Cromoterapia",
        "Aromaterapia",
      ],
      apresentacao:
        "Poliana é responsável pelos cuidados com o corpo e o bem-estar na KL Estética: massagens, drenagem linfática, cromoterapia e aromaterapia.",
    },
    {
      id: "nicolly-linden",
      nome: "Nicolly Linden",
      foto: "assets/imagens/profissional-nicolly-linden.webp",
      fotoAlt: "Retrato ilustrativo da profissional Nicolly Linden",
      especialidades: [
        "Alongamento de unhas — técnica molde F1",
        "Manicure e pedicure em gel",
        "Manicure e pedicure tradicional",
      ],
      apresentacao:
        "Nicolly é responsável pelos cuidados com as unhas na KL Estética: alongamento técnica molde F1, manicure e pedicure em gel e tradicional.",
    },
  ],

  procedimentos: [
    { id: "extensao-cilios", nome: "Extensão de cílios", categoria: "cilios-sobrancelhas", profissional: "kadina-linden", descricao: "Cílios com mais volume e alongamento, realçando o olhar." },
    { id: "design-sobrancelhas", nome: "Design de sobrancelhas", categoria: "cilios-sobrancelhas", profissional: "kadina-linden", descricao: "Sobrancelhas desenhadas de acordo com o formato do seu rosto." },
    { id: "micropigmentacao-labial", nome: "Micropigmentação labial", categoria: "cilios-sobrancelhas", profissional: "kadina-linden", descricao: "Lábios com cor e contorno realçados." },
    { id: "curso-extensao-cilios", nome: "Cursos de extensão de cílios", categoria: "cursos", profissional: "kadina-linden", descricao: "Aprenda a técnica de extensão de cílios com a Kádina Linden. Conteúdo, duração, valores e datas das turmas a confirmar." },
    { id: "bronzeamento-jato", nome: "Bronzeamento a jato", categoria: "pele", profissional: "tamiris-volkart", descricao: "Bronzeado uniforme, sem exposição ao sol." },
    { id: "limpeza-pele", nome: "Limpeza de pele", categoria: "pele", profissional: "tamiris-volkart", descricao: "Pele limpa, renovada e com aspecto saudável." },
    { id: "dermaplaning", nome: "Dermaplaning", categoria: "pele", profissional: "tamiris-volkart", descricao: "Renovação da pele com remoção de células mortas e penugem facial." },
    { id: "massagem-relaxante", nome: "Massagem relaxante", categoria: "corpo", profissional: "poliana-linden", descricao: "Momento de relaxamento e alívio das tensões do dia a dia." },
    { id: "drenagem-linfatica", nome: "Drenagem linfática", categoria: "corpo", profissional: "poliana-linden", descricao: "Estímulo à circulação e sensação de leveza." },
    { id: "massagem-terapeutica", nome: "Massagem terapêutica", categoria: "corpo", profissional: "poliana-linden", descricao: "Massagem voltada ao alívio de dores e tensões musculares." },
    { id: "cromoterapia", nome: "Cromoterapia", categoria: "corpo", profissional: "poliana-linden", descricao: "Terapia complementar com o uso das cores." },
    { id: "aromaterapia", nome: "Aromaterapia", categoria: "corpo", profissional: "poliana-linden", descricao: "Terapia complementar com óleos essenciais." },
    { id: "alongamento-unhas-f1", nome: "Alongamento de unhas — técnica molde F1", categoria: "unhas", profissional: "nicolly-linden", descricao: "Unhas alongadas com a técnica molde F1." },
    { id: "manicure-pedicure-gel", nome: "Manicure e pedicure em gel", categoria: "unhas", profissional: "nicolly-linden", descricao: "Unhas em gel com acabamento duradouro." },
    { id: "manicure-pedicure-tradicional", nome: "Manicure e pedicure tradicional", categoria: "unhas", profissional: "nicolly-linden", descricao: "Cuidado clássico para mãos e pés." },
  ],

  periodos: ["Manhã", "Tarde", "Noite", "Qualquer horário"],

  /**
   * Monta a mensagem exata do formulário (ver docs/copy.md).
   * O formulário é apenas SOLICITAÇÃO — nunca confirmação.
   */
  montarMensagemWhatsApp(dados) {
    const linhas = [
      "Olá! Quero agendar um horário na KL Estética.",
      "",
      `Procedimento: ${dados.procedimento}`,
      `Profissional: ${dados.profissional}`,
      `Nome: ${dados.nome}`,
      `Telefone: ${dados.telefone}`,
      `Data desejada: ${dados.data}`,
      `Período: ${dados.periodo}`,
    ];
    if (dados.observacoes) linhas.push(`Observações: ${dados.observacoes}`);
    linhas.push("", "Aguardo a confirmação do horário. Obrigado(a)!");
    return linhas.join("\n");
  },

  montarMensagemValor(dados) {
    const linhas = [
      "Olá! Gostaria de saber o valor de um procedimento na KL Estética.",
      "",
      `Procedimento: ${dados.procedimento}`,
      `Profissional: ${dados.profissional}`,
      `Nome: ${dados.nome}`,
      `Telefone: ${dados.telefone}`,
    ];
    if (dados.observacoes) linhas.push(`Observações: ${dados.observacoes}`);
    linhas.push("", "Aguardo o retorno. Obrigado(a)!");
    return linhas.join("\n");
  },
};

// Expõe globalmente para script.js (site estático, sem bundler).
window.KL_DATA = KL_DATA;
