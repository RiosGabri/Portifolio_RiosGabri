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
