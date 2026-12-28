/**
 * ============================================================================
 * LÓGICA DA VITRINE — CLIMA CERTO (JavaScript Puro)
 * ============================================================================
 * Responsável por:
 *  - Aplicar configurações da estação ativa (config.js)
 *  - Renderizar filtros por faixa de bolso e por ambiente
 *  - Filtrar, ordenar e renderizar cards responsivos da vitrine
 *  - Integrar os botões de navegação e o comparativo rápido
 *  - Manter o estado sincronizado com a interface e acessível
 */

(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  const season = config.seasons[config.activeSeason] || config.seasons.verao;
  const allProducts = (window.PRODUCTS_DATA || []).filter(
    (item) => !item.season || item.season === config.activeSeason
  );

  // Estado dos filtros ativos
  const state = {
    budget: "todos",
    category: "todos",
    compareGroup: null, // "ventilador" | "climatizador" | null
    sort: "featured",
  };

  // Referências de DOM
  const els = {
    topbarText: document.getElementById("topbar-text"),
    brandName: document.getElementById("brand-name"),
    footerBrandName: document.getElementById("footer-brand-name"),
    footerCopyBrand: document.getElementById("footer-copy-brand"),
    seasonBadge: document.getElementById("season-badge"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    heroPrimaryLabel: document.getElementById("hero-primary-label"),
    heroSecondaryLabel: document.getElementById("hero-secondary-label"),
    heroWhatsappCta: document.getElementById("hero-whatsapp-cta"),
    bannerWhatsappCta: document.getElementById("banner-whatsapp-cta"),
    bannerTelegramCta: document.getElementById("banner-telegram-cta"),
    budgetFilters: document.getElementById("budget-filters"),
    categoryFilters: document.getElementById("category-filters"),
    productsGrid: document.getElementById("products-grid"),
    resultsCount: document.getElementById("results-count"),
    emptyState: document.getElementById("empty-state"),
    resetInline: document.getElementById("reset-filters-inline"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    compareBanner: document.getElementById("compare-filter-banner"),
    compareBannerLabel: document.getElementById("compare-filter-label"),
    clearCompareFilter: document.getElementById("clear-compare-filter"),
    sortDesktop: document.getElementById("sort-select"),
    sortMobile: document.getElementById("sort-select-mobile"),
    filterDock: document.getElementById("filter-dock"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileMenu: document.getElementById("mobile-menu"),
    vitrineSection: document.getElementById("vitrine"),
    currentYear: document.getElementById("current-year"),
  };

  // Mapeamento de ícones leves em SVG inline
  const ICONS = {
    grid: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    bed: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 18v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6"/><path d="M2 14h20"/><path d="M6 10V7a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3"/></svg>`,
    car: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h14M5 17a2 2 0 0 1-2-2v-3l2.2-5A2 2 0 0 1 7 5.8h10a2 2 0 0 1 1.8 1.2L21 12v3a2 2 0 0 1-2 2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/></svg>`,
    paw: `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="9" r="1.7"/><circle cx="12" cy="6.5" r="1.7"/><circle cx="17" cy="9" r="1.7"/><path d="M12 12c-3 0-5.5 2.3-5.5 4.5 0 1.4 1.2 2.5 2.7 2.5 1 0 1.9-.4 2.8-.4s1.8.4 2.8.4c1.5 0 2.7-1.1 2.7-2.5C17.5 14.3 15 12 12 12z"/></svg>`,
  };

  // Formatadores brasileiros
  const currencyFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const numberFormatter = new Intl.NumberFormat("pt-BR");

  function formatBRL(value) {
    return currencyFormatter.format(value);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getDiscountPercent(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return 0;
    return Math.round(((oldPrice - price) / oldPrice) * 100);
  }

  function getCategoryLabel(categoryId) {
    const found = season.categories.find((c) => c.id === categoryId);
    return found ? found.shortLabel : "";
  }

  function getBudgetBadgeLabel(budgetId) {
    if (budgetId === "ate-100") return "Até R$ 100";
    if (budgetId === "custo-beneficio") return "Custo-benefício";
    if (budgetId === "alta-potencia") return "Gela de verdade";
    return "";
  }

  // Aplica textos e links de config.js
  function hydrateConfig() {
    document.title = `${config.brandName} — Ofertas de Conforto Térmico no Mercado Livre`;
    if (els.topbarText) els.topbarText.textContent = season.topbarText;
    if (els.brandName) els.brandName.textContent = config.brandName;
    if (els.footerBrandName) els.footerBrandName.textContent = config.brandName;
    if (els.footerCopyBrand) els.footerCopyBrand.textContent = config.brandName;
    if (els.seasonBadge) els.seasonBadge.textContent = season.badgeText;
    if (els.heroTitle) els.heroTitle.textContent = season.heroTitle;
    if (els.heroSubtitle) els.heroSubtitle.textContent = season.heroSubtitle;
    if (els.heroPrimaryLabel) els.heroPrimaryLabel.textContent = season.primaryCtaLabel;
    if (els.heroSecondaryLabel) {
      els.heroSecondaryLabel.textContent =
        window.innerWidth < 640 ? "Grupo de ofertas" : season.secondaryCtaLabel;
    }

    if (els.heroWhatsappCta) els.heroWhatsappCta.href = config.links.whatsappGroup;
    if (els.bannerWhatsappCta) els.bannerWhatsappCta.href = config.links.whatsappGroup;
    if (els.bannerTelegramCta) els.bannerTelegramCta.href = config.links.telegramGroup;
    if (els.currentYear) els.currentYear.textContent = new Date().getFullYear();
  }

  // Contagem dinâmica por faixa de bolso
  function getBudgetCount(budgetId) {
    return allProducts.filter((p) => {
      const matchBudget = budgetId === "todos" || p.budget === budgetId;
      return matchBudget;
    }).length;
  }

  // Renderiza abas/botões de filtro de bolso
  function renderBudgetFilters() {
    if (!els.budgetFilters) return;
    els.budgetFilters.innerHTML = season.budgetFilters
      .map((filter) => {
        const isActive = state.budget === filter.id && !state.compareGroup;
        const count = getBudgetCount(filter.id);
        const classes = isActive
          ? "bg-brand-700 text-white border-brand-700 shadow-sm"
          : "bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-300 hover:bg-brand-50/70 hover:text-brand-900";

        const subClasses = isActive ? "text-brand-100" : "text-slate-500";
        const countClasses = isActive
          ? "bg-white/20 text-white"
          : "bg-slate-200/80 text-slate-600";

        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            data-budget="${escapeHtml(filter.id)}"
            class="group flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-left transition-all duration-150 active:scale-[0.98] sm:px-4 sm:py-2.5 ${classes}"
          >
            <div class="leading-tight">
              <span class="font-display block whitespace-nowrap text-xs font-bold sm:text-[13px]">
                ${escapeHtml(filter.label)}
              </span>
              <span class="hidden whitespace-nowrap text-[11px] font-medium sm:block ${subClasses}">
                ${escapeHtml(filter.subtitle)}
              </span>
            </div>
            <span class="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${countClasses}">
              ${count}
            </span>
          </button>
        `;
      })
      .join("");
  }

  // Renderiza pills/cards de ambiente
  function renderCategoryFilters() {
    if (!els.categoryFilters) return;
    els.categoryFilters.innerHTML = season.categories
      .map((cat) => {
        const isActive = state.category === cat.id && !state.compareGroup;
        const baseClasses = isActive
          ? "border-brand-600 bg-brand-50 text-brand-900 ring-1 ring-brand-600/20"
          : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/40";
        const iconClasses = isActive
          ? "bg-brand-700 text-white"
          : "bg-slate-100 text-brand-700";

        return `
          <button
            type="button"
            data-category="${escapeHtml(cat.id)}"
            aria-pressed="${isActive}"
            class="flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all duration-150 active:scale-[0.98] sm:w-full sm:rounded-2xl sm:px-3.5 sm:py-3 ${baseClasses}"
          >
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors sm:h-9 sm:w-9 sm:rounded-xl ${iconClasses}">
              ${ICONS[cat.icon] || ICONS.grid}
            </span>
            <div class="min-w-0 leading-tight">
              <span class="font-display block whitespace-nowrap text-xs font-bold sm:truncate sm:text-[13px]">
                ${escapeHtml(cat.label)}
              </span>
              <span class="hidden truncate text-[11px] text-slate-500 sm:mt-0.5 sm:block">
                ${escapeHtml(cat.description)}
              </span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  // Filtra e ordena a lista atual
  function getFilteredProducts() {
    const filtered = allProducts.filter((product) => {
      if (state.compareGroup) {
        return product.compareGroup === state.compareGroup;
      }
      const matchBudget = state.budget === "todos" || product.budget === state.budget;
      const matchCategory = state.category === "todos" || product.category === state.category;
      return matchBudget && matchCategory;
    });

    const sorted = [...filtered];
    switch (state.sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
        break;
      case "discount-desc":
        sorted.sort(
          (a, b) =>
            getDiscountPercent(b.price, b.oldPrice) -
            getDiscountPercent(a.price, a.oldPrice)
        );
        break;
      case "featured":
      default:
        sorted.sort((a, b) => {
          if (Boolean(b.featured) !== Boolean(a.featured)) {
            return b.featured ? 1 : -1;
          }
          return b.rating - a.rating;
        });
        break;
    }

    return sorted;
  }

  // Monta o HTML de um card de produto
  function createProductCard(product, index) {
    const discount = getDiscountPercent(product.price, product.oldPrice);
    const delay = Math.min(index * 28, 220);
    const categoryLabel = getCategoryLabel(product.category);
    const budgetBadge = product.highlightBadge || getBudgetBadgeLabel(product.budget);
    const ratingText = Number(product.rating).toFixed(1).replace(".", ",");
    const hasReviews = Number(product.reviewsCount) > 0;
    const reviewsHtml = hasReviews
      ? `<span class="text-slate-400">(${numberFormatter.format(product.reviewsCount)})</span>`
      : "";

    const fullBadgeHtml = product.full
      ? `<span class="inline-flex items-center gap-0.5 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-600/20 sm:gap-1 sm:px-2 sm:py-1 sm:text-[11px]">
           <svg class="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
             <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>
           </svg>
           <span>Full</span>
         </span>`
      : "";

    const discountBadgeHtml =
      discount >= 5
        ? `<span class="rounded-md bg-cta-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm sm:px-2 sm:py-1 sm:text-[11px]">-${discount}%</span>`
        : budgetBadge
        ? `<span class="rounded-md bg-brand-700 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-sm sm:px-2 sm:py-1 sm:text-[11px]">${escapeHtml(budgetBadge)}</span>`
        : "";

    const oldPriceHtml =
      product.oldPrice && product.oldPrice > product.price
        ? `<span class="text-[11px] text-slate-400 line-through sm:text-xs">${formatBRL(product.oldPrice)}</span>`
        : "";

    return `
      <article
        class="product-card-enter group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card-hover"
        style="animation-delay: ${delay}ms"
      >
        <!-- Container de imagem com proporção fixa 1:1 -->
        <div class="relative aspect-square w-full overflow-hidden border-b border-slate-100 bg-white">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.title)}"
            loading="lazy"
            decoding="async"
            width="600"
            height="600"
            class="h-full w-full object-contain p-2.5 transition-transform duration-300 ease-out group-hover:scale-[1.05] sm:p-3.5"
          />

          <!-- Selos superiores discretos -->
          <div class="pointer-events-none absolute inset-x-2 top-2 flex items-start justify-between gap-1.5 sm:inset-x-2.5 sm:top-2.5">
            <div>${fullBadgeHtml}</div>
            <div>${discountBadgeHtml}</div>
          </div>
        </div>

        <!-- Corpo do card -->
        <div class="flex flex-1 flex-col p-2.5 sm:p-3.5 lg:p-4">
          <div class="mb-1 flex items-center justify-between gap-1.5">
            <span class="truncate text-[10px] font-semibold uppercase tracking-wide text-brand-700 sm:text-[11px]">
              ${escapeHtml(categoryLabel)}
            </span>
          </div>

          <h3 class="font-display line-clamp-2 min-h-[2.45rem] text-[12.5px] font-bold leading-snug text-slate-900 sm:min-h-[2.7rem] sm:text-sm">
            ${escapeHtml(product.title)}
          </h3>

          <!-- Avaliação em estrelas -->
          <div class="mt-1.5 flex items-center gap-1 text-[11px] sm:mt-2 sm:text-xs">
            <svg class="h-3.5 w-3.5 shrink-0 text-amber-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/>
            </svg>
            <span class="font-bold text-slate-800">${ratingText}</span>
            ${reviewsHtml}
          </div>

          <!-- Preço e botão de conversão alinhados na base -->
          <div class="mt-auto pt-2.5 sm:pt-3.5">
            <div class="min-h-[16px] leading-none">
              ${oldPriceHtml}
            </div>
            <div class="font-display mt-0.5 text-lg font-extrabold tracking-tight text-slate-900 sm:text-[1.35rem]">
              ${formatBRL(product.price)}
            </div>
            <p class="mt-0.5 truncate text-[10px] text-slate-500 sm:text-[11px]">
              ${escapeHtml(product.installmentsText || "Consulte condições no anúncio")}
            </p>

            <a
              href="${escapeHtml(product.affiliateUrl)}"
              target="_blank"
              rel="noopener noreferrer sponsored"
              data-product-id="${escapeHtml(product.id)}"
              class="affiliate-cta mt-2.5 flex min-h-[40px] w-full items-center justify-center rounded-xl bg-cta-600 px-2.5 py-2 text-center text-[11.5px] font-bold leading-tight text-white shadow-sm transition-all duration-150 hover:bg-cta-700 hover:shadow active:scale-[0.98] sm:mt-3 sm:min-h-[42px] sm:px-3 sm:py-2.5 sm:text-[13px]"
            >
              Ver oferta no Mercado Livre
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // Renderiza a vitrine completa e atualiza contadores/estados auxiliares
  function renderProducts() {
    const items = getFilteredProducts();

    // Contador
    if (els.resultsCount) {
      els.resultsCount.textContent =
        items.length === 1 ? "1 oferta encontrada" : `${items.length} ofertas`;
    }

    // Mostrar/ocultar link "Limpar filtros"
    const hasActiveFilter =
      state.budget !== "todos" ||
      state.category !== "todos" ||
      Boolean(state.compareGroup);
    if (els.resetInline) {
      els.resetInline.classList.toggle("hidden", !hasActiveFilter);
    }

    // Banner quando filtrado pelo Comparativo Rápido
    if (els.compareBanner && els.compareBannerLabel) {
      if (state.compareGroup) {
        const label =
          state.compareGroup === "ventilador"
            ? "Exibindo opções de Ventilador selecionadas no comparativo."
            : "Exibindo Ar-Condicionado Portátil selecionado no comparativo.";
        els.compareBannerLabel.textContent = label;
        els.compareBanner.classList.remove("hidden");
        els.compareBanner.classList.add("flex");
      } else {
        els.compareBanner.classList.add("hidden");
        els.compareBanner.classList.remove("flex");
      }
    }

    if (!els.productsGrid || !els.emptyState) return;

    if (items.length === 0) {
      els.productsGrid.innerHTML = "";
      els.productsGrid.classList.add("hidden");
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.productsGrid.classList.remove("hidden");
    els.productsGrid.innerHTML = items.map(createProductCard).join("");
  }

  function renderAll() {
    renderBudgetFilters();
    renderCategoryFilters();
    renderProducts();
  }

  function scrollToVitrine() {
    if (!els.vitrineSection) return;
    els.vitrineSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetFilters() {
    state.budget = "todos";
    state.category = "todos";
    state.compareGroup = null;
    renderAll();
  }

  function closeMobileMenu() {
    if (!els.mobileMenu || !els.mobileMenuBtn) return;
    els.mobileMenu.classList.add("hidden");
    els.mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  // Eventos
  function bindEvents() {
    // Clique nas abas de faixa de bolso
    if (els.budgetFilters) {
      els.budgetFilters.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-budget]");
        if (!btn) return;
        state.budget = btn.dataset.budget;
        state.compareGroup = null;
        renderAll();
      });
    }

    // Clique nas pills de ambiente
    if (els.categoryFilters) {
      els.categoryFilters.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-category]");
        if (!btn) return;
        const selected = btn.dataset.category;
        // Se clicar novamente no filtro ativo, volta para "todos"
        state.category =
          state.category === selected && selected !== "todos" ? "todos" : selected;
        state.compareGroup = null;
        renderAll();
      });
    }

    // Ordenação (Desktop + Mobile sincronizados)
    const handleSort = (value) => {
      state.sort = value;
      if (els.sortDesktop) els.sortDesktop.value = value;
      if (els.sortMobile) els.sortMobile.value = value;
      renderProducts();
    };
    if (els.sortDesktop) {
      els.sortDesktop.addEventListener("change", (e) => handleSort(e.target.value));
    }
    if (els.sortMobile) {
      els.sortMobile.addEventListener("change", (e) => handleSort(e.target.value));
    }

    // Atalhos do Header, Hero e Footer
    document.querySelectorAll("[data-nav-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.navCategory;
        state.budget = "todos";
        state.compareGroup = null;
        closeMobileMenu();
        renderAll();
        scrollToVitrine();
      });
    });

    document.querySelectorAll("[data-nav-budget]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.budget = btn.dataset.navBudget;
        state.category = "todos";
        state.compareGroup = null;
        closeMobileMenu();
        renderAll();
        scrollToVitrine();
      });
    });

    // CTAs do comparativo rápido (filtra direto para Ventiladores ou Climatizadores)
    document.querySelectorAll("[data-compare-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compareGroup = btn.dataset.compareFilter;
        state.budget = "todos";
        state.category = "todos";
        renderAll();
        scrollToVitrine();
      });
    });

    // Limpar filtros
    [els.resetInline, els.emptyResetBtn, els.clearCompareFilter].forEach((btn) => {
      if (btn) btn.addEventListener("click", resetFilters);
    });

    // Toggle menu mobile
    if (els.mobileMenuBtn && els.mobileMenu) {
      els.mobileMenuBtn.addEventListener("click", () => {
        const isExpanded = els.mobileMenuBtn.getAttribute("aria-expanded") === "true";
        els.mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
        els.mobileMenu.classList.toggle("hidden", isExpanded);
      });
      document.querySelectorAll(".mobile-menu-link").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });
    }

    // Sombra sutil na barra sticky de filtros ao rolar
    if (els.filterDock) {
      window.addEventListener(
        "scroll",
        () => {
          const rect = els.filterDock.getBoundingClientRect();
          const headerOffset = window.innerWidth >= 640 ? 64 : 56;
          els.filterDock.classList.toggle(
            "filter-dock-stuck",
            rect.top <= headerOffset + 2
          );
        },
        { passive: true }
      );
    }

    // Hook leve pronto para analytics (GA4 / Meta Pixel) nos cliques de afiliado
    if (els.productsGrid) {
      els.productsGrid.addEventListener("click", (event) => {
        const link = event.target.closest(".affiliate-cta");
        if (!link) return;
        const productId = link.dataset.productId;
        if (typeof window.gtag === "function") {
          window.gtag("event", "affiliate_click", {
            item_id: productId,
            destination: "mercadolivre",
          });
        }
      });
    }

    // Atualiza texto compacto do botão secundário do hero ao redimensionar
    window.addEventListener("resize", () => {
      if (els.heroSecondaryLabel) {
        els.heroSecondaryLabel.textContent =
          window.innerWidth < 640 ? "Grupo de ofertas" : season.secondaryCtaLabel;
      }
    });
  }

  // Inicialização
  hydrateConfig();
  renderAll();
  bindEvents();
})();
