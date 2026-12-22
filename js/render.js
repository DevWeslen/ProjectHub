(function () {
  const track = document.getElementById("lista-projetos");
  const carouselRoot = document.getElementById("projetosCarousel");
  const counterEl = document.getElementById("carouselCounter");
  const dotsEl = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const filterTabs = document.querySelectorAll(".segmented-tab[data-filter]");
  const expertiseTabs = document.querySelectorAll(".expertise-tab[role='tab']");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Map project IDs to filter categories without mutating js/projetos.js
  const categoryById = {
    "bipagem-manifesto-minuta": "fullstack",
    "sistema-obras-ia": "fullstack",
    "n8n-chatbot-atendimento": "ia-dados",
    "tcc-visao-computacional-epi": "ia-dados",
    "ia-logistica-wa": "ia-dados",
    "bi-agro-suinos": "bi-cloud",
    "data-arch-high": "bi-cloud",
    "dgh-torre": "fullstack",
    "transf-logistica": "fullstack",
    "gestao-socorro": "fullstack",
    "auditoria-picking": "ia-dados",
    "project-flow": "fullstack"
  };

  let currentList = [];
  let activeIndex = 0;
  let scrollRaf = null;

  // Bespoke minimalist architectural SVG schematics (pure geometry, zero text badges)
  function getProjectDiagram(id) {
    const safeId = String(id || "default").replace(/[^a-zA-Z0-9_-]/g, "");
    const gridId = `bp-grid-${safeId}`;
    const glowId = `bp-glow-${safeId}`;

    const baseHeader = `
      <svg class="project-diagram-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="${gridId}" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="#FAFAFA" fill-opacity="0.08"/>
          </pattern>
          <radialGradient id="${glowId}" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#34D399" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#141417" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#141417"/>
        <rect width="640" height="400" fill="url(#${gridId})"/>
        <rect width="640" height="400" fill="url(#${glowId})"/>
    `;

    let schematic = "";

    switch (id) {
      case "bipagem-manifesto-minuta":
        // Barcode & manifest scan grid: planned vs scanned tracking matrix
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.24" stroke-width="1.2" fill="#18181D">
            <rect x="92" y="98" width="176" height="204" rx="6"/>
          </g>
          <g stroke="#FAFAFA" stroke-opacity="0.32" stroke-width="2" stroke-linecap="round">
            <line x1="118" y1="126" x2="118" y2="236"/>
            <line x1="132" y1="126" x2="132" y2="236" stroke-width="4" stroke-opacity="0.22"/>
            <line x1="148" y1="126" x2="148" y2="236"/>
            <line x1="164" y1="126" x2="164" y2="236" stroke-width="3.5" stroke-opacity="0.26"/>
            <line x1="180" y1="126" x2="180" y2="236"/>
            <line x1="196" y1="126" x2="196" y2="236" stroke-width="4" stroke-opacity="0.2"/>
            <line x1="212" y1="126" x2="212" y2="236"/>
            <line x1="226" y1="126" x2="226" y2="236" stroke-width="3" stroke-opacity="0.26"/>
            <line x1="242" y1="126" x2="242" y2="236"/>
          </g>
          <line x1="104" y1="181" x2="256" y2="181" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
          <line x1="118" y1="262" x2="204" y2="262" stroke="#FAFAFA" stroke-opacity="0.28" stroke-width="1.4" stroke-linecap="round"/>
          <line x1="118" y1="278" x2="176" y2="278" stroke="#34D399" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>

          <g stroke="#34D399" stroke-opacity="0.65" stroke-width="1.4">
            <path d="M268 142 H332"/>
            <path d="M268 200 H332"/>
            <path d="M268 258 H332" stroke="#FAFAFA" stroke-opacity="0.22"/>
          </g>

          <g fill="#18181D" stroke-width="1.3">
            <rect x="332" y="116" width="216" height="52" rx="6" stroke="#34D399" stroke-opacity="0.75"/>
            <rect x="332" y="174" width="216" height="52" rx="6" stroke="#34D399" stroke-opacity="0.55"/>
            <rect x="332" y="232" width="216" height="52" rx="6" stroke="#FAFAFA" stroke-opacity="0.22"/>
          </g>
          <path d="M356 142 L363 149 L376 135" stroke="#34D399" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M356 200 L363 207 L376 193" stroke="#34D399" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="366" cy="258" r="7" stroke="#FAFAFA" stroke-opacity="0.35" stroke-width="1.2"/>

          <g fill="#FAFAFA" fill-opacity="0.18">
            <rect x="394" y="136" width="128" height="12" rx="3" fill="#34D399" fill-opacity="0.38"/>
            <rect x="394" y="194" width="104" height="12" rx="3"/>
            <rect x="394" y="252" width="118" height="12" rx="3"/>
          </g>
        `;
        break;

      case "sistema-obras-ia":
        // Modular architectural floor plan & AI scope estimation grid
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.12" stroke-width="1">
            <line x1="92" y1="88" x2="548" y2="88" stroke-dasharray="3 6"/>
            <line x1="92" y1="312" x2="548" y2="312" stroke-dasharray="3 6"/>
            <line x1="112" y1="68" x2="112" y2="332" stroke-dasharray="3 6"/>
            <line x1="528" y1="68" x2="528" y2="332" stroke-dasharray="3 6"/>
          </g>
          <g fill="#18181D" stroke="#FAFAFA" stroke-opacity="0.28" stroke-width="1.3">
            <rect x="128" y="106" width="232" height="188" rx="4"/>
            <line x1="244" y1="106" x2="244" y2="218"/>
            <line x1="128" y1="218" x2="360" y2="218"/>
            <line x1="302" y1="218" x2="302" y2="294"/>
          </g>
          <rect x="128" y="106" width="116" height="112" fill="#34D399" fill-opacity="0.09" stroke="#34D399" stroke-width="1.6"/>
          <path d="M244 166 A28 28 0 0 1 272 194" stroke="#34D399" stroke-opacity="0.7" stroke-width="1.2" fill="none"/>
          <path d="M186 218 A28 28 0 0 1 214 246" stroke="#FAFAFA" stroke-opacity="0.35" stroke-width="1.1" fill="none"/>

          <g stroke="#34D399" stroke-width="1.2" stroke-opacity="0.55">
            <line x1="128" y1="322" x2="360" y2="322"/>
            <line x1="128" y1="316" x2="128" y2="328"/>
            <line x1="360" y1="316" x2="360" y2="328"/>
          </g>

          <g stroke="#FAFAFA" stroke-opacity="0.2" stroke-width="1.2" fill="#18181D">
            <rect x="404" y="106" width="108" height="44" rx="5"/>
            <rect x="404" y="168" width="108" height="44" rx="5" stroke="#34D399" stroke-opacity="0.75"/>
            <rect x="404" y="230" width="108" height="64" rx="5"/>
          </g>
          <line x1="360" y1="128" x2="404" y2="128" stroke="#FAFAFA" stroke-opacity="0.25" stroke-width="1.2" stroke-dasharray="3 4"/>
          <line x1="360" y1="190" x2="404" y2="190" stroke="#34D399" stroke-width="1.5"/>
          <line x1="422" y1="128" x2="490" y2="128" stroke="#FAFAFA" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round"/>
          <line x1="422" y1="190" x2="478" y2="190" stroke="#34D399" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="422" y="248" width="72" height="8" rx="3" fill="#FAFAFA" fill-opacity="0.16"/>
          <rect x="422" y="266" width="54" height="8" rx="3" fill="#34D399" fill-opacity="0.5"/>
        `;
        break;

      case "n8n-chatbot-atendimento":
        // Automated conversational workflow graph (trigger -> router -> parallel AI replies)
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.2" stroke-width="1.2">
            <path d="M168 200 H232"/>
            <path d="M292 200 C338 200, 344 126, 396 126"/>
            <path d="M292 200 H396"/>
            <path d="M292 200 C338 200, 344 274, 396 274"/>
          </g>
          <g stroke="#34D399" stroke-width="1.6">
            <path d="M168 200 H232"/>
            <path d="M292 200 C338 200, 344 126, 396 126" stroke-opacity="0.9"/>
            <path d="M292 200 H396" stroke-opacity="0.55"/>
          </g>

          <rect x="86" y="164" width="82" height="72" rx="10" fill="#18181D" stroke="#34D399" stroke-width="1.6"/>
          <path d="M108 192 H146 M108 206 H134" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
          <circle cx="152" cy="206" r="3" fill="#34D399"/>

          <polygon points="262,164 298,200 262,236 226,200" fill="#18181D" stroke="#34D399" stroke-width="1.5"/>
          <circle cx="262" cy="200" r="6" fill="#34D399"/>

          <g fill="#18181D">
            <rect x="396" y="96" width="152" height="60" rx="8" stroke="#34D399" stroke-width="1.5"/>
            <rect x="396" y="170" width="152" height="60" rx="8" stroke="#FAFAFA" stroke-opacity="0.28" stroke-width="1.2"/>
            <rect x="396" y="244" width="152" height="60" rx="8" stroke="#FAFAFA" stroke-opacity="0.2" stroke-width="1.2"/>
          </g>
          <path d="M418 118 H514 M418 134 H486" stroke="#34D399" stroke-opacity="0.8" stroke-width="2" stroke-linecap="round"/>
          <path d="M418 192 H520 M418 208 H478" stroke="#FAFAFA" stroke-opacity="0.32" stroke-width="2" stroke-linecap="round"/>
          <path d="M418 266 H502 M418 282 H462" stroke="#FAFAFA" stroke-opacity="0.24" stroke-width="2" stroke-linecap="round"/>
        `;
        break;

      case "tcc-visao-computacional-epi":
        // Computer vision detection viewport: corner reticles, bounding frame & scan line
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.22" stroke-width="1.2">
            <rect x="128" y="78" width="384" height="244" rx="8" fill="#16161B"/>
            <line x1="128" y1="200" x2="512" y2="200" stroke-dasharray="4 7" stroke-opacity="0.14"/>
            <line x1="320" y1="78" x2="320" y2="322" stroke-dasharray="4 7" stroke-opacity="0.14"/>
          </g>

          <circle cx="320" cy="170" r="34" stroke="#FAFAFA" stroke-opacity="0.34" stroke-width="1.4" fill="#1C1C23"/>
          <path d="M262 288 C262 240, 286 218, 320 218 C354 218, 378 240, 378 288" stroke="#FAFAFA" stroke-opacity="0.3" stroke-width="1.4" fill="#1C1C23"/>
          <path d="M284 162 A36 28 0 0 1 356 162 Z" fill="#34D399" fill-opacity="0.2" stroke="#34D399" stroke-width="1.6"/>

          <g stroke="#34D399" stroke-width="2.2" stroke-linecap="round">
            <path d="M242 126 V108 H260"/>
            <path d="M398 126 V108 H380"/>
            <path d="M242 276 V294 H260"/>
            <path d="M398 276 V294 H380"/>
          </g>
          <rect x="242" y="108" width="156" height="186" stroke="#34D399" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="5 5"/>

          <g stroke="#34D399" stroke-width="1.5" stroke-linecap="round">
            <line x1="422" y1="146" x2="478" y2="146"/>
            <line x1="422" y1="164" x2="462" y2="164" stroke-opacity="0.55"/>
          </g>
          <circle cx="486" cy="146" r="4" fill="#34D399"/>
        `;
        break;

      case "ia-logistica-wa":
        // AI orchestration pipeline: data ingestion nodes -> neural hex core -> executive delivery arcs
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.16" stroke-width="1">
            <path d="M120 120 C210 120, 225 180, 290 192"/>
            <path d="M120 200 H282"/>
            <path d="M120 280 C210 280, 225 220, 290 208"/>
            <path d="M358 192 C425 180, 440 120, 520 120"/>
            <path d="M366 200 H520"/>
            <path d="M358 208 C425 220, 440 280, 520 280"/>
          </g>
          <g stroke="#34D399" stroke-width="1.5">
            <path d="M120 200 H282" stroke-opacity="0.75"/>
            <path d="M358 192 C425 180, 440 120, 520 120" stroke-opacity="0.9"/>
            <path d="M366 200 H520" stroke-opacity="0.5"/>
          </g>
          <circle cx="120" cy="120" r="14" stroke="#FAFAFA" stroke-opacity="0.28" stroke-width="1.2"/>
          <circle cx="120" cy="120" r="4" fill="#FAFAFA" fill-opacity="0.45"/>
          <circle cx="120" cy="200" r="16" stroke="#34D399" stroke-opacity="0.75" stroke-width="1.3"/>
          <circle cx="120" cy="200" r="5" fill="#34D399"/>
          <circle cx="120" cy="280" r="14" stroke="#FAFAFA" stroke-opacity="0.28" stroke-width="1.2"/>
          <circle cx="120" cy="280" r="4" fill="#FAFAFA" fill-opacity="0.45"/>

          <circle cx="324" cy="200" r="68" stroke="#34D399" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="4 6"/>
          <polygon points="324,148 369,174 369,226 324,252 279,226 279,174" fill="#18181D" stroke="#34D399" stroke-width="1.5"/>
          <polygon points="324,168 352,184 352,216 324,232 296,216 296,184" stroke="#FAFAFA" stroke-opacity="0.3" stroke-width="1"/>
          <circle cx="324" cy="200" r="8" fill="#34D399"/>

          <circle cx="520" cy="120" r="18" fill="#18181D" stroke="#34D399" stroke-width="1.5"/>
          <path d="M513 120 L518 125 L528 115" stroke="#34D399" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="520" cy="200" r="14" stroke="#FAFAFA" stroke-opacity="0.35" stroke-width="1.2"/>
          <circle cx="520" cy="200" r="4" fill="#FAFAFA" fill-opacity="0.65"/>
          <circle cx="520" cy="280" r="14" stroke="#FAFAFA" stroke-opacity="0.25" stroke-width="1.2"/>
          <circle cx="520" cy="280" r="4" fill="#FAFAFA" fill-opacity="0.4"/>
        `;
        break;

      case "bi-agro-suinos":
        // Nutritional feed conversion regression & correlation curves
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.12" stroke-width="1">
            <line x1="96" y1="88" x2="96" y2="316"/>
            <line x1="96" y1="316" x2="548" y2="316"/>
            <line x1="96" y1="258" x2="548" y2="258" stroke-dasharray="3 6"/>
            <line x1="96" y1="200" x2="548" y2="200" stroke-dasharray="3 6"/>
            <line x1="96" y1="142" x2="548" y2="142" stroke-dasharray="3 6"/>
            <line x1="210" y1="88" x2="210" y2="316" stroke-dasharray="3 6"/>
            <line x1="324" y1="88" x2="324" y2="316" stroke-dasharray="3 6"/>
            <line x1="438" y1="88" x2="438" y2="316" stroke-dasharray="3 6"/>
          </g>
          <path d="M116 286 C188 272, 240 232, 324 188 C398 148, 464 128, 532 114 L532 316 L116 316 Z" fill="#34D399" fill-opacity="0.07"/>
          <path d="M116 292 C194 282, 260 256, 336 226 C410 198, 470 184, 532 174" stroke="#FAFAFA" stroke-opacity="0.28" stroke-width="1.2"/>
          <path d="M116 286 C188 272, 240 232, 324 188 C398 148, 464 128, 532 114" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>

          <g fill="#FAFAFA" fill-opacity="0.35">
            <circle cx="164" cy="270" r="3"/>
            <circle cx="222" cy="242" r="3"/>
            <circle cx="272" cy="224" r="3"/>
            <circle cx="378" cy="172" r="3"/>
            <circle cx="486" cy="134" r="3"/>
          </g>

          <line x1="324" y1="188" x2="324" y2="316" stroke="#34D399" stroke-opacity="0.4" stroke-width="1"/>
          <circle cx="324" cy="188" r="14" stroke="#34D399" stroke-opacity="0.45" stroke-width="1"/>
          <circle cx="324" cy="188" r="5" fill="#34D399"/>

          <line x1="464" y1="128" x2="464" y2="316" stroke="#34D399" stroke-opacity="0.3" stroke-width="1"/>
          <circle cx="464" cy="128" r="11" stroke="#34D399" stroke-opacity="0.6" stroke-width="1.2"/>
          <circle cx="464" cy="128" r="4.5" fill="#34D399"/>
        `;
        break;

      case "data-arch-high":
        // Cloud ETL performance compression: wide legacy blocks -> funnel -> parallel fast streams
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.24" stroke-width="1.2" fill="#1A1A20">
            <rect x="86" y="104" width="144" height="32" rx="4"/>
            <rect x="86" y="152" width="144" height="32" rx="4"/>
            <rect x="86" y="200" width="144" height="32" rx="4"/>
            <rect x="86" y="248" width="144" height="32" rx="4"/>
          </g>
          <g stroke="#FAFAFA" stroke-opacity="0.16" stroke-width="1">
            <line x1="106" y1="120" x2="188" y2="120"/>
            <line x1="106" y1="168" x2="206" y2="168"/>
            <line x1="106" y1="216" x2="174" y2="216"/>
            <line x1="106" y1="264" x2="196" y2="264"/>
          </g>

          <path d="M230 120 C268 120, 276 172, 314 182" stroke="#FAFAFA" stroke-opacity="0.22" stroke-width="1.2"/>
          <path d="M230 168 C268 168, 276 188, 314 192" stroke="#34D399" stroke-opacity="0.6" stroke-width="1.4"/>
          <path d="M230 216 C268 216, 276 202, 314 202" stroke="#34D399" stroke-opacity="0.85" stroke-width="1.4"/>
          <path d="M230 264 C268 264, 276 218, 314 212" stroke="#FAFAFA" stroke-opacity="0.22" stroke-width="1.2"/>

          <polygon points="314,158 378,176 378,224 314,242" fill="#18181D" stroke="#34D399" stroke-width="1.5"/>
          <line x1="334" y1="176" x2="334" y2="224" stroke="#34D399" stroke-opacity="0.45" stroke-width="1"/>
          <line x1="356" y1="182" x2="356" y2="218" stroke="#34D399" stroke-opacity="0.7" stroke-width="1"/>

          <g stroke="#34D399" stroke-width="2" stroke-linecap="round">
            <line x1="398" y1="176" x2="546" y2="176" stroke-opacity="0.45"/>
            <line x1="398" y1="192" x2="546" y2="192" stroke-opacity="0.85"/>
            <line x1="398" y1="208" x2="546" y2="208"/>
            <line x1="398" y1="224" x2="546" y2="224" stroke-opacity="0.55"/>
          </g>
          <circle cx="546" cy="192" r="4" fill="#34D399"/>
          <circle cx="546" cy="208" r="5" fill="#34D399"/>
          <circle cx="546" cy="208" r="12" stroke="#34D399" stroke-opacity="0.4" stroke-width="1"/>
        `;
        break;

      case "dgh-torre":
        // Fleet telemetry control tower: radial gauge horizon + velocity waveform
        schematic = `
          <circle cx="320" cy="178" r="108" stroke="#FAFAFA" stroke-opacity="0.14" stroke-width="1"/>
          <circle cx="320" cy="178" r="82" stroke="#FAFAFA" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 7"/>
          <path d="M236 226 A96 96 0 1 1 404 226" stroke="#FAFAFA" stroke-opacity="0.26" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M242 128 A96 96 0 0 1 412 154" stroke="#34D399" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="320" y1="178" x2="386" y2="132" stroke="#34D399" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="320" cy="178" r="6" fill="#34D399"/>
          <circle cx="320" cy="178" r="16" stroke="#34D399" stroke-opacity="0.35" stroke-width="1"/>

          <line x1="88" y1="294" x2="552" y2="294" stroke="#FAFAFA" stroke-opacity="0.14" stroke-width="1"/>
          <line x1="88" y1="262" x2="552" y2="262" stroke="#34D399" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="4 6"/>
          <path d="M88 310 L146 310 L176 286 L210 302 L248 268 L286 296 L328 256 L364 292 L408 274 L446 298 L492 270 L552 288" stroke="#34D399" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"/>
          <circle cx="328" cy="256" r="4.5" fill="#34D399"/>
          <circle cx="492" cy="270" r="4" fill="#FAFAFA" fill-opacity="0.7"/>
        `;
        break;

      case "transf-logistica":
        // Real-time logistics route vector map & waypoints
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.09" stroke-width="1">
            <ellipse cx="180" cy="240" rx="110" ry="72"/>
            <ellipse cx="180" cy="240" rx="68" ry="44"/>
            <ellipse cx="476" cy="150" rx="116" ry="78"/>
            <ellipse cx="476" cy="150" rx="70" ry="48"/>
          </g>
          <path d="M116 274 C178 264, 212 186, 294 198 C362 208, 396 276, 466 250" stroke="#FAFAFA" stroke-opacity="0.2" stroke-width="1.2" stroke-dasharray="5 6"/>
          <path d="M116 274 C188 268, 224 148, 326 154 C408 158, 434 118, 514 134" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>

          <circle cx="116" cy="274" r="10" fill="#141417" stroke="#FAFAFA" stroke-opacity="0.55" stroke-width="1.4"/>
          <circle cx="116" cy="274" r="3.5" fill="#FAFAFA"/>

          <circle cx="248" cy="176" r="8" fill="#141417" stroke="#34D399" stroke-width="1.4"/>
          <circle cx="248" cy="176" r="3" fill="#34D399"/>

          <circle cx="364" cy="152" r="8" fill="#141417" stroke="#34D399" stroke-width="1.4"/>
          <circle cx="364" cy="152" r="3" fill="#34D399"/>

          <circle cx="514" cy="134" r="22" stroke="#34D399" stroke-opacity="0.28" stroke-width="1"/>
          <circle cx="514" cy="134" r="12" fill="#141417" stroke="#34D399" stroke-width="1.6"/>
          <circle cx="514" cy="134" r="4.5" fill="#34D399"/>

          <circle cx="466" cy="250" r="6" fill="#141417" stroke="#FAFAFA" stroke-opacity="0.35" stroke-width="1.2"/>
        `;
        break;

      case "gestao-socorro":
        // Geospatial proximity radar locking onto nearest base
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.14" stroke-width="1">
            <circle cx="320" cy="200" r="136"/>
            <circle cx="320" cy="200" r="96"/>
            <circle cx="320" cy="200" r="56"/>
            <line x1="164" y1="200" x2="476" y2="200"/>
            <line x1="320" y1="48" x2="320" y2="352"/>
          </g>
          <path d="M320 200 L416 142" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
          <path d="M320 200 L212 132" stroke="#FAFAFA" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="4 5"/>
          <path d="M320 200 L248 308" stroke="#FAFAFA" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="4 5"/>

          <circle cx="212" cy="132" r="7" fill="#141417" stroke="#FAFAFA" stroke-opacity="0.4" stroke-width="1.2"/>
          <circle cx="248" cy="308" r="7" fill="#141417" stroke="#FAFAFA" stroke-opacity="0.4" stroke-width="1.2"/>

          <circle cx="416" cy="142" r="16" stroke="#34D399" stroke-opacity="0.35" stroke-width="1"/>
          <circle cx="416" cy="142" r="7" fill="#34D399"/>

          <circle cx="320" cy="200" r="18" stroke="#34D399" stroke-width="1.5"/>
          <circle cx="320" cy="200" r="5" fill="#FAFAFA"/>
          <path d="M320 174 V184 M320 216 V226 M294 200 H304 M336 200 H346" stroke="#34D399" stroke-width="1.5" stroke-linecap="round"/>
        `;
        break;

      case "auditoria-picking":
        // Picking scan array -> SQL CTE convergence -> verified audit gate
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.28" stroke-width="2" stroke-linecap="round">
            <line x1="108" y1="126" x2="108" y2="274"/>
            <line x1="122" y1="126" x2="122" y2="274" stroke-width="4" stroke-opacity="0.2"/>
            <line x1="138" y1="126" x2="138" y2="274"/>
            <line x1="152" y1="126" x2="152" y2="274" stroke-width="3" stroke-opacity="0.22"/>
            <line x1="166" y1="126" x2="166" y2="274"/>
            <line x1="180" y1="126" x2="180" y2="274" stroke-width="4" stroke-opacity="0.26"/>
            <line x1="194" y1="126" x2="194" y2="274"/>
          </g>
          <line x1="94" y1="200" x2="210" y2="200" stroke="#34D399" stroke-width="1.8" stroke-linecap="round"/>

          <g stroke="#FAFAFA" stroke-opacity="0.22" stroke-width="1.2">
            <path d="M222 142 H296 L338 184"/>
            <path d="M222 200 H334" stroke="#34D399" stroke-opacity="0.85" stroke-width="1.6"/>
            <path d="M222 258 H296 L338 216"/>
          </g>
          <rect x="272" y="130" width="24" height="24" rx="4" fill="#18181D" stroke="#FAFAFA" stroke-opacity="0.3" stroke-width="1.2"/>
          <rect x="272" y="188" width="24" height="24" rx="4" fill="#18181D" stroke="#34D399" stroke-width="1.4"/>
          <rect x="272" y="246" width="24" height="24" rx="4" fill="#18181D" stroke="#FAFAFA" stroke-opacity="0.3" stroke-width="1.2"/>

          <line x1="354" y1="200" x2="438" y2="200" stroke="#34D399" stroke-width="1.6"/>
          <circle cx="486" cy="200" r="50" stroke="#34D399" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 6"/>
          <circle cx="486" cy="200" r="36" fill="#18181D" stroke="#34D399" stroke-width="1.6"/>
          <path d="M472 200 L482 210 L502 189" stroke="#34D399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        `;
        break;

      case "project-flow":
        // Geometric timeline Gantt rails + structured Kanban columns
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.14" stroke-width="1">
            <line x1="92" y1="108" x2="548" y2="108"/>
            <line x1="92" y1="146" x2="548" y2="146"/>
            <line x1="92" y1="184" x2="548" y2="184"/>
            <line x1="234" y1="88" x2="234" y2="204" stroke-dasharray="3 5"/>
            <line x1="398" y1="88" x2="398" y2="204" stroke-dasharray="3 5"/>
          </g>
          <rect x="108" y="98" width="136" height="20" rx="4" fill="#1D1D24" stroke="#FAFAFA" stroke-opacity="0.3" stroke-width="1.2"/>
          <rect x="224" y="136" width="184" height="20" rx="4" fill="#182A24" stroke="#34D399" stroke-width="1.5"/>
          <rect x="378" y="174" width="144" height="20" rx="4" fill="#1D1D24" stroke="#FAFAFA" stroke-opacity="0.3" stroke-width="1.2"/>
          <path d="M244 108 H266 V136" stroke="#34D399" stroke-opacity="0.7" stroke-width="1.3"/>
          <path d="M408 146 H430 V174" stroke="#34D399" stroke-opacity="0.7" stroke-width="1.3"/>

          <g fill="#18181D" stroke="#FAFAFA" stroke-opacity="0.2" stroke-width="1.2">
            <rect x="92" y="226" width="138" height="92" rx="6"/>
            <rect x="251" y="226" width="138" height="92" rx="6" stroke="#34D399" stroke-opacity="0.55"/>
            <rect x="410" y="226" width="138" height="92" rx="6"/>
          </g>
          <g fill="#FAFAFA" fill-opacity="0.16">
            <rect x="108" y="244" width="106" height="14" rx="3"/>
            <rect x="108" y="268" width="84" height="14" rx="3"/>
            <rect x="267" y="244" width="106" height="14" rx="3" fill="#34D399" fill-opacity="0.45"/>
            <rect x="267" y="268" width="96" height="14" rx="3"/>
            <rect x="267" y="292" width="68" height="10" rx="3"/>
            <rect x="426" y="244" width="106" height="14" rx="3"/>
            <rect x="426" y="268" width="90" height="14" rx="3"/>
          </g>
        `;
        break;

      default:
        // Graceful modular systems blueprint fallback
        schematic = `
          <g stroke="#FAFAFA" stroke-opacity="0.22" stroke-width="1.2" fill="#18181D">
            <rect x="116" y="108" width="120" height="72" rx="6"/>
            <rect x="404" y="108" width="120" height="72" rx="6"/>
            <rect x="116" y="220" width="120" height="72" rx="6"/>
            <rect x="404" y="220" width="120" height="72" rx="6"/>
          </g>
          <path d="M236 144 H284 L320 180 M404 144 H356 L320 180 M236 256 H284 L320 220 M404 256 H356 L320 220" stroke="#34D399" stroke-opacity="0.65" stroke-width="1.4"/>
          <circle cx="320" cy="200" r="30" fill="#18181D" stroke="#34D399" stroke-width="1.6"/>
          <circle cx="320" cy="200" r="7" fill="#34D399"/>
        `;
        break;
    }

    return `${baseHeader}${schematic}</svg>`;
  }

  function updateCarouselUI() {
    const total = currentList.length;
    if (counterEl) {
      counterEl.textContent = total > 0 ? `${activeIndex + 1} de ${total}` : "0 de 0";
    }
    if (prevBtn) {
      prevBtn.disabled = activeIndex <= 0;
    }
    if (nextBtn) {
      nextBtn.disabled = activeIndex >= total - 1;
    }
    if (dotsEl) {
      const dots = dotsEl.querySelectorAll(".carousel-dot");
      dots.forEach((dot, idx) => {
        if (idx === activeIndex) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }
  }

  function scrollToSlide(index) {
    if (!track || currentList.length === 0) return;
    const clamped = Math.max(0, Math.min(currentList.length - 1, index));
    const slides = track.querySelectorAll(".project-slide");
    const targetSlide = slides[clamped];
    if (!targetSlide) return;

    activeIndex = clamped;
    updateCarouselUI();

    track.scrollTo({
      left: targetSlide.offsetLeft - track.offsetLeft,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth"
    });
  }

  function syncActiveSlideFromScroll() {
    if (!track || currentList.length === 0) return;
    const slides = Array.from(track.querySelectorAll(".project-slide"));
    if (slides.length === 0) return;

    const currentScrollLeft = track.scrollLeft;
    let closestIdx = 0;

    if (currentScrollLeft + track.clientWidth >= track.scrollWidth - 8) {
      closestIdx = slides.length - 1;
    } else {
      let minDistance = Infinity;
      slides.forEach((slide, idx) => {
        const slideOffset = slide.offsetLeft - track.offsetLeft;
        const dist = Math.abs(slideOffset - currentScrollLeft);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });
    }

    if (closestIdx !== activeIndex) {
      activeIndex = closestIdx;
      updateCarouselUI();
    }
  }

  function renderProjetos(filtro) {
    if (!track || typeof projetos === "undefined") return;

    currentList = filtro === "todos"
      ? projetos
      : projetos.filter((p) => categoryById[p.id] === filtro);

    activeIndex = 0;
    track.innerHTML = "";

    currentList.forEach((projeto) => {
      const slide = document.createElement("article");
      slide.className = "project-slide";

      const stackText = projeto.tecnologias.slice(0, 5).join(" · ");

      slide.innerHTML = `
        <div
          class="project-diagram"
          role="button"
          tabindex="0"
          aria-label="Abrir detalhes técnicos de ${projeto.nome}"
        >
          ${getProjectDiagram(projeto.id)}
        </div>

        <div class="project-body">
          <div class="project-copy">
            <h3 class="project-title">${projeto.nome}</h3>
            <p class="project-desc">${projeto.descricao}</p>
            <p class="project-stack">${stackText}</p>
          </div>

          <div class="project-footer">
            <button type="button" class="text-link">
              Ver detalhes técnicos
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      `;

      const diagramEl = slide.querySelector(".project-diagram");
      const detailsBtn = slide.querySelector(".text-link");

      if (diagramEl) {
        diagramEl.addEventListener("click", () => abrirDetalhes(projeto.id));
        diagramEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            abrirDetalhes(projeto.id);
          }
        });
      }

      if (detailsBtn) {
        detailsBtn.addEventListener("click", () => abrirDetalhes(projeto.id));
      }

      track.appendChild(slide);
    });

    if (dotsEl) {
      dotsEl.innerHTML = "";
      currentList.forEach((projeto, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", `Ir para projeto ${idx + 1}: ${projeto.nome}`);
        if (idx === 0) dot.setAttribute("aria-current", "true");
        dot.addEventListener("click", () => scrollToSlide(idx));
        dotsEl.appendChild(dot);
      });
    }

    track.scrollTo({ left: 0, behavior: "auto" });
    updateCarouselUI();
  }

  // Carousel controls
  if (prevBtn) {
    prevBtn.addEventListener("click", () => scrollToSlide(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => scrollToSlide(activeIndex + 1));
  }
  if (track) {
    track.addEventListener(
      "scroll",
      () => {
        if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
        scrollRaf = window.requestAnimationFrame(syncActiveSlideFromScroll);
      },
      { passive: true }
    );
  }
  if (carouselRoot) {
    carouselRoot.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollToSlide(activeIndex + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollToSlide(activeIndex - 1);
      }
    });
  }

  // Project filter segmented tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderProjetos(tab.dataset.filter || "todos");
    });
  });

  // Expertise interactive ledger tabs
  expertiseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("aria-controls");
      expertiseTabs.forEach((t) => {
        t.setAttribute("aria-selected", "false");
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = true;
      });
      tab.setAttribute("aria-selected", "true");
      const activePanel = document.getElementById(targetId);
      if (activePanel) activePanel.hidden = false;
    });
  });

  renderProjetos("todos");
})();
