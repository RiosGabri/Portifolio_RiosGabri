// Dados dos projetos exibidos em projects.html.
// Para adicionar um projeto, inclua um objeto neste array.
//
// periodo:     intervalo de meses e anos em que o projeto foi desenvolvido.
// duracao:     tempo de duração do projeto.
// destaque:    true leva o projeto para o bloco "Destaques" (manter 3 ou 4).
// tecnologias: lista de strings; pode ficar vazia.
// resumo:      uma ou duas linhas, exibidas no card.
// descricao:   texto completo, exibido no modal.
const projetos = [
    {
        titulo: "MedTag",
        subtitulo: "Contagem de Medicamentos por RFID",
        periodo: "Ago/2025 até Dec/2025",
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
        periodo: "Out/2025 até Dec/2025",
        duracao: "3 meses",
        resumo: "Aplicações em Python que utilizam métodos numéricos para encontrar raízes de funções e calcular áreas de piscinas com formatos irregulares.",
        descricao: "O Math reúne aplicações desenvolvidas para aplicar conceitos de Cálculo na resolução de problemas computacionais. O repositório inclui uma implementação do Método da Bisseção para encontrar raízes aproximadas de funções e o AreaPiscina, uma aplicação que calcula áreas de piscinas irregulares utilizando interpolação de Lagrange, integração e o Método do Trapézio. Os resultados podem ser comparados e visualizados por meio de gráficos.",
        tecnologias: ["Python", "NumPy", "SymPy", "Matplotlib"],
        repo: "https://github.com/LarissaGiovanna/math",
        destaque: false
    }
];
