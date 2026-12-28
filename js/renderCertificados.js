(function () {
  const container = document.getElementById("lista-certificados");
  const counter = document.getElementById("certificados-contador");
  const tabs = Array.from(document.querySelectorAll('.segmented-tab[role="tab"]'));

  if (!container || typeof certificados === "undefined") return;

  function classificarCertificado(cert) {
    const texto = `${cert.titulo} ${cert.detalhes}`.toLowerCase();

    if (
      texto.includes("artificial intelligence") ||
      texto.includes("inteligência artificial") ||
      texto.includes("banco de dados") ||
      texto.includes("data analysis") ||
      texto.includes("estrutura de dados")
    ) {
      return "ia-dados";
    }

    if (
      texto.includes("scrum") ||
      texto.includes("agilidade") ||
      texto.includes("liderança") ||
      texto.includes("comunicação")
    ) {
      return "agilidade";
    }

    return "programacao";
  }

  function criarIconeSeta() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", "5");
    line.setAttribute("y1", "12");
    line.setAttribute("x2", "19");
    line.setAttribute("y2", "12");

    const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    polyline.setAttribute("points", "12 5 19 12 12 19");

    svg.appendChild(line);
    svg.appendChild(polyline);
    return svg;
  }

  const staggerValues = ["", "stagger-1", "stagger-2"];
  let filtroAtual = "todos";

  function tr(key, fallback) {
    return window.PortfolioI18n ? window.PortfolioI18n.t(key) : fallback;
  }

  function renderizar(filtro, shouldObserve) {
    filtroAtual = filtro;
    const filtrados =
      filtro === "todos"
        ? certificados
        : certificados.filter((cert) => classificarCertificado(cert) === filtro);

    container.innerHTML = "";
    const fragment = document.createDocumentFragment();

    filtrados.forEach((cert, index) => {
      const article = document.createElement("article");
      article.className = "archive-item";
      article.setAttribute("data-reveal", staggerValues[index % staggerValues.length]);

      const content = document.createElement("div");
      content.className = "archive-content";

      const title = document.createElement("h2");
      title.className = "item-title";
      title.textContent = cert.titulo;

      const meta = document.createElement("p");
      meta.className = "archive-meta";
      meta.textContent = `${cert.detalhes} · ${tr("certs.verifiedCourse", "Curso validado")}`;

      content.appendChild(title);
      content.appendChild(meta);

      const action = document.createElement("button");
      action.type = "button";
      action.className = "archive-action";
      const labelSpan = document.createElement("span");
      labelSpan.textContent = tr("certs.view", "Visualizar certificado");
      action.appendChild(labelSpan);
      action.appendChild(criarIconeSeta());
      action.addEventListener("click", () => {
        if (typeof abrirCertificado === "function") {
          abrirCertificado(cert.link);
        }
      });

      article.appendChild(content);
      article.appendChild(action);
      fragment.appendChild(article);
    });

    container.appendChild(fragment);

    if (counter) {
      const total = filtrados.length;
      const word = total === 1
        ? tr("certs.singular", "certificado")
        : tr("certs.plural", "certificados");
      counter.textContent = `${total} ${word}`;
    }

    if (shouldObserve && typeof window.observeReveals === "function") {
      window.observeReveals();
    }
  }

  function ativarAba(tab) {
    const filtro = tab.dataset.filter || "todos";
    tabs.forEach((t) => {
      t.setAttribute("aria-selected", String(t === tab));
    });
    renderizar(filtro, true);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      ativarAba(tab);
    });

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") {
        return;
      }

      event.preventDefault();
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;

      const nextTab = tabs[nextIndex];
      if (nextTab) {
        nextTab.focus();
        ativarAba(nextTab);
      }
    });
  });

  window.addEventListener("portfolio:langchange", () => {
    renderizar(filtroAtual, true);
  });

  renderizar("todos", document.readyState !== "loading");
})();
