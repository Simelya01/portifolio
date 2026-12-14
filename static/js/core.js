document.addEventListener("DOMContentLoaded", () => {
  const featuredContainer = document.getElementById("featured-project");
  const swiperContainer = document.getElementById("projects-swiper");
  const counterEl = document.getElementById("project-counter");
  const prevBtn = document.getElementById("prev-project");
  const nextBtn = document.getElementById("next-project");

  if (!featuredContainer || !swiperContainer || typeof projectsData === "undefined") return;

  let activeIndex = 0;

  // Renderiza o projeto em destaque na parte superior do card grande
  function renderFeatured(index) {
    const project = projectsData[index];
    const caseNumber = String(index + 1).padStart(2, "0");

    if (counterEl) {
      counterEl.textContent = `${caseNumber} / ${String(projectsData.length).padStart(2, "0")}`;
    }

    const techsHTML = project.techs
      .map(
        (tech) =>
          `<span class="px-3 py-1 rounded-md bg-[#040711] text-slate-200 border border-white/10 text-xs font-mono">${tech}</span>`
      )
      .join("");

    // Imagem grande ou banner técnico estilizado
    const mediaHTML = project.image
      ? `<img 
           src="${project.image}" 
           alt="${project.title}" 
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
           class="w-full h-full object-cover"
         >
         <div style="display:none;" class="w-full h-full bg-gradient-to-br from-[#0D142B] via-[#080D1B] to-[#1E0913] flex-col items-center justify-center p-8 text-center">
           <span class="px-3 py-1 rounded-md bg-black/40 border border-rose-500/30 text-rose-400 font-mono text-xs mb-3">&lt;/${project.techs[0]}&gt;</span>
           <p class="text-sm font-mono text-slate-300">${project.title}</p>
         </div>`
      : `<div class="w-full h-full bg-gradient-to-br from-[#0D142B] via-[#080D1B] to-[#1E0913] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
           <div class="absolute inset-0 opacity-20 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:18px_18px]"></div>
           <span class="relative px-3.5 py-1.5 rounded-md bg-black/50 border border-rose-500/40 text-rose-400 font-mono text-xs mb-3">
             &lt;/${project.techs[0]}&gt;
           </span>
           <p class="relative text-base font-bold text-white">${project.title}</p>
           <p class="relative text-xs font-mono text-slate-400 mt-1">${project.badge}</p>
         </div>`;

    let linksHTML = "";
    if (project.repoUrl) {
      linksHTML += `
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" 
           class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1021] hover:bg-[#111833] text-white text-xs font-semibold border border-white/15 hover:border-rose-500/60 transition-all">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
          Ver Código no GitHub
        </a>`;
    }
    if (project.liveUrl) {
      linksHTML += `
        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" 
           class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-xs font-semibold transition-all shadow-[0_0_20px_rgba(225,29,72,0.35)]">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          Acessar Projeto Online
        </a>`;
    }
    if (!project.repoUrl && !project.liveUrl) {
      linksHTML += `
        <span class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#040711] border border-white/10 text-xs font-mono text-slate-300">
          <span class="w-2 h-2 rounded-full bg-amber-500"></span>
          ${project.statusText || "Projeto Interno"}
        </span>`;
    }

    featuredContainer.innerHTML = `
      <!-- Coluna da Imagem (7 colunas) -->
      <div class="lg:col-span-7 relative h-64 sm:h-80 lg:h-[360px] bg-[#040711] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
        ${mediaHTML}
        <span class="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#040711]/90 border border-rose-600/50 text-rose-400 text-xs font-mono font-semibold backdrop-blur-md">
          CASE ${caseNumber}
        </span>
      </div>

      <!-- Coluna de Detalhes (5 colunas) -->
      <div class="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-3">
            <span class="text-xs font-mono uppercase tracking-wider text-rose-400">
              ${project.badge}
            </span>
          </div>

          <h3 class="text-2xl md:text-3xl font-bold text-white mb-4">
            ${project.title}
          </h3>

          <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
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

  // Renderiza a trilha horizontal (Swiper) com os 5 cards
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

    // Adiciona clique nos cards da trilha horizontal
    document.querySelectorAll(".swiper-item").forEach((item) => {
      item.addEventListener("click", () => {
        const newIndex = Number(item.getAttribute("data-index"));
        selectProject(newIndex);
      });
    });
  }

 // Atualiza seleção e centraliza apenas a trilha horizontal (sem rolar a página inteira)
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

  // Botões de seta Anterior / Próximo (passando true para rolar o carrossel horizontal)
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

      // Se estiver bem no topo da página, garante que a barra esteja visível
      if (currentScrollY <= 80) {
        header.classList.remove("-translate-y-full");
        lastScrollY = currentScrollY;
        return;
      }

      // Evita disparos por micro-movimentos (especialmente no mobile)
      if (Math.abs(currentScrollY - lastScrollY) < 8) return;

      if (currentScrollY > lastScrollY) {
        // Rolando para baixo -> sobe a navbar para fora da tela
        header.classList.add("-translate-y-full");
      } else {
        // Rolando para cima -> traz a navbar de volta
        header.classList.remove("-translate-y-full");
      }

      lastScrollY = currentScrollY;
    }, { passive: true });
  }