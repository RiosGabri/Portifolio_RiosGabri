// Dados dos projetos exibidos em projects.html.
// Para adicionar um projeto, inclua um objeto neste array.
// A página ordena pela data de início (o primeiro "Mês/AAAA" de periodo)
// e usa a conclusão como desempate. A ordem do array só decide em caso de
// início e conclusão iguais.
//
// periodo:     "Mês/AAAA até Mês/AAAA", com o mês em 3 letras em português
//              (Jan, Fev, Mar, Abr, Mai, Jun, Jul, Ago, Set, Out, Nov, Dez).
//              O primeiro "Mês/AAAA" define o semestre do projeto
//              (Jan–Jun = AAAA.1, Jul–Dez = AAAA.2) e a ordem na linha do tempo.
//              O segundo é usado para desempatar projetos iniciados no mesmo mês.
// duracao:     tempo de duração do projeto.
// destaque:    true exibe o projeto também no bloco "Destaques" (manter 3 ou 4).
//              Ele continua aparecendo na linha do tempo, no seu semestre.
// tecnologias: lista de strings; pode ficar vazia.
// resumo:      uma ou duas linhas, exibidas no card.
// descricao:   texto completo, exibido no modal.
const projetos = [
    {
        titulo: "MedTag",
        subtitulo: "Contagem de Medicamentos por RFID",
        periodo: "Ago/2025 até Dez/2025",
        duracao: "5 meses",
        resumo: "Protótipo de contagem de medicamentos por RFID, com identificação de unidades de Paracetamol e Buscopan e atualização das quantidades em um painel web.",
        descricao: "O MedTag é um protótipo de monitoramento de medicamentos voltado ao contexto hospitalar. Utiliza leitores RFID conectados a placas Arduino para identificar e contabilizar unidades de Paracetamol e Buscopan, evitando contagens duplicadas. Os dados são transmitidos via comunicação serial para uma aplicação em Python com Flask, que disponibiliza as quantidades em uma interface web atualizada periodicamente.",
        tecnologias: ["Arduino", "C++", "Python", "Flask", "HTML", "CSS", "JavaScript"],
        repo: "https://github.com/LuisHigino/Projetos-1-G10",
        destaque: false
    },
    {
        titulo: "Adoção+",
        subtitulo: "Sistema de Gestão de Animais",
        periodo: "Out/2025 até Nov/2025",
        duracao: "2 meses",
        resumo: "Aplicação de gerenciamento veterinário e de adoções, com cadastro de animais e adotantes, controle de cuidados e sugestões personalizadas para apoiar o processo de adoção.",
        descricao: "O Adoção+ é um sistema de gerenciamento veterinário e de adoções, desenvolvido com opções de uso via terminal e interface web. Permite cadastrar, consultar, editar e remover informações de animais e possíveis adotantes, além de registrar cuidados e atividades com datas e responsáveis. Também oferece sugestões personalizadas de perfil de adotante, compatibilidade e cuidados especiais, considerando as características de cada animal.",
        tecnologias: ["Python", "Flask", "HTML", "CSS"],
        repo: "https://github.com/eduardommb/fp-crud-animais",
        destaque: false
    },
    {
        titulo: "Math",
        subtitulo: "Métodos Numéricos e Cálculo",
        periodo: "Out/2025 até Dez/2025",
        duracao: "3 meses",
        resumo: "Aplicações em Python que utilizam métodos numéricos para encontrar raízes de funções e calcular áreas de piscinas com formatos irregulares.",
        descricao: "O Math reúne aplicações desenvolvidas para aplicar conceitos de Cálculo na resolução de problemas computacionais. O repositório inclui uma implementação do Método da Bisseção para encontrar raízes aproximadas de funções e o AreaPiscina, uma aplicação que calcula áreas de piscinas irregulares utilizando interpolação de Lagrange, integração e o Método do Trapézio. Os resultados podem ser comparados e visualizados por meio de gráficos.",
        tecnologias: ["Python", "NumPy", "SymPy", "Matplotlib"],
        repo: "https://github.com/LarissaGiovanna/math",
        destaque: false
    },
    {
        titulo: "ARCA Ensina",
        subtitulo: "Plataforma de Apoio à Prática Clínica",
        periodo: "Fev/2026 até Jun/2026",
        duracao: "5 meses",
        resumo: "Plataforma web voltada a pediatras intensivistas, que centraliza protocolos médicos e oferece ferramentas de apoio à prática clínica, como calculadoras de medicamentos e consulta offline.",
        descricao: "O ARCA Ensina é uma aplicação web multiplataforma destinada a pediatras intensivistas, reunindo protocolos médicos, calculadoras de medicamentos, bulário digital e ferramentas de apoio aos fluxos clínicos. A plataforma também oferece funcionalidades offline e recursos de exportação de dados para pesquisa. Atuei como Tech Lead por três meses, com foco no desenvolvimento backend utilizando Python, Django e Django REST Framework, contribuindo para a implementação de regras de negócio, APIs, operações com o banco de dados e testes automatizados.",
        tecnologias: ["Python", "Django", "Django REST Framework", "PostgreSQL", "React", "TypeScript", "Vite", "Docker"],
        repo: "https://github.com/ArcaEnsina/Arca_Ensina",
        destaque: true
    },
    {
        titulo: "Organizei",
        subtitulo: "Plataforma de Gestão Financeira Pessoal",
        periodo: "Mar/2026 até Mai/2026",
        duracao: "3 meses",
        resumo: "Aplicação web de gestão financeira pessoal para registrar receitas e despesas, acompanhar contas e organizar orçamentos, metas, investimentos e assinaturas recorrentes.",
        descricao: "O Organizei é uma plataforma de gestão financeira pessoal que centraliza o controle de receitas e despesas, contas bancárias, categorização de transações, orçamentos, metas de consumo e investimentos. Também permite gerenciar despesas fixas e assinaturas recorrentes, além de acompanhar o fluxo financeiro por meio de um dashboard. Desenvolvido em equipe com Django, o projeto conta com banco de dados relacional, testes automatizados e integração contínua. Minha atuação foi principalmente no backend, com participação full stack na implementação da funcionalidade de despesas recorrentes durante a etapa final do projeto.",
        tecnologias: ["Python", "Django", "PostgreSQL", "HTML", "CSS", "JavaScript", "GitHub Actions"],
        repo: "https://github.com/DoctahW/organizei",
        destaque: false
    },
    {
        titulo: "Lamuvi",
        subtitulo: "Diário Pessoal de Filmes",
        periodo: "Mar/2026 até Jun/2026",
        duracao: "4 meses",
        resumo: "Diário digital de cinema para catalogar filmes, registrar avaliações e resenhas e acompanhar o histórico de filmes assistidos em um perfil pessoal.",
        descricao: "O Lamuvi é uma aplicação de diário de filmes com uma proposta privada e minimalista, voltada ao registro e à organização de experiências cinematográficas. Permite explorar um catálogo de filmes, pesquisar por títulos e gêneros, registrar avaliações e resenhas e acompanhar o histórico pessoal por meio de um perfil personalizável. O projeto também incorpora funcionalidades de acessibilidade e recursos de autenticação, com backend desenvolvido em Node.js e Express e persistência em SQLite.",
        tecnologias: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite"],
        repo: "https://github.com/RiosGabri/Lamuvi",
        destaque: false
    },
    {
        titulo: "Watermelon Game",
        subtitulo: "Jogo de Combinação de Frutas",
        periodo: "Abr/2026 até Jun/2026",
        duracao: "3 meses",
        resumo: "Jogo 2D em que o jogador combina frutas iguais para formar outras maiores, acumular pontos e alcançar o objetivo de criar uma melancia.",
        descricao: "O Watermelon Game é um jogo 2D inspirado na mecânica de combinação de frutas. O jogador controla a posição e o lançamento das frutas, que se fundem ao colidir com outras do mesmo tipo, formando frutas maiores e aumentando a pontuação. A partida também apresenta obstáculos com efeitos próprios, como bombas, cogumelos e pimentas, além de um limite que determina a condição de derrota. O projeto utiliza simulação física para controlar as colisões e interações entre os elementos do jogo.",
        tecnologias: ["C", "Raylib", "Chipmunk2D", "CMake"],
        repo: "https://github.com/RiosGabri/Watermelon_Game",
        destaque: false
    },
    {
        titulo: "Jardim Sentinela",
        subtitulo: "Monitoramento de Jardins de Chuva",
        periodo: "Jul/2026 até atual",
        duracao: "Em andamento",
        resumo: "Projeto de adaptação climática urbana que combina jardins de chuva e sensores ESP32 para monitorar o nível da água, com integração a uma API e painel web. Conquistou o 1º lugar no Hackathon Aries 2026.",
        descricao: "O Jardim Sentinela é um projeto voltado à adaptação climática urbana, com foco em comunidades vulneráveis do Recife. A proposta combina jardins de chuva e sensoriamento local para acompanhar o nível da água e o comportamento de drenagem. O firmware desenvolvido para ESP32 é simulado no Wokwi e envia as leituras para uma API em Java e Spring Boot, que disponibiliza os dados para um dashboard desenvolvido com React e TypeScript. Minha atuação está voltada ao desenvolvimento do firmware. O projeto conquistou o 1º lugar no Hackathon Aries 2026.",
        tecnologias: ["C++", "ESP32", "PlatformIO", "Wokwi", "Java", "Spring Boot", "React", "TypeScript", "Vite"],
        repo: "https://github.com/JardimSentinela/Jardim_Sentinela",
        destaque: true
    },
    {
        titulo: "O Último Turno",
        subtitulo: "Jogo de Investigação",
        periodo: "Out/2026 até Nov/2026",
        duracao: "2 meses",
        resumo: "Jogo de investigação em que o jogador assume o papel de Miss Marple ou Hercule Poirot para solucionar um assassinato por meio de interrogatórios, pistas e contradições.",
        descricao: "O Último Turno é um jogo de investigação desenvolvido em C para a disciplina de Algoritmos e Estruturas de Dados. Ambientado em uma fábrica inspirada no filme Tempos Modernos, o jogo coloca o jogador no papel de um detetive que precisa descobrir o responsável por um assassinato antes que o prazo ou a credibilidade acabem. A investigação envolve interrogatórios, análise de depoimentos, identificação de contradições e julgamento dos suspeitos. O projeto possui interface gráfica com Raylib e uma versão alternativa para terminal, além de utilizar diferentes estruturas de dados, como listas simplesmente encadeadas, duplamente encadeadas e circulares.",
        tecnologias: ["C", "Raylib", "CMake", "Makefile", "Estruturas de Dados"],
        repo: "https://github.com/RiosGabri/Ultimo-turno",
        destaque: false
    },
    {
        titulo: "CineData",
        subtitulo: "Pipeline de Engenharia de Dados",
        periodo: "Set/2026 até Set/2026",
        duracao: "1 mês",
        resumo: "Pipeline de dados desenvolvido no Databricks para processar informações de filmes do TMDB e IMDb, utilizando a Arquitetura Medalhão e organizando os dados em um modelo dimensional.",
        descricao: "O CineData foi desenvolvido como a primeira atividade da trilha V(dev) do Rocket Lab 2026.2, promovido pela Visagio. O projeto implementa um pipeline ETL no Databricks, utilizando a Arquitetura Medalhão para organizar os dados em três camadas: Bronze, Silver e Gold. O processo envolve ingestão, limpeza, padronização e transformação de informações provenientes de bases do TMDB e IMDb. Na camada Gold, os dados são organizados em um Star Schema, preparado para consultas analíticas e integração com soluções de inteligência artificial.",
        tecnologias: ["Python", "Databricks", "PySpark", "SQL", "Delta Lake"],
        repo: "https://github.com/RiosGabri/CineData",
        destaque: false
    },
    {
        titulo: "CineRocket",
        subtitulo: "Sistema de Avaliação de Filmes",
        periodo: "Set/2026 até Set/2026",
        duracao: "1 mês",
        resumo: "Aplicação web para explorar um catálogo de filmes, pesquisar títulos e registrar avaliações com notas e resenhas individuais.",
        descricao: "O CineRocket foi desenvolvido como a segunda atividade da trilha V(dev) do Rocket Lab 2026.2. Inspirado em plataformas de avaliação de filmes, o sistema oferece um catálogo com busca e paginação, além de funcionalidades para cadastrar, editar e remover filmes. Também permite registrar avaliações individuais, com notas de 0 a 10 e resenhas. A aplicação conta com uma API desenvolvida em Python com FastAPI, persistência em SQLite e uma interface web construída com React e TypeScript.",
        tecnologias: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "SQLite", "React", "TypeScript", "Vite"],
        repo: "https://github.com/RiosGabri/CineRocket_rocketlab2026-2",
        destaque: false
    },
    {
        titulo: "V-Energy Grid 360",
        subtitulo: "Plataforma de Inteligência Analítica",
        periodo: "Out/2026 até Nov/2026",
        duracao: "2 meses",
        resumo: "Plataforma integrada para análise e gestão de uma distribuidora de energia, reunindo engenharia de dados, dashboards operacionais, diagnóstico financeiro e ferramentas de inteligência artificial.",
        descricao: "O V-Energy Grid 360 foi desenvolvido como case final do Rocket Lab 2026.2, promovido pela Visagio. A solução reúne dados operacionais e comerciais de uma distribuidora de energia fictícia em uma plataforma voltada à análise e ao apoio à tomada de decisões. O projeto integra um pipeline de dados no Databricks, organizado pela Arquitetura Medalhão, um banco PostgreSQL, uma API desenvolvida com FastAPI e um portal web em React e TypeScript. Entre as funcionalidades estão painéis executivos, diagnóstico de receita, análise de unidades consumidoras, identificação de possíveis perdas não técnicas e acompanhamento de indicadores de continuidade. Também conta com um assistente de IA que permite consultar os dados por meio de perguntas em português. Minha atuação foi concentrada na frente de GenAI, contribuindo para o desenvolvimento do agente que transforma perguntas em linguagem natural em consultas SQL validadas para leitura da camada Gold.",
        tecnologias: ["Python", "Databricks", "PySpark", "SQL", "PostgreSQL", "FastAPI", "React", "TypeScript", "PydanticAI", "Docker"],
        repo: "https://github.com/luizfnogueira/RL-26.2-Case-Final-",
        destaque: true
    },
    {
        titulo: "riOS",
        subtitulo: "Estação DeX para Netbook",
        periodo: "Out/2026 até Nov/2026",
        duracao: "2 meses",
        resumo: "Projeto de reaproveitamento de um netbook antigo como estação dedicada ao Samsung DeX, utilizando Linux e uma conexão USB para integrar a tela e os periféricos do equipamento ao celular.",
        descricao: "O riOS é um projeto que busca transformar um netbook Asus Eee PC 1015BX em uma estação dedicada ao Samsung DeX. A proposta mantém o processamento no celular, enquanto o netbook funciona como terminal para exibir a interface e receber entradas do teclado e trackpad por meio de uma conexão USB. A arquitetura prevê uma imagem personalizada baseada em Debian 13, com ambiente gráfico leve, ADB e scrcpy, além de um serviço responsável por iniciar e gerenciar a sessão automaticamente. Durante o desenvolvimento, foram implementados e validados componentes como o daemon de sessão, a interface de linha de comando e os serviços de inicialização em uma VM Debian 13. A validação com o aparelho real e a construção da imagem final ainda estão pendentes. Atualmente, o projeto encontra-se em hiato por tempo indeterminado.",
        tecnologias: ["Linux", "Debian", "Bash", "ADB", "scrcpy", "systemd"],
        repo: "https://github.com/LarissaGiovanna/riOS",
        destaque: true
    },
    {
        titulo: "GenAI",
        subtitulo: "Agente de Consulta Text-to-SQL",
        periodo: "Out/2026 até Out/2026",
        duracao: "1 mês",
        resumo: "Agente de inteligência artificial que interpreta perguntas em português, gera consultas SQL de leitura e apresenta os resultados obtidos a partir de um banco de dados de filmes.",
        descricao: "O GenAI foi desenvolvido como a terceira atividade da trilha V(dev) do Rocket Lab 2026.2. O projeto consiste em um agente que recebe perguntas em português e utiliza um modelo de linguagem, por meio da API do OpenRouter, para transformá-las em consultas SQL. As consultas passam por mecanismos de validação que restringem a execução a operações de leitura, antes de serem executadas em um banco SQLite. Os resultados são apresentados em formato de tabela, acompanhados de uma explicação em linguagem natural. O agente também conta com recursos como leitura dinâmica do esquema do banco, limite de linhas, tempo máximo de execução e tentativas de correção de consultas inválidas.",
        tecnologias: ["Python", "OpenRouter", "LLM", "SQL", "SQLite"],
        repo: "https://github.com/RiosGabri/GenAI",
        destaque: false
    }
];
