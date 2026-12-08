// --- Fade-in ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("show");
    });
});
document.querySelectorAll(".fade").forEach(el => observer.observe(el));

// --- Voltar ao topo ---
const btn = document.createElement("button");
btn.id = "backToTop";
btn.textContent = "↑";
document.body.appendChild(btn);

window.addEventListener("scroll", () => {
    btn.style.opacity = window.scrollY > 300 ? "1" : "0";
});

btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// --- MODAL DE PROJETOS ---
// Só existe em projects.html; nas demais páginas o bloco é ignorado.
const modalBg = document.getElementById("modal-bg");

if (modalBg) {
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const closeModal = document.getElementById("close-modal");

    document.querySelectorAll(".open-modal").forEach(openBtn => {
        openBtn.addEventListener("click", () => {
            modalTitle.textContent = openBtn.dataset.title;
            modalDesc.textContent = openBtn.dataset.desc;
            modalBg.style.display = "flex";
        });
    });

    closeModal.addEventListener("click", () => {
        modalBg.style.display = "none";
    });

    modalBg.addEventListener("click", (e) => {
        if (e.target === modalBg) modalBg.style.display = "none";
    });
}
