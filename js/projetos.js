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
        descricaoLonga: "A Cantina da ETEC surgiu de uma necessidade real. Eu e um amigo percebemos que a cantina da escola precisava de uma solução própria para agilizar as vendas e facilitar o controle dos produtos. A partir disso, decidimos transformar o problema em um projeto real e desenvolvemos um sistema sob medida para a rotina da cantina. O sistema foi pensado para que as vendas pudessem ser registradas rapidamente durante os horários de maior movimento, enquanto o painel administrativo permite acompanhar produtos, estoque e vendas. O projeto também marcou uma evolução importante na minha experiência profissional, pois deixou de ser apenas um projeto de estudo e passou a ser um sistema utilizado por um cliente real em produção.",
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
        descricaoLonga: "O Lumina foi desenvolvido como um trabalho acadêmico e representou meu primeiro contato mais aprofundado com desenvolvimento web utilizando Java. O projeto consiste em uma plataforma capaz de recomendar livros de acordo com os gêneros escolhidos pelo usuário, além de permitir o gerenciamento de livros, gêneros e usuários. Trabalhei no projeto em conjunto com um colega, dividindo ideias, planejamento e desenvolvimento. A primeira versão foi construída como uma aplicação monolítica em arquitetura MVC, com Servlets, JSP e JDBC. Depois, reestruturei o sistema em dois projetos separados: uma API REST que concentra as regras de negócio e o acesso ao banco, recebendo e devolvendo JSON, e uma interface em JSP que consome essa API. A autenticação passou a ser feita com tokens JWT, com rotas protegidas por filtro e permissões por perfil, e todo o ambiente (MySQL, back-end, front-end e phpMyAdmin) sobe com Docker Compose. As duas versões continuam disponíveis em branches diferentes do repositório, o que me permitiu comparar na prática as vantagens de cada arquitetura. Mais do que o sistema final, o projeto foi importante para ampliar minha experiência para além do ecossistema PHP e entender como separar responsabilidades entre back-end e front-end.",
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

    // planet clicker
    {
        id: "planet-clicker",
        titulo: "Planet Clicker",
        descricao: "Jogo incremental desenvolvido em JavaScript puro, com progressão por planetas, upgrades e sistema de salvamento local.",
        descricaoLonga: "O Planet Clicker foi um dos primeiros projetos em que me propus a estudar JavaScript de forma mais profunda. Sempre gostei de jogos incrementais e decidi transformar esse interesse em um projeto próprio para entender como criar lógica de progressão, interações e sistemas de recompensa diretamente no navegador. O jogo utiliza JavaScript puro para controlar toda a lógica, desde os cliques e upgrades até a progressão entre planetas. Mesmo sendo um projeto relativamente simples, ele foi importante para desenvolver minha capacidade de estruturar lógica no front-end e entender melhor a manipulação do DOM e o armazenamento de dados no navegador. Até hoje volto ao projeto ocasionalmente para implementar pequenas melhorias e experimentar novas ideias.",
        imagens: [
            "/img/projetos/planet/1.png",
            "/img/projetos/planet/2.png",
            "/img/projetos/planet/3.png",
        ],
        destaque: "no ar",
        categoria: "jogo",
        funcao: "Front-end",
        status: "Em Desenvolvimento",
        ano: "2024",
        tags: ["HTML", "CSS", "JavaScript"],
        funcionalidades: [
            "Sistema de cliques progressivo",
            "Upgrades e power-ups",
            "Progressão por planetas",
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
        descricaoLonga: "O SGAC foi desenvolvido em equipe durante a faculdade para um projeto do ENTEC. A proposta era criar uma plataforma capaz de centralizar o gerenciamento de voluntários, eventos e doações de iniciativas comunitárias. Participei diretamente da programação junto com outros três integrantes, enquanto os demais membros da equipe ficaram responsáveis por planejamento, documentação e apresentação. Trabalhar em um projeto com várias pessoas foi uma experiência importante para entender melhor divisão de responsabilidades, desenvolvimento colaborativo e organização de um sistema maior. O projeto também me ajudou a perceber a importância de transformar requisitos abstratos em funcionalidades concretas e de manter o código organizado mesmo quando várias pessoas estão trabalhando na mesma aplicação.",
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
        descricaoLonga: "O IsaInfo foi desenvolvido em 2025 em parceria com um amigo, a partir de uma oportunidade real de negócio. Um proprietário de uma provedora de internet da nossa cidade precisava de um site para divulgar seus serviços e facilitar o contato com potenciais clientes, mas os orçamentos que havia recebido estavam acima do que pretendia investir. Vimos nessa oportunidade a possibilidade de oferecer uma solução mais acessível, conquistar nosso primeiro cliente nesse tipo de projeto e adquirir experiência prática com um trabalho real. Com base nas referências fornecidas pelo cliente, desenvolvemos o site de acordo com suas necessidades, priorizando a apresentação dos serviços e o direcionamento dos visitantes para o WhatsApp da empresa. Após a conclusão, o próprio cliente ficou responsável pela hospedagem em seu servidor. Esse projeto foi uma experiência importante para entender como transformar as necessidades de um cliente em uma solução funcional, trabalhar em parceria e entregar um produto que atendesse a um objetivo comercial concreto.",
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
        descricaoLonga: "Meu homelab começou como uma forma de reaproveitar um notebook antigo e acabou se tornando uma infraestrutura própria para executar diversos projetos e serviços. Utilizo o ZimaOS como base para administrar containers, armazenamento e aplicações, transformando o equipamento em um pequeno servidor doméstico. Nele mantenho serviços como automações, armazenamento de arquivos, gerenciamento de mídia, servidores de jogos e outras aplicações que utilizo no meu dia a dia. A experiência também me levou a estudar conceitos que normalmente não aparecem tanto no desenvolvimento web tradicional, como Docker, redes, DNS, volumes, permissões, portas, gerenciamento de recursos e acesso remoto com Tailscale. O homelab funciona, na prática, como um ambiente pessoal onde posso testar tecnologias, hospedar projetos e aprender sobre infraestrutura enquanto resolvo problemas reais.",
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
        descricaoLonga: "Este projeto nasceu da ideia de criar um assistente pessoal capaz de fazer mais do que simplesmente responder mensagens. Utilizando o n8n como plataforma de automação, desenvolvi uma estrutura que conecta modelos de Inteligência Artificial a diferentes serviços e canais de comunicação como o Telegram. O bot consegue interpretar mensagens, manter contexto das conversas, utilizar memórias e executar ferramentas para realizar diferentes tarefas. A arquitetura também foi pensada para permitir a troca de modelos de IA conforme a necessidade, utilizando APIs e provedores como o OpenRouter. Durante o desenvolvimento, passei a trabalhar com conceitos de agentes, memória, contexto, automação de workflows, integração de APIs e processamento de mensagens. O projeto continua evoluindo conforme novas ideias e necessidades aparecem, funcionando também como meu laboratório pessoal para experimentar aplicações práticas de IA.",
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
        descricaoLonga: "O Immich faz parte da minha infraestrutura pessoal e foi implementado para resolver um problema bastante comum: a grande quantidade de fotos e vídeos espalhados entre diferentes celulares e serviços de nuvem. Utilizando o Immich hospedado no meu próprio servidor, centralizei as mídias da minha família em um único ambiente, com acesso remoto e recursos de organização semelhantes aos encontrados em serviços como o Google Fotos. A solução me permitiu ter maior controle sobre os arquivos e sobre onde eles ficam armazenados, além de utilizar recursos de reconhecimento e organização de mídia. A implementação também envolveu configuração de armazenamento, containers Docker, permissões, rede e acesso remoto. Mais do que simplesmente instalar uma aplicação, o projeto me ensinou sobre a responsabilidade de manter dados pessoais em uma infraestrutura própria e sobre a importância de pensar em armazenamento, disponibilidade e backups.",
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
        descricaoLonga: "O AdGuard Home faz parte da minha infraestrutura pessoal e foi implementado para bloquear anúncios e rastreadores em toda a rede da minha casa, e não apenas em um navegador ou aparelho. Ele roda em containers Docker no meu próprio servidor e funciona como servidor DNS da rede: configurei o modem para distribuir o IP do servidor como DNS via DHCP, então qualquer dispositivo que se conecta ao Wi-Fi (celulares, TVs, notebooks, videogames) passa a ter o bloqueio automaticamente, sem precisar de extensão ou configuração individual. A solução me deu mais controle e visibilidade sobre o que a rede consulta, com estatísticas e logs de requisições, além de deixar a navegação mais limpa e rápida. A implementação envolveu configuração de containers, rede, DNS e DHCP no modem, listas de bloqueio e regras de filtragem. Mais do que instalar uma ferramenta, o projeto me ensinou como o DNS funciona na prática e a importância de pensar na disponibilidade do serviço, já que, se o servidor cair, toda a rede fica sem resolução de nomes.",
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
        descricaoLonga: "O servidor de Minecraft nasceu como um projeto para jogar com meus amigos em um mundo só nosso, com controle total sobre mods, regras e acessos. Ele roda em Docker (imagem itzg com Fabric) em um notebook antigo, no ZimaOS, e por isso precisei instalar mais um pente de memória de 4 gigas e usar mods de otimização, limitar a distância de renderização e ajustar memória e CPU para ter um jogo estável em um hardware modesto. Para quem joga de longe, usei o playit.gg para criar um túnel e liberar o acesso dos amigos sem expor o IP da minha casa. Com o Geyser e o Floodgate, jogadores de Bedrock também entram no mesmo servidor Java. Também usei mods como Voxy e LOD Server Support para o mundo carregar mais longe, além do SkinRestorer para as skins. Automatizei a administração com o n8n: um backup diário do mundo, que mantém os 7 mais recentes, e um fluxo de restauração do último backup. Esse backup se mostrou necessário quando o servidor sofreu um griefing e perdi parte do mundo, então a whitelist, que também controlo por um workflow do n8n, passou a ser tratada com mais cuidado. O projeto me ensinou sobre otimização de recursos, redes e tunelamento, automação e a importância de ter backups testados.",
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
