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
    }
];
