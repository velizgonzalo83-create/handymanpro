const form = document.querySelector("#quote-form");
const statusNode = document.querySelector("#form-status");
const revealNodes = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

if (form && statusNode) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const action = form.getAttribute("action") || "";

    if (action.includes("PENDIENTE")) {
      statusNode.textContent =
        "Falta conectar Formspree: reemplaza la URL PENDIENTE en el formulario.";
      return;
    }

    const filesInput = form.querySelector("#fotos");
    const files = filesInput && filesInput.files ? filesInput.files.length : 0;

    if (files > 3) {
      statusNode.textContent = "Solo puedes enviar hasta 3 imagenes por cotizacion.";
      return;
    }

    statusNode.textContent = "Enviando cotizacion...";

    try {
      const response = await fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("No se pudo enviar");
      }

      form.reset();
      statusNode.textContent = "Listo. Tu solicitud fue enviada correctamente.";
    } catch (error) {
      statusNode.textContent =
        "No se pudo enviar por ahora. Intenta otra vez en unos minutos.";
    }
  });
}
