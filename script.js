(function () {
    "use strict";

    const STORAGE_THEME = "portfolio-theme";
    const STORAGE_LANG = "portfolio-lang";
    const data = Array.isArray(projetos) ? projetos : [];
    const totalProjects = data.length;

    const I18N = {
        pt: {
            meta: {
                title: "Gabriel Rios Parméra — Full Stack com ênfase em Backend",
                description: "Portfólio de Gabriel Rios Parméra, estudante de Ciência da Computação na CESAR School e desenvolvedor Full Stack com ênfase em backend. 14 projetos reais, CV e contato."
            },
            skip: "Pular para o conteúdo",
            nav: {
                home: "Gabriel Rios Parméra — início",
                label: "Navegação principal",
                about: "Sobre",
                projects: "Projetos",
                contact: "Contato"
            },
            controls: {
                langLabel: "Idioma",
                themeToLight: "Claro",
                themeToDark: "Escuro",
                themeAriaToLight: "Alternar para modo claro",
                themeAriaToDark: "Alternar para modo escuro"
            },
            hero: {
                qualifier: "ênfase em",
                subtitle: "Estudante de Ciência da Computação na CESAR School, desenvolvedor Full Stack com ênfase em backend. Projetos em equipe com período, tecnologias e papel real declarados.",
                cv: "Baixar CV",
                metaAria: "Resumo do portfólio",
                metaProjects: "14 projetos",
                metaSemesters: "3 semestres",
                metaPeriod: "2025–2026",
                photoAlt: "Foto de Gabriel Rios Parméra",
                photoLine1: "Recife · Brasil",
                photoLine2: "Disponível para estágio",
                photoLine3: "Backend · Full Stack",
                diagramIndex: "Índice de projetos · 14 registros",
                diagramRange: "2025.2 → 2026.2",
                allProjects: "Ver todos os 14 projetos",
                diagramAria: "Prévia dos projetos em destaque"
            },
            about: {
                title: "Sobre",
                p1: "Sou Gabriel Rios Parméra, estudante de Ciência da Computação na CESAR School, no Recife. Desenvolvo aplicações full stack com ênfase em backend, trabalhando com Python, Django, FastAPI, bancos de dados relacionais e também com JavaScript, TypeScript e React no frontend.",
                p2: "Busco uma oportunidade de estágio em desenvolvimento de software para aprender, contribuir com o time e evoluir tecnicamente, aplicando boas práticas de engenharia, testes automatizados e versionamento consistente. Tenho interesse em backend, APIs, dados e soluções que resolvam problemas reais.",
                experienceTitle: "Atuação em destaque",
                exp1Role: "Tech Lead de Backend · Fev–Jun 2026",
                exp1Text: "Liderança do backend do ARCA Ensina por três meses, com foco em Python, Django e Django REST Framework, regras de negócio, APIs e testes automatizados.",
                exp2Role: "Desenvolvimento de firmware · Jul 2026–atual",
                exp2Text: "Firmware ESP32 do Jardim Sentinela, simulado no Wokwi, com leituras enviadas para uma API em Java e Spring Boot. Projeto premiado com o 1º lugar no Hackathon Aries 2026.",
                exp3Role: "Backend · Mar–Mai 2026",
                exp3Text: "Atuação principal no backend do Organizei com Django, PostgreSQL, testes automatizados e integração contínua, além de participação full stack em despesas recorrentes.",
                exp4Role: "Rocket Lab 2026.2 · V(dev) · Set–Nov 2026",
                exp4Text: "Trilha promovida pela Visagio com projetos de engenharia de dados, API, IA generativa e o case final V-Energy Grid 360.",
                factsTitle: "Dados rápidos",
                factEducationLabel: "Formação",
                factEducationValue: "Ciência da Computação · CESAR School · Ago/2025 – Ago/2029",
                factFocusLabel: "Foco",
                factFocusValue: "Desenvolvimento Full Stack com ênfase em backend",
                factLocationLabel: "Local",
                factLocationValue: "Recife, PE · Brasil",
                factLanguagesLabel: "Idiomas",
                factLanguagesValue: "Português nativo · Inglês avançado (C1, Cambridge CAE, 2024)",
                factAwardLabel: "Reconhecimento",
                factAwardValue: "1º lugar no Hackathon Aries 2026 com o Jardim Sentinela",
                factAvailabilityLabel: "Disponibilidade",
                factAvailabilityValue: "Estágio em desenvolvimento de software",
                skillsTitle: "Competências técnicas",
                skillBackendLabel: "Backend & APIs",
                skillBackendValue: "Python · Django · Django REST Framework · FastAPI · Flask · SQL · PostgreSQL · SQLite",
                skillFrontendLabel: "Frontend",
                skillFrontendValue: "HTML5 · CSS3 · JavaScript · TypeScript · React · Vite",
                skillDataLabel: "Dados & IA",
                skillDataValue: "Databricks · PySpark · Delta Lake · PydanticAI · OpenRouter · LLM",
                skillSystemsLabel: "Sistemas & Ferramentas",
                skillSystemsValue: "C · C++ · Arduino · ESP32 · Linux · Bash · Git · GitHub · Docker · GitHub Actions · Wokwi · VS Code · Jira"
            },
            projects: {
                title: "Projetos",
                intro: "14 projetos em equipe, agrupados por semestre. Cada registro traz período, duração, tecnologias e o papel real que exerci.",
                filterLabel: "Filtrar projetos",
                filterAll: "Todos",
                filterFeatured: "Destaques",
                detailsOpen: "Ver detalhes",
                detailsClose: "Fechar detalhes",
                detailsAriaOpen: "Ver detalhes de {title}",
                detailsAriaClose: "Fechar detalhes de {title}",
                stackLabel: "Tecnologias",
                repoAria: "Repositório de {title} no GitHub",
                statusAll: "{total} projetos exibidos",
                statusFiltered: "{count} de {total} projetos exibidos",
                semesterLabel: "Semestre {semester}",
                countOne: "projeto",
                countMany: "projetos",
                noResults: "Nenhum projeto encontrado para este filtro.",
                emptyAction: "Limpar filtro"
            },
            contact: {
                title: "Contato",
                lead: "Aberto a oportunidades de estágio em desenvolvimento Full Stack, com ênfase em backend.",
                text: "Para conversar sobre vagas, projetos ou uma possível colaboração, estes são os canais diretos:",
                cvCta: "Baixar CV",
                emailLabel: "E-mail",
                linkedinLabel: "LinkedIn",
                githubLabel: "GitHub",
                cvLabel: "Currículo em PDF"
            },
            footer: {
                rights: "© 2026 Gabriel Rios Parméra",
                built: "Site estático em HTML, CSS e JavaScript.",
                top: "Voltar ao topo ↑"
            }
        },
        en: {
            meta: {
                title: "Gabriel Rios Parméra — Full Stack with a Backend Focus",
                description: "Portfolio of Gabriel Rios Parméra, Computer Science student at CESAR School and Full Stack developer with a backend focus. 14 real projects, CV, and contact."
            },
            skip: "Skip to content",
            nav: {
                home: "Gabriel Rios Parméra — home",
                label: "Main navigation",
                about: "About",
                projects: "Projects",
                contact: "Contact"
            },
            controls: {
                langLabel: "Language",
                themeToLight: "Light",
                themeToDark: "Dark",
                themeAriaToLight: "Switch to light mode",
                themeAriaToDark: "Switch to dark mode"
            },
            hero: {
                qualifier: "focused on",
                subtitle: "Computer Science student at CESAR School and Full Stack developer with a backend focus. Team projects with declared periods, technologies, and real roles.",
                cv: "Download CV",
                metaAria: "Portfolio summary",
                metaProjects: "14 projects",
                metaSemesters: "3 semesters",
                metaPeriod: "2025–2026",
                photoAlt: "Photo of Gabriel Rios Parméra",
                photoLine1: "Recife · Brazil",
                photoLine2: "Available for an internship",
                photoLine3: "Backend · Full Stack",
                diagramIndex: "Project index · 14 records",
                diagramRange: "2025.2 → 2026.2",
                allProjects: "View all 14 projects",
                diagramAria: "Preview of featured projects"
            },
            about: {
                title: "About",
                p1: "I'm Gabriel Rios Parméra, a Computer Science student at CESAR School in Recife. I build full-stack applications with a backend focus, working with Python, Django, FastAPI, relational databases, and also JavaScript, TypeScript, and React on the frontend.",
                p2: "I'm looking for a software development internship where I can learn, contribute to the team, and grow technically while applying engineering best practices, automated tests, and consistent version control. I'm interested in backend, APIs, data, and solutions that solve real problems.",
                experienceTitle: "Selected work",
                exp1Role: "Backend Tech Lead · Feb–Jun 2026",
                exp1Text: "Led the ARCA Ensina backend for three months, focusing on Python, Django, and Django REST Framework, business rules, APIs, and automated tests.",
                exp2Role: "Firmware development · Jul 2026–present",
                exp2Text: "ESP32 firmware for Jardim Sentinela, simulated in Wokwi, sending readings to a Java and Spring Boot API. The project won 1st place at Hackathon Aries 2026.",
                exp3Role: "Backend · Mar–May 2026",
                exp3Text: "Primarily backend work on Organizei with Django, PostgreSQL, automated tests, and continuous integration, plus full-stack participation in recurring expenses.",
                exp4Role: "Rocket Lab 2026.2 · V(dev) · Sep–Nov 2026",
                exp4Text: "Visagio program with data engineering, API, and generative AI projects, culminating in the V-Energy Grid 360 final case.",
                factsTitle: "Quick facts",
                factEducationLabel: "Education",
                factEducationValue: "Computer Science · CESAR School · Aug/2025 – Aug/2029",
                factFocusLabel: "Focus",
                factFocusValue: "Full Stack development with a backend focus",
                factLocationLabel: "Location",
                factLocationValue: "Recife, PE · Brazil",
                factLanguagesLabel: "Languages",
                factLanguagesValue: "Portuguese native · English advanced (C1, Cambridge CAE, 2024)",
                factAwardLabel: "Award",
                factAwardValue: "1st place at Hackathon Aries 2026 with Jardim Sentinela",
                factAvailabilityLabel: "Availability",
                factAvailabilityValue: "Software development internship",
                skillsTitle: "Technical skills",
                skillBackendLabel: "Backend & APIs",
                skillBackendValue: "Python · Django · Django REST Framework · FastAPI · Flask · SQL · PostgreSQL · SQLite",
                skillFrontendLabel: "Frontend",
                skillFrontendValue: "HTML5 · CSS3 · JavaScript · TypeScript · React · Vite",
                skillDataLabel: "Data & AI",
                skillDataValue: "Databricks · PySpark · Delta Lake · PydanticAI · OpenRouter · LLM",
                skillSystemsLabel: "Systems & Tools",
                skillSystemsValue: "C · C++ · Arduino · ESP32 · Linux · Bash · Git · GitHub · Docker · GitHub Actions · Wokwi · VS Code · Jira"
            },
            projects: {
                title: "Projects",
                intro: "14 team projects, grouped by semester. Each record shows the period, duration, technologies, and the real role I played.",
                filterLabel: "Filter projects",
                filterAll: "All",
                filterFeatured: "Featured",
                detailsOpen: "View details",
                detailsClose: "Close details",
                detailsAriaOpen: "View details for {title}",
                detailsAriaClose: "Close details for {title}",
                stackLabel: "Stack",
                repoAria: "{title} repository on GitHub",
                statusAll: "{total} projects shown",
                statusFiltered: "{count} of {total} projects shown",
                semesterLabel: "Semester {semester}",
                countOne: "project",
                countMany: "projects",
                noResults: "No projects found for this filter.",
                emptyAction: "Clear filter"
            },
            contact: {
                title: "Contact",
                lead: "Open to internship opportunities in Full Stack development with a backend focus.",
                text: "To talk about roles, projects, or a possible collaboration, these are the direct channels:",
                cvCta: "Download CV",
                emailLabel: "Email",
                linkedinLabel: "LinkedIn",
                githubLabel: "GitHub",
                cvLabel: "PDF résumé"
            },
            footer: {
                rights: "© 2026 Gabriel Rios Parméra",
                built: "Static site built with HTML, CSS, and JavaScript.",
                top: "Back to top ↑"
            }
        }
    };

    const state = {
        lang: document.documentElement.lang === "en" ? "en" : "pt",
        theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
        filter: "all",
        open: new Set()
    };

    const sortedProjects = data
        .map(function (project, index) {
            return { project: project, index: index };
        })
        .sort(function (a, b) {
            return (
                b.project.semestre.localeCompare(a.project.semestre) ||
                Number(b.project.destaque) - Number(a.project.destaque) ||
                b.project.inicio.localeCompare(a.project.inicio) ||
                a.index - b.index
            );
        })
        .map(function (entry, index) {
            return Object.assign({}, entry.project, { req: index + 1 });
        });

    const projectsById = new Map(sortedProjects.map(function (project) {
        return [project.id, project];
    }));

    function dict() {
        return I18N[state.lang];
    }

    function t(path, vars) {
        const value = path.split(".").reduce(function (current, key) {
            return current && current[key] !== undefined ? current[key] : undefined;
        }, dict());

        if (typeof value !== "string") {
            return path;
        }

        if (!vars) {
            return value;
        }

        return value.replace(/\{(\w+)\}/g, function (match, key) {
            return vars[key] !== undefined ? String(vars[key]) : match;
        });
    }

    function padRequest(number) {
        return "REQ " + String(number).padStart(2, "0");
    }

    function projectCountLabel(count) {
        const word = count === 1 ? t("projects.countOne") : t("projects.countMany");
        return count + " " + word;
    }

    function applyI18n() {
        const current = dict();
        document.title = current.meta.title;

        const description = document.querySelector('meta[name="description"]');
        if (description) {
            description.setAttribute("content", current.meta.description);
        }

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const value = t(element.dataset.i18n);
            if (value !== element.dataset.i18n) {
                element.textContent = value;
            }
        });

        document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
            const value = t(element.dataset.i18nAria);
            if (value !== element.dataset.i18nAria) {
                element.setAttribute("aria-label", value);
            }
        });

        document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
            const value = t(element.dataset.i18nAlt);
            if (value !== element.dataset.i18nAlt) {
                element.setAttribute("alt", value);
            }
        });

        document.querySelectorAll(".lang-btn").forEach(function (button) {
            const active = button.dataset.lang === state.lang;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    function applyThemeUI() {
        document.documentElement.dataset.theme = state.theme;

        const label = document.querySelector("[data-theme-label]");
        const button = document.getElementById("theme-toggle");
        const themeColor = document.querySelector('meta[name="theme-color"]');
        const isLight = state.theme === "light";

        if (label) {
            label.textContent = isLight ? t("controls.themeToDark") : t("controls.themeToLight");
        }
        if (button) {
            button.setAttribute("aria-label", isLight ? t("controls.themeAriaToDark") : t("controls.themeAriaToLight"));
        }
        if (themeColor) {
            themeColor.setAttribute("content", isLight ? "#F4F6F8" : "#05070A");
        }
    }

    function renderHero() {
        const flow = document.getElementById("hero-flow");
        if (!flow) {
            return;
        }

        flow.replaceChildren();

        const picks = sortedProjects
            .filter(function (project) { return project.destaque; })
            .sort(function (a, b) { return a.req - b.req; });

        picks.forEach(function (project) {
            const copy = project[state.lang];
            const link = document.createElement("a");
            link.className = "hero-project" + (project.destaque ? " is-featured" : "");
            link.href = "#projeto-" + project.id;
            link.dataset.openProject = project.id;

            const node = document.createElement("span");
            node.className = "hero-node";
            node.setAttribute("aria-hidden", "true");

            const id = document.createElement("span");
            id.className = "hero-id";
            const req = document.createElement("span");
            req.textContent = padRequest(project.req);
            const semester = document.createElement("span");
            semester.textContent = project.semestre;
            id.append(req, semester);

            const main = document.createElement("span");
            main.className = "hero-main";
            const title = document.createElement("span");
            title.className = "hero-title";
            title.textContent = copy.titulo;
            const subtitle = document.createElement("span");
            subtitle.className = "hero-subline";
            subtitle.textContent = copy.subtitulo;
            main.append(title, subtitle);

            const badge = document.createElement("span");
            badge.className = "hero-badge";
            badge.textContent = project.badge[state.lang];

            link.append(node, id, main, badge);
            flow.appendChild(link);
        });
    }

    function matchesFilter(project, filter) {
        if (filter === "all") {
            return true;
        }
        if (filter === "featured") {
            return Boolean(project.destaque);
        }
        return project.semestre === filter;
    }

    function updateFilterButtons() {
        document.querySelectorAll("[data-filter]").forEach(function (button) {
            const active = button.dataset.filter === state.filter;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    function updateStatus(count) {
        const status = document.getElementById("projects-status");
        if (!status) {
            return;
        }

        status.textContent = state.filter === "all"
            ? t("projects.statusAll", { total: totalProjects })
            : t("projects.statusFiltered", { count: count, total: totalProjects });
    }

    function createProjectCard(project) {
        const copy = project[state.lang];
        const isOpen = state.open.has(project.id);

        const article = document.createElement("article");
        article.className = "project" + (project.destaque ? " is-featured" : "") + (isOpen ? " is-open" : "");
        article.id = "projeto-" + project.id;
        article.tabIndex = -1;
        article.dataset.project = project.id;

        const node = document.createElement("span");
        node.className = "project-node";
        node.setAttribute("aria-hidden", "true");

        const header = document.createElement("div");
        header.className = "project-header";

        const id = document.createElement("div");
        id.className = "project-id";
        const req = document.createElement("span");
        req.textContent = padRequest(project.req);
        const semester = document.createElement("span");
        semester.textContent = project.semestre;
        id.append(req, semester);

        const main = document.createElement("div");
        main.className = "project-main";

        const title = document.createElement("h4");
        title.className = "project-title";
        title.textContent = copy.titulo;

        const subtitle = document.createElement("p");
        subtitle.className = "project-subtitle";
        subtitle.textContent = copy.subtitulo;

        const summary = document.createElement("p");
        summary.className = "project-summary";
        summary.textContent = copy.resumo;

        const meta = document.createElement("p");
        meta.className = "project-meta";
        const period = document.createElement("span");
        period.textContent = copy.periodo;
        const duration = document.createElement("span");
        duration.textContent = copy.duracao;
        meta.append(period, duration);

        const stack = document.createElement("p");
        stack.className = "project-stack";
        const stackLabel = document.createElement("span");
        stackLabel.className = "project-stack-label";
        stackLabel.textContent = t("projects.stackLabel");
        const stackList = document.createElement("span");
        stackList.textContent = project.tecnologias.join(" · ");
        stack.append(stackLabel, stackList);

        main.append(title, subtitle, summary, meta, stack);

        const side = document.createElement("div");
        side.className = "project-side";

        const badge = document.createElement("span");
        badge.className = "project-badge";
        badge.textContent = project.badge[state.lang];
        side.appendChild(badge);

        if (project.repo) {
            const repo = document.createElement("a");
            repo.className = "project-repo";
            repo.href = project.repo;
            repo.target = "_blank";
            repo.rel = "noopener";
            repo.setAttribute("aria-label", t("projects.repoAria", { title: copy.titulo }));
            repo.append("GitHub");
            const arrow = document.createElement("span");
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = " ↗";
            repo.appendChild(arrow);
            side.appendChild(repo);
        }

        const bodyId = "project-body-" + project.id;
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "project-toggle";
        toggle.dataset.projectToggle = project.id;
        toggle.setAttribute("aria-controls", bodyId);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen
            ? t("projects.detailsAriaClose", { title: copy.titulo })
            : t("projects.detailsAriaOpen", { title: copy.titulo }));

        const toggleLabel = document.createElement("span");
        toggleLabel.textContent = isOpen ? t("projects.detailsClose") : t("projects.detailsOpen");
        const toggleMark = document.createElement("span");
        toggleMark.className = "toggle-mark";
        toggleMark.setAttribute("aria-hidden", "true");
        toggle.append(toggleLabel, toggleMark);
        side.appendChild(toggle);

        header.append(id, main, side);

        const body = document.createElement("div");
        body.className = "project-body";
        body.id = bodyId;
        body.hidden = !isOpen;

        const description = document.createElement("p");
        description.className = "project-description";
        description.textContent = copy.descricao;
        body.appendChild(description);

        article.append(node, header, body);
        return article;
    }

    function renderProjects() {
        const root = document.getElementById("projects-root");
        if (!root) {
            return;
        }

        root.replaceChildren();
        updateFilterButtons();

        const filtered = sortedProjects.filter(function (project) {
            return matchesFilter(project, state.filter);
        });

        updateStatus(filtered.length);

        if (!filtered.length) {
            const empty = document.createElement("div");
            empty.className = "projects-empty";
            const message = document.createElement("p");
            message.textContent = t("projects.noResults");
            const clear = document.createElement("button");
            clear.type = "button";
            clear.className = "btn btn-outline";
            clear.dataset.clearFilter = "true";
            clear.textContent = t("projects.emptyAction");
            empty.append(message, clear);
            root.appendChild(empty);
            return;
        }

        const groups = new Map();
        filtered.forEach(function (project) {
            if (!groups.has(project.semestre)) {
                groups.set(project.semestre, []);
            }
            groups.get(project.semestre).push(project);
        });

        groups.forEach(function (items, semester) {
            const group = document.createElement("section");
            group.className = "semester-group";
            const headingId = "semester-" + semester.replace(".", "-");
            group.setAttribute("aria-labelledby", headingId);

            const heading = document.createElement("h3");
            heading.className = "semester-heading";
            heading.id = headingId;
            const name = document.createElement("span");
            name.textContent = t("projects.semesterLabel", { semester: semester });
            const count = document.createElement("span");
            count.className = "semester-count";
            count.textContent = projectCountLabel(items.length);
            heading.append(name, count);

            const list = document.createElement("div");
            list.className = "project-list";
            items.forEach(function (project) {
                list.appendChild(createProjectCard(project));
            });

            group.append(heading, list);
            root.appendChild(group);
        });
    }

    function toggleProject(id) {
        const project = projectsById.get(id);
        if (!project) {
            return;
        }

        const isOpen = !state.open.has(id);
        if (isOpen) {
            state.open.add(id);
        } else {
            state.open.delete(id);
        }

        const article = document.getElementById("projeto-" + id);
        if (!article) {
            return;
        }

        const body = document.getElementById("project-body-" + id);
        const toggle = article.querySelector("[data-project-toggle]");
        const copy = project[state.lang];

        article.classList.toggle("is-open", isOpen);
        if (body) {
            body.hidden = !isOpen;
        }
        if (toggle) {
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen
                ? t("projects.detailsAriaClose", { title: copy.titulo })
                : t("projects.detailsAriaOpen", { title: copy.titulo }));
            const label = toggle.querySelector("span:first-child");
            if (label) {
                label.textContent = isOpen ? t("projects.detailsClose") : t("projects.detailsOpen");
            }
        }
    }

    function openProjectFromHero(id) {
        const project = projectsById.get(id);
        if (!project) {
            return;
        }

        if (!matchesFilter(project, state.filter)) {
            state.filter = "all";
        }
        state.open.add(id);
        renderProjects();

        const article = document.getElementById("projeto-" + id);
        if (!article) {
            return;
        }

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        article.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        article.focus({ preventScroll: true });
    }

    function setLanguage(lang) {
        if (lang !== "pt" && lang !== "en") {
            return;
        }

        state.lang = lang;
        document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
        try {
            localStorage.setItem(STORAGE_LANG, lang);
        } catch (error) {}

        applyI18n();
        applyThemeUI();
        renderHero();
        renderProjects();
    }

    function init() {
        applyI18n();
        applyThemeUI();

        if (window.location.hash.indexOf("#projeto-") === 0) {
            const id = window.location.hash.slice("#projeto-".length);
            if (projectsById.has(id)) {
                state.open.add(id);
            }
        }

        renderHero();
        renderProjects();

        document.addEventListener("click", function (event) {
            const heroLink = event.target.closest("[data-open-project]");
            if (heroLink) {
                event.preventDefault();
                openProjectFromHero(heroLink.dataset.openProject);
                return;
            }

            const toggle = event.target.closest("[data-project-toggle]");
            if (toggle) {
                toggleProject(toggle.dataset.projectToggle);
                return;
            }

            const clearFilter = event.target.closest("[data-clear-filter]");
            if (clearFilter) {
                state.filter = "all";
                renderProjects();
                return;
            }

            const filterButton = event.target.closest("[data-filter]");
            if (filterButton) {
                const nextFilter = filterButton.dataset.filter;
                if (nextFilter && nextFilter !== state.filter) {
                    state.filter = nextFilter;
                    renderProjects();
                }
                return;
            }

            const languageButton = event.target.closest("[data-lang]");
            if (languageButton) {
                setLanguage(languageButton.dataset.lang);
            }
        });

        const themeToggle = document.getElementById("theme-toggle");
        if (themeToggle) {
            themeToggle.addEventListener("click", function () {
                state.theme = state.theme === "dark" ? "light" : "dark";
                try {
                    localStorage.setItem(STORAGE_THEME, state.theme);
                } catch (error) {}
                applyThemeUI();
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
