const form = document.querySelector("#quote-form");
const statusNode = document.querySelector("#form-status");
const revealNodes = document.querySelectorAll(".reveal");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
const MAX_FILES = 3;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

if (navToggle && mainNav) {
  const closeMenu = () => {
    mainNav.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu de navegacion");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menu de navegacion" : "Abrir menu de navegacion"
    );
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      closeMenu();
    }
  });
}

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
    const filesList = filesInput && filesInput.files ? Array.from(filesInput.files) : [];

    if (filesList.length > MAX_FILES) {
      statusNode.textContent = "Solo puedes enviar hasta 3 imagenes por cotizacion.";
      return;
    }

    const oversizedFile = filesList.find((file) => file.size > MAX_FILE_SIZE_BYTES);
    if (oversizedFile) {
      statusNode.textContent = "Cada imagen debe pesar como maximo 5 MB.";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Enviando...";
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
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Enviar cotizacion";
      }
    }
  });
}
