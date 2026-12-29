// página de detalhe de um projeto: /projeto/?id=ecoflow (dados vêm de projetos.js)
(() => {
    const main = document.getElementById("projeto");
    const id = new URLSearchParams(location.search).get("id");
    const indice = projetosCompletos.findIndex(p => p.id === id);

    // id inválido → volta para a lista de projetos
    if (indice === -1) {
        location.replace("/projetos");
        return;
    }

    const projeto = projetosCompletos[indice];
    const total = projetosCompletos.length;
    const anterior = projetosCompletos[(indice - 1 + total) % total];
    const proximo = projetosCompletos[(indice + 1) % total];

    const doisDigitos = n => String(n).padStart(2, "0");
    const numero = doisDigitos(indice + 1);
    const imagens = projeto.imagens || [];
    const linkProjeto = p => `/projeto/?id=${encodeURIComponent(p.id)}`;

    // um ou mais repositórios (ex: Lumina tem a versão monolítica e a API REST)
    const repositorios = projeto.repositorios
        || (projeto.github ? [{ rotulo: "Código no GitHub", url: projeto.github }] : []);

    const corStatus = projeto.status === "Em Produção"
        ? "bg-green-500"
        : projeto.status === "Finalizado" ? "bg-sky-400" : "bg-principal";

    // título e descrição da aba
    document.title = `Walysson | ${projeto.titulo}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", projeto.descricao);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${projeto.titulo} | Walysson`);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", projeto.descricao);

    const linhaFicha = (rotulo, valor) => `
        <div class="flex items-center justify-between gap-4 py-3.5 border-b border-dashed border-borda last:border-b-0">
            <dt class="font-jetbrains text-[11px] uppercase tracking-widest text-cinza">${rotulo}</dt>
            <dd class="text-sm text-right">${valor}</dd>
        </div>
    `;

    main.innerHTML = `
        <!-- cabeçalho -->
        <section class="reveal">
            <div class="interface flex flex-col gap-6 pt-12 lg:pt-16 pb-10">
                <p class="font-jetbrains text-xs text-cinza">
                    ~/ arquivos / <a class="hover:text-principal" href="/projetos">projetos</a> / <span class="text-principal">${projeto.id}</span>
                </p>

                <div class="flex flex-wrap gap-2 font-jetbrains text-[11px] font-bold uppercase tracking-wider">
                    <span class="px-3 py-1.5 bg-principal text-black">${numero}</span>
                    <span class="px-3 py-1.5 border border-borda text-white/80">${projeto.categoria}</span>
                    <span class="px-3 py-1.5 border border-borda text-white/80">${projeto.ano}</span>
                    <span class="flex items-center gap-2 px-3 py-1.5 border border-borda text-white/80">
                        <span class="size-1.5 rounded-full ${corStatus}"></span> ${projeto.status}
                    </span>
                </div>

                <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <h1 class="text-5xl sm:text-6xl lg:text-8xl font-bold uppercase tracking-tight leading-[0.9] max-w-4xl">${projeto.titulo}</h1>

                    <div class="flex flex-wrap gap-3 shrink-0">
                        ${projeto.deploy ? `
                        <a class="btn-principal !py-4" href="${projeto.deploy}" target="_blank" rel="noopener">
                            Ver online <i class="bi bi-arrow-up-right"></i>
                        </a>` : ""}
                        ${repositorios.map(r => `
                        <a class="btn-contorno !py-4" href="${r.url}" target="_blank" rel="noopener">
                            ${r.rotulo} <i class="bi bi-github"></i>
                        </a>`).join("")}
                    </div>
                </div>

                <p class="text-lg lg:text-xl text-white/70 leading-relaxed max-w-3xl">${projeto.descricao}</p>
            </div>
        </section>

        <!-- galeria -->
        ${imagens.length ? `
        <section class="reveal delay-100" aria-label="Galeria">
            <div class="interface flex flex-col gap-3 pb-16 lg:pb-20">
                <div class="relative bg-card border border-borda overflow-hidden">
                    <img id="galeria-principal" class="block w-full aspect-video object-cover object-top select-none"
                        src="${imagens[0]}" alt="Tela 1 de ${projeto.titulo}" draggable="false">

                    <p class="absolute left-3 bottom-3 lg:left-4 lg:bottom-4 px-3 py-1.5 bg-fundo border border-borda font-jetbrains text-xs text-white/80">
                        <span id="galeria-atual" class="text-principal font-bold">01</span> / ${doisDigitos(imagens.length)}
                    </p>

                    ${imagens.length > 1 ? `
                    <div class="absolute right-3 bottom-3 lg:right-4 lg:bottom-4 flex gap-2">
                        <button id="galeria-anterior" type="button" aria-label="Imagem anterior"
                            class="flex items-center justify-center size-11 bg-fundo border border-borda hover:border-principal hover:text-principal cursor-pointer">
                            <i class="bi bi-chevron-left"></i>
                        </button>
                        <button id="galeria-proxima" type="button" aria-label="Próxima imagem"
                            class="flex items-center justify-center size-11 bg-principal border border-principal text-black hover:bg-fundo hover:text-principal cursor-pointer">
                            <i class="bi bi-chevron-right"></i>
                        </button>
                    </div>` : ""}
                </div>

                ${imagens.length > 1 ? `
                <div class="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                    ${imagens.map((img, i) => `
                    <button type="button" class="miniatura bg-card border-2 cursor-pointer" data-indice="${i}" aria-label="Ver imagem ${i + 1}">
                        <img class="block w-full aspect-[16/10] object-cover object-top" src="${img}" alt="" loading="lazy">
                    </button>`).join("")}
                </div>` : ""}
            </div>
        </section>` : ""}

        <!-- conteúdo -->
        <section class="border-t border-borda">
            <div class="interface grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start py-16 lg:py-20">
                <div class="reveal flex flex-col gap-12 min-w-0">
                    <div class="flex flex-col gap-4">
                        <p class="rotulo">// A história</p>
                        <p class="text-base lg:text-lg text-white/80 leading-relaxed lg:leading-loose">${projeto.descricaoLonga}</p>
                    </div>

                    ${projeto.funcionalidades?.length ? `
                    <div class="flex flex-col gap-4">
                        <p class="rotulo">// Funcionalidades</p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                            ${projeto.funcionalidades.map((f, i) => `
                            <div class="flex items-start gap-3 p-4 bg-card border border-borda">
                                <span class="font-jetbrains text-xs font-bold text-principal pt-0.5">${doisDigitos(i + 1)}</span>
                                <span class="text-sm lg:text-base text-white/90 leading-snug">${f}</span>
                            </div>`).join("")}
                        </div>
                    </div>` : ""}
                </div>

                <aside class="reveal delay-100 lg:sticky lg:top-24 bg-card border border-borda border-t-2 border-t-principal" aria-label="Ficha técnica">
                    <p class="px-6 py-5 border-b border-borda font-jetbrains text-xs font-bold uppercase tracking-widest">Ficha técnica</p>

                    <dl class="px-6 py-2">
                        ${linhaFicha("Função", projeto.funcao)}
                        ${linhaFicha("Status", projeto.status)}
                        ${linhaFicha("Ano", projeto.ano)}
                        ${linhaFicha("Categoria", `<span class="uppercase">${projeto.categoria}</span>`)}
                    </dl>

                    <div class="flex flex-col gap-3 px-6 pt-5 pb-6 border-t border-borda">
                        <p class="font-jetbrains text-[11px] uppercase tracking-widest text-cinza">Stack</p>
                        <div class="flex flex-wrap gap-2">
                            ${projeto.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
                        </div>
                        ${!projeto.deploy && !repositorios.length ? `
                        <p class="pt-2 text-sm text-cinza leading-relaxed">Projeto da minha infraestrutura pessoal — sem link público.</p>` : ""}
                    </div>
                </aside>
            </div>
        </section>

        <!-- anterior / próximo -->
        <nav class="grid grid-cols-1 md:grid-cols-2 border-t border-borda" aria-label="Outros projetos">
            <a class="group flex flex-col items-start gap-2 px-4 lg:px-12 py-10 lg:py-12 border-b md:border-b-0 md:border-r border-borda hover:bg-card" href="${linkProjeto(anterior)}">
                <span class="flex items-center gap-2 font-jetbrains text-xs uppercase tracking-widest text-cinza group-hover:gap-4">
                    <i class="bi bi-arrow-left"></i> Anterior
                </span>
                <span class="text-2xl lg:text-4xl font-bold uppercase tracking-tight">${anterior.titulo}</span>
            </a>
            <a class="group flex flex-col items-end gap-2 px-4 lg:px-12 py-10 lg:py-12 bg-principal text-black text-right hover:brightness-110" href="${linkProjeto(proximo)}">
                <span class="flex items-center gap-2 font-jetbrains text-xs font-bold uppercase tracking-widest group-hover:gap-4">
                    Próximo projeto <i class="bi bi-arrow-right"></i>
                </span>
                <span class="text-2xl lg:text-4xl font-bold uppercase tracking-tight">${proximo.titulo}</span>
            </a>
        </nav>
    `;

    // ==========================================
    // GALERIA
    // ==========================================
    if (imagens.length > 1) {
        const principal = document.getElementById("galeria-principal");
        const atual = document.getElementById("galeria-atual");
        const miniaturas = Array.from(document.querySelectorAll(".miniatura"));
        let indiceImagem = 0;

        const mostrar = i => {
            indiceImagem = (i + imagens.length) % imagens.length;
            principal.src = imagens[indiceImagem];
            principal.alt = `Tela ${indiceImagem + 1} de ${projeto.titulo}`;
            atual.textContent = doisDigitos(indiceImagem + 1);

            miniaturas.forEach((m, j) => {
                const ativa = j === indiceImagem;
                m.classList.toggle("border-principal", ativa);
                m.classList.toggle("border-borda", !ativa);
                m.classList.toggle("opacity-50", !ativa);
                m.setAttribute("aria-pressed", ativa);
            });
        };

        document.getElementById("galeria-anterior").addEventListener("click", () => mostrar(indiceImagem - 1));
        document.getElementById("galeria-proxima").addEventListener("click", () => mostrar(indiceImagem + 1));
        miniaturas.forEach(m => m.addEventListener("click", () => mostrar(Number(m.dataset.indice))));

        // arrastar para os lados no celular
        let inicioX = null;
        principal.addEventListener("touchstart", e => { inicioX = e.touches[0].clientX; }, { passive: true });
        principal.addEventListener("touchend", e => {
            if (inicioX === null) return;
            const delta = e.changedTouches[0].clientX - inicioX;
            if (Math.abs(delta) > 40) mostrar(indiceImagem + (delta < 0 ? 1 : -1));
            inicioX = null;
        });

        mostrar(0);
    }

    // ==========================================
    // ANIMAÇÃO REVEAL
    // ==========================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.01, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
})();
