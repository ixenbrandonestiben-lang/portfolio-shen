document.addEventListener('DOMContentLoaded', () => {
  // ============================================================
  // 📋 DATOS DE PROYECTOS — Edita/Agrega aquí. El libro se solo.
  // ============================================================
  const projects = [
    {
      slot: '01',
      category: 'DESKTOP // EN CONSTRUCCIÓN',
      title: 'Lab Animaciones',
      desc: 'Aplicación de escritorio offline con 100 niveles prácticos para aprender animación web.',
      tech: 'JavaScript · HTML · CSS · SVG · Canvas · GSAP',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-lab-animaciones.svg',
      url: 'https://github.com/ixenbrandonestiben-lang/lab-animaciones',
      status: 'ESTADO: EN CONSTRUCCIÓN'
    },
    {
      slot: '02',
      category: 'BACKEND // DISPONIBLE',
      title: 'Librería Estudio Backend',
      desc: 'API REST para una plataforma de comercio electrónico de librería, con inventario transaccional.',
      tech: 'Node.js · Express · MySQL · Docker',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-libreria-api.svg',
      url: 'https://github.com/ixenbrandonestiben-lang/libreria-estudio-backend',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '03',
      category: 'FRONTEND // DISPONIBLE',
      title: 'Librería Estudio',
      desc: 'Frontend modular para una tienda en línea de libros, integrado con su API de comercio electrónico.',
      tech: 'HTML5 · CSS3 · JavaScript · Nginx',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-libreria.svg',
      demo: 'https://ixenbrandonestiben-lang.github.io/libreria-estudio-frontend/',
      url: 'https://github.com/ixenbrandonestiben-lang/libreria-estudio-frontend',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '04',
      category: 'BACKEND // DISPONIBLE',
      title: 'Biblioteca Villa API',
      desc: 'API REST modular para la gestión de una biblioteca, con autenticación y base de datos relacional.',
      tech: 'Node.js · Express · MySQL · JWT',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-biblioteca-api.svg',
      url: 'https://github.com/ixenbrandonestiben-lang/gestion-libros-bliblioteca-backend',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '05',
      category: 'IA // DISPONIBLE',
      title: 'Sibila Desk',
      desc: 'Asistente de soporte IT que combina automatización de flujos, búsqueda vectorial y modelos de lenguaje.',
      tech: 'n8n · Qdrant · Gemini',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-sibila.svg',
      demo: 'https://sibila-frontend-production-befe5b45.up.railway.app',
      url: 'https://github.com/ixenbrandonestiben-lang/sibila-desk-n8n-rag',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '06',
      category: 'DESKTOP // DISPONIBLE',
      title: 'Orbi',
      desc: 'Aplicación de escritorio con burbujas flotantes para organizar tareas y mostrar frases motivacionales.',
      tech: 'Electron · JavaScript',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-orbi.svg',
      url: 'https://github.com/ixenbrandonestiben-lang/orbi',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '07',
      category: 'FRONTEND // DISPONIBLE',
      title: 'KarenFlix',
      desc: 'Aplicación web para explorar películas, consultar reseñas y guardar favoritos.',
      tech: 'HTML · CSS · JavaScript · Node.js',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-karenflix.svg',
      demo: 'https://ixenbrandonestiben-lang.github.io/karenflix-frontend/',
      url: 'https://github.com/ixenbrandonestiben-lang/karenflix-frontend',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '08',
      category: 'FRONTEND // DISPONIBLE',
      title: 'Portfolio Shen',
      desc: 'Portafolio web interactivo y modular que combina mecánica automotriz con arquitectura de software.',
      tech: 'HTML · CSS · JavaScript',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-portfolio.svg',
      url: 'https://github.com/ixenbrandonestiben-lang/portfolio-shen',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '09',
      category: 'CLI // DISPONIBLE',
      title: 'ACME School',
      desc: 'Sistema académico modular de línea de comandos para gestionar información escolar.',
      tech: 'Node.js · MySQL',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-acme-school.svg',
      url: 'https://github.com/ixenbrandonestiben-lang/acme_school',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '10',
      category: 'EDUCACIÓN // DISPONIBLE',
      title: 'Simulador de Neurona Artificial',
      desc: 'Simulador visual e interactivo que explica cómo una neurona artificial procesa entradas, pesos y sesgos.',
      tech: 'HTML5 · CSS3 · JavaScript ES Modules',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-neurona.svg',
      demo: 'https://ixenbrandonestiben-lang.github.io/artificial-neuron-simulator/',
      url: 'https://github.com/ixenbrandonestiben-lang/artificial-neuron-simulator',
      status: 'ESTADO: DISPONIBLE'
    },
    {
      slot: '11',
      category: 'WEB // DISPONIBLE',
      title: 'Iron Core',
      desc: 'Aplicación para gestionar un gimnasio, con operaciones respaldadas por una base de datos.',
      tech: 'Node.js · MySQL',
      image: 'https://raw.githubusercontent.com/ixenbrandonestiben-lang/ixenbrandonestiben-lang/main/assets/proyecto-iron-core.svg',
      url: 'https://github.com/ixenbrandonestiben-lang/iron-core',
      status: 'ESTADO: DISPONIBLE'
    }
  ];

  // ============================================================
  // 🏗️ RENDERIZADO DINÁMICO DE SPREADS
  // ============================================================
  const spreadsContainer = document.getElementById('book-spreads');
  const spreads = [];

  // Agrupar proyectos de 2 en 2
  for (let i = 0; i < projects.length; i += 2) {
    const left = projects[i];
    const right = projects[i + 1];
    const spread = buildSpread(left, right);
    spreads.push(spread);
    spreadsContainer.appendChild(spread);
  }

  function buildSpread(left, right) {
    const spread = document.createElement('div');
    spread.className = 'book-spread';
    spread.style.display = 'none';

    spread.innerHTML = `
      ${buildPage(left, 'left')}
      ${right ? buildPage(right, 'right') : ''}
    `;
    return spread;
  }

  function buildPage(p, side) {
    if (!p) return '';
    const mediaBlock = p.image
      ? `<button type="button" class="blueprint-media" data-image="${p.image}" data-title="${p.title}" aria-label="Ampliar imagen de ${p.title}">
           <img src="${p.image}" alt="${p.title}" loading="lazy"/>
           <div aria-hidden="true" class="blueprint-media-zoom">
             <i data-lucide="maximize-2" style="width:16px;height:16px"></i>
           </div>
         </button>`
      : `<div class="blueprint-slot">[ ${p.tech} ]</div>`;

    const actionBlock = `
      <div class="blueprint-actions">
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary blueprint-btn">
          <span>Ver demo</span>
          <i data-lucide="monitor-play" style="width:14px;height:14px"></i>
        </a>` : ''}
        ${p.url ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary blueprint-btn">
          <span>Ver código</span>
          <i data-lucide="github" style="width:14px;height:14px"></i>
        </a>` : `<span class="blueprint-btn-disabled mono">PRÓXIMAMENTE</span>`}
      </div>
    `;

    return `
      <div class="book-page ${side}">
        <div class="blueprint-card">
          <div>
            <span class="mono" style="font-size:10px; color:var(--accent);">${p.category}</span>
            <h3 style="font-family:'Syne'; font-size:22px; margin:8px 0;">${p.title}</h3>
            <p class="mono" style="font-size:12px; color:var(--text-muted);">${p.desc}</p>
          </div>
          ${mediaBlock}
          <div class="blueprint-footer">
            <span class="mono" style="font-size:10px;">${p.status}</span>
            ${actionBlock}
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================
  // 🧭 NAVEGACIÓN ENTRE SPREADS
  // ============================================================
  const btnPrev = document.getElementById('book-prev');
  const btnNext = document.getElementById('book-next');
  const bookIndicator = document.getElementById('book-indicator');
  const flipbook = document.querySelector('.flipbook');
  let currentSpread = 0;

  function setSpread(index) {
    currentSpread = (index + spreads.length) % spreads.length;
    spreads.forEach((s, i) => {
      s.style.display = i === currentSpread ? 'grid' : 'none';
    });
    const pageStart = currentSpread * 2 + 1;
    const pageEnd = Math.min(pageStart + 1, projects.length);
    bookIndicator.textContent = `PÁGINAS ${pageStart} - ${pageEnd} // ${projects.length}`;
  }

  btnPrev.addEventListener('click', () => setSpread(currentSpread - 1));
  btnNext.addEventListener('click', () => setSpread(currentSpread + 1));
  flipbook.addEventListener('keydown', event => {
    if (event.target !== flipbook) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSpread(currentSpread - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSpread(currentSpread + 1);
    }
  });

  // Mostrar el primer spread
  setSpread(0);

  // ============================================================
  // 🖼️ CLIC EN PORTADA → ABRIR MODAL DE IMAGEN
  // ============================================================
  spreadsContainer.addEventListener('click', (e) => {
    const media = e.target.closest('.blueprint-media');
    if (media && window.openImageModal) {
      window.openImageModal(media.dataset.image, media.dataset.title);
    }
  });

  // Re-renderizar iconos Lucide (los generados dinámicamente)
  if (window.lucide) lucide.createIcons();
});