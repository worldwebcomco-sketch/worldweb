/* ============ WorldWeb · configuración ============
   Cambia estos datos por los tuyos. Se aplican automáticamente
   a todos los enlaces de contacto del sitio. */
const CONFIG = {
  email: "worldweb.com.co@gmail.com",
  // Número con indicativo de país, sin + ni espacios. Ej Colombia: 573001234567
  // Mientras esté vacío, los enlaces de WhatsApp se ocultan y el formulario envía por correo.
  whatsapp: "",
  whatsappMensaje: "Hola WorldWeb, me interesa automatizar un proceso de mi negocio.",
};

document.addEventListener("DOMContentLoaded", () => {
  // --- Aplicar configuración de contacto ---
  const hasWhatsApp = /^\d{8,15}$/.test(CONFIG.whatsapp);
  const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMensaje)}`;
  document.querySelectorAll('[data-config="whatsapp"]').forEach((a) => {
    if (hasWhatsApp) a.href = waUrl;
    else (a.closest("li") || a).hidden = true;
  });
  document.querySelectorAll('[data-config="email"]').forEach((a) => {
    a.href = `mailto:${CONFIG.email}`;
    a.textContent = CONFIG.email;
  });

  // --- Año en el footer ---
  document.getElementById("year").textContent = new Date().getFullYear();

  // --- Menú móvil ---
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("menu");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // --- Borde del nav al hacer scroll ---
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // --- Animación de aparición ---
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // --- Formulario: abre WhatsApp (o el correo) con el mensaje armado ---
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((f) => {
      const empty = !f.value.trim();
      f.classList.toggle("invalid", empty);
      if (empty) ok = false;
    });
    if (!ok) {
      note.style.color = "var(--bad)";
      note.textContent = "Por favor completa tu nombre y mensaje.";
      return;
    }
    const d = new FormData(form);
    const texto =
      `Hola WorldWeb, soy ${d.get("nombre")}` +
      (d.get("empresa") ? ` de ${d.get("empresa")}` : "") +
      `.\nServicio de interés: ${d.get("servicio")}\n\n${d.get("mensaje")}`;
    note.style.color = "var(--ok)";
    if (hasWhatsApp) {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
      note.textContent = "¡Gracias! Se abrió WhatsApp con tu mensaje listo para enviar.";
    } else {
      const asunto = `Solicitud de ${d.get("servicio")} - ${d.get("nombre")}`;
      window.location.href =
        `mailto:${CONFIG.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`;
      note.textContent = "¡Gracias! Se abrió tu correo con el mensaje listo para enviar.";
    }
    form.reset();
  });
});
