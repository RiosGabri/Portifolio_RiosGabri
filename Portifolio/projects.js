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

    // --- Renderização ---
    // Destaques no topo; o restante agrupado por ano de início, do mais recente ao mais antigo.
    const destaques = projetos.filter(p => p.destaque);
    const demais = projetos.filter(p => !p.destaque);

    if (destaques.length) {
        root.appendChild(criarGrupo("Destaques", destaques, "featured-grid"));
    }

    // Ano de início = primeiro ano que aparece em "periodo".
    // Usado tanto para criar os grupos quanto para filtrar, para que um projeto
    // que atravessa anos apareça em um único grupo.
    const anoDe = p => p.periodo.match(/\d{4}/)?.[0];

    const anos = [...new Set(demais.map(anoDe).filter(Boolean))].sort().reverse();
    anos.forEach(ano => {
        root.appendChild(criarGrupo(ano, demais.filter(p => anoDe(p) === ano)));
    });
})();
