// ================== HELPERS DE MODAL ==================
function abrirModalElemento(modal) {
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function fecharModalElemento(modal) {
  if (!modal) return;
  modal.classList.remove("is-open", "flex");
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ================== DIPLOMAS ==================
function abrirDiploma(pdf) {
  const modal = document.getElementById("modalDiploma");
  const iframe = document.getElementById("iframeDiploma");
  if (!modal || !iframe) return;

  iframe.src = pdf;
  abrirModalElemento(modal);
}

function fecharDiploma() {
  const modal = document.getElementById("modalDiploma");
  const iframe = document.getElementById("iframeDiploma");
  if (iframe) iframe.src = "";
  fecharModalElemento(modal);
}

// ================== CERTIFICADOS ==================
function abrirCertificado(pdf) {
  const modal = document.getElementById("modalCertificado");
  const iframe = document.getElementById("iframeCertificado");
  if (!modal || !iframe) return;

  iframe.src = pdf;
  abrirModalElemento(modal);
}

function fecharCertificado() {
  const modal = document.getElementById("modalCertificado");
  const iframe = document.getElementById("iframeCertificado");
  if (iframe) iframe.src = "";
  fecharModalElemento(modal);
}

// ================== ARTIGOS ==================
function abrirArtigo(pdf) {
  const modal = document.getElementById("modalArtigo");
  const iframe = document.getElementById("iframeArtigo");
  if (!modal || !iframe) return;

  iframe.src = pdf;
  abrirModalElemento(modal);
}

function fecharArtigo() {
  const modal = document.getElementById("modalArtigo");
  const iframe = document.getElementById("iframeArtigo");
  if (iframe) iframe.src = "";
  fecharModalElemento(modal);
}

// ================== DETALHES DO PROJETO ==================
function abrirDetalhes(projetoId) {
  const modal = document.getElementById("modalDetalhes");
  const conteudo = document.getElementById("conteudoDetalhes");
  if (!modal || !conteudo || typeof projetos === "undefined") return;

  const projeto = projetos.find(p => p.id === projetoId || p.nome === projetoId);
  if (!projeto) return;

  const isEn = window.PortfolioI18n && window.PortfolioI18n.getLang() === "en";
  const tr = (key, fallback) => (window.PortfolioI18n ? window.PortfolioI18n.t(key) : fallback);
  const nome = (isEn && projeto.nomeEn) ? projeto.nomeEn : projeto.nome;
  const descricao = (isEn && projeto.descricaoCompletaEn) ? projeto.descricaoCompletaEn : (projeto.descricaoCompleta || projeto.descricao);
  const atuacao = (isEn && projeto.atuacaoEn) ? projeto.atuacaoEn : projeto.atuacao;
  const tecnologiasLinha = projeto.tecnologias.join(" · ");

  conteudo.innerHTML = `
    <h2 id="modalDetalhesTitulo" class="modal-title">${nome}</h2>

    <div class="modal-section">
      <h3 class="modal-section-heading">${tr("modal.overview", "Visão geral")}</h3>
      <p>${descricao}</p>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-heading">${tr("modal.role", "Minha atuação")}</h3>
      <p>${atuacao}</p>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-heading">${tr("modal.tech", "Tecnologias utilizadas")}</h3>
      <p>${tecnologiasLinha}</p>
    </div>

    <div class="modal-note">
      ${tr("modal.confidentiality", "<strong>Nota de confidencialidade:</strong> O código-fonte deste sistema é de propriedade corporativa e não pode ser compartilhado publicamente. O diagrama apresentado ilustra a arquitetura funcional do projeto.")}
    </div>
  `;

  abrirModalElemento(modal);
}

function fecharDetalhes() {
  const modal = document.getElementById("modalDetalhes");
  fecharModalElemento(modal);
}

// Fechar modal ativo ao clicar no fundo ou pressionar Escape
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement) || !target.classList.contains("modal-backdrop")) return;

  if (target.id === "modalDetalhes") fecharDetalhes();
  if (target.id === "modalDiploma") fecharDiploma();
  if (target.id === "modalCertificado") fecharCertificado();
  if (target.id === "modalArtigo") fecharArtigo();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openModal = document.querySelector(".modal-backdrop.is-open, .modal-backdrop.flex");
  if (!openModal) return;

  if (openModal.id === "modalDetalhes") fecharDetalhes();
  if (openModal.id === "modalDiploma") fecharDiploma();
  if (openModal.id === "modalCertificado") fecharCertificado();
  if (openModal.id === "modalArtigo") fecharArtigo();
});

// ================== INTERAÇÕES GLOBAIS COMPARTILHADAS ==================
(function () {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initProgressAndRetractableHeader() {
    // Injeta a barra de progresso no topo automaticamente caso não exista no HTML
    let progressTrack = document.querySelector(".scroll-progress");
    if (!progressTrack) {
      progressTrack = document.createElement("div");
      progressTrack.className = "scroll-progress";
      progressTrack.setAttribute("aria-hidden", "true");
      progressTrack.innerHTML = '<div class="scroll-progress-bar"></div>';
      document.body.prepend(progressTrack);
    }
    const progressBar = progressTrack.querySelector(".scroll-progress-bar");
    const header = document.querySelector(".site-header");
    const siteNav = document.querySelector(".site-nav");

    let lastScrollY = window.scrollY || 0;
    let ticking = false;
    let headerHasFocus = false;

    if (header) {
      header.addEventListener("focusin", () => {
        headerHasFocus = true;
        header.classList.remove("is-hidden");
      });
      header.addEventListener("focusout", () => {
        headerHasFocus = false;
      });
    }

    function updateOnScroll() {
      const currentY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (header) {
        // Separação visual no header transparente da home
        if (header.classList.contains("site-header--hero")) {
          if (currentY > 28) {
            header.classList.add("is-scrolled");
          } else {
            header.classList.remove("is-scrolled");
          }
        }

        // Navbar retrátil: oculta ao descer após 90px, reaparece ao subir ou com menu aberto
        const navIsOpen = Boolean(siteNav && siteNav.classList.contains("is-open"));
        const delta = currentY - lastScrollY;

        if (currentY <= 90 || navIsOpen || headerHasFocus) {
          header.classList.remove("is-hidden");
        } else if (delta > 6) {
          header.classList.add("is-hidden");
        } else if (delta < -4) {
          header.classList.remove("is-hidden");
        }
      }

      lastScrollY = currentY;
      ticking = false;
    }

    function onScrollOrResize() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    }

    updateOnScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
  }

  function initMobileNav() {
    const navToggle = document.querySelector(".nav-toggle");
    const siteNav = document.querySelector(".site-nav");
    const header = document.querySelector(".site-header");
    if (!navToggle || !siteNav) return;

    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      if (isOpen && header) {
        header.classList.remove("is-hidden");
      }
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initSmoothScrollControls() {
    const scrollBehavior = () => (reducedMotionQuery.matches ? "auto" : "smooth");

    // Botões de voltar ao topo e logo da home
    document.querySelectorAll("[data-scroll-top]").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      });
    });
  }

  let bottomRevealListenerBound = false;

  function initRevealObserver() {
    const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
    if (revealItems.length === 0) return;

    if (reducedMotionQuery.matches || typeof IntersectionObserver === "undefined") {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-ready");

    const viewportH = window.innerHeight || 900;
    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportH * 0.96) {
        el.classList.add("is-visible");
      }
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
    );

    revealItems.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });

    // Garantia adicional ao chegar próximo ao fim da página (registrado uma única vez)
    if (!bottomRevealListenerBound) {
      bottomRevealListenerBound = true;
      window.addEventListener(
        "scroll",
        () => {
          const nearBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
          if (!nearBottom) return;
          document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
            el.classList.add("is-visible");
          });
        },
        { passive: true }
      );
    }
  }

  function initFooterUtilities() {
    // Relógio local em tempo real (Ponta Grossa, PR - America/Sao_Paulo)
    const clockNodes = document.querySelectorAll("[data-live-clock]");
    if (clockNodes.length > 0) {
      const formatter = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit"
      });

      const updateClock = () => {
        const formatted = formatter.format(new Date());
        clockNodes.forEach((node) => {
          node.textContent = formatted;
        });
      };

      updateClock();
      window.setInterval(updateClock, 15000);
    }

    // Copiar e-mail com feedback ao vivo
    const copyButtons = document.querySelectorAll("[data-copy-email]");
    copyButtons.forEach((btn) => {
      let resetTimer = null;
      const email = btn.getAttribute("data-copy-email") || "wesleninst@gmail.com";
      const labelEl = btn.querySelector("[data-copy-label]");
      const getCopyLabel = (key, fallback) =>
        window.PortfolioI18n ? window.PortfolioI18n.t(key) : fallback;

      btn.addEventListener("click", async () => {
        let copied = false;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
            copied = true;
          }
        } catch (_) {
          copied = false;
        }

        if (!copied) {
          const tempInput = document.createElement("textarea");
          tempInput.value = email;
          tempInput.setAttribute("readonly", "");
          tempInput.style.position = "fixed";
          tempInput.style.opacity = "0";
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand("copy");
            copied = true;
          } catch (_) {
            copied = false;
          }
          document.body.removeChild(tempInput);
        }

        if (copied && labelEl) {
          btn.classList.add("is-copied");
          labelEl.textContent = getCopyLabel("footer.emailCopied", "E-mail copiado!");
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            btn.classList.remove("is-copied");
            labelEl.textContent = getCopyLabel("footer.copyEmail", "Copiar e-mail");
          }, 2600);
        }
      });
    });
  }

  window.observeReveals = initRevealObserver;

  document.addEventListener("DOMContentLoaded", () => {
    initProgressAndRetractableHeader();
    initMobileNav();
    initSmoothScrollControls();
    initRevealObserver();
    initFooterUtilities();
  });
})();
