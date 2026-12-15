document.addEventListener("DOMContentLoaded", () => {
  const featuredContainer = document.getElementById("featured-project");
  const swiperContainer = document.getElementById("projects-swiper");
  const counterEl = document.getElementById("project-counter");
  const prevBtn = document.getElementById("prev-project");
  const nextBtn = document.getElementById("next-project");

  if (!featuredContainer || !swiperContainer || typeof projectsData === "undefined") return;

  let activeIndex = 0;

  function renderFeatured(index) {
    const project = projectsData[index];
    const caseNumber = String(index + 1).padStart(2, "0");

    if (counterEl) {
      counterEl.textContent = `${caseNumber} / ${String(projectsData.length).padStart(2, "0")}`;
    }

    const techsHTML = project.techs
      .map(
        (tech) =>
          `<span class="px-3 py-1 rounded-md bg-[#120202] text-[#f3d4d4] border border-white/10 text-xs font-mono">${tech}</span>`
      )
      .join("");


    const mediaHTML = project.image
      ? `<img 
           src="${project.image}" 
           alt="${project.title}" 
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
           class="w-full h-full object-cover object-center block"
         >
         <div style="display:none;" class="w-full h-full bg-gradient-to-br from-[#4a0707] via-[#240404] to-[#0f0101] flex-col items-center justify-center p-8 text-center">
           <span class="px-3 py-1 rounded-md bg-black/50 border border-red-400/30 text-red-300 font-mono text-xs mb-3">&lt;/${project.techs[0]}&gt;</span>
           <p class="text-sm font-mono text-[#f3d4d4]">${project.title}</p>
         </div>`
      : `<div class="w-full h-full bg-gradient-to-br from-[#4a0707] via-[#240404] to-[#0f0101] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
           <div class="absolute inset-0 opacity-20 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:18px_18px]"></div>
           <span class="relative px-3.5 py-1.5 rounded-md bg-black/50 border border-red-400/40 text-red-300 font-mono text-xs mb-3">
             &lt;/${project.techs[0]}&gt;
           </span>
           <p class="relative text-base font-bold text-white">${project.title}</p>
           <p class="relative text-xs font-mono text-[#cfa3a3] mt-1">${project.badge}</p>
         </div>`;

    let linksHTML = "";
    if (project.repoUrl) {
      linksHTML += `
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" 
           class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#120202] hover:bg-[#380606] text-white text-xs font-semibold border border-white/15 hover:border-red-400/60 transition-all">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
          Ver Código no GitHub
        </a>`;
    }
    if (project.liveUrl) {
      linksHTML += `
        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" 
           class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-all shadow-[0_0_20px_rgba(220,38,38,0.35)]">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          Acessar Projeto Online
        </a>`;
    }
    if (!project.repoUrl && !project.liveUrl) {
      linksHTML += `
        <span class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#120202] border border-white/10 text-xs font-mono text-[#f3d4d4]">
          <span class="w-2 h-2 rounded-full bg-amber-400"></span>
          ${project.statusText || "Projeto Interno"}
        </span>`;
    }

    featuredContainer.innerHTML = `
      <!-- Coluna da Imagem (7 colunas - estica 100% na altura do card) -->
      <div class="lg:col-span-7 relative h-64 sm:h-80 lg:h-auto lg:min-h-[380px] bg-[#120202] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
        ${mediaHTML}
        <span class="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#140202]/85 border border-red-400/40 text-red-200 text-xs font-mono font-semibold backdrop-blur-md">
          CASE ${caseNumber}
        </span>
      </div>

      <!-- Coluna de Detalhes (5 colunas) -->
      <div class="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-3">
            <span class="text-xs font-mono uppercase tracking-wider text-red-300">
              ${project.badge}
            </span>
          </div>

          <h3 class="text-2xl md:text-3xl font-bold text-white mb-4">
            ${project.title}
          </h3>

          <p class="text-[#f3d4d4] text-sm md:text-base leading-relaxed mb-6">
            ${project.description}
          </p>
        </div>

        <div>
          <div class="flex flex-wrap gap-2 mb-6">
            ${techsHTML}
          </div>
          <div class="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
            ${linksHTML}
          </div>
        </div>
      </div>
    `;
  }


  function renderSwiper() {
    swiperContainer.innerHTML = projectsData
      .map((project, index) => {
        const isActive = index === activeIndex;
        const caseNumber = String(index + 1).padStart(2, "0");

        return `
          <button 
            type="button"
            data-index="${index}"
            class="swiper-item snap-start shrink-0 w-64 sm:w-72 text-left p-4 rounded-xl border transition-all cursor-pointer ${
              isActive
                ? "bg-[#0D142B] border-rose-600 shadow-[0_0_20px_rgba(225,29,72,0.2)]"
                : "bg-[#080D1B] border-white/10 hover:border-rose-700/50 opacity-75 hover:opacity-100"
            }"
          >
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-mono font-bold ${isActive ? "text-rose-400" : "text-slate-500"}">
                CASE ${caseNumber}
              </span>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-[#040711] text-slate-300 border border-white/10">
                ${project.techs[0]}
              </span>
            </div>
            <h4 class="text-sm font-bold text-white truncate">
              ${project.title}
            </h4>
            <p class="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
              ${project.description}
            </p>
          </button>
        `;
      })
      .join("");

 
    document.querySelectorAll(".swiper-item").forEach((item) => {
      item.addEventListener("click", () => {
        const newIndex = Number(item.getAttribute("data-index"));
        selectProject(newIndex);
      });
    });
  }

 
  function selectProject(index, shouldScroll = false) {
    activeIndex = index;
    renderFeatured(activeIndex);
    renderSwiper();

    if (shouldScroll) {
      const activeCard = swiperContainer.querySelector(`[data-index="${index}"]`);
      if (activeCard) {
        const scrollPosition =
          activeCard.offsetLeft -
          swiperContainer.offsetLeft -
          swiperContainer.clientWidth / 2 +
          activeCard.clientWidth / 2;

        swiperContainer.scrollTo({
          left: scrollPosition,
          behavior: "smooth"
        });
      }
    }
  }

 
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const newIndex = (activeIndex - 1 + projectsData.length) % projectsData.length;
      selectProject(newIndex, true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const newIndex = (activeIndex + 1) % projectsData.length;
      selectProject(newIndex, true);
    });
  }

  
  if (swiperContainer) {
    let isDown = false;
    let startX;
    let scrollLeft;
    let hasDragged = false;

    swiperContainer.addEventListener("mousedown", (e) => {
      // Ignora botão direito do mouse
      if (e.button !== 0) return;

      isDown = true;
      hasDragged = false;
      startX = e.pageX - swiperContainer.offsetLeft;
      scrollLeft = swiperContainer.scrollLeft;

      // Desativa temporariamente o snap e o smooth para o arraste seguir o mouse instantaneamente
      swiperContainer.classList.remove("scroll-smooth", "snap-x");
    });

    swiperContainer.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();

      const x = e.pageX - swiperContainer.offsetLeft;
      const walk = (x - startX) * 1.5; // Multiplicador de velocidade do arraste

      // Se moveu mais de 5px, considera arraste (e não um clique simples)
      if (Math.abs(x - startX) > 5) {
        hasDragged = true;
      }

      swiperContainer.scrollLeft = scrollLeft - walk;
    });

    const stopDragging = () => {
      if (!isDown) return;
      isDown = false;
      swiperContainer.classList.add("scroll-smooth", "snap-x");
    };

    swiperContainer.addEventListener("mouseup", stopDragging);
    swiperContainer.addEventListener("mouseleave", stopDragging);

    // Impede que soltar o mouse após arrastar selecione o card sem querer
    swiperContainer.addEventListener("click", (e) => {
      if (hasDragged) {
        e.stopImmediatePropagation();
        e.preventDefault();
        hasDragged = false;
      }
    }, true);
  }

  // Inicializa no primeiro projeto SEM rolar a página
  selectProject(0, false);
});


  const copyBtn = document.getElementById('copy-email-btn');
  const email = 'simelyasouzabrito@gmail.com';

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(email).then(() => {
      const textoOriginal = copyBtn.textContent.trim();
      copyBtn.textContent = 'Copiado!';

      setTimeout(() => {
        copyBtn.textContent = textoOriginal;
      }, 2000);
    });
  });

 const header = document.getElementById("main-header");
  let lastScrollY = window.scrollY;

  if (header) {
    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;

      // 1. Distância mínima do topo para começar a esconder (ex: 100px)
      if (currentScrollY <= 100) {
        header.classList.remove("-translate-y-full");
        lastScrollY = currentScrollY;
        return;
      }

      // 2. Sensibilidade: quantos pixels precisa rolar para ativar (ex: 15px)
      if (Math.abs(currentScrollY - lastScrollY) < 15) return;

      if (currentScrollY > lastScrollY) {
        header.classList.add("-translate-y-full");
      } else {
        header.classList.remove("-translate-y-full");
      }

      lastScrollY = currentScrollY;
    }, { passive: true });
  }
document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.scroll);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });