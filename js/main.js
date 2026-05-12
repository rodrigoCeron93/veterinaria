const revealItems = document.querySelectorAll("[data-reveal]");
const navWrap = document.querySelector(".nav-wrap");
const whatsappForm = document.querySelector(".whatsapp-form");

const updateHeaderState = () => {
  if (!navWrap) return;
  navWrap.classList.toggle("is-scrolled", window.scrollY > 12);
};

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (whatsappForm) {
  whatsappForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(whatsappForm);
    const phone = whatsappForm.dataset.whatsappPhone;
    const nombre = formData.get("nombre")?.toString().trim();
    const telefono = formData.get("telefono")?.toString().trim();
    const servicio = formData.get("servicio")?.toString().trim();
    const mensaje = formData.get("mensaje")?.toString().trim();

    const whatsappMessage = [
      "Hola, quiero agendar una cita en Veterinaria Itzcuintli.",
      "",
      `Nombre: ${nombre}`,
      `Telefono: ${telefono}`,
      `Servicio: ${servicio}`,
      mensaje ? `Mensaje: ${mensaje}` : null,
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
}
