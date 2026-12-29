const projetosCompletos = [

    // ecoflow
    {
        id: "ecoflow",
        titulo: "EcoFlow",
        descricao: "Sistema completo de gestão financeira pessoal, com controle de rendas, despesas, categorias, relatórios e recursos baseados em Inteligência Artificial.",
        descricaoLonga: "O EcoFlow começou como um projeto de estudos para colocar em prática meus conhecimentos de PHP e MySQL. Conforme o sistema cresceu, passei a utilizá-lo para explorar conceitos mais avançados de desenvolvimento web, como organização de código, arquitetura, autenticação, segurança, integração com Inteligência Artificial e experiência do usuário. Depois de refazer boa parte do projeto, disponibilizei o sistema gratuitamente para amigos e conhecidos utilizarem no dia a dia. O feedback dessas pessoas passou a orientar novas funcionalidades e melhorias, fazendo com que o projeto deixasse de ser apenas um exercício de programação e se tornasse uma aplicação utilizada de forma real há mais de um ano. Até hoje continuo fazendo melhorias e corrigindo problemas com base no uso real do sistema.",
        imagens: [
            "/img/projetos/ecoflow/1.png",
            "/img/projetos/ecoflow/2.png",
            "/img/projetos/ecoflow/3.png",
            "/img/projetos/ecoflow/4.png",
        ],
        destaque: "em uso real",
        categoria: "sistema",
        funcao: "Full Stack",
        status: "Em Produção",
        ano: "2025",
        tags: ["PHP", "MySQL", "Tailwind CSS", "JavaScript", "I.A."],
        funcionalidades: [
            "Lançamentos de rendas e despesas",
            "Categorias personalizadas",
            "Relatórios anuais",
            "Dashboard com gráficos e I.A.",
            "Autenticação de usuários"
        ],
        deploy: "https://ecoflow.kesug.com/"
    },

    // walyflix
    {
        id: "walyflix",
        titulo: "WalyFlix",
        descricao: "Plataforma de streaming inspirada em serviços como a Netflix, com catálogo dinâmico, filmes, séries, autenticação e player de vídeo.",
        descricaoLonga: "O WalyFlix foi o primeiro projeto que desenvolvi depois de começar a estudar PHP e marcou uma etapa importante na minha evolução como desenvolvedor. A ideia era criar uma plataforma de streaming inspirada na Netflix para aprender, na prática, como trabalhar com banco de dados, sessões, autenticação e conteúdo dinâmico. O projeto começou com um catálogo simples de filmes e evoluiu para incluir séries, sistema de Minha Lista, páginas dinâmicas e integração com player de vídeo. Mesmo sendo originalmente um projeto de estudos, continuo voltando ao código para implementar melhorias e testar novas ideias, tornando o WalyFlix uma espécie de laboratório pessoal para desenvolvimento web.",
        imagens: [
            "/img/projetos/walyflix/1.png",
            "/img/projetos/walyflix/2.png",
            "/img/projetos/walyflix/3.png",
            "/img/projetos/walyflix/4.png",
            "/img/projetos/walyflix/5.png",
            "/img/projetos/walyflix/6.png",
        ],
        categoria: "sistema",
        funcao: "Full Stack",
        status: "Em Desenvolvimento",
        ano: "2024",
        tags: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
        funcionalidades: [
            "Catálogo dinâmico de filmes",
            "Catálogo dinâmico de séries",
            "Sistema de Minha Lista",
            "Sistema de autenticação",
            "Player de vídeo integrado",
            "Interface responsiva"
        ],
        deploy: "https://walyflix.kesug.com/"
    },

    // cantina
    {
        id: "cantina",
        titulo: "Cantina da ETEC",
        descricao: "Sistema de PDV desenvolvido sob medida para uma cantina escolar, com vendas rápidas, controle de estoque e painel administrativo.",
        descricaoLonga: "A Cantina da ETEC surgiu de uma necessidade real: agilizar as vendas e facilitar o controle de produtos de uma cantina escolar. Desenvolvido em parceria com um amigo, o sistema conta com PDV e painel administrativo para gerenciar produtos, estoque e vendas. Foi uma experiência importante de desenvolvimento de uma solução sob medida para um cliente real, atualmente em produção.",
        imagens: [
            "/img/projetos/cantina/1.png",
            "/img/projetos/cantina/2.png",
            "/img/projetos/cantina/3.png",
            "/img/projetos/cantina/4.png",
            "/img/projetos/cantina/5.png"
        ],
        destaque: "em produção",
        categoria: "sistema",
        funcao: "Full Stack",
        status: "Em Produção",
        ano: "2025",
        tags: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
        funcionalidades: [
            "Ponto de venda (PDV) rápido",
            "Controle de estoque",
            "Registro de vendas diárias",
            "Painel administrativo",
            "Estrutura SaaS"
        ],
        deploy: "https://cantinaetec.com.br/"
    },

    // lumina
    {
        id: "lumina",
        titulo: "Lumina",
        descricao: "Sistema web de recomendação de livros baseado em gêneros literários, feito em Java como projeto acadêmico, com uma versão monolítica em MVC e outra em API REST com JWT.",
        descricaoLonga: "O Lumina foi um projeto acadêmico em Java para recomendar livros conforme os gêneros escolhidos pelos usuários. Desenvolvido inicialmente em arquitetura MVC, posteriormente ganhou uma versão com API REST, autenticação JWT e front-end separado. Também implementei permissões por perfil e Docker Compose, ampliando minha experiência com diferentes arquiteturas e tecnologias.",
        imagens: [
            "/img/projetos/lumina/1.png",
            "/img/projetos/lumina/2.png",
            "/img/projetos/lumina/3.png",
            "/img/projetos/lumina/4.png",
            "/img/projetos/lumina/5.png",
            "/img/projetos/lumina/6.png"
        ],
        destaque: "api rest",
        categoria: "sistema",
        funcao: "Full Stack",
        status: "Finalizado",
        ano: "2026",
        tags: ["Java", "Servlets", "JSP", "API REST", "JWT", "MySQL", "Docker", "Tailwind CSS"],
        funcionalidades: [
            "Recomendação baseada nos gêneros favoritos",
            "Gerenciamento de livros, gêneros e usuários",
            "API REST com JSON",
            "Autenticação com JWT e permissões por perfil",
            "Front-end em JSP consumindo a API",
            "Dashboard administrativo com gráficos",
            "Ambiente completo com Docker Compose",
            "Versão monolítica em MVC"
        ],
        repositorios: [
            { rotulo: "Versão API REST", url: "https://github.com/oCrazyoff/trabalho-mvc-java/tree/api-rest-dev" },
            { rotulo: "Versão monolítica", url: "https://github.com/oCrazyoff/trabalho-mvc-java" }
        ]
    },

    // tcc - adoção de pets
    {
        id: "tcc",
        titulo: "TCC - Mais Patinhas",
        descricao: "Plataforma de adoção de pets desenvolvida em equipe como TCC, com API REST em Laravel, front-end em React e back-end e front-end separados com Docker.",
        descricaoLonga: "O Mais Patinhas é o meu Trabalho de Conclusão de Curso em Sistemas de Informação, desenvolvido em equipe com mais dois integrantes. A plataforma conecta pessoas que querem adotar, doar ou reencontrar pets: é possível publicar animais para doação, registrar pets perdidos ou encontrados com busca por região e conversar em tempo real pelo chat. Todas as publicações passam pela validação de um administrador, e apenas as aprovadas ficam visíveis ao público. O sistema é uma API REST em Laravel com autenticação via Sanctum, consumida por uma SPA em React, e todo o ambiente (API, front-end, banco MySQL e servidor de WebSocket) roda em containers com Docker Compose. Minha atuação foi no back-end: ajudei a estruturar e desenvolver diversas rotas da API, configurei o ambiente com Docker e participei da documentação. O projeto me deu experiência com Laravel, arquitetura desacoplada e trabalho em equipe com divisão clara de responsabilidades.",
        imagens: [
            "/img/projetos/tcc/1.png",
            "/img/projetos/tcc/2.png",
            "/img/projetos/tcc/3.png",
            "/img/projetos/tcc/4.png"
        ],
        destaque: "tcc",
        categoria: "sistema",
        funcao: "Back-end",
        status: "Finalizado",
        ano: "2026",
        tags: ["Laravel", "PHP", "API REST", "Sanctum", "React", "MySQL", "Docker"],
        funcionalidades: [
            "Adoção e doação de pets",
            "Registro de pets perdidos e encontrados com busca por região",
            "Chat em tempo real com WebSocket (Laravel Reverb)",
            "Moderação: admin aprova cada publicação antes de ir ao público",
            "Perfil com estatísticas (pets adotados, doados, encontrados)",
            "Avaliação pós-adoção",
            "Favoritar, pausar e renovar anúncios",
            "Autenticação com Sanctum e verificação de e-mail",
            "Upload de fotos dos pets e avatar",
            "Ambiente completo com Docker Compose (API, front, MySQL e WebSocket)",
            "Documentação do projeto e coleção no Postman"
        ],
        github: "https://github.com/RuanParreira/maispatinhas-tcc"
    },

    // taco torto
    {
        id: "taco-torto",
        titulo: "Taco Torto",
        descricao: "Jogo de sinuca 3D roguelike com cartas que mudam as regras da mesa, modo história e partidas online entre navegador e Android.",
        descricaoLonga: "O Taco Torto mistura sinuca com cartas que bagunçam a partida: cada jogador monta um deck de 5 ou 6 cartas, ganha giz encaçapando bolas e gasta esse giz para se ajudar ou atrapalhar o adversário. São 31 cartas e 6 poderes, além de bolas especiais que congelam o pano ou fazem a mesa inteira tombar. Dá para jogar o modo história, que começa em um boteco e passa por adversários com taco, mesa e poder próprios, enfrentar bots em 1v1, 2v2 ou campeonato, e criar salas online com código ou link de convite. O jogo é feito na Godot com GDScript e usa uma física 2D própria, separada da parte visual em 3D. O online funciona por WebSocket, com um servidor de salas na Cloudflare, e a mesma sala aceita quem está no navegador e quem está no aplicativo Android. Cada versão é gerada e publicada automaticamente pelo GitHub Actions. O projeto segue em desenvolvimento, rumo à versão 1.0.",
        imagens: [
            "/img/projetos/taco-torto/1.webp",
            "/img/projetos/taco-torto/2.webp",
            "/img/projetos/taco-torto/3.webp",
            "/img/projetos/taco-torto/4.webp",
            "/img/projetos/taco-torto/5.webp",
            "/img/projetos/taco-torto/6.webp",
        ],
        destaque: "no ar",
        categoria: "jogo",
        funcao: "Desenvolvedor de Jogos",
        status: "Em Desenvolvimento",
        ano: "2026",
        tags: ["Godot", "GDScript", "WebSocket", "Cloudflare Workers", "GitHub Actions"],
        funcionalidades: [
            "31 cartas e 6 poderes que mudam a partida",
            "Modo história com adversários e chefes",
            "Salas online 1v1 e 2v2 por código ou link",
            "Torneios de 4 ou 8 jogadores",
            "Partidas contra bots",
            "Personalização de personagem, taco e mesa",
            "Versões para navegador e Android"
        ],
        github: "https://github.com/oCrazyoff/baianinho",
        deploy: "https://ocrazyoff.github.io/baianinho/"
    },

    // planet clicker
    {
        id: "planet-clicker",
        titulo: "Planet Clicker",
        descricao: "Jogo incremental espacial com 10 planetas, itens que orbitam o planeta, eventos aleatórios e uma árvore de melhorias permanentes dentro de um buraco negro.",
        descricaoLonga: "O Planet Clicker nasceu para aprofundar meus conhecimentos em JavaScript e foi refeito do zero em dezembro de 2026, com TypeScript, Svelte 5 e PixiJS. Inspirado em jogos incrementais, leva o jogador por 10 planetas, com itens que aparecem em volta deles, eventos aleatórios e uma árvore de 27 melhorias permanentes dentro de um buraco negro. O projeto conta com testes automatizados da economia, um simulador para ajustar o ritmo do jogo e publicação automática no GitHub Pages.",
        imagens: [
            "/img/projetos/planet/1.webp",
            "/img/projetos/planet/2.webp",
            "/img/projetos/planet/3.webp",
            "/img/projetos/planet/4.webp",
            "/img/projetos/planet/5.webp",
        ],
        destaque: "no ar",
        categoria: "jogo",
        funcao: "Front-end",
        status: "Em Desenvolvimento",
        ano: "2024",
        tags: ["TypeScript", "Svelte", "PixiJS", "GSAP", "Vite"],
        funcionalidades: [
            "10 planetas com visual e bônus próprios",
            "10 itens que aparecem em volta do planeta",
            "62 upgrades e 69 conquistas",
            "Prestígio com árvore de melhorias permanentes",
            "Eventos: OVNIs, meteoros, constelações e auroras",
            "Interface adaptada para celular",
            "Salvamento local"
        ],
        github: "https://github.com/oCrazyoff/planet-clicker",
        deploy: "https://ocrazyoff.github.io/planet-clicker/"
    },

    // sgac
    {
        id: "sgac",
        titulo: "SGAC",
        descricao: "Plataforma para gerenciamento de voluntários, eventos e doações, desenvolvida em equipe como projeto acadêmico.",
        descricaoLonga: "O SGAC foi desenvolvido em equipe durante um projeto acadêmico do ENTEC. A plataforma centraliza o gerenciamento de voluntários, eventos e doações de iniciativas comunitárias. Participei diretamente da programação com outros três integrantes, adquirindo experiência em desenvolvimento colaborativo, divisão de responsabilidades e organização de sistemas.",
        imagens: [
            "/img/projetos/sgac/1.webp",
            "/img/projetos/sgac/2.webp",
            "/img/projetos/sgac/3.webp",
            "/img/projetos/sgac/4.webp",
            "/img/projetos/sgac/5.webp"
        ],
        categoria: "sistema",
        funcao: "Full Stack",
        status: "Finalizado",
        ano: "2024",
        tags: ["PHP", "CSS", "JavaScript", "MySQL"],
        funcionalidades: [
            "Cadastro de voluntários",
            "Gestão de eventos",
            "Controle de doações",
            "Relatórios de atividades",
            "Sistema de autenticação"
        ],
        github: "https://github.com/oCrazyoff/sgac"
    },

    // isainfo
    {
        id: "isainfo",
        titulo: "IsaInfo",
        descricao: "Site institucional desenvolvido em equipe para uma provedora de internet, com foco na divulgação dos serviços e no contato direto com clientes pelo WhatsApp.",
        descricaoLonga: "O IsaInfo foi desenvolvido em parceria com um amigo para uma provedora de internet da nossa cidade. O objetivo era criar um site institucional acessível para divulgar os serviços e facilitar o contato de clientes pelo WhatsApp. O projeto proporcionou experiência com atendimento às necessidades de um cliente real e entrega de uma solução com objetivo comercial.",
        imagens: [
            "/img/projetos/isainfo/1.png",
            "/img/projetos/isainfo/2.png",
            "/img/projetos/isainfo/3.png",
            "/img/projetos/isainfo/4.png"
        ],
        categoria: "website",
        funcao: "Desenvolvedor Web",
        status: "Finalizado",
        ano: "2025",
        tags: ["HTML", "CSS", "JavaScript"],
        funcionalidades: [
            "Apresentação dos serviços da provedora",
            "Divulgação da empresa na internet",
            "Redirecionamento para atendimento via WhatsApp",
            "Interface baseada nas referências do cliente",
            "Hospedagem no servidor do cliente"
        ],
        deploy: "https://www.isainfofibra.com.br",
        github: "https://github.com/LeandroArantesDev/isainfo-site"
    },

    // homelab
    {
        id: "homelab",
        titulo: "Homelab ZimaOS",
        descricao: "Servidor doméstico baseado em ZimaOS para hospedar serviços, aplicações, armazenamento e automações em uma infraestrutura própria.",
        descricaoLonga: "Meu homelab começou com o reaproveitamento de um notebook antigo e evoluiu para uma infraestrutura própria baseada em ZimaOS. Utilizo Docker para hospedar aplicações, automações, armazenamento, serviços de mídia e servidores de jogos. O projeto me permite praticar Linux, redes, DNS, containers, gerenciamento de recursos e acesso remoto.",
        imagens: [
            "/img/projetos/homelab/1.jpg",
            "/img/projetos/homelab/2.png",
            "/img/projetos/homelab/3.png",
            "/img/projetos/homelab/4.png",
        ],
        destaque: "em uso real",
        categoria: "infraestrutura",
        funcao: "DevOps / Infra",
        status: "Em Produção",
        ano: "2026",
        tags: ["ZimaOS", "Docker", "Linux", "Tailscale", "Self-hosting"],
        funcionalidades: [
            "Hospedagem de aplicações em containers",
            "Gerenciamento de armazenamento",
            "Serviços de mídia e arquivos",
            "Servidores de jogos",
            "Acesso remoto com Tailscale",
            "Infraestrutura self-hosted"
        ]
    },

    // n8n AI
    {
        id: "n8n-ai",
        titulo: "Bot de IA com n8n",
        descricao: "Assistente pessoal baseado em Inteligência Artificial, desenvolvido com n8n para automatizar tarefas e interagir por diferentes canais.",
        descricaoLonga: "Desenvolvi um assistente pessoal utilizando n8n e modelos de Inteligência Artificial, integrado a canais como o Telegram. O bot consegue interpretar mensagens, manter contexto, utilizar memórias e executar ferramentas para automatizar tarefas. O projeto também funciona como laboratório para explorar agentes, APIs, workflows e diferentes provedores de IA.",
        imagens: [
            "/img/projetos/n8n/1.jpg",
            "/img/projetos/n8n/2.png",
            "/img/projetos/n8n/3.png",
            "/img/projetos/n8n/4.png",
        ],
        destaque: "em uso real",
        categoria: "ia",
        funcao: "Automação / I.A.",
        status: "Em Desenvolvimento",
        ano: "2026",
        tags: ["n8n", "I.A.", "OpenRouter", "Docker", "APIs"],
        funcionalidades: [
            "Conversação com modelos de I.A.",
            "Memória e contexto de conversas",
            "Execução de ferramentas",
            "Automação de workflows",
            "Integração com APIs",
            "Integração com diferentes canais"
        ]
    },

    // immich
    {
        id: "immich",
        titulo: "Google Photos Caseiro (Immich)",
        descricao: "Sistema pessoal de armazenamento e organização de fotos e vídeos, hospedado localmente para centralizar as mídias da família.",
        descricaoLonga: "Implementei o Immich no meu servidor para centralizar fotos e vídeos da família, criando uma alternativa própria ao Google Fotos. A solução oferece organização de mídias, reconhecimento, busca e acesso remoto. Sua configuração envolveu Docker, armazenamento, permissões, rede e backups, proporcionando experiência com hospedagem e administração de dados em infraestrutura própria.",
        imagens: [
            "/img/projetos/immich/1.jpg",
            "/img/projetos/immich/2.png",
            "/img/projetos/immich/3.png",
            "/img/projetos/immich/4.png"
        ],
        destaque: "em uso real",
        categoria: "infraestrutura",
        funcao: "Self-hosting / Infra",
        status: "Em Produção",
        ano: "2026",
        tags: ["Immich", "Docker", "Linux", "Tailscale", "Self-hosting"],
        funcionalidades: [
            "Armazenamento centralizado de fotos e vídeos",
            "Acesso remoto",
            "Organização automática de mídias",
            "Reconhecimento e busca de pessoas",
            "Upload de dispositivos",
            "Hospedagem própria"
        ]
    },

    // adguard
    {
        id: "adguard",
        titulo: "Bloqueador de anúncios AdGuard",
        descricao: "Servidor DNS próprio com AdGuard Home que bloqueia anúncios e rastreadores em todos os dispositivos conectados ao Wi-Fi de casa, sem instalar nada neles.",
        descricaoLonga: "Configurei o AdGuard Home no meu servidor para bloquear anúncios e rastreadores em toda a rede doméstica. Funcionando como servidor DNS, ele aplica os filtros automaticamente em celulares, TVs, computadores e outros dispositivos conectados ao Wi-Fi, sem precisar instalar nada individualmente. O projeto envolveu Docker, DNS, DHCP e gerenciamento de regras de filtragem.",
        imagens: [
            "/img/projetos/adguard/1.png",
            "/img/projetos/adguard/2.png",
            "/img/projetos/adguard/4.png",
            "/img/projetos/adguard/3.png",
        ],
        destaque: "em uso real",
        categoria: "infraestrutura",
        funcao: "Self-hosting / Infra",
        status: "Em Produção",
        ano: "2025",
        tags: ["AdGuard Home", "DNS", "Docker", "Linux", "Self-hosting"],
        funcionalidades: [
            "Bloqueio de anúncios e rastreadores em toda a rede",
            "DNS configurado direto no modem (DHCP)",
            "Funciona em qualquer dispositivo do Wi-Fi, sem instalar nada",
            "Listas de bloqueio e regras de filtragem personalizadas",
            "Estatísticas e logs de consultas DNS",
            "Hospedagem própria"
        ]
    },

    // servidor de minecraft
    {
        id: "minecraft",
        titulo: "Servidor de Minecraft",
        descricao: "Servidor de Minecraft Java com Fabric hospedado em casa, onde amigos de Java e Bedrock jogam juntos, com whitelist e backups automáticos feitos pelo n8n.",
        descricaoLonga: "Hospedo um servidor Minecraft Java com Fabric no meu homelab, permitindo que amigos de Java e Bedrock joguem juntos com Geyser e Floodgate. Utilizo playit.gg para acesso externo e mods de otimização para manter o desempenho em hardware modesto. Também automatizei backups, restauração e gerenciamento da whitelist com n8n, colocando em prática conhecimentos de infraestrutura, redes e automação.",
        imagens: [
            "/img/projetos/minecraft/1.webp",
            "/img/projetos/minecraft/2.png",
            "/img/projetos/minecraft/3.png",
        ],
        destaque: "em uso real",
        categoria: "jogo",
        funcao: "Self-hosting / Infra",
        status: "Em Produção",
        ano: "2025",
        tags: ["Minecraft Java", "Fabric", "Docker", "n8n", "playit.gg", "Self-hosting"],
        funcionalidades: [
            "Servidor Minecraft Java com Fabric e mods de otimização",
            "Jogadores de Java e Bedrock no mesmo mundo (Geyser + Floodgate)",
            "Acesso dos amigos via túnel do playit.gg",
            "Backup diário automático do mundo",
            "Restauração do backup pelo n8n",
            "Whitelist gerenciada por workflow",
            "Mods de LOD para enxergar mais longe",
            "Hospedagem própria"
        ]
    }
];


// ==========================================
// ELEMENTOS DO DOM
// ==========================================

const containerProjetos = document.getElementById("container-projetos");
const contadorItens = document.getElementById("contador-itens");
const btnContainer = document.querySelector("#categorias .btn-container");

// ==========================================
// RENDERIZAR CARDS
// ==========================================

function criarCardProjeto(projeto) {
    // número fixo do projeto na lista completa (não muda ao filtrar)
    const numero = String(projetosCompletos.indexOf(projeto) + 1).padStart(2, "0");

    // Verifica se há um array de imagens, senão usa a imagem única como array
    const imagens = projeto.imagens || [projeto.img];

    return `
        <a class="card-projeto group flex flex-col bg-card border border-borda hover:border-principal/60" href="/projeto/?id=${encodeURIComponent(projeto.id)}" data-id="${projeto.id}" data-categoria="${projeto.categoria}">
            <div class="relative h-56 overflow-hidden bg-superficie border-b border-borda">
                <span class="absolute left-3 top-3 z-10 px-2 py-0.5 bg-principal text-black font-jetbrains text-[11px] font-bold">${numero}</span>
                <span class="absolute right-3 top-3 z-10 px-2 py-0.5 bg-fundo border border-borda font-jetbrains text-[10px] uppercase tracking-widest">${projeto.categoria}</span>
                <img class="w-full h-full object-cover object-top group-hover:scale-105"
                    src="${imagens[0] || projeto.img}" alt="Print do projeto ${projeto.titulo}">
            </div>

            <div class="flex flex-col gap-4 flex-1 p-5">
                <div class="flex items-baseline justify-between gap-3">
                    <h3 class="text-xl font-bold uppercase tracking-tight">${projeto.titulo}</h3>
                    <span class="text-xs text-cinza font-jetbrains">${projeto.ano}</span>
                </div>

                <p class="text-sm text-white/60 leading-relaxed">${projeto.descricao}</p>

                <div class="flex flex-wrap gap-2 mt-auto">
                    ${projeto.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
                </div>

                <p class="flex items-center gap-2 pt-4 border-t border-borda text-principal font-jetbrains text-xs font-bold uppercase tracking-wider group-hover:gap-4">
                    ver projeto <i class="bi bi-arrow-right"></i>
                </p>
            </div>
        </a>
    `;
}

function renderizarProjetos(categoria = "todos") {
    const filtrados = categoria === "todos"
        ? projetosCompletos
        : projetosCompletos.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());

    containerProjetos.innerHTML = filtrados
        .map(criarCardProjeto)
        .join("");

    // atualizar contador
    if (contadorItens) {
        contadorItens.innerHTML = `<span class="text-principal font-bold">${filtrados.length}</span> / ${projetosCompletos.length} ITENS`;
    }
}

// ==========================================
// RENDERIZAR BOTÕES DE CATEGORIAS DINAMICAMENTE
// ==========================================

function renderizarCategorias(categoriaInicial) {
    if (!btnContainer) return;

    // Busca todas as categorias dos projetos e extrai valores únicos
    const categoriasUnicas = [...new Set(projetosCompletos.map(p => p.categoria.toLowerCase()))];
    const todasCategorias = ["todos", ...categoriasUnicas];

    btnContainer.innerHTML = todasCategorias.map(cat => {
        const isAtivo = cat === categoriaInicial ? "atual" : "";
        return `
            <button class="${isAtivo} text-xs font-bold uppercase tracking-wider px-3 py-2 border border-borda font-jetbrains hover:border-principal hover:text-principal cursor-pointer">
                ${cat}
            </button>
        `;
    }).join("");

    const botoes = btnContainer.querySelectorAll("button");

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            botoes.forEach(b => b.classList.remove("atual"));
            botao.classList.add("atual");

            const categoria = botao.textContent.trim().toLowerCase();
            renderizarProjetos(categoria);
        });
    });
}

// ==========================================
// INICIALIZAÇÃO (só na página /projetos)
// ==========================================

if (containerProjetos) {
    // categoria vinda da url (ex: /projetos?categoria=infraestrutura)
    const categoriaUrl = new URLSearchParams(location.search).get("categoria")?.toLowerCase();
    const categoriaInicial = projetosCompletos.some(p => p.categoria === categoriaUrl) ? categoriaUrl : "todos";

    // Renderizar botões e projetos na carga inicial
    renderizarCategorias(categoriaInicial);
    renderizarProjetos(categoriaInicial);
}
