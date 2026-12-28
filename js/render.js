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

  // Stack e Ferramentas (18 authentic inline SVG brand logos shared by #stack and #projetos)
  const techStack = [
    // Full Stack (6)
    {
      id: "typescript",
      name: "TypeScript",
      role: "Linguagem principal",
      category: "fullstack",
      glow: "rgba(49, 120, 198, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#3178C6"/>
        <path d="M23.5 23.8H19.4V37H15.3V23.8H11.2V20.5H23.5V23.8Z" fill="#FAFAFA"/>
        <path d="M25.6 33.1C26.7 33.8 28.2 34.3 29.8 34.3C31.5 34.3 32.5 33.6 32.5 32.5C32.5 31.4 31.7 30.8 29.5 30C26.5 28.9 24.8 27.3 24.8 24.8C24.8 21.8 27.3 19.7 31.1 19.7C33.1 19.7 34.6 20.1 35.6 20.7L34.7 23.8C33.9 23.4 32.6 22.9 31 22.9C29.4 22.9 28.7 23.6 28.7 24.5C28.7 25.5 29.6 26 31.8 26.8C35 28 36.5 29.6 36.5 32.2C36.5 35.2 34.1 37.5 29.6 37.5C27.5 37.5 25.5 36.9 24.5 36.3L25.6 33.1Z" fill="#FAFAFA"/>
      </svg>`
    },
    {
      id: "nextjs",
      name: "Next.js",
      role: "Aplicações full stack",
      category: "fullstack",
      glow: "rgba(250, 250, 250, 0.22)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-nextjs-g1" x1="28" y1="29" x2="38" y2="41" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0E0E10"/>
            <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="logo-nextjs-g2" x1="31" y1="14" x2="31" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0E0E10"/>
            <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="20" fill="#FAFAFA"/>
        <path d="M35.5 38.6L19.1 17.5H15.5V31.5H18.4V20.9L33.2 40C34 39.6 34.8 39.1 35.5 38.6Z" fill="url(#logo-nextjs-g1)"/>
        <path d="M15.5 17.5H18.5V31.5H15.5V17.5Z" fill="#0E0E10"/>
        <path d="M30 17.5H33V29.5L30 26V17.5Z" fill="url(#logo-nextjs-g2)"/>
      </svg>`
    },
    {
      id: "react",
      name: "React",
      role: "Interfaces reativas",
      category: "fullstack",
      glow: "rgba(97, 218, 251, 0.26)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="3.7" fill="#61DAFB"/>
        <ellipse cx="24" cy="24" rx="19" ry="7.4" stroke="#61DAFB" stroke-width="2.2"/>
        <ellipse cx="24" cy="24" rx="19" ry="7.4" stroke="#61DAFB" stroke-width="2.2" transform="rotate(60 24 24)"/>
        <ellipse cx="24" cy="24" rx="19" ry="7.4" stroke="#61DAFB" stroke-width="2.2" transform="rotate(120 24 24)"/>
      </svg>`
    },
    {
      id: "nodejs",
      name: "Node.js",
      role: "APIs e serviços",
      category: "fullstack",
      glow: "rgba(95, 160, 78, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 4L41 13.8V34.2L24 44L7 34.2V13.8L24 4Z" fill="#18261A" stroke="#5FA04E" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M19.5 18V27.6C19.5 29.8 18.2 31.1 16 31.1C14.7 31.1 13.6 30.6 12.9 29.8L14.5 27.9C14.9 28.4 15.4 28.6 16 28.6C16.7 28.6 17 28.2 17 27.4V18H19.5Z" fill="#8CC84B"/>
        <path d="M23.1 27.8C24.1 28.4 25.4 28.8 26.8 28.8C28 28.8 28.7 28.3 28.7 27.5C28.7 26.8 28.2 26.4 26.6 25.8C24.4 25 22.9 23.9 22.9 21.8C22.9 19.6 24.8 18 27.6 18C29.1 18 30.3 18.4 31.1 18.9L30.2 21.1C29.6 20.8 28.6 20.4 27.5 20.4C26.3 20.4 25.7 20.9 25.7 21.6C25.7 22.3 26.3 22.7 27.9 23.3C30.2 24.2 31.5 25.3 31.5 27.3C31.5 29.6 29.7 31.2 26.6 31.2C24.8 31.2 23.2 30.7 22.3 30.1L23.1 27.8Z" fill="#8CC84B"/>
      </svg>`
    },
    {
      id: "prisma",
      name: "Prisma ORM",
      role: "Modelagem e ORM",
      category: "fullstack",
      glow: "rgba(90, 103, 216, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M25.6 5.2C24.8 3.9 22.9 3.9 22.1 5.3L7.2 32.3C6.5 33.6 6.8 35.2 8 36.1L20.3 43.3C21.5 44 23 44.1 24.3 43.6L39.6 37.8C41.3 37.1 42.1 35.1 41.3 33.5L25.6 5.2Z" fill="#5A67D8"/>
        <path d="M24.2 10.6L37.4 34.4L24.2 39.4V10.6Z" fill="#FAFAFA"/>
        <path d="M24.2 10.6L11.8 33.2L24.2 39.4V10.6Z" fill="#C7D2FE" fill-opacity="0.35"/>
      </svg>`
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      role: "Design systems",
      category: "fullstack",
      glow: "rgba(56, 189, 248, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 12C18.67 12 15.33 14.67 14 20C16 17.33 18.33 16.33 21 17C22.52 17.38 23.61 18.48 24.81 19.7C26.77 21.69 29.04 24 34 24C39.33 24 42.67 21.33 44 16C42 18.67 39.67 19.67 37 19C35.48 18.62 34.39 17.52 33.19 16.3C31.23 14.31 28.96 12 24 12ZM14 24C8.67 24 5.33 26.67 4 32C6 29.33 8.33 28.33 11 29C12.52 29.38 13.61 30.48 14.81 31.7C16.77 33.69 19.04 36 24 36C29.33 36 32.67 33.33 34 28C32 30.67 29.67 31.67 27 31C25.48 30.62 24.39 29.52 23.19 28.3C21.23 26.31 18.96 24 14 24Z" fill="#38BDF8"/>
      </svg>`
    },

    // IA e Automação (4)
    {
      id: "python",
      name: "Python",
      role: "IA, visão e dados",
      category: "ia",
      glow: "rgba(55, 118, 171, 0.30)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M23.8 6C15.5 6 16 9.6 16 9.6V13.4H24.2V14.7H12.7C12.7 14.7 7 14.1 7 22.8C7 31.5 11.9 31.2 11.9 31.2H14.9V27C14.9 27 14.7 22.1 19.8 22.1H28C28 22.1 32.6 22.2 32.6 17.6V10.1C32.6 10.1 33.3 6 23.8 6ZM19.3 8.5C20.2 8.5 20.9 9.2 20.9 10.1C20.9 11 20.2 11.7 19.3 11.7C18.4 11.7 17.7 11 17.7 10.1C17.7 9.2 18.4 8.5 19.3 8.5Z" fill="#3776AB"/>
        <path d="M24.2 42C32.5 42 32 38.4 32 38.4V34.6H23.8V33.3H35.3C35.3 33.3 41 33.9 41 25.2C41 16.5 36.1 16.8 36.1 16.8H33.1V21C33.1 21 33.3 25.9 28.2 25.9H20C20 25.9 15.4 25.8 15.4 30.4V37.9C15.4 37.9 14.7 42 24.2 42ZM28.7 39.5C27.8 39.5 27.1 38.8 27.1 37.9C27.1 37 27.8 36.3 28.7 36.3C29.6 36.3 30.3 37 30.3 37.9C30.3 38.8 29.6 39.5 28.7 39.5Z" fill="#FFD43B"/>
      </svg>`
    },
    {
      id: "openai",
      name: "OpenAI",
      role: "LLMs e IA generativa",
      category: "ia",
      glow: "rgba(52, 211, 153, 0.25)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <g stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M24 24L24 14L31.2 9.8C34.4 8 38.5 10.3 38.5 14C38.5 16.2 37.3 18.2 35.4 19.3L27.8 23.7" stroke="#FAFAFA"/>
          <path d="M24 24L32.7 19L39.9 23.2C43.1 25 43.1 29.7 39.9 31.5C38 32.6 35.6 32.6 33.7 31.5L26.1 27.1" stroke="#34D399"/>
          <path d="M24 24L32.7 29L32.7 37.3C32.7 41 28.6 43.3 25.4 41.5C23.5 40.4 22.3 38.4 22.3 36.2L22.3 27.4" stroke="#FAFAFA"/>
          <path d="M24 24L24 34L16.8 38.2C13.6 40 9.5 37.7 9.5 34C9.5 31.8 10.7 29.8 12.6 28.7L20.2 24.3" stroke="#34D399"/>
          <path d="M24 24L15.3 29L8.1 24.8C4.9 23 4.9 18.3 8.1 16.5C10 15.4 12.4 15.4 14.3 16.5L21.9 20.9" stroke="#FAFAFA"/>
          <path d="M24 24L15.3 19L15.3 10.7C15.3 7 19.4 4.7 22.6 6.5C24.5 7.6 25.7 9.6 25.7 11.8L25.7 20.6" stroke="#34D399"/>
        </g>
        <polygon points="24,18.8 28.5,21.4 28.5,26.6 24,29.2 19.5,26.6 19.5,21.4" fill="#141417" stroke="#FAFAFA" stroke-width="2.2"/>
      </svg>`
    },
    {
      id: "n8n",
      name: "n8n",
      role: "Orquestração e agentes",
      category: "ia",
      glow: "rgba(234, 75, 113, 0.30)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M10.5 24H18.5C21.5 24 22 15 26 15H29.5" stroke="#EA4B71" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M10.5 24H18.5C21.5 24 22 33 26 33H33.5" stroke="#EA4B71" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="8" cy="24" r="4.2" fill="#141417" stroke="#EA4B71" stroke-width="2.8"/>
        <circle cx="20.5" cy="24" r="4.2" fill="#141417" stroke="#EA4B71" stroke-width="2.8"/>
        <circle cx="33" cy="15" r="4.2" fill="#EA4B71"/>
        <circle cx="38" cy="33" r="4.2" fill="#141417" stroke="#EA4B71" stroke-width="2.8"/>
      </svg>`
    },
    {
      id: "yolov8",
      name: "YOLOv8",
      role: "Visão computacional",
      category: "ia",
      glow: "rgba(52, 211, 153, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <g stroke="#34D399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 16V9C7 7.9 7.9 7 9 7H16"/>
          <path d="M32 7H39C40.1 7 41 7.9 41 9V16"/>
          <path d="M41 32V39C41 40.1 40.1 41 39 41H32"/>
          <path d="M16 41H9C7.9 41 7 40.1 7 39V32"/>
        </g>
        <path d="M13 24C15.8 18.8 19.6 16.2 24 16.2C28.4 16.2 32.2 18.8 35 24C32.2 29.2 28.4 31.8 24 31.8C19.6 31.8 15.8 29.2 13 24Z" stroke="#FAFAFA" stroke-width="2.2" fill="#182A24"/>
        <circle cx="24" cy="24" r="4.2" fill="#34D399"/>
        <circle cx="25.5" cy="22.5" r="1.2" fill="#FAFAFA"/>
      </svg>`
    },

    // Dados e BI (4)
    {
      id: "powerbi",
      name: "Power BI",
      role: "Dashboards e Dataflows",
      category: "dados",
      glow: "rgba(242, 200, 17, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="27" y="6" width="13" height="36" rx="2.5" fill="#E6A800"/>
        <rect x="17.5" y="15" width="13" height="27" rx="2.5" fill="#F2C811"/>
        <rect x="8" y="24" width="13" height="18" rx="2.5" fill="#FDE047"/>
      </svg>`
    },
    {
      id: "powerautomate",
      name: "Power Automate",
      role: "Automação corporativa",
      category: "dados",
      glow: "rgba(0, 102, 255, 0.30)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M7 12.5C7 10.6 8.6 9 10.5 9H28.8L41.8 22.5C42.6 23.3 42.6 24.7 41.8 25.5L28.8 39H10.5C8.6 39 7 37.4 7 35.5L18.2 24L7 12.5Z" fill="#0066FF"/>
        <path d="M7 35.5L18.2 24L29.6 12.5L41.8 22.5C42.6 23.3 42.6 24.7 41.8 25.5L28.8 39H10.5C8.6 39 7 37.4 7 35.5Z" fill="#38BDF8" fill-opacity="0.72"/>
        <path d="M18.2 24L29.6 35.5L28.8 39H10.5C8.6 39 7 37.4 7 35.5L18.2 24Z" fill="#0284C7"/>
      </svg>`
    },
    {
      id: "sqlserver",
      name: "SQL Server",
      role: "Consultas e BI",
      category: "dados",
      glow: "rgba(225, 29, 72, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <ellipse cx="24" cy="12" rx="14" ry="5.5" fill="#FB7185"/>
        <path d="M10 12V20C10 23.04 16.27 25.5 24 25.5C31.73 25.5 38 23.04 38 20V12C38 15.04 31.73 17.5 24 17.5C16.27 17.5 10 15.04 10 12Z" fill="#E11D48"/>
        <path d="M10 20V28C10 31.04 16.27 33.5 24 33.5C31.73 33.5 38 31.04 38 28V20C38 23.04 31.73 25.5 24 25.5C16.27 25.5 10 23.04 10 20Z" fill="#BE123C"/>
        <path d="M10 28V36C10 39.04 16.27 41.5 24 41.5C31.73 41.5 38 39.04 38 36V28C38 31.04 31.73 33.5 24 33.5C16.27 33.5 10 31.04 10 28Z" fill="#9F1239"/>
        <ellipse cx="24" cy="12" rx="9" ry="2.8" fill="#FFE4E6" fill-opacity="0.35"/>
      </svg>`
    },
    {
      id: "supabase",
      name: "Supabase",
      role: "Postgres e realtime",
      category: "dados",
      glow: "rgba(62, 207, 142, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-supabase-g" x1="22" y1="22" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#249361"/>
            <stop offset="100%" stop-color="#3ECF8E"/>
          </linearGradient>
        </defs>
        <path d="M26.5 42.3C25.4 43.7 23.2 42.9 23.2 41.2V24.5H39.1C41 24.5 42 26.7 40.8 28.1L26.5 42.3Z" fill="url(#logo-supabase-g)"/>
        <path d="M21.5 5.7C22.6 4.3 24.8 5.1 24.8 6.8V23.5H8.9C7 23.5 6 21.3 7.2 19.9L21.5 5.7Z" fill="#3ECF8E"/>
      </svg>`
    },

    // Bancos e Infra (4)
    {
      id: "postgresql",
      name: "PostgreSQL",
      role: "Banco relacional",
      category: "infra",
      glow: "rgba(65, 105, 225, 0.30)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M16.5 14C10.5 14 7 18.5 8.2 24.5C9.2 29.4 13.2 31.6 17.2 30.5L18.2 15.2L16.5 14Z" fill="#2F5E85"/>
        <path d="M31.5 14C37.5 14 41 18.5 39.8 24.5C38.8 29.4 34.8 31.6 30.8 30.5L29.8 15.2L31.5 14Z" fill="#2F5E85"/>
        <path d="M24 8.5C17.2 8.5 14 13.2 14.4 19.8C14.7 25.2 17 29.2 20.5 30.8V36.8C20.5 38.8 22.1 40.3 24 40.3C25.9 40.3 27.5 38.8 27.5 36.8V30.8C31 29.2 33.3 25.2 33.6 19.8C34 13.2 30.8 8.5 24 8.5Z" fill="#336791" stroke="#93C5FD" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M20.6 25.2C18.2 26.8 16.5 29.4 16.5 31.5C16.5 32.8 17.6 33.2 18.8 32.4" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round"/>
        <path d="M27.4 25.2C29.8 26.8 31.5 29.4 31.5 31.5C31.5 32.8 30.4 33.2 29.2 32.4" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round"/>
        <circle cx="20.4" cy="18.6" r="1.6" fill="#FAFAFA"/>
        <circle cx="27.6" cy="18.6" r="1.6" fill="#FAFAFA"/>
        <path d="M24 23.2V37" stroke="#93C5FD" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M21.8 33.8H26.2" stroke="#93C5FD" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M22.2 36.8H25.8" stroke="#93C5FD" stroke-width="1.3" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "mongodb",
      name: "MongoDB",
      role: "Dados não estruturados",
      category: "infra",
      glow: "rgba(71, 162, 72, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 5C24 5 14 15.4 14 26.5C14 33.9 18.6 38.6 22.6 40.3L24 43L25.4 40.3C29.4 38.6 34 33.9 34 26.5C34 15.4 24 5 24 5Z" fill="#47A248"/>
        <path d="M24 5V43L25.4 40.3C29.4 38.6 34 33.9 34 26.5C34 15.4 24 5 24 5Z" fill="#3F8E40"/>
        <path d="M24 12.5V39.5" stroke="#BBF7D0" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "docker",
      name: "Docker",
      role: "Containers e deploy",
      category: "infra",
      glow: "rgba(36, 150, 237, 0.30)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <g fill="#2496ED">
          <rect x="19" y="12" width="4.4" height="4.2" rx="0.6"/>
          <rect x="13.8" y="17.2" width="4.4" height="4.2" rx="0.6"/>
          <rect x="19" y="17.2" width="4.4" height="4.2" rx="0.6"/>
          <rect x="24.2" y="17.2" width="4.4" height="4.2" rx="0.6"/>
          <rect x="8.6" y="22.4" width="4.4" height="4.2" rx="0.6"/>
          <rect x="13.8" y="22.4" width="4.4" height="4.2" rx="0.6"/>
          <rect x="19" y="22.4" width="4.4" height="4.2" rx="0.6"/>
          <rect x="24.2" y="22.4" width="4.4" height="4.2" rx="0.6"/>
          <rect x="29.4" y="22.4" width="4.4" height="4.2" rx="0.6"/>
        </g>
        <path d="M43.2 25.1C41.8 24.2 39.2 24.2 37.8 24.7C37.5 22.4 36.1 20.5 34.4 19.3L33.7 18.8L33.2 19.5C32.2 21 31.8 23.8 32.8 25.7C32.2 26.1 30.8 26.6 29.2 26.6H5.2C4.7 29.8 5.2 34.2 8.2 37.2C10.9 39.9 14.9 41 20.2 41C29.8 41 37.2 36.5 40.4 28.1C41.8 28.2 43.8 28.1 44.8 26.2L45.1 25.6L43.2 25.1Z" fill="#2496ED"/>
        <circle cx="34.5" cy="29.8" r="1.2" fill="#0E0E10"/>
      </svg>`
    },
    {
      id: "aws",
      name: "AWS",
      role: "Arquitetura em nuvem",
      category: "infra",
      glow: "rgba(255, 153, 0, 0.28)",
      svg: `<svg class="stack-logo-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <text x="24" y="26.5" text-anchor="middle" fill="#FAFAFA" font-family="Bricolage Grotesque, system-ui, sans-serif" font-size="17" font-weight="800" letter-spacing="-0.8">aws</text>
        <path d="M9 31.5C15.8 36.8 29.2 37.8 38.2 31.8" stroke="#FF9900" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M33.8 30.4L39.2 30.9L37.4 36.2" stroke="#FF9900" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  ];

  const techById = Object.fromEntries(techStack.map((item) => [item.id, item]));

  const techAliasToId = {
    "next.js": "nextjs",
    "typescript": "typescript",
    "react": "react",
    "node.js": "nodejs",
    "prisma orm": "prisma",
    "prisma": "prisma",
    "tailwind css": "tailwind",
    "tailwind": "tailwind",
    "python": "python",
    "openai api": "openai",
    "openai": "openai",
    "chatgpt 4.1": "openai",
    "chatgpt": "openai",
    "n8n": "n8n",
    "yolov8": "yolov8",
    "power bi": "powerbi",
    "power bi service": "powerbi",
    "business intelligence": "powerbi",
    "power automate": "powerautomate",
    "sql server": "sqlserver",
    "supabase": "supabase",
    "postgresql": "postgresql",
    "postgres": "postgresql",
    "mongodb": "mongodb",
    "docker": "docker",
    "aws cloud": "aws",
    "aws": "aws"
  };

  function getTechLogoSvg(item, scopeKey) {
    const safeScope = String(scopeKey || "grid").replace(/[^a-zA-Z0-9_-]/g, "");
    return item.svg.replaceAll(`logo-${item.id}-`, `logo-${safeScope}-${item.id}-`);
  }

  function getProjectStackItems(projeto) {
    const seen = new Set();
    const matched = [];
    (projeto.tecnologias || []).forEach((raw) => {
      const key = String(raw || "").trim().toLowerCase();
      const id = techAliasToId[key];
      if (!id || seen.has(id) || !techById[id]) return;
      seen.add(id);
      matched.push(techById[id]);
    });
    return matched;
  }

  let currentList = [];
  let currentFilter = "todos";
  let activeIndex = 0;
  let scrollRaf = null;
  let refreshMilestoneLabels = null;

  function getLang() {
    return window.PortfolioI18n ? window.PortfolioI18n.getLang() : "pt";
  }

  function tr(key, fallback) {
    return window.PortfolioI18n ? window.PortfolioI18n.t(key) : fallback;
  }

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
      const ofWord = tr("proj.of", "de");
      counterEl.textContent = total > 0 ? `${activeIndex + 1} ${ofWord} ${total}` : `0 ${ofWord} 0`;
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

    currentFilter = filtro || "todos";
    const isEn = getLang() === "en";

    currentList = currentFilter === "todos"
      ? projetos
      : projetos.filter((p) => categoryById[p.id] === currentFilter);

    activeIndex = 0;
    track.innerHTML = "";

    const detailsLabel = tr("proj.detailsBtn", "Ver detalhes técnicos");
    const techAria = tr("proj.techAria", "Tecnologias utilizadas");
    const openPrefix = tr("proj.openDetailsPrefix", "Abrir detalhes técnicos de ");
    const goToLabel = tr("proj.goToSlide", "Ir para projeto");

    currentList.forEach((projeto) => {
      const slide = document.createElement("article");
      slide.className = "project-slide";

      const nome = (isEn && projeto.nomeEn) ? projeto.nomeEn : projeto.nome;
      const descricao = (isEn && projeto.descricaoEn) ? projeto.descricaoEn : projeto.descricao;
      const stackText = projeto.tecnologias.slice(0, 5).join(" · ");
      const matchedStack = getProjectStackItems(projeto);
      const stackHtml = matchedStack.length > 0
        ? `<ul class="project-stack-list" aria-label="${techAria}">
            ${matchedStack
              .map(
                (item) => `
              <li class="project-tech">
                <span class="project-tech-icon">${getTechLogoSvg(item, projeto.id)}</span>
                <span>${item.name}</span>
              </li>`
              )
              .join("")}
          </ul>`
        : `<p class="project-stack">${stackText}</p>`;

      slide.innerHTML = `
        <div
          class="project-diagram"
          role="button"
          tabindex="0"
          aria-label="${openPrefix}${nome}"
        >
          ${getProjectDiagram(projeto.id)}
        </div>

        <div class="project-body">
          <div class="project-copy">
            <h3 class="project-title">${nome}</h3>
            <p class="project-desc">${descricao}</p>
            ${stackHtml}
          </div>

          <div class="project-footer">
            <button type="button" class="text-link">
              ${detailsLabel}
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
        const nome = (isEn && projeto.nomeEn) ? projeto.nomeEn : projeto.nome;
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", `${goToLabel} ${idx + 1}: ${nome}`);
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

  // Expertise interactive ledger tabs + keyboard navigation
  const expertiseList = Array.from(expertiseTabs);

  function activateExpertiseTab(tab) {
    const targetId = tab.getAttribute("aria-controls");
    expertiseList.forEach((t) => {
      t.setAttribute("aria-selected", "false");
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = true;
    });
    tab.setAttribute("aria-selected", "true");
    const activePanel = document.getElementById(targetId);
    if (activePanel) activePanel.hidden = false;
  }

  expertiseList.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateExpertiseTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (
        event.key !== "ArrowDown" &&
        event.key !== "ArrowRight" &&
        event.key !== "ArrowUp" &&
        event.key !== "ArrowLeft" &&
        event.key !== "Home" &&
        event.key !== "End"
      ) {
        return;
      }
      event.preventDefault();
      let nextIdx = idx;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIdx = (idx + 1) % expertiseList.length;
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIdx = (idx - 1 + expertiseList.length) % expertiseList.length;
      if (event.key === "Home") nextIdx = 0;
      if (event.key === "End") nextIdx = expertiseList.length - 1;
      const nextTab = expertiseList[nextIdx];
      if (nextTab) {
        nextTab.focus();
        activateExpertiseTab(nextTab);
      }
    });
  });

  function renderExpertiseStacks() {
    document.querySelectorAll("[data-expertise-stack]").forEach((listEl) => {
      const panel = listEl.closest(".expertise-panel");
      const scopeId = panel ? `exp-${panel.id}` : "exp";
      const ids = (listEl.getAttribute("data-expertise-stack") || "")
        .split(",")
        .map((s) => s.trim())
        .filter((id) => id && techById[id]);

      listEl.innerHTML = ids
        .map((id) => {
          const item = techById[id];
          return `
            <li class="project-tech">
              <span class="project-tech-icon">${getTechLogoSvg(item, scopeId)}</span>
              <span>${item.name}</span>
            </li>`;
        })
        .join("");
    });
  }

  // Real-time eye tracking + subtle 3D parallax + natural blink for hero avatar
  const heroEl = document.getElementById("inicio");
  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (heroEl && finePointerQuery.matches && !reducedMotionQuery.matches) {
    const avatarWrap = heroEl.querySelector(".hero-avatar-wrap");
    const avatarGlow = heroEl.querySelector(".hero-avatar-glow");
    const heroTitle = heroEl.querySelector(".hero-title");
    const heroRole = heroEl.querySelector(".hero-role");
    const eyesSvg = heroEl.querySelector(".hero-avatar-eyes");
    const leftIris = heroEl.querySelector('.hero-eye-iris[data-eye="left"]');
    const rightIris = heroEl.querySelector('.hero-eye-iris[data-eye="right"]');

    if (eyesSvg && leftIris && rightIris) {
      document.documentElement.classList.add("js-eye-track");
    }

    // ViewBox coordinates matching index.html <svg viewBox="0 0 900 1480">
    const VB_W = 900;
    const VB_H = 1480;
    const EYE_L = { cx: 370, cy: 338, maxX: 13.5, maxY: 9 };
    const EYE_R = { cx: 530, cy: 336, maxX: 13.5, maxY: 9 };

    let headTargetX = 0;
    let headTargetY = 0;
    let headX = 0;
    let headY = 0;

    let eyeLTargetX = 0;
    let eyeLTargetY = 0;
    let eyeLX = 0;
    let eyeLY = 0;

    let eyeRTargetX = 0;
    let eyeRTargetY = 0;
    let eyeRX = 0;
    let eyeRY = 0;

    let motionRaf = null;

    function computeEyeTarget(eye, rect, clientX, clientY) {
      const screenCx = rect.left + (eye.cx / VB_W) * rect.width;
      const screenCy = rect.top + (eye.cy / VB_H) * rect.height;
      const dx = clientX - screenCx;
      const dy = clientY - screenCy;
      const dist = Math.hypot(dx, dy) || 1;
      // Smooth ramp near the eye so small cursor moves stay organic
      const strength = Math.min(1, dist / 240);
      const nx = (dx / dist) * strength;
      const ny = (dy / dist) * strength;
      return {
        x: nx * eye.maxX,
        y: ny * eye.maxY
      };
    }

    function animateHeroMotion() {
      // Eyes lead faster (0.22) than head/body tilt (0.09)
      headX += (headTargetX - headX) * 0.09;
      headY += (headTargetY - headY) * 0.09;

      eyeLX += (eyeLTargetX - eyeLX) * 0.22;
      eyeLY += (eyeLTargetY - eyeLY) * 0.22;
      eyeRX += (eyeRTargetX - eyeRX) * 0.22;
      eyeRY += (eyeRTargetY - eyeRY) * 0.22;

      if (leftIris) {
        leftIris.setAttribute("transform", `translate(${eyeLX.toFixed(2)} ${eyeLY.toFixed(2)})`);
      }
      if (rightIris) {
        rightIris.setAttribute("transform", `translate(${eyeRX.toFixed(2)} ${eyeRY.toFixed(2)})`);
      }
      if (avatarWrap) {
        avatarWrap.style.transform = `translate3d(${(headX * 10).toFixed(2)}px, ${(headY * 6).toFixed(2)}px, 0) rotateY(${(headX * 7).toFixed(2)}deg) rotateX(${(-headY * 4.5).toFixed(2)}deg)`;
      }
      if (avatarGlow) {
        avatarGlow.style.transform = `translate3d(${(-headX * 18).toFixed(2)}px, ${(-headY * 12).toFixed(2)}px, 0)`;
      }
      if (heroTitle) {
        heroTitle.style.transform = `translate3d(${(-headX * 5).toFixed(2)}px, ${(-headY * 3).toFixed(2)}px, 0)`;
      }
      if (heroRole) {
        heroRole.style.transform = `translate3d(${(-headX * 5).toFixed(2)}px, ${(-headY * 3).toFixed(2)}px, 0)`;
      }

      const settled =
        Math.abs(headTargetX - headX) < 0.002 &&
        Math.abs(headTargetY - headY) < 0.002 &&
        Math.abs(eyeLTargetX - eyeLX) < 0.02 &&
        Math.abs(eyeLTargetY - eyeLY) < 0.02 &&
        Math.abs(eyeRTargetX - eyeRX) < 0.02 &&
        Math.abs(eyeRTargetY - eyeRY) < 0.02;

      if (!settled) {
        motionRaf = window.requestAnimationFrame(animateHeroMotion);
      } else {
        motionRaf = null;
      }
    }

    function startHeroMotion() {
      if (!motionRaf) {
        motionRaf = window.requestAnimationFrame(animateHeroMotion);
      }
    }

    window.addEventListener(
      "pointermove",
      (event) => {
        // Track gaze across the entire window while avatar is near viewport
        const heroRect = heroEl.getBoundingClientRect();
        if (heroRect.bottom < -80) return;

        const nx = ((event.clientX - heroRect.left) / Math.max(1, heroRect.width) - 0.5) * 2;
        const ny = ((event.clientY - heroRect.top) / Math.max(1, heroRect.height) - 0.5) * 2;
        headTargetX = Math.max(-1, Math.min(1, nx));
        headTargetY = Math.max(-1, Math.min(1, ny));

        if (eyesSvg) {
          const eyesRect = eyesSvg.getBoundingClientRect();
          if (eyesRect.width > 0 && eyesRect.height > 0) {
            const leftT = computeEyeTarget(EYE_L, eyesRect, event.clientX, event.clientY);
            const rightT = computeEyeTarget(EYE_R, eyesRect, event.clientX, event.clientY);
            eyeLTargetX = leftT.x;
            eyeLTargetY = leftT.y;
            eyeRTargetX = rightT.x;
            eyeRTargetY = rightT.y;
          }
        }

        startHeroMotion();
      },
      { passive: true }
    );

    function resetHeroGaze() {
      headTargetX = 0;
      headTargetY = 0;
      eyeLTargetX = 0;
      eyeLTargetY = 0;
      eyeRTargetX = 0;
      eyeRTargetY = 0;
      startHeroMotion();
    }

    document.addEventListener("pointerleave", resetHeroGaze);
    window.addEventListener("blur", resetHeroGaze);

    // Periodic natural blink (paused when tab is hidden)
    let blinkTimer = null;
    function scheduleBlink() {
      const delay = 4200 + Math.random() * 2600;
      blinkTimer = window.setTimeout(() => {
        if (!document.hidden && avatarWrap && eyesSvg) {
          avatarWrap.classList.add("is-blinking");
          window.setTimeout(() => {
            avatarWrap.classList.remove("is-blinking");
          }, 140);
        }
        scheduleBlink();
      }, delay);
    }

    scheduleBlink();
  }

  // Hero role typewriter (letter-by-letter delete & retype, synced with PT/EN)
  const rolesByLang = {
    pt: [
      ["Engenheiro", "de Software"],
      ["Engenheiro", "de Dados"],
      ["Especialista", "em IA"],
      ["Arquiteto", "Full Stack"]
    ],
    en: [
      ["Software", "Engineer"],
      ["Data", "Engineer"],
      ["AI", "Specialist"],
      ["Full Stack", "Architect"]
    ]
  };

  let typewriterStarted = false;
  let typewriterTimer = null;
  let activeRoles = rolesByLang[getLang()] || rolesByLang.pt;
  let roleIdx = 0;
  let twPhase = "pause"; // pause -> delBottom -> delTop -> gap -> typeTop -> typeBottom
  let topText = activeRoles[0][0];
  let bottomText = activeRoles[0][1];

  const roleEl = document.getElementById("heroRole");
  const roleTop = document.getElementById("heroRoleTop");
  const roleBottom = document.getElementById("heroRoleBottom");

  function setCaret(line) {
    if (roleTop) roleTop.classList.toggle("is-typing", line === "top");
    if (roleBottom) roleBottom.classList.toggle("is-typing", line === "bottom");
  }

  function applyStaticHeroRole(lang) {
    activeRoles = rolesByLang[lang] || rolesByLang.pt;
    roleIdx = 0;
    twPhase = "pause";
    topText = activeRoles[0][0];
    bottomText = activeRoles[0][1];
    if (roleTop) roleTop.textContent = topText;
    if (roleBottom) roleBottom.textContent = bottomText;
    if (roleEl) roleEl.setAttribute("aria-label", `${topText} ${bottomText}`);
  }

  function tickTypewriter() {
    if (document.hidden) {
      typewriterTimer = window.setTimeout(tickTypewriter, 500);
      return;
    }

    let nextDelay = 62;

    if (twPhase === "pause") {
      twPhase = "delBottom";
      setCaret("bottom");
      nextDelay = 2000;
    } else if (twPhase === "delBottom") {
      if (bottomText.length > 0) {
        bottomText = bottomText.slice(0, -1);
        roleBottom.textContent = bottomText;
        nextDelay = 38;
      } else {
        twPhase = "delTop";
        setCaret("top");
        nextDelay = 60;
      }
    } else if (twPhase === "delTop") {
      if (topText.length > 0) {
        topText = topText.slice(0, -1);
        roleTop.textContent = topText;
        nextDelay = 38;
      } else {
        twPhase = "gap";
        roleIdx = (roleIdx + 1) % activeRoles.length;
        nextDelay = 260;
      }
    } else if (twPhase === "gap") {
      twPhase = "typeTop";
      setCaret("top");
      nextDelay = 62;
    } else if (twPhase === "typeTop") {
      const targetTop = activeRoles[roleIdx][0];
      if (topText.length < targetTop.length) {
        topText = targetTop.slice(0, topText.length + 1);
        roleTop.textContent = topText;
        nextDelay = 62;
      } else {
        twPhase = "typeBottom";
        setCaret("bottom");
        nextDelay = 85;
      }
    } else if (twPhase === "typeBottom") {
      const targetBottom = activeRoles[roleIdx][1];
      if (bottomText.length < targetBottom.length) {
        bottomText = targetBottom.slice(0, bottomText.length + 1);
        roleBottom.textContent = bottomText;
        nextDelay = 62;
      } else {
        roleEl.setAttribute("aria-label", `${activeRoles[roleIdx][0]} ${activeRoles[roleIdx][1]}`);
        twPhase = "pause";
        setCaret("bottom");
        nextDelay = 2000;
      }
    }

    typewriterTimer = window.setTimeout(tickTypewriter, nextDelay);
  }

  function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;
    applyStaticHeroRole(getLang());
    if (!(roleEl && roleTop && roleBottom && !reducedMotionQuery.matches)) return;
    setCaret("bottom");
    typewriterTimer = window.setTimeout(tickTypewriter, 2000);
  }

  function resetTypewriterForLang(lang) {
    if (typewriterTimer) {
      window.clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
    applyStaticHeroRole(lang);
    if (typewriterStarted && roleEl && roleTop && roleBottom && !reducedMotionQuery.matches) {
      setCaret("bottom");
      typewriterTimer = window.setTimeout(tickTypewriter, 2000);
    }
  }

  // Ensure initial static hero role matches persisted language even under reduced motion
  applyStaticHeroRole(getLang());

  // Particle-dissolve preloader: "WESLEN RIAN" shimmers, dissolves outside-in,
  // and converges into the hero 3D avatar head-and-shoulders silhouette
  function initPreloader(onReveal) {
    const preloader = document.getElementById("sitePreloader");
    const canvas = document.getElementById("preloaderCanvas");
    const html = document.documentElement;
    let revealed = false;
    let finished = false;
    let didRunPreloader = false;
    let rafId = null;
    let failsafeTimer = null;

    function triggerReveal() {
      if (revealed) return;
      revealed = true;
      html.classList.add("is-preloader-revealing");
      if (typeof onReveal === "function") onReveal();
    }

    function cleanupSkipListeners() {
      if (preloader) preloader.removeEventListener("click", handleSkip);
      window.removeEventListener("keydown", handleSkipKey);
    }

    function finishPreloader() {
      if (finished) return;
      finished = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (failsafeTimer) {
        window.clearTimeout(failsafeTimer);
        failsafeTimer = null;
      }
      cleanupSkipListeners();
      triggerReveal();
      if (didRunPreloader) {
        html.classList.add("is-preloader-done");
      }
      html.classList.remove("is-preloading", "is-preloader-revealing");
      if (preloader && preloader.parentNode) {
        preloader.parentNode.removeChild(preloader);
      }
    }

    function handleSkip() {
      if (finished) return;
      triggerReveal();
      window.setTimeout(finishPreloader, 360);
    }

    function handleSkipKey(event) {
      if (event.key === "Escape" || event.key === " " || event.key === "Enter") {
        event.preventDefault();
        handleSkip();
      }
    }

    if (
      !preloader ||
      !canvas ||
      !canvas.getContext ||
      !html.classList.contains("is-preloading") ||
      reducedMotionQuery.matches ||
      window.location.hash ||
      window.scrollY > 40
    ) {
      finishPreloader();
      return;
    }

    didRunPreloader = true;
    preloader.addEventListener("click", handleSkip);
    window.addEventListener("keydown", handleSkipKey);
    failsafeTimer = window.setTimeout(finishPreloader, 4800);

    function waitForAssets() {
      const waits = [];
      if (document.fonts && document.fonts.ready) {
        waits.push(document.fonts.ready.catch(() => {}));
      }
      const heroImg = document.querySelector(".hero-avatar");
      if (heroImg && typeof heroImg.decode === "function") {
        waits.push(heroImg.decode().catch(() => {}));
      }
      const maxWait = new Promise((resolve) => window.setTimeout(resolve, 380));
      return Promise.race([Promise.all(waits), maxWait]);
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
    }

    function easeInOutCubic(t) {
      const x = Math.max(0, Math.min(1, t));
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }

    waitForAssets()
      .then(() => {
        if (finished) return;
        const ctx = canvas.getContext("2d");
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Compute target avatar silhouette rect (real screen position of .hero-avatar-wrap)
        const avatarWrap = document.querySelector(".hero-avatar-wrap");
        const rawRect = avatarWrap ? avatarWrap.getBoundingClientRect() : null;
        const avatarRect =
          rawRect && rawRect.width > 40 && rawRect.height > 40
            ? {
                left: rawRect.left,
                top: rawRect.top,
                width: rawRect.width,
                height: rawRect.height
              }
            : {
                left: vw * 0.5 - Math.min(220, vw * 0.34),
                top: vh * 0.24,
                width: Math.min(440, vw * 0.68),
                height: Math.min(620, vh * 0.72)
              };

        // Render crisp "WESLEN RIAN" wordmark to an offscreen canvas for pixel sampling
        const off = document.createElement("canvas");
        off.width = vw;
        off.height = vh;
        const octx = off.getContext("2d");

        const isStacked = vw < 680;
        const fontSize = isStacked
          ? Math.max(44, Math.min(92, vw * 0.165))
          : Math.max(54, Math.min(132, vw * 0.088));
        const fontSpec = `800 ${Math.round(fontSize)}px "Bricolage Grotesque", system-ui, -apple-system, sans-serif`;

        octx.font = fontSpec;
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.fillStyle = "#FAFAFA";

        const textLines = isStacked
          ? [
              { text: "WESLEN", y: vh * 0.5 - fontSize * 0.48 },
              { text: "RIAN", y: vh * 0.5 + fontSize * 0.48 }
            ]
          : [{ text: "WESLEN RIAN", y: vh * 0.5 }];

        textLines.forEach((line) => {
          octx.fillText(line.text, vw * 0.5, line.y);
        });

        const imgData = octx.getImageData(0, 0, vw, vh).data;
        const stride = vw >= 1200 ? 6 : vw >= 700 ? 5 : 4;
        const candidates = [];

        for (let y = 0; y < vh; y += stride) {
          for (let x = 0; x < vw; x += stride) {
            if (imgData[(y * vw + x) * 4 + 3] > 140) {
              candidates.push({ x, y });
            }
          }
        }

        // Deterministic shuffle + cap to ~650–950 crisp particles for 60fps
        let seed = 9371;
        function rand() {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        }

        for (let i = candidates.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          const tmp = candidates[i];
          candidates[i] = candidates[j];
          candidates[j] = tmp;
        }

        const targetCount = Math.max(
          260,
          Math.min(candidates.length, vw >= 1024 ? 900 : 620)
        );
        const sampled = candidates.slice(0, targetCount);

        const headCx = avatarRect.left + avatarRect.width * 0.5;
        const headCy = avatarRect.top + avatarRect.height * 0.25;
        const headRx = avatarRect.width * 0.21;
        const headRy = avatarRect.height * 0.145;

        const bodyCx = avatarRect.left + avatarRect.width * 0.5;
        const bodyCy = avatarRect.top + avatarRect.height * 0.64;
        const bodyRx = avatarRect.width * 0.36;
        const bodyRy = avatarRect.height * 0.24;

        let maxDistX = 1;
        sampled.forEach((pt) => {
          const d = Math.abs(pt.x - vw * 0.5);
          if (d > maxDistX) maxDistX = d;
        });

        const particles = sampled.map((pt, idx) => {
          const isHead = idx / Math.max(1, sampled.length) < 0.38;
          let tx;
          let ty;

          if (isHead) {
            const angle = rand() * Math.PI * 2;
            const r = Math.sqrt(rand());
            tx = headCx + Math.cos(angle) * headRx * r;
            ty = headCy + Math.sin(angle) * headRy * r;
          } else {
            // Hoodie shoulders / torso bell profile
            const u = rand() * 2 - 1;
            const v = rand();
            const widthFactor = 0.56 + 0.44 * Math.sin(Math.min(1, v * 1.15) * Math.PI * 0.65);
            tx = bodyCx + u * bodyRx * widthFactor;
            ty = bodyCy - bodyRy * 0.72 + v * bodyRy * 1.65;
          }

          // Outside-in dissolve: outer letters (W, N) detach first and pull inward toward center
          const normDist = Math.abs(pt.x - vw * 0.5) / maxDistX;
          const delay = (1 - normDist) * 290 + rand() * 90;
          const duration = 760 + rand() * 220;

          const midX = (pt.x + tx) * 0.5;
          const midY = (pt.y + ty) * 0.5;
          const perpX = -(ty - pt.y);
          const perpY = tx - pt.x;
          const perpLen = Math.hypot(perpX, perpY) || 1;
          const swirlSign = pt.x < vw * 0.5 ? -1 : 1;
          const swirlMag = (28 + rand() * 68) * swirlSign;
          const cx = midX + (perpX / perpLen) * swirlMag;
          const cy = midY + (perpY / perpLen) * swirlMag - 18;

          const isEmerald = rand() < 0.24;
          return {
            sx: pt.x,
            sy: pt.y,
            tx,
            ty,
            cx,
            cy,
            delay,
            duration,
            size: isEmerald ? 2.1 + rand() * 1.3 : 1.5 + rand() * 1.1,
            isEmerald,
            alpha: 0.78 + rand() * 0.22,
            driftX: (rand() - 0.5) * 42,
            driftY: (rand() - 0.5) * 34
          };
        });

        const T_BEAT1_END = 760;
        const T_BEAT2_END = 1960;
        const T_TOTAL = 2860;
        const startTime = performance.now();

        function renderPreloaderFrame(now) {
          if (finished) return;
          const elapsed = now - startTime;

          ctx.fillStyle = "#0E0E10";
          ctx.fillRect(0, 0, vw, vh);

          // Beat 1 & 2 center ambient glow transitioning into avatar studio glow
          const glowMix = easeInOutCubic((elapsed - T_BEAT1_END) / 1050);
          const gX = vw * 0.5 + (headCx - vw * 0.5) * glowMix;
          const gY = vh * 0.5 + ((headCy + bodyCy) * 0.5 - vh * 0.5) * glowMix;
          const gRadius = Math.max(vw, vh) * (0.28 + glowMix * 0.14);
          const gAlpha = 0.08 + glowMix * 0.17;
          const glow = ctx.createRadialGradient(gX, gY, 0, gX, gY, gRadius);
          glow.addColorStop(0, `rgba(52, 211, 153, ${gAlpha.toFixed(3)})`);
          glow.addColorStop(0.45, `rgba(4, 120, 87, ${(gAlpha * 0.42).toFixed(3)})`);
          glow.addColorStop(1, "rgba(14, 14, 16, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, vw, vh);

          // Beat 1: Crisp "WESLEN RIAN" with diagonal emerald shimmer band
          if (elapsed < T_BEAT1_END + 280) {
            const fadeIn = easeOutCubic(elapsed / 280);
            const fadeOut =
              elapsed > T_BEAT1_END ? 1 - easeOutCubic((elapsed - T_BEAT1_END) / 260) : 1;
            const textAlpha = Math.max(0, fadeIn * fadeOut);

            if (textAlpha > 0.01) {
              ctx.save();
              ctx.globalAlpha = textAlpha;
              ctx.font = fontSpec;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";

              // Subtle emerald diagonal shimmer sweeping across the wordmark
              const shimmerP = (elapsed - 200) / 520;
              if (shimmerP >= 0 && shimmerP <= 1) {
                const bandX = vw * 0.12 + shimmerP * vw * 0.76;
                const grad = ctx.createLinearGradient(bandX - 110, vh * 0.35, bandX + 110, vh * 0.65);
                grad.addColorStop(0, "#FAFAFA");
                grad.addColorStop(0.48, "#34D399");
                grad.addColorStop(0.62, "#A7F3D0");
                grad.addColorStop(1, "#FAFAFA");
                ctx.fillStyle = grad;
              } else {
                ctx.fillStyle = "#FAFAFA";
              }

              textLines.forEach((line) => {
                ctx.fillText(line.text, vw * 0.5, line.y);
              });
              ctx.restore();
            }
          }

          // Beat 2 & 3: Particles detach outside-in, swirl into avatar silhouette, and dissipate cleanly
          if (elapsed >= T_BEAT1_END - 20) {
            const dissolveElapsed = Math.max(0, elapsed - T_BEAT1_END);
            const beat3P =
              elapsed >= T_BEAT2_END
                ? easeOutCubic((elapsed - T_BEAT2_END) / (T_TOTAL - T_BEAT2_END))
                : 0;

            for (let i = 0; i < particles.length; i++) {
              const p = particles[i];
              const localT = (dissolveElapsed - p.delay) / p.duration;
              if (localT <= 0) continue;

              const u = easeInOutCubic(Math.min(1, localT));
              const inv = 1 - u;
              let px = inv * inv * p.sx + 2 * inv * u * p.cx + u * u * p.tx;
              let py = inv * inv * p.sy + 2 * inv * u * p.cy + u * u * p.ty;

              if (beat3P > 0) {
                px += p.driftX * beat3P;
                py += p.driftY * beat3P;
              }

              const fadeInP = Math.min(1, localT * 4.2);
              const alpha = fadeInP * p.alpha * (1 - beat3P);
              if (alpha <= 0.015) continue;

              if (p.isEmerald) {
                ctx.fillStyle = `rgba(52, 211, 153, ${(alpha * 0.28).toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(px, py, p.size * 2.4, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = `rgba(52, 211, 153, ${alpha.toFixed(3)})`;
              } else {
                ctx.fillStyle = `rgba(250, 250, 250, ${alpha.toFixed(3)})`;
              }

              ctx.beginPath();
              ctx.arc(px, py, p.size, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          if (elapsed >= T_BEAT2_END && !revealed) {
            triggerReveal();
          }

          if (elapsed >= T_TOTAL) {
            finishPreloader();
            return;
          }

          rafId = window.requestAnimationFrame(renderPreloaderFrame);
        }

        rafId = window.requestAnimationFrame(renderPreloaderFrame);
      })
      .catch(() => {
        finishPreloader();
      });
  }

  initPreloader(startTypewriter);

  // Discrete step-per-scroll controller for milestones (#milestonesScrolly)
  // Every single wheel / swipe / arrow gesture advances one complete milestone (zero half-scroll)
  const scrollyEl = document.getElementById("milestonesScrolly");
  if (scrollyEl && !reducedMotionQuery.matches) {
    const scrollyItems = Array.from(scrollyEl.querySelectorAll(".milestone-item"));
    const scrollyTabs = Array.from(scrollyEl.querySelectorAll(".milestone-step"));
    const scrollyCounter = document.getElementById("milestonesCounter");
    const scrollyYear = document.getElementById("milestonesActiveYear");
    const scrollyFill = document.getElementById("milestonesProgressFill");
    const totalSteps = scrollyItems.length;

    let activeMilestone = -1;
    let isAnimatingScroll = false;
    let wheelLockUntil = 0;
    let tweenRaf = null;
    let idleSnapTimer = null;

    let touchStartY = 0;
    let touchStartX = 0;
    let touchConsumed = false;

    function isScrollyEnabled() {
      return window.innerHeight >= 620 && !reducedMotionQuery.matches && totalSteps > 1;
    }

    function clamp01(value) {
      return Math.max(0, Math.min(1, value));
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - clamp01(t), 3);
    }

    function easeInOutCubic(t) {
      const x = clamp01(t);
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }

    function getMetrics() {
      const top = scrollyEl.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, scrollyEl.offsetHeight - window.innerHeight);
      return { top, scrollable, bottom: top + scrollable };
    }

    function getStepScrollY(step) {
      const { top, scrollable } = getMetrics();
      return top + (step / Math.max(1, totalSteps - 1)) * scrollable;
    }

    function updateMilestoneHeaderLabels(idx) {
      const clamped = Math.max(0, Math.min(totalSteps - 1, idx));
      if (scrollyCounter) {
        scrollyCounter.textContent = `${clamped + 1} ${tr("ms.of", "de")} ${totalSteps}`;
      }
      const item = scrollyItems[clamped];
      if (scrollyYear && item) {
        const isEn = getLang() === "en";
        scrollyYear.textContent = (isEn ? item.dataset.yearEn : item.dataset.yearPt) || item.dataset.year || "";
      }
    }

    refreshMilestoneLabels = () => {
      updateMilestoneHeaderLabels(activeMilestone < 0 ? 0 : activeMilestone);
    };

    function setActiveMilestone(idx) {
      const clamped = Math.max(0, Math.min(totalSteps - 1, idx));
      if (clamped === activeMilestone) return;
      activeMilestone = clamped;

      updateMilestoneHeaderLabels(clamped);
      if (scrollyFill) {
        const fill = clamped / Math.max(1, totalSteps - 1);
        scrollyFill.style.transform = `scaleX(${fill.toFixed(4)})`;
      }

      scrollyTabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", i === clamped ? "true" : "false");
        tab.classList.toggle("is-passed", i < clamped);
      });

      scrollyItems.forEach((item, i) => {
        const isActive = i === clamped;
        item.classList.toggle("is-active", isActive);
        item.classList.toggle("is-past", i < clamped);
        item.classList.toggle("is-upcoming", i > clamped);
        // Alternate entry side: odd indices from left (-1), even indices from right (1)
        item.style.setProperty("--dir", i % 2 === 1 ? "1" : "-1");
      });
    }

    function cancelIdleSnap() {
      if (idleSnapTimer) {
        window.clearTimeout(idleSnapTimer);
        idleSnapTimer = null;
      }
    }

    function stepTo(targetIdx) {
      if (!isScrollyEnabled()) return;
      const clamped = Math.max(0, Math.min(totalSteps - 1, targetIdx));
      cancelIdleSnap();
      setActiveMilestone(clamped);

      if (tweenRaf) {
        window.cancelAnimationFrame(tweenRaf);
        tweenRaf = null;
      }

      const startY = window.scrollY;
      const targetY = getStepScrollY(clamped);
      const dist = targetY - startY;
      const duration = 780;
      const startTime = performance.now();

      isAnimatingScroll = true;
      wheelLockUntil = startTime + 880;

      if (Math.abs(dist) < 2) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        isAnimatingScroll = false;
        return;
      }

      function animateScrollStep(now) {
        const t = clamp01((now - startTime) / duration);
        const eased = easeInOutCubic(t);
        window.scrollTo({ top: startY + dist * eased, behavior: "instant" });
        if (t < 1) {
          tweenRaf = window.requestAnimationFrame(animateScrollStep);
        } else {
          window.scrollTo({ top: targetY, behavior: "instant" });
          tweenRaf = null;
          isAnimatingScroll = false;
        }
      }

      tweenRaf = window.requestAnimationFrame(animateScrollStep);
    }

    function syncFromScroll() {
      if (!isScrollyEnabled()) {
        document.documentElement.classList.remove("js-scrolly");
        return;
      }
      document.documentElement.classList.add("js-scrolly");
      if (isAnimatingScroll) return;

      const { top, scrollable, bottom } = getMetrics();
      const scrollY = window.scrollY;
      const progress = clamp01((scrollY - top) / scrollable);
      const nearestIdx = Math.round(progress * (totalSteps - 1));
      setActiveMilestone(nearestIdx);

      // Gently settle if a user drags the native scrollbar halfway inside the section
      cancelIdleSnap();
      if (scrollY > top + 28 && scrollY < bottom - 28) {
        const targetY = getStepScrollY(nearestIdx);
        if (Math.abs(scrollY - targetY) > 24) {
          idleSnapTimer = window.setTimeout(() => {
            if (!isAnimatingScroll && isScrollyEnabled()) {
              stepTo(nearestIdx);
            }
          }, 220);
        }
      }
    }

    function isModalOrPreloaderOpen() {
      return (
        document.documentElement.classList.contains("is-preloading") ||
        Boolean(document.querySelector(".modal-backdrop.is-open, .modal-backdrop.flex"))
      );
    }

    function onWheel(event) {
      if (!isScrollyEnabled() || isModalOrPreloaderOpen()) return;
      if (Math.abs(event.deltaY) < 6) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const { top, bottom } = getMetrics();
      const scrollY = window.scrollY;
      if (scrollY < top - 24 || scrollY > bottom + 24) return;

      const dir = event.deltaY > 0 ? 1 : -1;
      // Allow native scroll to exit cleanly past step 0 (up) or last step (down)
      if ((dir < 0 && activeMilestone === 0) || (dir > 0 && activeMilestone === totalSteps - 1)) {
        cancelIdleSnap();
        return;
      }

      event.preventDefault();
      cancelIdleSnap();
      if (performance.now() < wheelLockUntil) return;
      stepTo(activeMilestone + dir);
    }

    function onTouchStart(event) {
      if (!isScrollyEnabled() || isModalOrPreloaderOpen() || !event.touches || !event.touches[0]) return;
      touchStartY = event.touches[0].clientY;
      touchStartX = event.touches[0].clientX;
      touchConsumed = false;
    }

    function onTouchMove(event) {
      if (!isScrollyEnabled() || isModalOrPreloaderOpen() || !event.touches || !event.touches[0]) return;
      const { top, bottom } = getMetrics();
      const scrollY = window.scrollY;
      if (scrollY < top - 24 || scrollY > bottom + 24) return;

      const dy = touchStartY - event.touches[0].clientY;
      const dx = touchStartX - event.touches[0].clientX;
      if (Math.abs(dy) <= 12 || Math.abs(dy) <= Math.abs(dx)) return;

      const dir = dy > 0 ? 1 : -1;
      if ((dir < 0 && activeMilestone === 0) || (dir > 0 && activeMilestone === totalSteps - 1)) {
        cancelIdleSnap();
        return;
      }

      event.preventDefault();
      cancelIdleSnap();
      if (!touchConsumed && Math.abs(dy) >= 34 && performance.now() >= wheelLockUntil) {
        touchConsumed = true;
        stepTo(activeMilestone + dir);
      }
    }

    function onTouchEnd() {
      touchConsumed = false;
    }

    function onKeyDown(event) {
      if (!isScrollyEnabled() || isModalOrPreloaderOpen()) return;
      const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      const { top, bottom } = getMetrics();
      const scrollY = window.scrollY;
      if (scrollY < top - 24 || scrollY > bottom + 24) return;

      if ((event.key === "ArrowDown" || event.key === "PageDown") && activeMilestone < totalSteps - 1) {
        event.preventDefault();
        stepTo(activeMilestone + 1);
      } else if ((event.key === "ArrowUp" || event.key === "PageUp") && activeMilestone > 0) {
        event.preventDefault();
        stepTo(activeMilestone - 1);
      }
    }

    scrollyTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const step = Number(tab.dataset.step || 0);
        if (!isScrollyEnabled()) return;
        stepTo(step);
      });
    });

    syncFromScroll();
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
  }

  // Smooth mouse-reactive background spotlight for the "Sobre mim" reading stage
  const aboutStage = document.getElementById("aboutStage");
  if (aboutStage && finePointerQuery.matches && !reducedMotionQuery.matches) {
    let aboutTargetX = 0;
    let aboutTargetY = 0;
    let aboutX = 0;
    let aboutY = 0;
    let aboutRaf = null;
    let aboutInitialized = false;

    function animateAboutSpotlight() {
      aboutX += (aboutTargetX - aboutX) * 0.16;
      aboutY += (aboutTargetY - aboutY) * 0.16;
      aboutStage.style.setProperty("--mx", `${aboutX.toFixed(1)}px`);
      aboutStage.style.setProperty("--my", `${aboutY.toFixed(1)}px`);

      if (Math.abs(aboutTargetX - aboutX) > 0.3 || Math.abs(aboutTargetY - aboutY) > 0.3) {
        aboutRaf = window.requestAnimationFrame(animateAboutSpotlight);
      } else {
        aboutRaf = null;
      }
    }

    function startAboutSpotlight() {
      if (!aboutRaf) {
        aboutRaf = window.requestAnimationFrame(animateAboutSpotlight);
      }
    }

    aboutStage.addEventListener("pointerenter", (event) => {
      const rect = aboutStage.getBoundingClientRect();
      aboutTargetX = event.clientX - rect.left;
      aboutTargetY = event.clientY - rect.top;
      if (!aboutInitialized) {
        aboutX = aboutTargetX;
        aboutY = aboutTargetY;
        aboutInitialized = true;
      }
      aboutStage.classList.add("is-hovering");
      startAboutSpotlight();
    });

    aboutStage.addEventListener(
      "pointermove",
      (event) => {
        const rect = aboutStage.getBoundingClientRect();
        aboutTargetX = event.clientX - rect.left;
        aboutTargetY = event.clientY - rect.top;
        startAboutSpotlight();
      },
      { passive: true }
    );

    aboutStage.addEventListener("pointerleave", () => {
      aboutStage.classList.remove("is-hovering");
    });
  }

  // Interactive 60fps Neural & Data Network Canvas for "Sobre mim"
  const aboutCanvas = document.getElementById("aboutCanvas");
  if (aboutCanvas && aboutCanvas.getContext) {
    const ctx = aboutCanvas.getContext("2d");
    const modeParagraphs = document.querySelectorAll(".about-prose p[data-about-mode]");
    const NODE_COUNT = 38;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let currentMode = "drift";
    let isCanvasVisible = true;
    let rafId = null;
    let t = 0;

    const pointer = { x: 0, y: 0, active: false };

    // Deterministic pseudo-random seed for balanced aesthetic layout
    let seed = 4219;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const bx = 0.08 + rand() * 0.84;
      const by = 0.12 + rand() * 0.76;
      return {
        i,
        x: bx,
        y: by,
        baseX: bx,
        baseY: by,
        targetX: bx,
        targetY: by,
        phase: rand() * Math.PI * 2,
        speed: 0.45 + rand() * 0.55,
        radius: i % 5 === 0 ? 4.4 : 2.3 + rand() * 1.4,
        hub: i % 5 === 0,
        layer: 0
      };
    });

    // Traveling emerald data pulses along connected edges
    const pulses = Array.from({ length: 14 }, (_, i) => ({
      from: (i * 3) % NODE_COUNT,
      to: (i * 7 + 5) % NODE_COUNT,
      p: rand(),
      speed: 0.006 + rand() * 0.008
    }));

    function buildModeTargets(mode) {
      if (mode === "neural") {
        // Clean 4-layer neural network topology (input -> hidden -> hidden -> output)
        const layers = [7, 12, 12, 7];
        const xs = [0.14, 0.38, 0.62, 0.86];
        let k = 0;
        layers.forEach((count, lIdx) => {
          for (let j = 0; j < count && k < NODE_COUNT; j++, k++) {
            nodes[k].targetX = xs[lIdx];
            nodes[k].targetY = 0.15 + (j / Math.max(1, count - 1)) * 0.70;
            nodes[k].layer = lIdx;
          }
        });
      } else if (mode === "pipeline") {
        // 3 horizontal parallel data-pipeline streams with clean flow spacing
        const rows = [0.26, 0.50, 0.74];
        for (let k = 0; k < NODE_COUNT; k++) {
          const rowIdx = k % 3;
          const colIdx = Math.floor(k / 3);
          const colsInRow = Math.ceil((NODE_COUNT - rowIdx) / 3);
          nodes[k].targetX = 0.10 + (colIdx / Math.max(1, colsInRow - 1)) * 0.80;
          nodes[k].targetY = rows[rowIdx] + (rowIdx === 1 ? 0 : Math.sin(colIdx * 0.7) * 0.025);
          nodes[k].layer = rowIdx;
        }
      } else if (mode === "constellation") {
        // Concentric orbital constellation around a central emerald hub
        nodes[0].targetX = 0.5;
        nodes[0].targetY = 0.5;
        const rings = [
          { count: 8, rx: 0.15, ry: 0.20, offset: 0 },
          { count: 13, rx: 0.28, ry: 0.35, offset: 0.22 },
          { count: NODE_COUNT - 22, rx: 0.40, ry: 0.44, offset: 0.48 }
        ];
        let k = 1;
        rings.forEach((ring, rIdx) => {
          for (let j = 0; j < ring.count && k < NODE_COUNT; j++, k++) {
            const angle = (j / ring.count) * Math.PI * 2 + ring.offset;
            nodes[k].targetX = 0.5 + Math.cos(angle) * ring.rx;
            nodes[k].targetY = 0.5 + Math.sin(angle) * ring.ry;
            nodes[k].layer = rIdx + 1;
          }
        });
      } else {
        for (let k = 0; k < NODE_COUNT; k++) {
          nodes[k].targetX = nodes[k].baseX;
          nodes[k].targetY = nodes[k].baseY;
          nodes[k].layer = 0;
        }
      }
    }

    function setMode(mode) {
      currentMode = mode;
      buildModeTargets(mode);
    }

    function resizeCanvas() {
      const rect = aboutCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      aboutCanvas.width = Math.round(width * dpr);
      aboutCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotionQuery.matches) drawFrame(true);
    }

    function getNodePx(n) {
      return { x: n.x * width, y: n.y * height };
    }

    function drawFrame(isStatic) {
      if (!width || !height) return;
      if (!isStatic) t += 0.016;

      // Obsidian studio canvas backdrop
      ctx.fillStyle = "#141417";
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural dot grid
      ctx.fillStyle = "rgba(250, 250, 250, 0.055)";
      const gap = 24;
      for (let gx = 12; gx < width; gx += gap) {
        for (let gy = 12; gy < height; gy += gap) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      // Soft ambient emerald core glow (tracks cursor softly when active)
      const glowX = pointer.active ? pointer.x : width * 0.5;
      const glowY = pointer.active ? pointer.y : height * 0.5;
      const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.max(width, height) * 0.55);
      glow.addColorStop(0, "rgba(52, 211, 153, 0.16)");
      glow.addColorStop(0.48, "rgba(4, 120, 87, 0.07)");
      glow.addColorStop(1, "rgba(20, 20, 23, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Update node positions smoothly toward current formation target
      const lerp = isStatic ? 1 : 0.055;
      const driftAmp = currentMode === "drift" ? 0.018 : 0.004;
      const pts = nodes.map((n) => {
        const dx = Math.sin(t * n.speed + n.phase) * driftAmp;
        const dy = Math.cos(t * n.speed * 0.85 + n.phase) * driftAmp;
        n.x += (n.targetX + dx - n.x) * lerp;
        n.y += (n.targetY + dy - n.y) * lerp;
        let px = n.x * width;
        let py = n.y * height;

        // Gentle magnetic pull toward cursor
        if (pointer.active && !isStatic) {
          const cdx = pointer.x - px;
          const cdy = pointer.y - py;
          const cdist = Math.hypot(cdx, cdy);
          if (cdist > 1 && cdist < 140) {
            const pull = (1 - cdist / 140) * 14;
            px += (cdx / cdist) * pull;
            py += (cdy / cdist) * pull;
          }
        }
        return { x: px, y: py, n };
      });

      // Draw connecting edges
      const maxEdgeDist = currentMode === "neural" ? width * 0.31 : currentMode === "pipeline" ? width * 0.20 : width * 0.27;
      const activeEdges = [];
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          if (currentMode === "neural" && Math.abs(a.n.layer - b.n.layer) !== 1) continue;
          if (currentMode === "pipeline" && a.n.layer !== b.n.layer) continue;

          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          if (dist > maxEdgeDist) continue;

          const strength = 1 - dist / maxEdgeDist;
          const isEmeraldEdge = a.n.hub || b.n.hub || currentMode === "pipeline";
          ctx.strokeStyle = isEmeraldEdge
            ? `rgba(52, 211, 153, ${(strength * 0.34).toFixed(3)})`
            : `rgba(250, 250, 250, ${(strength * 0.14).toFixed(3)})`;
          ctx.lineWidth = isEmeraldEdge ? 1.15 : 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          if (activeEdges.length < 48 && strength > 0.22) {
            activeEdges.push({ a, b });
          }
        }
      }

      // Draw luminous emerald filaments to cursor directly when hovering canvas
      if (pointer.active && !isStatic) {
        pts.forEach((pt) => {
          const dist = Math.hypot(pointer.x - pt.x, pointer.y - pt.y);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.72;
            ctx.strokeStyle = `rgba(52, 211, 153, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        });
        ctx.fillStyle = "rgba(52, 211, 153, 0.92)";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw traveling data pulses along active edges
      if (!isStatic && activeEdges.length > 0) {
        pulses.forEach((pulse, pIdx) => {
          pulse.p += pulse.speed * (currentMode === "pipeline" ? 1.65 : 1);
          if (pulse.p >= 1) {
            pulse.p = 0;
            pulse.edgeIdx = (pIdx * 5 + Math.floor(t * 10)) % activeEdges.length;
          }
          const edge = activeEdges[(pulse.edgeIdx || pIdx) % activeEdges.length];
          if (!edge) return;
          const px = edge.a.x + (edge.b.x - edge.a.x) * pulse.p;
          const py = edge.a.y + (edge.b.y - edge.a.y) * pulse.p;
          ctx.fillStyle = "rgba(52, 211, 153, 0.95)";
          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(52, 211, 153, 0.24)";
          ctx.beginPath();
          ctx.arc(px, py, 6.2, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Draw crisp nodes
      pts.forEach((pt) => {
        const isHub = pt.n.hub || (currentMode === "constellation" && pt.n.i === 0);
        if (isHub) {
          ctx.fillStyle = "rgba(52, 211, 153, 0.16)";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.n.radius * 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#182A24";
          ctx.strokeStyle = "#34D399";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.n.radius + 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#34D399";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(250, 250, 250, 0.65)";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.n.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    function loop() {
      if (!isCanvasVisible || document.hidden || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }
      drawFrame(false);
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId && isCanvasVisible && !document.hidden && !reducedMotionQuery.matches) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    // Bind morphing modes to hovering the 3 "Sobre mim" paragraphs
    modeParagraphs.forEach((p) => {
      const mode = p.dataset.aboutMode;
      p.addEventListener("pointerenter", () => setMode(mode));
      p.addEventListener("pointerleave", () => setMode("drift"));
    });

    // Cursor filaments directly on the canvas
    if (finePointerQuery.matches && !reducedMotionQuery.matches) {
      aboutCanvas.addEventListener(
        "pointermove",
        (event) => {
          const rect = aboutCanvas.getBoundingClientRect();
          pointer.x = event.clientX - rect.left;
          pointer.y = event.clientY - rect.top;
          pointer.active = true;
        },
        { passive: true }
      );
      aboutCanvas.addEventListener("pointerleave", () => {
        pointer.active = false;
      });
    }

    // Start in clean neural formation under reduced motion, organic drift otherwise
    setMode(reducedMotionQuery.matches ? "neural" : "drift");
    resizeCanvas();

    if (typeof ResizeObserver === "function") {
      new ResizeObserver(resizeCanvas).observe(aboutCanvas);
    } else {
      window.addEventListener("resize", resizeCanvas, { passive: true });
    }

    if (typeof IntersectionObserver === "function") {
      const visObs = new IntersectionObserver(
        (entries) => {
          isCanvasVisible = entries.some((e) => e.isIntersecting);
          if (isCanvasVisible) startLoop();
        },
        { threshold: 0.05 }
      );
      visObs.observe(aboutCanvas);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startLoop();
    });

    startLoop();
  }

  // Render all 18 brand logos directly inside #stackGrid
  const stackGrid = document.getElementById("stackGrid");

  const techRoleEn = {
    typescript: "Primary language",
    nextjs: "Full stack apps",
    react: "Reactive UIs",
    nodejs: "APIs & services",
    prisma: "Modeling & ORM",
    tailwind: "Design systems",
    python: "AI, vision & data",
    openai: "LLMs & generative AI",
    n8n: "Workflows & agents",
    yolov8: "Computer vision",
    powerbi: "Dashboards & Dataflows",
    powerautomate: "Business automation",
    sqlserver: "Queries & BI",
    supabase: "Postgres & realtime",
    postgresql: "Relational DB",
    mongodb: "Unstructured data",
    docker: "Containers & deploy",
    aws: "Cloud architecture"
  };

  function renderStack() {
    if (!stackGrid) return;
    const isEn = getLang() === "en";
    stackGrid.innerHTML = techStack
      .map(
        (item) => `
        <li class="stack-card" style="--brand-glow: ${item.glow}">
          <span class="stack-logo-box">${getTechLogoSvg(item, "grid")}</span>
          <div class="stack-meta">
            <span class="stack-name">${item.name}</span>
            <span class="stack-role">${isEn ? (techRoleEn[item.id] || item.role) : item.role}</span>
          </div>
        </li>
      `
      )
      .join("");
  }

  window.addEventListener("portfolio:langchange", (event) => {
    const lang = (event.detail && event.detail.lang) || getLang();
    resetTypewriterForLang(lang);
    renderStack();
    renderProjetos(currentFilter);
    if (typeof refreshMilestoneLabels === "function") {
      refreshMilestoneLabels();
    }
  });

  renderExpertiseStacks();
  renderStack();
  renderProjetos("todos");
})();
