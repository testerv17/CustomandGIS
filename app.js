/* CustomGIS Mty — interactions (vanilla JS)
   - Reveal on scroll
   - Ripple effect
   - Scroll spy
   - Sectors dynamic panel
   - Portfolio modal (with images)
   - Contact form lightweight validation
*/
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // --- Ripple ---
  function ripple(e){
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const ink = document.createElement("span");
    ink.className = "ripple";
    const size = Math.max(rect.width, rect.height) * 1.2;
    ink.style.width = ink.style.height = `${size}px`;
    ink.style.left = `${e.clientX - rect.left - size/2}px`;
    ink.style.top  = `${e.clientY - rect.top  - size/2}px`;
    el.appendChild(ink);
    ink.addEventListener("animationend", () => ink.remove(), { once:true });
  }
  $$("[data-ripple]").forEach(el => el.addEventListener("pointerdown", ripple));

  // --- Reveal ---
  const revealEls = $$("[data-reveal]");
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if(!en.isIntersecting) return;
      en.target.classList.add("is-in");
      revealIO.unobserve(en.target);
    });
  }, { threshold: 0.18 });
  revealEls.forEach(el => revealIO.observe(el));

  // --- Back to top ---
  const backTop = $("#backTop");
  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    backTop?.classList.toggle("is-show", y > 650);
  };
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();
  backTop?.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

  // --- Scroll Spy ---
  const spyLinks = $$("[data-spy]");
  const spyTargets = spyLinks.map(a => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  const spyIO = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(!en.isIntersecting) return;
      const id = en.target.id;
      spyLinks.forEach(a=>{
        const active = a.getAttribute("href") === `#${id}`;
        a.classList.toggle("is-active", active);
        active ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current");
      });
    });
  }, { threshold: 0.35 });
  spyTargets.forEach(s => spyIO.observe(s));

  // --- Sectors content ---
  const sectorData = {
    municipio: {
      title:"Municipio",
      desc:"Evidencia en campo, control de cuadrillas y visibilidad para priorizar mantenimiento urbano.",
      outcomeTitle:"Más control. Menos fricción.",
      outcomeText:"La operación se vuelve medible: qué se hizo, dónde, cuándo, con evidencia y seguimiento.",
      badges:["Field Ops","Evidencia","QA/QC","Dashboards"],
      cases:[
        ["Censo y actualización de activos","Alta/edición con GPS, foto y atributos estandarizados."],
        ["Fallas y atención por cuadrilla","Asignación por zona, SLA y evidencia de cierre."],
        ["Tablero ejecutivo","Prioridades y KPIs por colonia, cuadrante y tipo de activo."]
      ]
    },
    energia: {
      title:"Energía / Utilities",
      desc:"Monitoreo y mantenimiento: inventario georreferenciado, prioridades y cumplimiento.",
      outcomeTitle:"Trazabilidad y continuidad.",
      outcomeText:"Menos re-trabajo y más visibilidad operativa para proteger infraestructura crítica.",
      badges:["Alerts","Audit","SLA","Offline-first"],
      cases:[
        ["Mantenimiento preventivo","Alertas por umbrales, historial y bitácora."],
        ["Inspecciones en ruta","Checklists, evidencia y hallazgos."],
        ["Reportes y auditoría","Exportables, firmas y trazabilidad."]
      ]
    },
    logistica: {
      title:"Logística",
      desc:"Rutas, geocercas, eventos por zona y tablero de desempeño.",
      outcomeTitle:"Entrega más predecible.",
      outcomeText:"Visibilidad de operación y excepciones para actuar rápido.",
      badges:["Routing","Geofence","ETA","Trace"],
      cases:[
        ["Geocercas","Entradas/salidas de zonas con alertas."],
        ["ETA & cumplimiento","Indicadores por tramo, tiempo y evento."],
        ["Evidencia","Fotos, firmas y comprobantes ligados al mapa."]
      ]
    },
    construccion: {
      title:"Construcción",
      desc:"Avance por frente, evidencia y control de calidad en obra.",
      outcomeTitle:"Progreso visible para todos.",
      outcomeText:"Menos discusión: más evidencia y métricas por zona/etapa.",
      badges:["Progress","Photos","QA","Reports"],
      cases:[
        ["Avance georreferenciado","Fotos y checkpoints por frente de obra."],
        ["Inspección y QA","Checklists y hallazgos con severidad."],
        ["Reportes","PDF/Excel con resumen y trazabilidad."]
      ]
    },
    seguridad: {
      title:"Seguridad",
      desc:"Rondines, check-ins, incidencias y auditoría.",
      outcomeTitle:"Cumplimiento defendible.",
      outcomeText:"Rutas trazadas, evidencia y alertas por desvío o falta de cobertura.",
      badges:["Check-ins","Audit","Alerts","Coverage"],
      cases:[
        ["Rondines","Rutas y puntos obligatorios con sello de tiempo."],
        ["Incidentes","Registro georreferenciado y prioridad."],
        ["Panel de auditoría","Historial y desempeño por turno."]
      ]
    },
    inmobiliario: {
      title:"Inmobiliario",
      desc:"Capas de contexto y análisis para decisiones de ubicación.",
      outcomeTitle:"Decide con contexto.",
      outcomeText:"Comparables, accesos y cobertura para evaluar oportunidades.",
      badges:["Layers","Coverage","Reports","Insights"],
      cases:[
        ["Inventario territorial","Capas por zona: servicios, movilidad, riesgo."],
        ["Análisis de cobertura","Buffers, isócronas y proximidad."],
        ["Reportes de sitio","Ficha exportable para aprobación."]
      ]
    },
    industria: {
      title:"Industria",
      desc:"Inspecciones, mantenimiento y cumplimiento en planta y patios.",
      outcomeTitle:"Operación más segura.",
      outcomeText:"Evidencia, checklist y trazabilidad de hallazgos.",
      badges:["QA/QC","Maintenance","Audit","Dashboards"],
      cases:[
        ["Inspecciones","Checklists y evidencia por área."],
        ["Mantenimiento","Tareas, alertas y bitácora."],
        ["KPIs","Cumplimiento y tiempos por equipo."]
      ]
    },
    ambiente: {
      title:"Medio ambiente",
      desc:"Monitoreo, inspecciones y seguimiento territorial.",
      outcomeTitle:"Datos que sostienen decisiones.",
      outcomeText:"Registros consistentes y reportes claros para cumplimiento y mejora.",
      badges:["Monitoring","Coverage","QA","Reporting"],
      cases:[
        ["Inspecciones","Evidencia y trazabilidad por punto."],
        ["Coberturas","Áreas de influencia, buffers y zonas de riesgo."],
        ["Tablero","Prioridades y evolución en el tiempo."]
      ]
    },
    eventos: {
      title:"Eventos",
      desc:"Wayfinding, directorio y operación en tiempo real.",
      outcomeTitle:"Experiencia + control.",
      outcomeText:"Menos fricción en sitio: mapas, avisos y módulos operativos.",
      badges:["Wayfinding","Live","Experience","Ops"],
      cases:[
        ["Mapa del recinto","Stands, rutas y puntos de interés."],
        ["Notificaciones","Avisos operativos y al visitante."],
        ["Analítica","KPIs de flujo y actividad."]
      ]
    }
  };

  const sectorTitle = $("#sectorTitle");
  const sectorDesc  = $("#sectorDesc");
  const sectorCases = $("#sectorCases");
  const outcomeT    = $("#sectorOutcomeTitle");
  const outcomeTxt  = $("#sectorOutcomeText");
  const outcomeBad  = $("#sectorOutcomeBadges");

  function renderSector(key){
    const d = sectorData[key] || sectorData.municipio;
    sectorTitle.textContent = d.title;
    sectorDesc.textContent  = d.desc;
    outcomeT.textContent    = d.outcomeTitle;
    outcomeTxt.textContent  = d.outcomeText;
    sectorCases.innerHTML = d.cases.map(c => `
      <div class="sectorCase glassCard">
        <div class="sectorCase__title">${c[0]}</div>
        <div class="sectorCase__desc">${c[1]}</div>
      </div>`).join("");
    outcomeBad.innerHTML = d.badges.map(b => `<span class="pill">${b}</span>`).join("");
  }

  const chipBtns = $$(".chipBtn");
  chipBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      chipBtns.forEach(b => b.setAttribute("aria-selected","false"));
      btn.setAttribute("aria-selected","true");
      renderSector(btn.dataset.sector);
    });
  });
  renderSector("municipio");

  // --- Portfolio modal ---
  const portfolio = [
    { title:"Censo inteligente de activos urbanos", img:"assets/images/1censo.png",
      desc:"Inventario vivo con evidencia y consistencia del dato para operación real.",
      benefits:["Trazabilidad por zona","Evidencia y auditoría","Menos duplicados y errores"],
      badges:["Field Ops","QA/QC","Roles","Exportables"]
    },
    { title:"Ruta óptima de cuadrillas y evidencias", img:"assets/images/2rutas.png",
      desc:"Priorización y seguimiento: tareas, llegada, foto y cierre con KPIs.",
      benefits:["Menos tiempo muerto","Mejor SLA","Visibilidad de progreso"],
      badges:["Routing","ETA","SLA","Evidence"]
    },
    { title:"Dashboard de riesgo y priorización", img:"assets/images/4tableros.png",
      desc:"Hotspots, tendencias y lectura rápida para tomar decisiones con contexto.",
      benefits:["Prioriza por impacto","Transparencia","KPIs por periodo/zona"],
      badges:["Dashboards","Heatmap","Trends","Audit"]
    },
    { title:"Monitoreo de infraestructura crítica", img:"assets/images/3monitoreo.png",
      desc:"Estado, evidencia y alertas por umbrales para mantenimiento preventivo.",
      benefits:["Alertas accionables","Historial de eventos","Menos fallas repetidas"],
      badges:["Alerts","History","Maintenance","SLA"]
    },
    { title:"Logística con geocercas operativas", img:"assets/images/2rutas.png",
      desc:"Eventos por zona, alertas por desviación y tablero de cumplimiento.",
      benefits:["Cumplimiento medible","Excepciones claras","Evidencia por entrega"],
      badges:["Geofence","Trace","ETA","Ops"]
    },
    { title:"Obra: avance por frente y evidencia", img:"assets/images/3monitoreo.png",
      desc:"Control de avance y calidad con inspecciones y reportes automatizados.",
      benefits:["Menos discusión","Avance verificable","Reportes rápidos"],
      badges:["Progress","QA","Reports","Photos"]
    },
    { title:"Inventario territorial para inmobiliario", img:"assets/images/4tableros.png",
      desc:"Capas de contexto, comparables y reportes para decisiones de ubicación.",
      benefits:["Contexto accionable","Comparables","Análisis de cobertura"],
      badges:["Layers","Coverage","Insights","Reports"]
    },
    { title:"Industria: seguridad y rondines", img:"assets/images/5QAQC.png",
      desc:"Rutas de inspección, evidencia, hallazgos y tablero de cumplimiento.",
      benefits:["Auditoría","Cobertura","Menos incidentes"],
      badges:["Check-ins","Routes","Audit","Alerts"]
    },
    { title:"Eventos: mapas interactivos y operación", img:"assets/images/hero2.jpg",
      desc:"Directorio, notificaciones y mapa dinámico para mejorar experiencia y control.",
      benefits:["Wayfinding","Control en sitio","Analítica simple"],
      badges:["Wayfinding","Live","Experience","Ops"]
    }
  ];

  const modal = $("#portfolioModal");
  const modalTitle = $("#modalTitle");
  const modalDesc  = $("#modalDesc");
  const modalBenefits = $("#modalBenefits");
  const modalBadges = $("#modalBadges");
  const modalImg = $("#modalImg");

  function openModal(i){
    const it = portfolio[i]; if(!it) return;
    modalTitle.textContent = it.title;
    modalDesc.textContent  = it.desc;
    modalBenefits.innerHTML = it.benefits.map(b=>`<li>${b}</li>`).join("");
    modalBadges.innerHTML   = it.badges.map(b=>`<span class="pill">${b}</span>`).join("");
    if(modalImg){ modalImg.src = it.img; modalImg.alt = it.title; }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    $("[data-close-modal]", modal)?.focus();
  }
  function closeModal(){
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
  }

  $$(".portfolioCard").forEach(btn => btn.addEventListener("click", () => openModal(Number(btn.dataset.portfolio))));
  $$("[data-close-modal]").forEach(btn => btn.addEventListener("click", closeModal));
  modal?.addEventListener("click", (e) => { if(e.target === modal) closeModal(); });
  window.addEventListener("keydown", (e) => { if(e.key === "Escape" && modal?.classList.contains("is-open")) closeModal(); });

  // --- Contact form ---
  const form = $("#contactForm");
  if(form){
    const status = $("#formStatus");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name")||"").trim();
      const email = String(fd.get("email")||"").trim();
      const sector = String(fd.get("sector")||"").trim();
      const message = String(fd.get("message")||"").trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      status.textContent = "";
      status.classList.remove("is-ok","is-error");

      if(!name || !emailOk || !sector || message.length < 10){
        status.textContent = "Revisa tus datos (nombre, email, sector y mensaje de al menos 10 caracteres).";
        status.classList.add("is-error");
        return;
      }

      const btn = $("button[type='submit']", form);
      btn?.setAttribute("disabled","true");
      const old = btn?.textContent || "";
      if(btn) btn.textContent = "Enviando…";

      setTimeout(() => {
        btn?.removeAttribute("disabled");
        if(btn) btn.textContent = old;
        form.reset();
        status.textContent = "Listo. Te contactamos pronto para agendar una demo.";
        status.classList.add("is-ok");
      }, 900);
    });
  }
})();
