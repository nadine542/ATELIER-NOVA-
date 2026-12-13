/* =========================================================
   ATELIER NOVA : js/main.js
   Fonctions communes à toutes les pages :
   - menu mobile
   - ombre de l'en-tête au défilement
   - validation du formulaire de contact
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Utilitaires ---------- */

  /** Sélectionne un élément ; renvoie null si absent. */
  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  /** Sélectionne tous les éléments correspondants. */
  function $$(selector, context) {
    return Array.from((context || document).querySelectorAll(selector));
  }

  /* ---------- 1. Menu mobile ---------- */

  function initMenu() {
    const toggle = $(".menu-toggle");
    const nav = $("#main-nav");
    if (!toggle || !nav) return;

    function openMenu() {
      nav.classList.add("is-open");
      toggle.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fermer le menu");
    }

    function closeMenu() {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Ouvrir le menu");
    }

    function isOpen() {
      return nav.classList.contains("is-open");
    }

    // Ouvrir ou fermer au clic sur le bouton
    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      isOpen() ? closeMenu() : openMenu();
    });

    // Fermer après un clic sur un lien de la navigation
    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Fermer avec la touche Échap
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        closeMenu();
        toggle.focus();
      }
    });

    // Fermer si l'utilisateur clique en dehors du menu
    document.addEventListener("click", function (event) {
      if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) {
        closeMenu();
      }
    });

    // Revenir à l'état fermé si l'écran repasse en grand format
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (event) {
      if (event.matches) closeMenu();
    });
  }

  /* ---------- 2. Ombre de l'en-tête au défilement ---------- */

  function initHeaderShadow() {
    const header = $(".site-header");
    if (!header) return;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------- 3. Validation du formulaire de contact ---------- */

  /** Règles de validation pour chaque champ. */
  const RULES = {
    "contact-nom": {
      required: true,
      message: "Merci d'indiquer votre nom.",
      test: function (value) {
        return value.trim().length >= 2;
      }
    },
    "contact-email": {
      required: true,
      message: "Merci d'indiquer une adresse e-mail valide.",
      test: function (value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
      }
    },
    "contact-message": {
      required: true,
      message: "Merci d'écrire votre message.",
      test: function (value) {
        return value.trim().length >= 10;
      }
    }
  };

  /** Affiche ou masque l'erreur d'un champ. */
  function setFieldError(input, message) {
    const errorEl = document.getElementById(input.id + "-error");

    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
    } else {
      input.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }
  }

  /** Valide un champ ; renvoie true s'il est correct. */
  function validateField(input) {
    const rule = RULES[input.id];
    if (!rule) return true;

    const value = input.value;

    if (rule.required && value.trim() === "") {
      setFieldError(input, rule.message);
      return false;
    }

    if (!rule.test(value)) {
      setFieldError(input, rule.message);
      return false;
    }

    setFieldError(input, "");
    return true;
  }

  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    const status = $("#contact-status");
    const fields = Object.keys(RULES)
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    // Validation au fil de la saisie, une fois le champ touché
    fields.forEach(function (input) {
      input.addEventListener("blur", function () {
        if (input.value.trim() !== "" || input.getAttribute("aria-invalid") === "true") {
          validateField(input);
        }
      });

      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") {
          validateField(input);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Valider tous les champs
      let firstInvalid = null;
      let allValid = true;

      fields.forEach(function (input) {
        if (!validateField(input)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (!allValid) {
        if (status) status.textContent = "Certains champs doivent être corrigés.";
        firstInvalid.focus();
        return;
      }

      // Le site statique n'envoie pas de message seul.
      // On informe la visiteuse et on lui propose WhatsApp ou l'e-mail.
      if (status) {
        status.textContent =
          "Merci pour votre message. Pour une réponse plus rapide, écrivez-nous aussi sur WhatsApp.";
      }
      form.reset();
    });
  }

  /* ---------- Initialisation ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    initMenu();
    initHeaderShadow();
    initContactForm();
    initZoom();
  });
})();
  /* ---------- 4. Agrandissement des images ---------- */

  function initZoom() {
    const images = document.querySelectorAll(
      ".course-card > img, .detail-image img, .split-visual img, .trainer-card img"
    );
    if (!images.length) return;

    // Création de la visionneuse, une seule fois par page
    const overlay = document.createElement("div");
    overlay.className = "zoom-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<button class="zoom-close" type="button" aria-label="Fermer">&times;</button>' +
      '<img src="" alt="">';
    document.body.appendChild(overlay);

    const grande = overlay.querySelector("img");
    const fermer = overlay.querySelector(".zoom-close");

    function ouvrir(image) {
      grande.src = image.currentSrc || image.src;
      grande.alt = image.alt;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      fermer.focus();
    }

    function refermer() {
      overlay.hidden = true;
      grande.src = "";
      document.body.style.overflow = "";
    }

    images.forEach(function (image) {
      image.style.cursor = "zoom-in";
      image.addEventListener("click", function () { ouvrir(image); });
    });

    // Fermer : bouton, clic sur le fond ou touche Échap
    fermer.addEventListener("click", refermer);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) refermer();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !overlay.hidden) refermer();
    });
  }