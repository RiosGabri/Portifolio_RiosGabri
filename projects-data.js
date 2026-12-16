const projetos = [
    {
        id: "medtag",
        destaque: false,
        semestre: "2025.2",
        inicio: "2025-08",
        repo: "https://github.com/LuisHigino/Projetos-1-G10",
        tecnologias: ["Arduino", "C++", "Python", "Flask", "HTML", "CSS", "JavaScript"],
        badge: { pt: "RFID + Web", en: "RFID + Web" },
        pt: {
            titulo: "MedTag",
            subtitulo: "Contagem de Medicamentos por RFID",
            periodo: "Ago/2025 até Dez/2025",
            duracao: "5 meses",
            resumo: "Protótipo de contagem de medicamentos por RFID, com identificação de unidades de Paracetamol e Buscopan e atualização das quantidades em um painel web.",
            descricao: "O MedTag é um protótipo de monitoramento de medicamentos voltado ao contexto hospitalar. Utiliza leitores RFID conectados a placas Arduino para identificar e contabilizar unidades de Paracetamol e Buscopan, evitando contagens duplicadas. Os dados são transmitidos via comunicação serial para uma aplicação em Python com Flask, que disponibiliza as quantidades em uma interface web atualizada periodicamente."
        },
        en: {
            titulo: "MedTag",
            subtitulo: "Medication Counting with RFID",
            periodo: "Aug/2025 to Dec/2025",
            duracao: "5 months",
            resumo: "RFID medication-counting prototype that identifies Paracetamol and Buscopan units and updates their quantities on a web dashboard.",
            descricao: "MedTag is a medication-monitoring prototype designed for the hospital setting. It uses RFID readers connected to Arduino boards to identify and count Paracetamol and Buscopan units, preventing duplicate counts. Data is transmitted over serial communication to a Python application built with Flask, which exposes the quantities in a periodically updated web interface."
        }
    },
    {
        id: "adocao-mais",
        destaque: false,
        semestre: "2025.2",
        inicio: "2025-10",
        repo: "https://github.com/eduardommb/fp-crud-animais",
        tecnologias: ["Python", "Flask", "HTML", "CSS"],
        badge: { pt: "CRUD + Web", en: "CRUD + Web" },
        pt: {
            titulo: "Adoção+",
            subtitulo: "Sistema de Gestão de Animais",
            periodo: "Out/2025 até Nov/2025",
            duracao: "2 meses",
            resumo: "Aplicação de gerenciamento veterinário e de adoções, com cadastro de animais e adotantes, controle de cuidados e sugestões personalizadas para apoiar o processo de adoção.",
            descricao: "O Adoção+ é um sistema de gerenciamento veterinário e de adoções, desenvolvido com opções de uso via terminal e interface web. Permite cadastrar, consultar, editar e remover informações de animais e possíveis adotantes, além de registrar cuidados e atividades com datas e responsáveis. Também oferece sugestões personalizadas de perfil de adotante, compatibilidade e cuidados especiais, considerando as características de cada animal."
        },
        en: {
            titulo: "Adoção+",
            subtitulo: "Animal Management System",
            periodo: "Oct/2025 to Nov/2025",
            duracao: "2 months",
            resumo: "Veterinary and adoption management application with records for animals and adopters, care tracking, and personalized suggestions to support the adoption process.",
            descricao: "Adoção+ is a veterinary and adoption management system developed with both terminal and web interface options. It allows users to create, view, edit, and delete information about animals and prospective adopters, and to log care and activities with dates and responsible people. It also offers personalized suggestions for adopter profiles, compatibility, and special care based on each animal's characteristics."
        }
    },
    {
        id: "math",
        destaque: false,
        semestre: "2025.2",
        inicio: "2025-10",
        repo: "https://github.com/LarissaGiovanna/math",
        tecnologias: ["Python", "NumPy", "SymPy", "Matplotlib"],
        badge: { pt: "Métodos numéricos", en: "Numerical methods" },
        pt: {
            titulo: "Math",
            subtitulo: "Métodos Numéricos e Cálculo",
            periodo: "Out/2025 até Dez/2025",
            duracao: "3 meses",
            resumo: "Aplicações em Python que utilizam métodos numéricos para encontrar raízes de funções e calcular áreas de piscinas com formatos irregulares.",
            descricao: "O Math reúne aplicações desenvolvidas para aplicar conceitos de Cálculo na resolução de problemas computacionais. O repositório inclui uma implementação do Método da Bisseção para encontrar raízes aproximadas de funções e o AreaPiscina, uma aplicação que calcula áreas de piscinas irregulares utilizando interpolação de Lagrange, integração e o Método do Trapézio. Os resultados podem ser comparados e visualizados por meio de gráficos."
        },
        en: {
            titulo: "Math",
            subtitulo: "Numerical Methods and Calculus",
            periodo: "Oct/2025 to Dec/2025",
            duracao: "3 months",
            resumo: "Python applications that use numerical methods to find function roots and calculate the areas of irregularly shaped pools.",
            descricao: "Math brings together applications developed to apply Calculus concepts to computational problem-solving. The repository includes an implementation of the Bisection Method to find approximate roots of functions and AreaPiscina, an application that calculates the area of irregular pools using Lagrange interpolation, integration, and the Trapezoidal Method. Results can be compared and visualized through charts."
        }
    },
    {
        id: "arca-ensina",
        destaque: true,
        semestre: "2026.1",
        inicio: "2026-02",
        repo: "https://github.com/ArcaEnsina/Arca_Ensina",
        tecnologias: ["Python", "Django", "Django REST Framework", "PostgreSQL", "React", "TypeScript", "Vite", "Docker"],
        badge: { pt: "Tech Lead · 3 meses", en: "Tech Lead · 3 months" },
        pt: {
            titulo: "ARCA Ensina",
            subtitulo: "Plataforma de Apoio à Prática Clínica",
            periodo: "Fev/2026 até Jun/2026",
            duracao: "5 meses",
            resumo: "Plataforma web voltada a pediatras intensivistas, que centraliza protocolos médicos e oferece ferramentas de apoio à prática clínica, como calculadoras de medicamentos e consulta offline.",
            descricao: "O ARCA Ensina é uma aplicação web multiplataforma destinada a pediatras intensivistas, reunindo protocolos médicos, calculadoras de medicamentos, bulário digital e ferramentas de apoio aos fluxos clínicos. A plataforma também oferece funcionalidades offline e recursos de exportação de dados para pesquisa. Atuei como Tech Lead por três meses, com foco no desenvolvimento backend utilizando Python, Django e Django REST Framework, contribuindo para a implementação de regras de negócio, APIs, operações com o banco de dados e testes automatizados."
        },
        en: {
            titulo: "ARCA Ensina",
            subtitulo: "Clinical Practice Support Platform",
            periodo: "Feb/2026 to Jun/2026",
            duracao: "5 months",
            resumo: "Web platform for pediatric intensivists that centralizes medical protocols and offers clinical practice support tools such as medication calculators and offline access.",
            descricao: "ARCA Ensina is a cross-platform web application for pediatric intensivists, bringing together medical protocols, medication calculators, a digital drug reference, and tools to support clinical workflows. The platform also offers offline features and data export resources for research. I served as Tech Lead for three months, focusing on backend development with Python, Django, and Django REST Framework, and contributed to implementing business rules, APIs, database operations, and automated tests."
        }
    },
    {
        id: "organizei",
        destaque: false,
        semestre: "2026.1",
        inicio: "2026-03",
        repo: "https://github.com/DoctahW/organizei",
        tecnologias: ["Python", "Django", "PostgreSQL", "HTML", "CSS", "JavaScript", "GitHub Actions"],
        badge: { pt: "Backend", en: "Backend" },
        pt: {
            titulo: "Organizei",
            subtitulo: "Plataforma de Gestão Financeira Pessoal",
            periodo: "Mar/2026 até Mai/2026",
            duracao: "3 meses",
            resumo: "Aplicação web de gestão financeira pessoal para registrar receitas e despesas, acompanhar contas e organizar orçamentos, metas, investimentos e assinaturas recorrentes.",
            descricao: "O Organizei é uma plataforma de gestão financeira pessoal que centraliza o controle de receitas e despesas, contas bancárias, categorização de transações, orçamentos, metas de consumo e investimentos. Também permite gerenciar despesas fixas e assinaturas recorrentes, além de acompanhar o fluxo financeiro por meio de um dashboard. Desenvolvido em equipe com Django, o projeto conta com banco de dados relacional, testes automatizados e integração contínua. Minha atuação foi principalmente no backend, com participação full stack na implementação da funcionalidade de despesas recorrentes durante a etapa final do projeto."
        },
        en: {
            titulo: "Organizei",
            subtitulo: "Personal Finance Management Platform",
            periodo: "Mar/2026 to May/2026",
            duracao: "3 months",
            resumo: "Personal finance web application to record income and expenses, track accounts, and organize budgets, goals, investments, and recurring subscriptions.",
            descricao: "Organizei is a personal finance management platform that centralizes income and expense tracking, bank accounts, transaction categorization, budgets, spending goals, and investments. It also supports managing fixed expenses and recurring subscriptions, as well as monitoring cash flow through a dashboard. Developed as a team project with Django, the project includes a relational database, automated tests, and continuous integration. My work was primarily on the backend, with full-stack participation in implementing the recurring expenses feature during the final stage of the project."
        }
    },
    {
        id: "lamuvi",
        destaque: false,
        semestre: "2026.1",
        inicio: "2026-03",
        repo: "https://github.com/RiosGabri/Lamuvi",
        tecnologias: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite"],
        badge: { pt: "Full Stack", en: "Full Stack" },
        pt: {
            titulo: "Lamuvi",
            subtitulo: "Diário Pessoal de Filmes",
            periodo: "Mar/2026 até Jun/2026",
            duracao: "4 meses",
            resumo: "Diário digital de cinema para catalogar filmes, registrar avaliações e resenhas e acompanhar o histórico de filmes assistidos em um perfil pessoal.",
            descricao: "O Lamuvi é uma aplicação de diário de filmes com uma proposta privada e minimalista, voltada ao registro e à organização de experiências cinematográficas. Permite explorar um catálogo de filmes, pesquisar por títulos e gêneros, registrar avaliações e resenhas e acompanhar o histórico pessoal por meio de um perfil personalizável. O projeto também incorpora funcionalidades de acessibilidade e recursos de autenticação, com backend desenvolvido em Node.js e Express e persistência em SQLite."
        },
        en: {
            titulo: "Lamuvi",
            subtitulo: "Personal Movie Diary",
            periodo: "Mar/2026 to Jun/2026",
            duracao: "4 months",
            resumo: "Digital film diary to catalog movies, record ratings and reviews, and track watched films in a personal profile.",
            descricao: "Lamuvi is a movie diary application with a private, minimalist approach, designed for recording and organizing film experiences. It lets users browse a movie catalog, search by title and genre, record ratings and reviews, and track personal history through a customizable profile. The project also includes accessibility features and authentication resources, with a backend built in Node.js and Express and persistence in SQLite."
        }
    },
    {
        id: "watermelon-game",
        destaque: false,
        semestre: "2026.1",
        inicio: "2026-04",
        repo: "https://github.com/RiosGabri/Watermelon_Game",
        tecnologias: ["C", "Raylib", "Chipmunk2D", "CMake"],
        badge: { pt: "Jogo 2D", en: "2D Game" },
        pt: {
            titulo: "Watermelon Game",
            subtitulo: "Jogo de Combinação de Frutas",
            periodo: "Abr/2026 até Jun/2026",
            duracao: "3 meses",
            resumo: "Jogo 2D em que o jogador combina frutas iguais para formar outras maiores, acumular pontos e alcançar o objetivo de criar uma melancia.",
            descricao: "O Watermelon Game é um jogo 2D inspirado na mecânica de combinação de frutas. O jogador controla a posição e o lançamento das frutas, que se fundem ao colidir com outras do mesmo tipo, formando frutas maiores e aumentando a pontuação. A partida também apresenta obstáculos com efeitos próprios, como bombas, cogumelos e pimentas, além de um limite que determina a condição de derrota. O projeto utiliza simulação física para controlar as colisões e interações entre os elementos do jogo."
        },
        en: {
            titulo: "Watermelon Game",
            subtitulo: "Fruit-Matching Game",
            periodo: "Apr/2026 to Jun/2026",
            duracao: "3 months",
            resumo: "2D game where the player combines matching fruits to create larger ones, earn points, and reach the goal of making a watermelon.",
            descricao: "Watermelon Game is a 2D game inspired by fruit-matching mechanics. The player controls the position and release of fruits, which merge when colliding with others of the same type, forming larger fruits and increasing the score. The game also features obstacles with unique effects, such as bombs, mushrooms, and peppers, plus a limit that determines the losing condition. The project uses physics simulation to control collisions and interactions between game elements."
        }
    },
    {
        id: "jardim-sentinela",
        destaque: true,
        semestre: "2026.2",
        inicio: "2026-07",
        repo: "https://github.com/JardimSentinela/Jardim_Sentinela",
        tecnologias: ["C++", "ESP32", "PlatformIO", "Wokwi", "Java", "Spring Boot", "React", "TypeScript", "Vite"],
        badge: { pt: "1º lugar · Aries 2026", en: "1st place · Aries 2026" },
        pt: {
            titulo: "Jardim Sentinela",
            subtitulo: "Monitoramento de Jardins de Chuva",
            periodo: "Jul/2026 até atual",
            duracao: "Em andamento",
            resumo: "Projeto de adaptação climática urbana que combina jardins de chuva e sensores ESP32 para monitorar o nível da água, com integração a uma API e painel web. Conquistou o 1º lugar no Hackathon Aries 2026.",
            descricao: "O Jardim Sentinela é um projeto voltado à adaptação climática urbana, com foco em comunidades vulneráveis do Recife. A proposta combina jardins de chuva e sensoriamento local para acompanhar o nível da água e o comportamento de drenagem. O firmware desenvolvido para ESP32 é simulado no Wokwi e envia as leituras para uma API em Java e Spring Boot, que disponibiliza os dados para um dashboard desenvolvido com React e TypeScript. Minha atuação está voltada ao desenvolvimento do firmware. O projeto conquistou o 1º lugar no Hackathon Aries 2026."
        },
        en: {
            titulo: "Jardim Sentinela",
            subtitulo: "Rain Garden Monitoring",
            periodo: "Jul/2026 to present",
            duracao: "In progress",
            resumo: "Urban climate adaptation project that combines rain gardens and ESP32 sensors to monitor water levels, integrated with an API and web dashboard. It won 1st place at Hackathon Aries 2026.",
            descricao: "Jardim Sentinela is an urban climate adaptation project focused on vulnerable communities in Recife. The proposal combines rain gardens and local sensing to monitor water levels and drainage behavior. The firmware developed for ESP32 is simulated in Wokwi and sends readings to an API built with Java and Spring Boot, which makes the data available to a dashboard built with React and TypeScript. My work is focused on firmware development. The project won 1st place at Hackathon Aries 2026."
        }
    },
    {
        id: "ultimo-turno",
        destaque: false,
        semestre: "2026.2",
        inicio: "2026-10",
        repo: "https://github.com/RiosGabri/Ultimo-turno",
        tecnologias: ["C", "Raylib", "CMake", "Makefile", "Estruturas de Dados"],
        badge: { pt: "C + Raylib", en: "C + Raylib" },
        pt: {
            titulo: "O Último Turno",
            subtitulo: "Jogo de Investigação",
            periodo: "Out/2026 até Nov/2026",
            duracao: "2 meses",
            resumo: "Jogo de investigação em que o jogador assume o papel de Miss Marple ou Hercule Poirot para solucionar um assassinato por meio de interrogatórios, pistas e contradições.",
            descricao: "O Último Turno é um jogo de investigação desenvolvido em C para a disciplina de Algoritmos e Estruturas de Dados. Ambientado em uma fábrica inspirada no filme Tempos Modernos, o jogo coloca o jogador no papel de um detetive que precisa descobrir o responsável por um assassinato antes que o prazo ou a credibilidade acabem. A investigação envolve interrogatórios, análise de depoimentos, identificação de contradições e julgamento dos suspeitos. O projeto possui interface gráfica com Raylib e uma versão alternativa para terminal, além de utilizar diferentes estruturas de dados, como listas simplesmente encadeadas, duplamente encadeadas e circulares."
        },
        en: {
            titulo: "O Último Turno",
            subtitulo: "Investigation Game",
            periodo: "Oct/2026 to Nov/2026",
            duracao: "2 months",
            resumo: "Investigation game in which the player takes on the role of Miss Marple or Hercule Poirot to solve a murder through interrogations, clues, and contradictions.",
            descricao: "O Último Turno is an investigation game developed in C for the Algorithms and Data Structures course. Set in a factory inspired by the film Modern Times, the game puts the player in the role of a detective who must find out who is responsible for a murder before time or credibility runs out. The investigation involves interrogations, analyzing testimonies, identifying contradictions, and judging suspects. The project features a graphical interface built with Raylib and an alternative terminal version, and uses different data structures such as singly linked lists, doubly linked lists, and circular linked lists."
        }
    },
    {
        id: "cinedata",
        destaque: false,
        semestre: "2026.2",
        inicio: "2026-09",
        repo: "https://github.com/RiosGabri/CineData",
        tecnologias: ["Python", "Databricks", "PySpark", "SQL", "Delta Lake"],
        badge: { pt: "Engenharia de dados", en: "Data engineering" },
        pt: {
            titulo: "CineData",
            subtitulo: "Pipeline de Engenharia de Dados",
            periodo: "Set/2026 até Set/2026",
            duracao: "1 mês",
            resumo: "Pipeline de dados desenvolvido no Databricks para processar informações de filmes do TMDB e IMDb, utilizando a Arquitetura Medalhão e organizando os dados em um modelo dimensional.",
            descricao: "O CineData foi desenvolvido como a primeira atividade da trilha V(dev) do Rocket Lab 2026.2, promovido pela Visagio. O projeto implementa um pipeline ETL no Databricks, utilizando a Arquitetura Medalhão para organizar os dados em três camadas: Bronze, Silver e Gold. O processo envolve ingestão, limpeza, padronização e transformação de informações provenientes de bases do TMDB e IMDb. Na camada Gold, os dados são organizados em um Star Schema, preparado para consultas analíticas e integração com soluções de inteligência artificial."
        },
        en: {
            titulo: "CineData",
            subtitulo: "Data Engineering Pipeline",
            periodo: "Sep/2026 to Sep/2026",
            duracao: "1 month",
            resumo: "Data pipeline developed in Databricks to process movie information from TMDB and IMDb, using the Medallion Architecture and organizing data into a dimensional model.",
            descricao: "CineData was developed as the first activity of the V(dev) track of Rocket Lab 2026.2, promoted by Visagio. The project implements an ETL pipeline in Databricks, using the Medallion Architecture to organize data into three layers: Bronze, Silver, and Gold. The process involves ingesting, cleaning, standardizing, and transforming information from TMDB and IMDb databases. In the Gold layer, data is organized into a Star Schema, prepared for analytical queries and integration with artificial intelligence solutions."
        }
    },
    {
        id: "cinerocket",
        destaque: false,
        semestre: "2026.2",
        inicio: "2026-09",
        repo: "https://github.com/RiosGabri/CineRocket_rocketlab2026-2",
        tecnologias: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "SQLite", "React", "TypeScript", "Vite"],
        badge: { pt: "API + Web", en: "API + Web" },
        pt: {
            titulo: "CineRocket",
            subtitulo: "Sistema de Avaliação de Filmes",
            periodo: "Set/2026 até Set/2026",
            duracao: "1 mês",
            resumo: "Aplicação web para explorar um catálogo de filmes, pesquisar títulos e registrar avaliações com notas e resenhas individuais.",
            descricao: "O CineRocket foi desenvolvido como a segunda atividade da trilha V(dev) do Rocket Lab 2026.2. Inspirado em plataformas de avaliação de filmes, o sistema oferece um catálogo com busca e paginação, além de funcionalidades para cadastrar, editar e remover filmes. Também permite registrar avaliações individuais, com notas de 0 a 10 e resenhas. A aplicação conta com uma API desenvolvida em Python com FastAPI, persistência em SQLite e uma interface web construída com React e TypeScript."
        },
        en: {
            titulo: "CineRocket",
            subtitulo: "Movie Rating System",
            periodo: "Sep/2026 to Sep/2026",
            duracao: "1 month",
            resumo: "Web application to browse a movie catalog, search for titles, and record ratings with individual scores and reviews.",
            descricao: "CineRocket was developed as the second activity of the V(dev) track of Rocket Lab 2026.2. Inspired by movie rating platforms, the system offers a catalog with search and pagination, as well as features to create, edit, and delete movies. It also allows users to record individual ratings with scores from 0 to 10 and reviews. The application includes an API built in Python with FastAPI, persistence in SQLite, and a web interface built with React and TypeScript."
        }
    },
    {
        id: "v-energy-grid-360",
        destaque: true,
        semestre: "2026.2",
        inicio: "2026-10",
        repo: "https://github.com/luizfnogueira/RL-26.2-Case-Final-",
        tecnologias: ["Python", "Databricks", "PySpark", "SQL", "PostgreSQL", "FastAPI", "React", "TypeScript", "Pydantic", "Docker"],
        badge: { pt: "Full Stack", en: "Full Stack" },
        pt: {
            titulo: "V-Energy Grid 360",
            subtitulo: "Plataforma de Inteligência Analítica",
            periodo: "Out/2026 até Nov/2026",
            duracao: "2 meses",
            resumo: "Plataforma integrada para análise e gestão de uma distribuidora de energia, reunindo engenharia de dados, dashboards operacionais, diagnóstico financeiro e ferramentas de inteligência artificial.",
            descricao: "O V-Energy Grid 360 foi desenvolvido como case final do Rocket Lab 2026.2, promovido pela Visagio. A plataforma reúne dados operacionais e comerciais de uma distribuidora de energia fictícia para apoiar a tomada de decisões, integrando pipeline no Databricks (Arquitetura Medalhão), PostgreSQL, API em FastAPI e portal em React com TypeScript. Minha atuação concentrou-se no backend e no frontend do fluxo de inspeções e análise. No backend, implementei o ciclo de vida das ordens de inspeção (contratos Pydantic, transições de estado, histórico, prevenção de duplicidade no PostgreSQL e testes) e a fila de unidades consumidoras integrada à camada Gold, com filtros, paginação e classificação de ações. No frontend, desenvolvi as telas da fila e de ordens, a exportação em CSV com proteção contra injeção de fórmulas, a comparação de indicadores por recortes e períodos sincronizada na URL e melhorias de interface, como tema claro/escuro e responsividade."
        },
        en: {
            titulo: "V-Energy Grid 360",
            subtitulo: "Analytical Intelligence Platform",
            periodo: "Oct/2026 to Nov/2026",
            duracao: "2 months",
            resumo: "Integrated platform for analysis and management of an energy distributor, combining data engineering, operational dashboards, financial diagnostics, and artificial intelligence tools.",
            descricao: "V-Energy Grid 360 was developed as the final case of Rocket Lab 2026.2, promoted by Visagio. The platform brings together operational and commercial data from a fictional energy distributor to support decision-making, integrating a Databricks pipeline (Medallion Architecture), PostgreSQL, a FastAPI backend, and a React and TypeScript web portal. My work focused on the backend and frontend of the inspection and analytics workflows. On the backend, I implemented the inspection order lifecycle (Pydantic contracts, state transitions, change history, duplicate prevention in PostgreSQL, and tests) and the consumer unit queue integrated with the Gold layer, with filtering, pagination, and action classification. On the frontend, I built the queue and order management screens, CSV export with formula-injection protection, URL-synced indicator comparisons across segments and periods, and UI improvements including light/dark theme switching and responsiveness."
        }
    },
    {
        id: "rios",
        destaque: true,
        semestre: "2026.2",
        inicio: "2026-10",
        repo: "https://github.com/LarissaGiovanna/riOS",
        tecnologias: ["Linux", "Debian", "Bash", "ADB", "scrcpy", "systemd"],
        badge: { pt: "Em hiato", en: "On hold" },
        pt: {
            titulo: "riOS",
            subtitulo: "Estação DeX para Netbook",
            periodo: "Out/2026 até Nov/2026",
            duracao: "2 meses",
            resumo: "Projeto de reaproveitamento de um netbook antigo como estação dedicada ao Samsung DeX, utilizando Linux e uma conexão USB para integrar a tela e os periféricos do equipamento ao celular.",
            descricao: "O riOS é um projeto que busca transformar um netbook Asus Eee PC 1015BX em uma estação dedicada ao Samsung DeX. A proposta mantém o processamento no celular, enquanto o netbook funciona como terminal para exibir a interface e receber entradas do teclado e trackpad por meio de uma conexão USB. A arquitetura prevê uma imagem personalizada baseada em Debian 13, com ambiente gráfico leve, ADB e scrcpy, além de um serviço responsável por iniciar e gerenciar a sessão automaticamente. Durante o desenvolvimento, foram implementados e validados componentes como o daemon de sessão, a interface de linha de comando e os serviços de inicialização em uma VM Debian 13. A validação com o aparelho real e a construção da imagem final ainda estão pendentes. Atualmente, o projeto encontra-se em hiato por tempo indeterminado."
        },
        en: {
            titulo: "riOS",
            subtitulo: "DeX Station for a Netbook",
            periodo: "Oct/2026 to Nov/2026",
            duracao: "2 months",
            resumo: "Project to repurpose an old netbook as a dedicated Samsung DeX station, using Linux and a USB connection to integrate the device's screen and peripherals with the phone.",
            descricao: "riOS is a project that aims to transform an Asus Eee PC 1015BX netbook into a dedicated Samsung DeX station. The proposal keeps processing on the phone while the netbook works as a terminal to display the interface and receive keyboard and trackpad input over a USB connection. The architecture calls for a custom image based on Debian 13, with a lightweight graphical environment, ADB, and scrcpy, plus a service responsible for starting and managing the session automatically. During development, components such as the session daemon, command-line interface, and startup services were implemented and validated in a Debian 13 VM. Validation with the actual device and building the final image are still pending. The project is currently on hold indefinitely."
        }
    },
    {
        id: "genai",
        destaque: false,
        semestre: "2026.2",
        inicio: "2026-10",
        repo: "https://github.com/RiosGabri/GenAI",
        tecnologias: ["Python", "OpenRouter", "LLM", "SQL", "SQLite"],
        badge: { pt: "Text-to-SQL", en: "Text-to-SQL" },
        pt: {
            titulo: "GenAI",
            subtitulo: "Agente de Consulta Text-to-SQL",
            periodo: "Out/2026 até Out/2026",
            duracao: "1 mês",
            resumo: "Agente de inteligência artificial que interpreta perguntas em português, gera consultas SQL de leitura e apresenta os resultados obtidos a partir de um banco de dados de filmes.",
            descricao: "O GenAI foi desenvolvido como a terceira atividade da trilha V(dev) do Rocket Lab 2026.2. O projeto consiste em um agente que recebe perguntas em português e utiliza um modelo de linguagem, por meio da API do OpenRouter, para transformá-las em consultas SQL. As consultas passam por mecanismos de validação que restringem a execução a operações de leitura, antes de serem executadas em um banco SQLite. Os resultados são apresentados em formato de tabela, acompanhados de uma explicação em linguagem natural. O agente também conta com recursos como leitura dinâmica do esquema do banco, limite de linhas, tempo máximo de execução e tentativas de correção de consultas inválidas."
        },
        en: {
            titulo: "GenAI",
            subtitulo: "Text-to-SQL Query Agent",
            periodo: "Oct/2026 to Oct/2026",
            duracao: "1 month",
            resumo: "Artificial intelligence agent that interprets questions in Portuguese, generates read-only SQL queries, and presents the results obtained from a movie database.",
            descricao: "GenAI was developed as the third activity of the V(dev) track of Rocket Lab 2026.2. The project consists of an agent that receives questions in Portuguese and uses a language model through the OpenRouter API to transform them into SQL queries. The queries go through validation mechanisms that restrict execution to read operations before being run against a SQLite database. Results are presented in a table format, accompanied by a natural-language explanation. The agent also includes features such as dynamic reading of the database schema, row limits, maximum execution time, and retry attempts to correct invalid queries."
        }
    }
];
