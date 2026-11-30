const CURZA_DATA = {
  paths: [
    {
      id: "desarrollo-web",
      title: "Ruta de Desarrollo Web Full Stack",
      category: "Desarrollo e Ingeniería",
      hours: "35 h",
      description:
        "Domina fundamentos de programación, bases de datos relacionales, APIs REST y grafos frontend paso a paso.",
      courses: ["fundamentos-prog", "sql-relacional", "backend-node", "arquitectura-web"]
    },
    {
      id: "datos-ia",
      title: "Ruta de Ciencia de Datos e IA",
      category: "Datos e IA",
      hours: "35 h",
      description:
        "Construye modelos predictivos desde lógica y SQL hasta estadística aplicada y aprendizaje supervisado.",
      courses: ["fundamentos-prog", "sql-relacional", "estadistica-datos", "modelos-ml"]
    },
    {
      id: "ciberseguridad",
      title: "Ruta de Ciberseguridad y Redes",
      category: "Ciberseguridad",
      hours: "22 h",
      description:
        "Aprende administración Linux, protocolos TCP/IP, contenedores y auditoría OWASP sobre aplicaciones reales.",
      courses: ["fundamentos-prog", "redes-linux", "seguridad-aplicaciones"]
    }
  ],
  courses: [
    {
      id: "fundamentos-prog",
      title: "Fundamentos de Programación y Lógica",
      category: "Desarrollo e Ingeniería",
      level: "Básico",
      topoLevel: 0,
      duration: "6 h",
      instructor: "Prof. Carlos Mendoza",
      prerequisites: [],
      description:
        "Estructuras de control, algoritmos, modularidad y pensamiento computacional para iniciar cualquier ruta.",
      modules: [
        { title: "1. Algoritmos y descomposición de problemas", time: "45 min" },
        { title: "2. Estructuras condicionales e iterativas", time: "1 h 15 min" },
        { title: "3. Funciones, arreglos y complejidad básica", time: "2 h 00 min" },
        { title: "4. Laboratorio: Validador de dependencias", time: "2 h 00 min" }
      ]
    },
    {
      id: "sql-relacional",
      title: "Bases de Datos Relacionales y SQL",
      category: "Desarrollo e Ingeniería",
      level: "Básico",
      topoLevel: 1,
      duration: "8 h",
      instructor: "Prof. Elena Rivas",
      prerequisites: ["fundamentos-prog"],
      description:
        "Modelado entidad-relación, integridad referencial, consultas JOIN y optimización en PostgreSQL.",
      modules: [
        { title: "1. Esquemas relacionales y claves foráneas", time: "1 h 30 min" },
        { title: "2. Consultas JOIN, vistas y agregaciones", time: "2 h 30 min" },
        { title: "3. Índices y planes de ejecución", time: "2 h 00 min" },
        { title: "4. Taller práctico en PostgreSQL", time: "2 h 00 min" }
      ]
    },
    {
      id: "redes-linux",
      title: "Administración Linux y Protocolos de Red",
      category: "Ciberseguridad",
      level: "Básico",
      topoLevel: 1,
      duration: "7 h",
      instructor: "Prof. Andrés Silva",
      prerequisites: ["fundamentos-prog"],
      description:
        "Gestión de procesos, permisos, contenedores Docker, modelo TCP/IP y diagnóstico de tráfico.",
      modules: [
        { title: "1. Terminal, permisos y servicios del sistema", time: "1 h 45 min" },
        { title: "2. TCP/IP, DNS y cabeceras HTTP/HTTPS", time: "2 h 15 min" },
        { title: "3. Contenedores y aislamiento de redes", time: "3 h 00 min" }
      ]
    },
    {
      id: "backend-node",
      title: "Desarrollo Backend con Node.js y APIs REST",
      category: "Desarrollo e Ingeniería",
      level: "Intermedio",
      topoLevel: 2,
      duration: "10 h",
      instructor: "Prof. Carlos Mendoza",
      prerequisites: ["sql-relacional"],
      description:
        "Arquitectura por capas, contratos JSON, validación de entrada y persistencia transaccional.",
      modules: [
        { title: "1. Diseño RESTful y códigos de estado HTTP", time: "2 h 00 min" },
        { title: "2. Migraciones y consultas seguras a PostgreSQL", time: "3 h 00 min" },
        { title: "3. Pruebas automatizadas de integración", time: "2 h 30 min" },
        { title: "4. Despliegue reproducible en contenedores", time: "2 h 30 min" }
      ]
    },
    {
      id: "estadistica-datos",
      title: "Estadística y Análisis Exploratorio de Datos",
      category: "Datos e IA",
      level: "Intermedio",
      topoLevel: 2,
      duration: "9 h",
      instructor: "Prof. Sofía Navarro",
      prerequisites: ["sql-relacional"],
      description:
        "Distribuciones de probabilidad, inferencia estadística, limpieza de datos y métricas clave.",
      modules: [
        { title: "1. Estadística descriptiva y limpieza de datasets", time: "2 h 30 min" },
        { title: "2. Pruebas de hipótesis y correlación", time: "3 h 30 min" },
        { title: "3. Visualización ejecutiva de resultados", time: "3 h 00 min" }
      ]
    },
    {
      id: "seguridad-aplicaciones",
      title: "Seguridad en Aplicaciones Web (OWASP)",
      category: "Ciberseguridad",
      level: "Avanzado",
      topoLevel: 2,
      duration: "9 h",
      instructor: "Prof. Andrés Silva",
      prerequisites: ["redes-linux"],
      description:
        "Mitigación de inyección SQL, XSS, control de acceso y auditoría de seguridad en APIs.",
      modules: [
        { title: "1. Riesgos críticos OWASP Top 10", time: "2 h 30 min" },
        { title: "2. Defensa contra inyecciones y CSRF", time: "3 h 30 min" },
        { title: "3. Auditoría práctica de endpoints", time: "3 h 00 min" }
      ]
    },
    {
      id: "arquitectura-web",
      title: "Arquitectura Frontend y Grafos DAG",
      category: "Desarrollo e Ingeniería",
      level: "Avanzado",
      topoLevel: 3,
      duration: "11 h",
      instructor: "Prof. Elena Rivas",
      prerequisites: ["backend-node"],
      description:
        "Ordenamiento topológico, rendimiento Core Web Vitals, accesibilidad WCAG e interfaces escalables.",
      modules: [
        { title: "1. Grafos dirigidos acíclicos en rutas educativas", time: "3 h 00 min" },
        { title: "2. Optimización Lighthouse y accesibilidad", time: "4 h 00 min" },
        { title: "3. Proyecto integrador Curza", time: "4 h 00 min" }
      ]
    },
    {
      id: "modelos-ml",
      title: "Machine Learning Supervisado Aplicado",
      category: "Datos e IA",
      level: "Avanzado",
      topoLevel: 3,
      duration: "12 h",
      instructor: "Prof. Sofía Navarro",
      prerequisites: ["estadistica-datos"],
      description:
        "Regresión, clasificación, validación cruzada y evaluación de modelos predictivos en producción.",
      modules: [
        { title: "1. Ingeniería de características y partición", time: "3 h 30 min" },
        { title: "2. Clasificadores y árboles de decisión", time: "4 h 30 min" },
        { title: "3. Métricas de precisión, recall y F1-score", time: "4 h 00 min" }
      ]
    }
  ]
};

const STORAGE_KEY = "curza_completed_v2";
const THEME_KEY = "curza_theme_v2";

function getCompletedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : ["fundamentos-prog"];
    return Array.isArray(parsed) ? parsed : ["fundamentos-prog"];
  } catch {
    return ["fundamentos-prog"];
  }
}

function saveCompletedIds(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set(ids)]));
}

function getCourseById(id) {
  return CURZA_DATA.courses.find((c) => c.id === id);
}

function getCourseStatus(course, completedIds) {
  if (completedIds.includes(course.id)) return "completed";
  return course.prerequisites.every((req) => completedIds.includes(req)) ? "available" : "locked";
}

function toggleCourse(courseId) {
  const completed = new Set(getCompletedIds());
  if (completed.has(courseId)) {
    completed.delete(courseId);
    let changed = true;
    while (changed) {
      changed = false;
      for (const c of CURZA_DATA.courses) {
        if (completed.has(c.id) && !c.prerequisites.every((r) => completed.has(r))) {
          completed.delete(c.id);
          changed = true;
        }
      }
    }
  } else {
    const target = getCourseById(courseId);
    if (target && target.prerequisites.every((r) => completed.has(r))) {
      completed.add(courseId);
    }
  }
  saveCompletedIds([...completed]);
}

function getCoverArtwork(category) {
  if (category === "Datos e IA") {
    return `<svg class="cover-art" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="20" cy="56" r="6" fill="#45FFB1"/>
      <circle cx="42" cy="34" r="6" fill="#60CC9F"/>
      <circle cx="64" cy="18" r="7" fill="#45FFB1"/>
      <path d="M20 56L42 34L64 18" stroke="#679984" stroke-width="2.5"/>
      <rect x="14" y="64" width="12" height="10" rx="2" fill="#596660"/>
      <rect x="36" y="44" width="12" height="30" rx="2" fill="#60CC9F" fill-opacity="0.45"/>
      <rect x="58" y="28" width="12" height="46" rx="2" fill="#45FFB1" fill-opacity="0.35"/>
    </svg>`;
  }
  if (category === "Ciberseguridad") {
    return `<svg class="cover-art" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <path d="M40 12L62 22V40C62 54 52 64 40 69C28 64 18 54 18 40V22L40 12Z" stroke="#45FFB1" stroke-width="2.5" fill="#45FFB1" fill-opacity="0.1"/>
      <circle cx="40" cy="39" r="7" stroke="#60CC9F" stroke-width="2.5"/>
      <path d="M40 46V53" stroke="#45FFB1" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }
  return `<svg class="cover-art" viewBox="0 0 80 80" fill="none" aria-hidden="true">
    <rect x="12" y="16" width="56" height="44" rx="8" stroke="#679984" stroke-width="2.2" fill="#45FFB1" fill-opacity="0.08"/>
    <path d="M32 32L24 38L32 44M48 32L56 38L48 44M42 29L38 47" stroke="#45FFB1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function renderStatusBadge(status) {
  if (status === "completed") return `<span class="status-pill status-done">Completado</span>`;
  if (status === "available") return `<span class="status-pill status-available">Disponible</span>`;
  return `<span class="status-pill status-locked">Bloqueado</span>`;
}

function renderCourseCard(course, completedIds) {
  const status = getCourseStatus(course, completedIds);
  const missing = course.prerequisites
    .filter((id) => !completedIds.includes(id))
    .map((id) => getCourseById(id)?.title || id);

  const reqText =
    course.prerequisites.length === 0
      ? "Nodo inicial · Sin prerrequisitos"
      : status === "locked"
      ? `Requiere: ${missing.join(", ")}`
      : `Prerrequisitos cumplidos (${course.prerequisites.length})`;

  const btnHtml =
    status === "locked"
      ? `<button class="btn btn-outline" type="button" disabled>Bloqueado</button>`
      : `<button class="btn ${status === "completed" ? "btn-done" : "btn-mint"}" type="button" data-toggle-course="${course.id}">
          ${status === "completed" ? "Aprobado ✓" : "Aprobar"}
        </button>`;

  return `
    <article class="course-card ${status === "locked" ? "is-locked" : ""}">
      <div class="course-cover">
        <span class="level-tag">${course.level}</span>
        ${renderStatusBadge(status)}
        ${getCoverArtwork(course.category)}
      </div>
      <div class="course-body">
        <span class="course-kicker">${course.category} · Nivel ${course.topoLevel}</span>
        <h3><a href="curso.html?curso=${encodeURIComponent(course.id)}">${course.title}</a></h3>
        <p class="course-excerpt">${course.description}</p>
        <div class="course-meta">
          <span>${course.instructor}</span>
          <span>· ${course.duration}</span>
        </div>
        <p class="prereq-note">${reqText}</p>
        <div class="card-footer">
          <a class="btn btn-outline" href="curso.html?curso=${encodeURIComponent(course.id)}">Ver temario</a>
          ${btnHtml}
        </div>
      </div>
    </article>
  `;
}

function updateShellStats() {
  const completed = getCompletedIds();
  const total = CURZA_DATA.courses.length;
  const pct = Math.round((completed.length / total) * 100);

  const topStat = document.getElementById("top-stat-text");
  const sideStat = document.getElementById("side-progress-text");
  const sideFill = document.getElementById("side-progress-fill");

  if (topStat) topStat.textContent = `${completed.length}/${total} aprobados`;
  if (sideStat) sideStat.textContent = `${completed.length} de ${total} (${pct}%)`;
  if (sideFill) sideFill.style.width = `${pct}%`;
}

function initThemeAndShell() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const syncLabel = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      themeBtn.textContent = isLight ? "Modo Oscuro" : "Modo Claro";
    };
    syncLabel();
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem(THEME_KEY, "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem(THEME_KEY, "light");
      }
      syncLabel();
    });
  }

  const resetBtn = document.getElementById("reset-progress-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      saveCompletedIds(["fundamentos-prog"]);
      window.dispatchEvent(new Event("curza:state-changed"));
    });
  }

  // Si el usuario busca desde ruta.html o curso.html, redirige al catálogo con ?q=
  const globalSearch = document.getElementById("global-search");
  if (globalSearch && !document.getElementById("courses-grid")) {
    globalSearch.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && globalSearch.value.trim()) {
        window.location.href = `index.html?q=${encodeURIComponent(globalSearch.value.trim())}`;
      }
    });
  }

  updateShellStats();
}

/* Pantalla 1: Catálogo (index.html) */
function initCatalog() {
  const routesGrid = document.getElementById("routes-grid");
  const coursesGrid = document.getElementById("courses-grid");
  const searchInput = document.getElementById("global-search");
  const statusSelect = document.getElementById("status-filter");
  const pillsContainer = document.getElementById("category-pills");
  if (!routesGrid || !coursesGrid) return;

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("cat") || "all";
  if (params.get("q") && searchInput) searchInput.value = params.get("q");
  if (params.get("estado") && statusSelect) statusSelect.value = params.get("estado");

  function syncUrl() {
    const next = new URLSearchParams();
    if (searchInput && searchInput.value.trim()) next.set("q", searchInput.value.trim());
    if (activeCategory !== "all") next.set("cat", activeCategory);
    if (statusSelect && statusSelect.value !== "all") next.set("estado", statusSelect.value);
    const qs = next.toString();
    window.history.replaceState({}, "", qs ? `?${qs}` : window.location.pathname);
  }

  function render() {
    const completedIds = getCompletedIds();
    updateShellStats();

    routesGrid.innerHTML = CURZA_DATA.paths
      .map((path) => {
        const done = path.courses.filter((id) => completedIds.includes(id)).length;
        const pct = Math.round((done / path.courses.length) * 100);
        return `
          <article class="route-card">
            <div>
              <span class="course-kicker">${path.category} · ${path.hours}</span>
              <h3 style="margin-top: 6px;"><a href="ruta.html?ruta=${encodeURIComponent(path.id)}">${path.title}</a></h3>
              <p class="course-excerpt" style="margin-top: 6px;">${path.description}</p>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:var(--text-muted); margin-bottom:6px;">
                <span>Progreso de ruta</span>
                <span>${done}/${path.courses.length} (${pct}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div style="margin-top: 12px;">
                <a class="btn btn-outline" href="ruta.html?ruta=${encodeURIComponent(path.id)}">Ver stepper de ruta</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    if (pillsContainer) {
      pillsContainer.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.cat === activeCategory);
      });
    }

    const q = (searchInput?.value || "").trim().toLowerCase();
    const st = statusSelect?.value || "all";

    const filtered = CURZA_DATA.courses.filter((c) => {
      const status = getCourseStatus(c, completedIds);
      const matchText =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q);
      const matchCat = activeCategory === "all" || c.category === activeCategory;
      const matchSt = st === "all" || status === st;
      return matchText && matchCat && matchSt;
    });

    const countEl = document.getElementById("catalog-count");
    if (countEl) countEl.textContent = `${filtered.length} cursos`;

    coursesGrid.innerHTML =
      filtered.length > 0
        ? filtered.map((c) => renderCourseCard(c, completedIds)).join("")
        : `<p class="course-excerpt">No se encontraron cursos con los filtros actuales.</p>`;
  }

  if (pillsContainer) {
    pillsContainer.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      activeCategory = pill.dataset.cat;
      syncUrl();
      render();
    });
  }

  searchInput?.addEventListener("input", () => {
    syncUrl();
    render();
  });

  statusSelect?.addEventListener("change", () => {
    syncUrl();
    render();
  });

  window.addEventListener("curza:state-changed", render);
  render();
}

/* Pantalla 2: Stepper Vertical de Ruta (ruta.html) */
function initPathStepper() {
  const stepperEl = document.getElementById("path-stepper");
  const selectEl = document.getElementById("route-select");
  if (!stepperEl || !selectEl) return;

  const params = new URLSearchParams(window.location.search);
  let routeId = params.get("ruta") || CURZA_DATA.paths[0].id;

  selectEl.innerHTML = CURZA_DATA.paths
    .map((p) => `<option value="${p.id}" ${p.id === routeId ? "selected" : ""}>${p.title}</option>`)
    .join("");

  selectEl.addEventListener("change", () => {
    routeId = selectEl.value;
    window.history.replaceState({}, "", `?ruta=${encodeURIComponent(routeId)}`);
    render();
  });

  function render() {
    const completedIds = getCompletedIds();
    updateShellStats();

    const route = CURZA_DATA.paths.find((p) => p.id === routeId) || CURZA_DATA.paths[0];
    document.getElementById("route-kicker").textContent = `${route.category} · ${route.hours}`;
    document.getElementById("route-title").textContent = route.title;
    document.getElementById("route-desc").textContent = route.description;

    const routeCourses = route.courses.map((id) => getCourseById(id)).filter(Boolean);
    const done = routeCourses.filter((c) => completedIds.includes(c.id)).length;
    const pct = Math.round((done / routeCourses.length) * 100);
    document.getElementById("route-progress-label").textContent = `${done} de ${routeCourses.length} cursos (${pct}%)`;
    document.getElementById("route-progress-fill").style.width = `${pct}%`;

    const levels = [...new Set(routeCourses.map((c) => c.topoLevel))].sort((a, b) => a - b);
    stepperEl.innerHTML = levels
      .map((lvl) => {
        const levelCourses = routeCourses.filter((c) => c.topoLevel === lvl);
        const allDone = levelCourses.every((c) => completedIds.includes(c.id));
        const anyAvail = levelCourses.some((c) => getCourseStatus(c, completedIds) === "available");
        const stepClass = allDone ? "is-step-complete" : anyAvail ? "is-step-active" : "";
        const stepTitle =
          lvl === 0
            ? "Nivel 0 · Nodo raíz (sin prerrequisitos)"
            : `Nivel ${lvl} · Desbloqueado tras aprobar Nivel ${lvl - 1}`;

        return `
          <section class="step-item ${stepClass}" aria-labelledby="step-h-${lvl}">
            <div class="step-node">${allDone ? "✓" : lvl}</div>
            <div class="step-head">
              <h2 id="step-h-${lvl}">${stepTitle}</h2>
              <span class="badge-dark">${levelCourses.length} ${levelCourses.length === 1 ? "curso" : "cursos"}</span>
            </div>
            <div class="courses-grid">
              ${levelCourses.map((c) => renderCourseCard(c, completedIds)).join("")}
            </div>
          </section>
        `;
      })
      .join("");
  }

  window.addEventListener("curza:state-changed", render);
  render();
}

/* Pantalla 3: Detalle de Curso (curso.html) */
function initCourseDetail() {
  const titleEl = document.getElementById("detail-title");
  const selectEl = document.getElementById("course-switcher");
  if (!titleEl || !selectEl) return;

  const params = new URLSearchParams(window.location.search);
  let courseId = params.get("curso") || CURZA_DATA.courses[1].id;

  selectEl.innerHTML = CURZA_DATA.courses
    .map((c) => `<option value="${c.id}" ${c.id === courseId ? "selected" : ""}>${c.title}</option>`)
    .join("");

  selectEl.addEventListener("change", () => {
    courseId = selectEl.value;
    window.history.replaceState({}, "", `?curso=${encodeURIComponent(courseId)}`);
    render();
  });

  function render() {
    const completedIds = getCompletedIds();
    updateShellStats();

    const course = getCourseById(courseId) || CURZA_DATA.courses[0];
    const status = getCourseStatus(course, completedIds);

    document.getElementById("detail-badges").innerHTML = `
      <span class="badge-mint">${course.level}</span>
      <span class="badge-dark">${course.category} · Nivel DAG ${course.topoLevel}</span>
      ${renderStatusBadge(status)}
    `;
    titleEl.textContent = course.title;
    document.getElementById("detail-desc").textContent = course.description;
    document.getElementById("detail-meta").textContent = `${course.instructor} · Duración estimada: ${course.duration}`;
    document.getElementById("detail-art").innerHTML = getCoverArtwork(course.category).replace('class="cover-art"', 'style="width:140px;height:140px;"');

    const ctaEl = document.getElementById("detail-cta-slot");
    if (status === "locked") {
      ctaEl.innerHTML = `<button class="btn btn-outline" type="button" disabled style="color:#dce5e1;border-color:#679984;">Bloqueado · Completa los prerrequisitos</button>`;
    } else {
      ctaEl.innerHTML = `
        <button class="btn ${status === "completed" ? "btn-done" : "btn-mint"}" type="button" data-toggle-course="${course.id}">
          ${status === "completed" ? "Curso aprobado ✓ (Clic para revertir)" : "Aprobar curso y desbloquear siguientes"}
        </button>
      `;
    }

    document.getElementById("detail-modules").innerHTML = course.modules
      .map(
        (m) => `
        <li class="module-row">
          <span>${m.title}</span>
          <span class="badge-dark">${m.time}</span>
        </li>
      `
      )
      .join("");

    const prereqEl = document.getElementById("detail-prereqs");
    prereqEl.innerHTML =
      course.prerequisites.length === 0
        ? `<p class="course-excerpt">Nodo de entrada: no requiere aprobar cursos previos.</p>`
        : course.prerequisites
            .map((reqId) => {
              const req = getCourseById(reqId);
              const done = completedIds.includes(reqId);
              return `
                <div class="module-row">
                  <a href="curso.html?curso=${encodeURIComponent(req.id)}">${req.title}</a>
                  ${renderStatusBadge(done ? "completed" : "available")}
                </div>
              `;
            })
            .join("");

    const nextCourses = CURZA_DATA.courses.filter((c) => c.prerequisites.includes(course.id));
    const unlocksEl = document.getElementById("detail-unlocks");
    unlocksEl.innerHTML =
      nextCourses.length === 0
        ? `<p class="course-excerpt">Nodo terminal de especialización en esta ruta.</p>`
        : nextCourses
            .map(
              (u) => `
              <div class="module-row">
                <a href="curso.html?curso=${encodeURIComponent(u.id)}">${u.title}</a>
                ${renderStatusBadge(getCourseStatus(u, completedIds))}
              </div>
            `
            )
            .join("");
  }

  window.addEventListener("curza:state-changed", render);
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeAndShell();
  initCatalog();
  initPathStepper();
  initCourseDetail();

  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-course]");
    if (!btn) return;
    toggleCourse(btn.getAttribute("data-toggle-course"));
    window.dispatchEvent(new Event("curza:state-changed"));
  });
});