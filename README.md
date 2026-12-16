# Portfólio — Gabriel Rios Parméra

Portfólio de página única de Gabriel Rios Parméra, estudante de Ciência da Computação na CESAR School e desenvolvedor Full Stack com ênfase em backend.

## Conteúdo

- **Sobre** — formação, atuação em destaque, dados rápidos e competências técnicas.
- **Projetos** — 14 projetos em equipe, agrupados por semestre (2025.2, 2026.1 e 2026.2), com filtros por destaque/semestre e detalhes expansíveis na própria página.
- **Contato** — e-mail, LinkedIn, GitHub e currículo em PDF.

## Recursos

- Idiomas **PT-BR** (padrão) e **EN**, com preferência salva no navegador.
- Temas **escuro** (padrão) e **claro**, com a mesma estrutura e preferência salva no navegador.
- Layout responsivo, navegação por teclado, contraste e suporte a `prefers-reduced-motion`.
- HTML, CSS e JavaScript estáticos, sem dependências externas de runtime; fontes Archivo e JetBrains Mono hospedadas localmente em `assets/fonts/`.

## Estrutura

```
index.html            página única
style.css             estilos e tokens dos dois temas
script.js             i18n, tema, filtros e detalhes dos projetos
projects-data.js      dados bilíngues dos 14 projetos
assets/fonts/         fontes self-hosted (woff2)
assets/images/        foto de perfil
assets/favicon.svg    favicon
Currículo-Gabriel-Parméra.pdf
```

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://127.0.0.1:8000/
```

O site também funciona abrindo `index.html` diretamente no navegador, pois os dados são carregados por `<script>` clássico, sem `fetch`.
