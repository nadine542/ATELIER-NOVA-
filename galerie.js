/* =========================================================
   ATELIER NOVA : js/galerie.js
   - Filtrage des photos par catégorie
   - Visionneuse : ouverture, navigation, fermeture
   ========================================================= */

(function () {
  "use strict";

  const LIBELLES = {
    all: "Toutes",
    centre: "Le centre",
    diplomes: "Remises de diplômes",
    moments: "Moments forts",
    ambiance: "Ambiance"
  };

  function initGalerie() {
    const grille = document.getElementById("gallery-grid");
    if (!grille) return;

    const tuiles = Array.from(grille.querySelectorAll(".gallery-tile"));
    const boutons = Array.from(document.querySelectorAll(".filter-btn"));
    const compteur = document.getElementById("gallery-count");
    const vide = document.getElementById("gallery-empty");

    const lightbox = document.getElementById("lightbox");
    const image = document.getElementById("lightbox-image");
    const legende = document.getElementById("lightbox-caption");
    const btnFermer = document.getElementById("lightbox-close");
    const btnPrec = document.getElementById("lightbox-prev");
    const btnSuiv = document.getElementById("lightbox-next");

    let filtre = "all";
    let visibles = [];      // Tuiles actuellement affichées après filtrage
    let indexCourant = -1;  // Position dans « visibles » de la photo ouverte
    let declencheur = null; // Bouton qui a ouvert la visionneuse, pour lui rendre le focus

    /* ---------- Filtrage ---------- */

    function appliquerFiltre() {
      visibles = [];

      tuiles.forEach(function (tuile) {
        const ok = filtre === "all" || tuile.dataset.category === filtre;
        tuile.hidden = !ok;
        if (ok) visibles.push(tuile);
      });

      boutons.forEach(function (b) {
        const actif = b.dataset.filter === filtre;
        b.classList.toggle("is-active", actif);
        b.setAttribute("aria-pressed", String(actif));
      });

      if (compteur) {
        const n = visibles.length;
        compteur.textContent = n + (n > 1 ? " photos" : " photo") + " · " + LIBELLES[filtre];
      }

      if (vide) vide.hidden = visibles.length > 0;
    }

    boutons.forEach(function (b) {
      b.addEventListener("click", function () {
        filtre = b.dataset.filter;
        appliquerFiltre();
      });
    });

    /* ---------- Visionneuse ---------- */

    /** Affiche la photo à la position donnée dans « visibles ». */
    function afficher(position) {
      if (!visibles.length || !lightbox) return;

      // Boucle : après la dernière photo, on revient à la première
      const n = visibles.length;
      indexCourant = ((position % n) + n) % n;

      const tuile = visibles[indexCourant];
      const img = tuile.querySelector("img");
      const texte = tuile.querySelector(".gallery-caption");

      image.src = img.currentSrc || img.src;
      image.alt = img.alt;
      legende.textContent = texte ? texte.textContent : "";

      // Les boutons restent actifs même avec une seule photo (ils ne font alors rien de visible)
      const plusieurs = n > 1;
      btnPrec.hidden = !plusieurs;
      btnSuiv.hidden = !plusieurs;
    }

    function ouvrir(tuile, declencheurBouton) {
      if (!lightbox) return;

      declencheur = declencheurBouton;
      indexCourant = visibles.indexOf(tuile);
      if (indexCourant === -1) return;

      afficher(indexCourant);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden"; // Empêche le défilement de la page derrière
      btnFermer.focus();
    }

    function fermer() {
      if (!lightbox || lightbox.hidden) return;

      lightbox.hidden = true;
      image.src = "";
      document.body.style.overflow = "";

      if (declencheur) declencheur.focus();
      declencheur = null;
    }

    function precedente() { afficher(indexCourant - 1); }
    function suivante() { afficher(indexCourant + 1); }

    // Clic sur une photo : ouvrir la visionneuse
    tuiles.forEach(function (tuile) {
      const bouton = tuile.querySelector(".gallery-trigger");
      if (!bouton) return;
      bouton.addEventListener("click", function () {
        ouvrir(tuile, bouton);
      });
    });

    if (btnFermer) btnFermer.addEventListener("click", fermer);
    if (btnPrec) btnPrec.addEventListener("click", precedente);
    if (btnSuiv) btnSuiv.addEventListener("click", suivante);

    // Fermer en cliquant sur le fond, hors de la photo et des boutons
    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox || event.target.classList.contains("lightbox-figure")) {
          fermer();
        }
      });
    }

    // Clavier : Échap pour fermer, flèches pour naviguer
    document.addEventListener("keydown", function (event) {
      if (!lightbox || lightbox.hidden) return;

      if (event.key === "Escape") {
        fermer();
      } else if (event.key === "ArrowLeft") {
        precedente();
      } else if (event.key === "ArrowRight") {
        suivante();
      }
    });

    // Gestes tactiles : glisser à gauche ou à droite sur mobile
    let departX = null;

    if (lightbox) {
      lightbox.addEventListener("touchstart", function (event) {
        departX = event.touches[0].clientX;
      }, { passive: true });

      lightbox.addEventListener("touchend", function (event) {
        if (departX === null) return;
        const delta = event.changedTouches[0].clientX - departX;
        departX = null;

        if (Math.abs(delta) > 50) {
          if (delta > 0) precedente();
          else suivante();
        }
      });
    }

    appliquerFiltre();
  }

  document.addEventListener("DOMContentLoaded", initGalerie);
})();