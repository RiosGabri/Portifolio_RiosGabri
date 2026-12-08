// Dados dos projetos exibidos em projects.html.
// Para adicionar um projeto, inclua um objeto neste array.
//
// periodo:     semestre de INÍCIO do projeto, no formato "AAAA.S" (ex.: "2026.1").
// destaque:    true leva o projeto para o bloco "Destaques" (manter 3 ou 4).
// tecnologias: lista de strings; pode ficar vazia.
// resumo:      uma ou duas linhas, exibidas no card.
// descricao:   texto completo, exibido no modal.
const projetos = [
    {
        titulo: "MedTag",
        subtitulo: "Sistema de Controle de Estoque Hospitalar",
        periodo: "2025.2",
        resumo: "Protótipo de controle de estoque hospitalar com Arduino, Python e interface web para acompanhar o estoque em tempo real.",
        descricao: "Protótipo de controle de estoque voltado aos contextos farmacêutico e hospitalar. Integra processamento com Arduino, scripts em Python e uma interface web para acompanhar a entrada de novos insumos e visualizar atualizações de estoque em tempo real.",
        tecnologias: ["Arduino", "Python"],
        repo: "https://github.com/LuisHigino/Projetos-1-G10",
        destaque: false
    },
    {
        titulo: "Adoção+",
        subtitulo: "Sistema de Gestão de Animais",
        periodo: "2025.2",
        resumo: "Sistema de gerenciamento de animais e adotantes, com controle de cuidados e sugestões personalizadas de adoção.",
        descricao: "Sistema de gerenciamento para adoção de animais, permitindo cadastrar e administrar informações dos animais e possíveis adotantes. Também oferece controle de cuidados e atividades agendadas, além de sugestões personalizadas de adoção com base nas características de cada animal.",
        tecnologias: [], // TODO: preencher as tecnologias usadas
        repo: "https://github.com/eduardommb/fp-crud-animais",
        destaque: false
    },
    {
        titulo: "Math",
        subtitulo: "Projetos de Cálculo",
        periodo: "2025.2",
        resumo: "Aplicações em Python de métodos numéricos: Método da Bisseção e cálculo de áreas de piscinas irregulares pelo Método do Trapézio.",
        descricao: "Coleção de aplicações em Python que exploram métodos numéricos e conceitos de Cálculo. Inclui a implementação do Método da Bisseção para encontrar raízes de funções e uma aplicação para calcular áreas de piscinas irregulares utilizando interpolação, integração e o Método do Trapézio, com visualizações gráficas.",
        tecnologias: ["Python"],
        repo: "https://github.com/LarissaGiovanna/math",
        destaque: false
    }
];
