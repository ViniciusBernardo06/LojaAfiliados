/**
 * ============================================================================
 * CONFIGURAÇÃO GLOBAL DA VITRINE — CLIMA CERTO
 * ============================================================================
 * Edite apenas este arquivo para atualizar:
 *  - Nome da marca e textos institucionais
 *  - Links do grupo de ofertas (WhatsApp e Telegram)
 *  - Estação ativa (pronto para alternar entre Verão, Inverno e Meia-estação!)
 *  - Textos das abas de filtro e barra de aviso
 */

window.SITE_CONFIG = {
  // Nome placeholder neutro (substitua pelo nome final da sua marca)
  brandName: "Clima Certo",
  brandTagline: "Conforto térmico com preço justo",

  // Links dos grupos gratuitos de ofertas diárias
  // ⚠️ SUBSTITUA AQUI pelos seus links reais de convite!
  links: {
    whatsappGroup: "https://chat.whatsapp.com/SEU_LINK_DE_CONVITE_WHATSAPP",
    telegramGroup: "https://t.me/SEU_CANAL_TELEGRAM",
  },

  // Estação ativa no momento: "verao" | "inverno" | "meia-estacao"
  // Para adaptar o site em outra época do ano, basta trocar a chave abaixo
  // e atualizar os itens em products.js.
  activeSeason: "verao",

  seasons: {
    verao: {
      topbarText: "Ofertas verificadas com entrega rápida (Full) no Mercado Livre",
      badgeText: "Verão · Seleção atualizada hoje",
      heroTitle: "Alivie o calor extremo sem estourar o bolso.",
      heroSubtitle:
        "Curadoria direta com produtos bem avaliados, envio rápido Full e o melhor custo-benefício para quarto, rua, carro e pets.",
      primaryCtaLabel: "Ver alívio até R$ 100",
      secondaryCtaLabel: "Grupo de ofertas (WhatsApp)",
      budgetFilters: [
        { id: "todos", label: "Todos", subtitle: "Vitrine completa" },
        { id: "ate-100", label: "Alívio até R$ 100", subtitle: "Compra rápida" },
        { id: "custo-beneficio", label: "Custo-benefício", subtitle: "R$ 101 a R$ 260" },
        { id: "alta-potencia", label: "Para gelar de verdade", subtitle: "Climatizador e ar portátil" },
      ],
      categories: [
        {
          id: "todos",
          label: "Todos os ambientes",
          shortLabel: "Todos",
          description: "Toda a seleção",
          icon: "grid",
        },
        {
          id: "quarto-escritorio",
          label: "Quarto e Escritório",
          shortLabel: "Quarto & Home Office",
          description: "Ventiladores, climatizadores, cortina blackout",
          icon: "bed",
        },
        {
          id: "rua-carro",
          label: "Rua, Carro e Lazer",
          shortLabel: "Rua, Carro & Lazer",
          description: "Portáteis, térmica, piscina e carro",
          icon: "car",
        },
        {
          id: "pets",
          label: "Pets",
          shortLabel: "Pets",
          description: "Tapete gelado, bebedouro automático",
          icon: "paw",
        },
      ],
    },

    // Exemplo pronto para adaptação futura no inverno:
    inverno: {
      topbarText: "Ofertas verificadas para aquecer sua casa com entrega rápida (Full)",
      badgeText: "Inverno · Seleção atualizada",
      heroTitle: "Aqueça sua casa sem pesar na conta de luz.",
      heroSubtitle:
        "Curadoria de aquecedores econômicos, cobertores térmicos e soluções bem avaliadas no Mercado Livre.",
      primaryCtaLabel: "Aquecer até R$ 100",
      secondaryCtaLabel: "Grupo de ofertas (WhatsApp)",
      budgetFilters: [
        { id: "todos", label: "Todos", subtitle: "Vitrine completa" },
        { id: "ate-100", label: "Conforto até R$ 100", subtitle: "Compra rápida" },
        { id: "custo-beneficio", label: "Custo-benefício", subtitle: "R$ 101 a R$ 260" },
        { id: "ate-500", label: "Para aquecer de verdade", subtitle: "Até R$ 500" },
      ],
      categories: [
        {
          id: "todos",
          label: "Todos os ambientes",
          shortLabel: "Todos",
          description: "Toda a seleção",
          icon: "grid",
        },
        {
          id: "quarto-escritorio",
          label: "Quarto e Escritório",
          shortLabel: "Quarto & Home Office",
          description: "Aquecedores, mantas térmicas, vedação",
          icon: "bed",
        },
        {
          id: "rua-carro",
          label: "Rua e Carro",
          shortLabel: "Rua & Carro",
          description: "Garrafas térmicas, luvas, acessórios",
          icon: "car",
        },
        {
          id: "pets",
          label: "Pets",
          shortLabel: "Pets",
          description: "Camas térmicas, cobertores macios",
          icon: "paw",
        },
      ],
    },
  },
};
