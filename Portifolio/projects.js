// Renderiza a página de projetos a partir de projects-data.js
// e controla o modal de detalhes.
// Deve ser carregado ANTES de script.js, para que o fade-in
// observe os cards criados aqui.

(function () {
    const root = document.getElementById("projects-root");
    if (!root || typeof projetos === "undefined") return;

    // --- Helpers ---
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function criarTag(texto) {
        return el("span", "tag", texto);
    }

    // --- Modal ---
    const modalBg = document.getElementById("modal-bg");
    const modalTitle = document.getElementById("modal-title");
    const modalMeta = document.getElementById("modal-meta");
    const modalDesc = document.getElementById("modal-desc");
    const modalTags = document.getElementById("modal-tags");
    const modalRepoWrap = document.getElementById("modal-repo-wrap");
    const modalRepo = document.getElementById("modal-repo");
    const closeModal = document.getElementById("close-modal");

    function abrirModal(p) {
        modalTitle.textContent = p.subtitulo ? p.titulo + " | " + p.subtitulo : p.titulo;
        modalMeta.textContent = p.periodo;
        modalDesc.textContent = p.descricao;
        modalTags.replaceChildren(...(p.tecnologias || []).map(criarTag));

        if (p.repo) {
            modalRepo.href = p.repo;
            modalRepoWrap.style.display = "";
        } else {
            modalRepoWrap.style.display = "none";
        }

        modalBg.style.display = "flex";
    }

    function fecharModal() {
        modalBg.style.display = "none";
    }

    closeModal.addEventListener("click", fecharModal);
    modalBg.addEventListener("click", (e) => {
        if (e.target === modalBg) fecharModal();
    });

    // --- Cards e grupos ---
    function criarCard(p) {
        const card = el("article", "project-card fade");

        card.appendChild(el("h3", null, p.titulo));
        if (p.subtitulo) card.appendChild(el("p", "project-subtitle", p.subtitulo));
        card.appendChild(el("p", "project-period", p.periodo));
        if (p.duracao) card.appendChild(el("p", "project-duration", "Duração: " + p.duracao));
        card.appendChild(el("p", "project-summary", p.resumo));

        if (p.tecnologias && p.tecnologias.length) {
            const tags = el("div", "tags");
            p.tecnologias.forEach(t => tags.appendChild(criarTag(t)));
            card.appendChild(tags);
        }

        const actions = el("div", "project-actions");

        const detalhes = el("button", "details-btn", "Ver detalhes");
        detalhes.type = "button";
        detalhes.addEventListener("click", () => abrirModal(p));
        actions.appendChild(detalhes);

        if (p.repo) {
            const link = el("a", "contact-link", "GitHub");
            link.href = p.repo;
            link.target = "_blank";
            link.rel = "noopener";
            actions.appendChild(link);
        }

        card.appendChild(actions);
        return card;
    }

    function criarGrupo(titulo, lista, gridClass) {
        const group = el("section", "projects-group");
        group.appendChild(el("h2", null, titulo));

        const grid = el("div", gridClass ? "projects-grid " + gridClass : "projects-grid");
        lista.forEach(p => grid.appendChild(criarCard(p)));
        group.appendChild(grid);

        return group;
    }

    // --- Cronologia ---
    // true: do mais recente ao mais antigo (semestres e projetos dentro de cada semestre).
    // false: do mais antigo ao mais recente.
    const RECENTE_PRIMEIRO = true;

    const MESES = {
        jan: 0, fev: 1, mar: 2, abr: 3, mai: 4, jun: 5,
        jul: 6, ago: 7, set: 8, out: 9, nov: 10, dez: 11
    };

    // Semestre pelo mês de início: Jan–Jun = ".1", Jul–Dez = ".2" (ex.: Ago/2025 -> "2025.2").
    function semestreDe(ano, mes) {
        return ano + "." + (mes < 6 ? 1 : 2);
    }

    // Início do projeto = primeiro "Mês/AAAA" de "periodo" (ex.: "Ago/2025 até Dez/2025").
    // Retorna { ano, mes, semestre } ou null se não for possível ler o ano.
    function inicioDe(p) {
        const periodo = p.periodo || "";

        const comMes = /([A-Za-z]{3})\/(\d{4})/.exec(periodo);
        if (comMes) {
            const mes = MESES[comMes[1].toLowerCase()];
            if (mes !== undefined) {
                return { ano: comMes[2], mes, semestre: semestreDe(comMes[2], mes) };
            }
            console.warn("projects.js: mês desconhecido em 'periodo' de", p.titulo, "— use Jan, Fev, Mar...");
        }

        const soAno = /\d{4}/.exec(periodo);
        if (soAno) return { ano: soAno[0], mes: 0, semestre: semestreDe(soAno[0], 0) };

        console.warn("projects.js: não foi possível ler o ano em 'periodo' de", p.titulo, "— projeto não exibido.");
        return null;
    }

    const chave = x => Number(x.inicio.ano) * 12 + x.inicio.mes;

    // Ordena por data de início; empates mantêm a ordem do array.
    const ordenados = projetos
        .map(p => ({ p, inicio: inicioDe(p) }))
        .filter(x => x.inicio)
        .sort((a, b) => RECENTE_PRIMEIRO ? chave(b) - chave(a) : chave(a) - chave(b));

    // --- Renderização ---
    // 1) Destaques no topo.
    // 2) Linha do tempo com TODOS os projetos, inclusive os destaques,
    //    agrupados por semestre de início.
    const destaques = ordenados.filter(x => x.p.destaque).map(x => x.p);
    if (destaques.length) {
        root.appendChild(criarGrupo("Destaques", destaques, "featured-grid"));
    }

    const semestres = [...new Set(ordenados.map(x => x.inicio.semestre))];
    semestres.forEach(semestre => {
        const doSemestre = ordenados.filter(x => x.inicio.semestre === semestre).map(x => x.p);
        root.appendChild(criarGrupo(semestre, doSemestre));
    });
})();
