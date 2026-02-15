(function setActiveNav(){
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav a").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.setAttribute("aria-current", "page");
  });
})();

const toggleBtn = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (toggleBtn && nav) {
  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const toTop = document.getElementById("toTop");
if (toTop) {
  toTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.querySelectorAll(".faq-item").forEach((item) => {
  const q = item.querySelector(".faq-q");
  if (!q) return;
  q.addEventListener("click", () => item.classList.toggle("is-open"));
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = (document.getElementById("name")?.value || "").trim();
    const email = (document.getElementById("email")?.value || "").trim();
    const message = (document.getElementById("message")?.value || "").trim();
    const status = document.getElementById("formStatus");

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message || !emailOk) {
      if (status) status.textContent = "Моля, попълни коректно име, e-mail и съобщение.";
      return;
    }

    if (status) status.textContent = "Изпратено (демо). Ще се свържем с теб възможно най-скоро 💗";
    contactForm.reset();
  });
}

const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const imgEl = lightbox.querySelector("img");
  const closeBtn = lightbox.querySelector(".x");
  const close = () => lightbox.classList.remove("is-open");

  document.querySelectorAll("[data-lightbox]").forEach((img) => {
    img.addEventListener("click", () => {
      if (!imgEl) return;
      imgEl.src = img.getAttribute("src");
      imgEl.alt = img.getAttribute("alt") || "Снимка от Doll Glam";
      lightbox.classList.add("is-open");
    });
  });

  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
  if (closeBtn) closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}
