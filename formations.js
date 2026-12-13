/* =========================================================
   ATELIER NOVA : js/formations.js
   - Données des formations et des packs
   - Catalogue : cartes, filtres par domaine, recherche
   - Détails d'une formation (?id=)
   - Inscription : présélection, validation, message WhatsApp
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. Configuration ---------- */

  const CONFIG = {
    whatsappNumero: "2290142085510", // Numéro du centre, sans + ni espaces
    devise: "FCFA",
    imageParDefaut: "placeholder.jpg"
  };

  const DOMAINES = {
    beaute: "Beauté et esthétique",
    couture: "Couture et mode",
    graphisme: "Graphisme et création",
    artisanat: "Artisanat et décoration",
    packs: "Pack combiné"
  };

  const STATUTS = {
    open: { libelle: "Inscriptions ouvertes", classe: "status-open" },
    soon: { libelle: "Prochaine session bientôt", classe: "status-soon" },
    closed: { libelle: "Inscriptions fermées", classe: "status-closed" }
  };

  /* ---------- 2. Données ----------
     Pour ajouter une formation : copier un bloc, changer l'id et compléter les champs.
     prix : nombre en FCFA, ou null (affiche « Prix à confirmer »).
     duree : nombre de semaines.
     statut : "open", "soon" ou "closed". */

  const CATALOGUE = [

    /* ----- Beauté et esthétique ----- */
    {
      id: "maquillage",
      type: "formation",
      nom: "Maquillage professionnel",
      domaine: "beaute",
      description: "Préparer la peau, choisir les produits adaptés et réaliser différents styles de maquillage, jusqu'à travailler avec une clientèle.",
      image: "maquillage.jpg",
      duree: 8,
      prix: 100000,
      statut: "open",
      objectifs: [
        "Maîtriser les bases du maquillage et l'hygiène professionnelle.",
        "Réaliser des maquillages de jour, de soirée et de mariée."
      ],
      programme: [
        { titre: "Préparation de la peau", detail: "Types de peau, nettoyage, teint de base.", duree: "2 semaines" },
        { titre: "Techniques de maquillage", detail: "Contour, yeux, lèvres et finitions.", duree: "4 semaines" },
        { titre: "Pratique clientèle", detail: "Maquillages réalisés sur modèles.", duree: "2 semaines" }
      ],
      competences: [
        "Préparer la peau avant le maquillage",
        "Choisir des produits adaptés à chaque peau",
        "Réaliser plusieurs styles",
        "Travailler avec une clientèle"
      ],
      materiel: ["Kit de base fourni en atelier", "Tenue propre et tablier"],
      admission: ["Avoir 16 ans ou plus", "Aucun diplôme requis"],
      sessions: []
    },
    {
      id: "tresses",
      type: "formation",
      nom: "Tresses africaines",
      domaine: "beaute",
      description: "Maîtriser les différentes techniques de tresses, du classique aux coiffures plus élaborées.",
      image: "tresses.jpg",
      duree: 6,
      prix: 80000,
      statut: "open",
      objectifs: [
        "Réaliser des tresses classiques et modernes.",
        "Gérer le temps et la tension pour un résultat net et durable."
      ],
      programme: [
        { titre: "Bases du tressage", detail: "Séparations, tension, tresses simples.", duree: "2 semaines" },
        { titre: "Styles avancés", detail: "Tresses collées, nattes et motifs.", duree: "3 semaines" },
        { titre: "Pratique clientèle", detail: "Réalisation sur modèles.", duree: "1 semaine" }
      ],
      competences: [
        "Réaliser différents types de tresses",
        "Adapter la coiffure au type de cheveux",
        "Assurer la finition et la durabilité"
      ],
      materiel: ["Peignes et élastiques fournis", "Tenue propre"],
      admission: ["Avoir 16 ans ou plus", "Aucun diplôme requis"],
      sessions: []
    },
    {
      id: "coiffure",
      type: "formation",
      nom: "Coiffure",
      domaine: "beaute",
      description: "Coupes, brushings, coiffures de cérémonie et conseils à la cliente.",
      image: "coiffure.jpg",
      duree: 10,
      prix: 100000,
      statut: "soon",
      objectifs: [
        "Pratiquer les coupes et les techniques de base.",
        "Conseiller la cliente sur le choix de sa coiffure."
      ],
      programme: [
        { titre: "Hygiène et bases", detail: "Shampoing, coupe, séchage.", duree: "3 semaines" },
        { titre: "Coupes et coiffages", detail: "Brushing, boucles, coiffures de cérémonie.", duree: "5 semaines" },
        { titre: "Pratique clientèle", detail: "Prestations encadrées.", duree: "2 semaines" }
      ],
      competences: [
        "Réaliser des coupes de base",
        "Coiffer pour différentes occasions",
        "Conseiller la cliente"
      ],
      materiel: ["Matériel de base fourni", "Tablier et tenue propre"],
      admission: ["Avoir 16 ans ou plus", "Aucun diplôme requis"],
      sessions: ["Prochaine session : janvier 2027"]
    },
    {
      id: "pedicure",
      type: "formation",
      nom: "Pédicure et manucure",
      domaine: "beaute",
      description: "Soins des mains et des pieds, pose de vernis et hygiène professionnelle.",
      image: "pedicure.jpg",
      duree: 4,
      prix: 25000,
      statut: "open",
      objectifs: [
        "Réaliser des soins complets des mains et des pieds.",
        "Appliquer les règles d'hygiène et de désinfection."
      ],
      programme: [
        { titre: "Hygiène et matériel", detail: "Désinfection, outils, postes de travail.", duree: "1 semaine" },
        { titre: "Manucure", detail: "Limage, soin, pose de vernis.", duree: "1,5 semaine" },
        { titre: "Pédicure", detail: "Soin des pieds et finitions.", duree: "1,5 semaine" }
      ],
      competences: [
        "Réaliser une manucure et une pédicure complètes",
        "Appliquer les règles d'hygiène",
        "Proposer des soins adaptés"
      ],
      materiel: ["Outils fournis en atelier"],
      admission: ["Avoir 16 ans ou plus", "Aucun diplôme requis"],
      sessions: []
    },
    {
      id: "attache-foulard",
      type: "formation",
      nom: "Attache foulard",
      domaine: "beaute",
      description: "Techniques de nouage et de drapé pour mettre en valeur les tenues et les coiffures.",
      image: "attache-foulard.jpg",
      duree: 2,
      prix: 50000,
      statut: "open",
      objectifs: [
        "Maîtriser plusieurs styles de nouage de foulard.",
        "Adapter le nouage à la tenue et à l'occasion."
      ],
      programme: [
        { titre: "Bases du nouage", detail: "Matières, tailles et gestes de base.", duree: "1 semaine" },
        { titre: "Styles et drapés", detail: "Nouages décoratifs et pratiques.", duree: "1 semaine" }
      ],
      competences: [
        "Réaliser plusieurs styles de nouage",
        "Conseiller sur l'association tenue et foulard"
      ],
      materiel: ["Foulards d'entraînement fournis"],
      admission: ["Aucun prérequis"],
      sessions: []
    },

    /* ----- Couture et mode ----- */
    {
      id: "couture-dame",
      type: "formation",
      nom: "Couture dame",
      domaine: "couture",
      description: "De la prise de mesures à la finition, confectionner des vêtements féminins sur mesure.",
      image: "couture-dame.jpg",
      duree: 12,
      prix: 80000,
      statut: "open",
      objectifs: [
        "Prendre les mesures et établir un patron.",
        "Confectionner et finir des vêtements féminins."
      ],
      programme: [
        { titre: "Mesures et patronage", detail: "Prise de mesures, tracé de patrons.", duree: "3 semaines" },
        { titre: "Coupe et assemblage", detail: "Coupe du tissu, montage des pièces.", duree: "5 semaines" },
        { titre: "Finitions et essayages", detail: "Ourlets, boutonnage, ajustements.", duree: "4 semaines" }
      ],
      competences: [
        "Prendre des mesures précises",
        "Tracer et couper un patron",
        "Confectionner et finir un vêtement"
      ],
      materiel: ["Machine à coudre (accès en atelier)", "Matériel de couture fourni"],
      admission: ["Avoir 16 ans ou plus", "Aucun diplôme requis"],
      sessions: ["Prochaine session : février 2027"]
    },
    {
      id: "couture-homme",
      type: "formation",
      nom: "Couture homme",
      domaine: "couture",
      description: "Confection de chemises, pantalons et tenues d'homme, de la coupe au repassage.",
      image: "couture-homme.jpg",
      duree: 12,
      prix: 50000,
      statut: "soon",
      objectifs: [
        "Réaliser les patrons de vêtements masculins.",
        "Confectionner chemises et pantalons de qualité."
      ],
      programme: [
        { titre: "Mesures et patronage", detail: "Prise de mesures et tracé masculin.", duree: "3 semaines" },
        { titre: "Chemises et pantalons", detail: "Coupe, montage et ajustements.", duree: "6 semaines" },
        { titre: "Finitions", detail: "Repassage et finitions soignées.", duree: "3 semaines" }
      ],
      competences: [
        "Établir un patron masculin",
        "Confectionner une chemise et un pantalon",
        "Assurer les finitions"
      ],
      materiel: ["Machine à coudre (accès en atelier)", "Matériel de couture fourni"],
      admission: ["Avoir 16 ans ou plus", "Aucun diplôme requis"],
      sessions: []
    },

    /* ----- Graphisme et création ----- */
    {
      id: "infographie",
      type: "formation",
      nom: "Infographie",
      domaine: "graphisme",
      description: "Maîtriser les logiciels de création graphique pour produire affiches, supports et visuels.",
      image: "Infographie.jpg",
      duree: 8,
      prix: 50000,
      statut: "open",
      objectifs: [
        "Utiliser les logiciels de retouche et de mise en page.",
        "Produire des visuels pour des clients ou des réseaux sociaux."
      ],
      programme: [
        { titre: "Fondamentaux", detail: "Couleur, typographie, composition.", duree: "2 semaines" },
        { titre: "Logiciels de création", detail: "Retouche photo et mise en page.", duree: "4 semaines" },
        { titre: "Projets", detail: "Affiches et supports de communication.", duree: "2 semaines" }
      ],
      competences: [
        "Utiliser les logiciels de création",
        "Composer un visuel professionnel",
        "Préparer des fichiers pour l'impression et le web"
      ],
      materiel: ["Ordinateur (accès en salle informatique)"],
      admission: ["Savoir utiliser un ordinateur", "Aucun diplôme requis"],
      sessions: []
    },
    {
      id: "creation-logo",
      type: "formation",
      nom: "Création de logos",
      domaine: "graphisme",
      description: "Concevoir l'identité visuelle d'une marque, du croquis à la version finale.",
      image: "creation-logo.jpg",
      duree: 6,
      prix: 30000,
      statut: "closed",
      objectifs: [
        "Concevoir un logo à partir d'un brief client.",
        "Décliner une identité visuelle cohérente."
      ],
      programme: [
        { titre: "Brief et recherche", detail: "Comprendre le besoin, recherche d'idées.", duree: "2 semaines" },
        { titre: "Conception", detail: "Croquis, vectorisation, couleurs.", duree: "3 semaines" },
        { titre: "Déclinaisons", detail: "Versions couleur, noir et blanc, supports.", duree: "1 semaine" }
      ],
      competences: [
        "Analyser un brief client",
        "Concevoir un logo",
        "Décliner une identité visuelle"
      ],
      materiel: ["Ordinateur (accès en salle informatique)"],
      admission: ["Savoir utiliser un ordinateur", "Aucun diplôme requis"],
      sessions: []
    },

    /* ----- Artisanat et décoration ----- */
    {
      id: "perlage",
      type: "formation",
      nom: "Perlage",
      domaine: "artisanat",
      description: "Techniques de perlage pour créer bijoux, accessoires et pièces décoratives.",
      image: "perlages.jpg",
      duree: 4,
      prix: 15000,
      statut: "open",
      objectifs: [
        "Maîtriser les techniques de base du perlage.",
        "Créer des pièces finies et soignées."
      ],
      programme: [
        { titre: "Matériaux et bases", detail: "Choix des perles, fils et techniques.", duree: "1 semaine" },
        { titre: "Techniques de perlage", detail: "Motifs, colliers et bracelets.", duree: "2 semaines" },
        { titre: "Réalisation finale", detail: "Création d'une pièce personnelle.", duree: "1 semaine" }
      ],
      competences: [
        "Choisir les matériaux",
        "Réaliser des motifs perlés",
        "Finir une pièce artisanale"
      ],
      materiel: ["Matériel de base fourni"],
      admission: ["Aucun prérequis"],
      sessions: []
    },
    {
      id: "decoration-evenementielle",
      type: "formation",
      nom: "Décoration événementielle",
      domaine: "artisanat",
      description: "Concevoir et installer la décoration de mariages, anniversaires et événements d'entreprise.",
      image: "decoration.jpg",
      duree: 6,
      prix: 30000,
      statut: "soon",
      objectifs: [
        "Concevoir un décor selon le thème et le budget.",
        "Installer et démonter une décoration d'événement."
      ],
      programme: [
        { titre: "Conception", detail: "Thèmes, palettes et plans de décor.", duree: "2 semaines" },
        { titre: "Réalisation", detail: "Fabrication des éléments décoratifs.", duree: "2 semaines" },
        { titre: "Installation", detail: "Mise en place sur site et démontage.", duree: "2 semaines" }
      ],
      competences: [
        "Concevoir un décor sur mesure",
        "Gérer un budget d'événement",
        "Installer et coordonner une décoration"
      ],
      materiel: ["Matériel de base fourni"],
      admission: ["Aucun prérequis"],
      sessions: ["Prochaine session : mars 2027"]
    },

    /* ----- Packs combinés ----- */
    {
      id: "pack-beaute-complete",
      type: "pack",
      nom: "Pack Beauté complète",
      domaine: "packs",
      description: "Un parcours complet qui regroupe maquillage, tresses, coiffure, pédicure et manucure, et attache foulard.",
      image: "pack-beaute.jpg",
      inclus: ["maquillage", "tresses", "coiffure", "pedicure", "attache-foulard"],
      duree: 30, // Calculée automatiquement à partir des formations incluses
      prix: 500000,
      statut: "open",
      objectifs: [
        "Acquérir un ensemble de compétences en beauté et esthétique.",
        "Proposer une gamme complète de prestations à sa clientèle."
      ],
      competences: [
        "Réaliser un maquillage professionnel",
        "Réaliser des tresses et des coiffures",
        "Assurer des soins des mains et des pieds",
        "Mettre en valeur une tenue avec un foulard"
      ],
      materiel: ["Matériel fourni selon chaque formation"],
      admission: ["Avoir 16 ans ou plus", "Aucun diplôme requis"],
      sessions: []
    }
  ];

  /* ---------- 3. Utilitaires ---------- */

  const byId = function (id) { return document.getElementById(id); };
  const $$ = function (selector, context) {
    return Array.from((context || document).querySelectorAll(selector));
  };

  /** Texte sans accents, en minuscules : pour la recherche. */
  function normaliser(texte) {
    return String(texte || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  /** Protège le HTML inséré dans les cartes. */
  function echapper(texte) {
    return String(texte).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function trouver(id) {
    return CATALOGUE.find(function (item) { return item.id === id; }) || null;
  }

  function parametre(nom) {
    return new URLSearchParams(window.location.search).get(nom);
  }

  function setText(id, texte) {
    const el = byId(id);
    if (el) el.textContent = texte;
  }

  function formatPrix(prix) {
    if (prix == null) return "Prix à confirmer";
    return String(prix).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " " + CONFIG.devise;
  }

  function formatDuree(semaines) {
    if (semaines == null) return "À confirmer";
    return semaines + (semaines > 1 ? " semaines" : " semaine");
  }

  /** Durée d'un pack : somme des formations incluses, sauf valeur fixée. */
  function dureeItem(item) {
    if (item.type === "pack") {
      if (item.duree != null) return item.duree;
      return item.inclus
        .map(trouver)
        .filter(Boolean)
        .reduce(function (total, f) { return total + (f.duree || 0); }, 0);
    }
    return item.duree;
  }

  /** Programme d'une formation, ou liste des formations pour un pack. */
  function programmeItem(item) {
    if (item.type === "pack") {
      return item.inclus
        .map(trouver)
        .filter(Boolean)
        .map(function (f) {
          return { titre: f.nom, detail: f.description, duree: formatDuree(f.duree) };
        });
    }
    return item.programme || [];
  }

  function imageItem(item) {
    return item.image || CONFIG.imageParDefaut;
  }

  /* ---------- 4. Cartes ---------- */

  function creerCarte(item) {
    const statut = STATUTS[item.statut] || STATUTS.closed;
    const article = document.createElement("article");

    article.className = "course-card";
    article.dataset.id = item.id;
    article.dataset.domaine = item.domaine;
    article.dataset.recherche = normaliser([item.nom, DOMAINES[item.domaine], item.description].join(" "));

    article.innerHTML =
      '<img src="' + echapper(imageItem(item)) + '" alt="' + echapper(item.nom) + '" loading="lazy">' +
      '<div class="course-body">' +
        '<span class="badge">' + echapper(DOMAINES[item.domaine]) + '</span>' +
        '<h3>' + echapper(item.nom) + '</h3>' +
        '<ul class="course-meta">' +
          '<li>Durée : <strong>' + echapper(formatDuree(dureeItem(item))) + '</strong></li>' +
          '<li>Prix : <strong>' + echapper(formatPrix(item.prix)) + '</strong></li>' +
        '</ul>' +
        '<div class="course-footer">' +
          '<span class="status ' + statut.classe + '">' + echapper(statut.libelle) + '</span>' +
          '<a href="details.html?id=' + encodeURIComponent(item.id) + '" class="btn btn-ghost btn-small">Découvrir</a>' +
        '</div>' +
      '</div>';

    return article;
  }

  /* ---------- 5. Catalogue (formations.html) ---------- */

  function initCatalogue() {
    if (!byId("grid-beaute")) return;

    // Affichage des cartes dans leur domaine
    CATALOGUE.forEach(function (item) {
      const grille = byId("grid-" + item.domaine);
      if (grille) grille.appendChild(creerCarte(item));
    });

    const champ = byId("search-input");
    const compteur = byId("results-count");
    const vide = byId("no-results");
    const reset = byId("reset-filters");
    const boutons = $$(".filter-btn");
    const sections = $$("[data-domain]");
    let filtre = "all";

    function appliquer() {
      const terme = normaliser(champ ? champ.value : "");
      const cartes = $$(".course-card");
      let visibles = 0;

      cartes.forEach(function (card) {
        const correspondDomaine = filtre === "all" || card.dataset.domaine === filtre;
        const correspondTerme = !terme || card.dataset.recherche.indexOf(terme) !== -1;
        const ok = correspondDomaine && correspondTerme;
        card.hidden = !ok;
        if (ok) visibles++;
      });

      // Une section n'apparaît que si elle contient au moins une carte visible
      sections.forEach(function (section) {
        const domaine = section.dataset.domain;
        const cartesVisibles = $$(".course-card", section).filter(function (c) { return !c.hidden; });
        const afficher = (filtre === "all" || filtre === domaine) && cartesVisibles.length > 0;
        section.hidden = !afficher;
      });

      if (compteur) {
        compteur.textContent = visibles + (visibles > 1 ? " offres affichées" : " offre affichée");
      }
      if (vide) vide.hidden = visibles > 0;

      boutons.forEach(function (b) {
        const actif = b.dataset.filter === filtre;
        b.classList.toggle("is-active", actif);
        b.setAttribute("aria-pressed", String(actif));
      });
    }

    boutons.forEach(function (b) {
      b.addEventListener("click", function () {
        filtre = b.dataset.filter;
        appliquer();
      });
    });

    if (champ) champ.addEventListener("input", appliquer);

    if (reset) {
      reset.addEventListener("click", function () {
        filtre = "all";
        if (champ) champ.value = "";
        appliquer();
      });
    }

    appliquer();
  }

  /* ---------- 6. Détails (details.html?id=...) ---------- */

  function remplirListe(id, items, repli) {
    const ul = byId(id);
    if (!ul) return;
    const liste = items && items.length ? items : (repli ? [repli] : []);
    ul.innerHTML = liste
      .map(function (texte) { return "<li>" + echapper(texte) + "</li>"; })
      .join("");
  }

  function remplirProgramme(id, programme) {
    const ol = byId(id);
    if (!ol) return;
    ol.innerHTML = programme
      .map(function (p) {
        return '<li><strong>' + echapper(p.titre) + '</strong>' +
               '<span>' + echapper(p.detail) + '</span>' +
               '<em>' + echapper(p.duree) + '</em></li>';
      })
      .join("");
  }

  function initDetails() {
    const page = byId("course-detail");
    if (!page) return;

    const item = trouver(parametre("id"));

    if (!item) {
      page.hidden = true;
      byId("not-found").hidden = false;
      document.title = "Formation introuvable | ATELIER NOVA";
      return;
    }

    const statut = STATUTS[item.statut] || STATUTS.closed;
    const lien = "inscription.html?id=" + encodeURIComponent(item.id);

    // SEO de la page
    document.title = item.nom + " | ATELIER NOVA";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", item.description);

    // En-tête
    const image = byId("detail-image");
    if (image) {
      image.src = imageItem(item);
      image.alt = item.nom;
    }
    setText("detail-domain", DOMAINES[item.domaine]);
    setText("detail-title", item.nom);
    setText("detail-description", item.description);
    setText("detail-duration", formatDuree(dureeItem(item)));
    setText("detail-price", formatPrix(item.prix));
    setText("detail-status", statut.libelle);
    setText("breadcrumb-current", item.nom);

    ["detail-register", "detail-register-side"].forEach(function (id) {
      const bouton = byId(id);
      if (bouton) bouton.href = lien;
    });

    // Contenu
    remplirListe("detail-objectives", item.objectifs);
    remplirProgramme("detail-program", programmeItem(item));
    remplirListe("detail-skills", item.competences);

    // Matériel : la carte est masquée si le matériel ne s'applique pas
    const materiel = byId("detail-materials");
    if (materiel) {
      remplirListe("detail-materials", item.materiel);
      materiel.closest(".side-card").hidden = !(item.materiel && item.materiel.length);
    }

    remplirListe("detail-admission", item.admission);
    remplirListe("detail-sessions", item.sessions, "Dates à venir.");

    // Formations liées : même domaine d'abord, puis d'autres formations
    const meme = CATALOGUE.filter(function (i) {
      return i.id !== item.id && i.domaine === item.domaine && i.type === "formation";
    });
    const autres = CATALOGUE.filter(function (i) {
      return i.id !== item.id && i.type === "formation";
    });
    const relies = Array.from(new Set(meme.concat(autres))).slice(0, 3);

    const grille = byId("detail-related");
    if (grille) {
      grille.innerHTML = "";
      relies.forEach(function (r) { grille.appendChild(creerCarte(r)); });
    }
  }

  /* ---------- 7. Inscription (inscription.html) ---------- */

  const CHAMPS_INSCRIPTION = ["nom", "prenoms", "telephone", "whatsapp", "email", "formation"];

  function chiffres(texte) {
    return (texte.match(/\d/g) || []).length;
  }

  const REGLES = {
    nom: {
      facultatif: false,
      message: "Merci d'indiquer votre nom (2 caractères minimum).",
      test: function (v) { return v.trim().length >= 2; }
    },
    prenoms: {
      facultatif: false,
      message: "Merci d'indiquer vos prénoms.",
      test: function (v) { return v.trim().length >= 2; }
    },
    telephone: {
      facultatif: false,
      message: "Merci d'indiquer un numéro de téléphone valide.",
      test: function (v) { return chiffres(v) >= 8; }
    },
    whatsapp: {
      facultatif: true,
      message: "Ce numéro WhatsApp n'est pas valide.",
      test: function (v) { return chiffres(v) >= 8; }
    },
    email: {
      facultatif: true,
      message: "Merci d'indiquer une adresse e-mail valide.",
      test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
    },
    formation: {
      facultatif: false,
      message: "Merci de choisir une formation ou un pack.",
      test: function (v) { return !!trouver(v); }
    }
  };

  function afficherErreur(champ, message) {
    const erreur = byId(champ.id + "-error");

    if (message) {
      champ.setAttribute("aria-invalid", "true");
      if (erreur) {
        erreur.textContent = message;
        erreur.hidden = false;
      }
    } else {
      champ.removeAttribute("aria-invalid");
      if (erreur) {
        erreur.textContent = "";
        erreur.hidden = true;
      }
    }
  }

  function verifierChamp(champ) {
    const regle = REGLES[champ.id];
    if (!regle) return true;

    const valeur = champ.value;
    let erreur = "";

    if (valeur.trim() === "") {
      if (!regle.facultatif) erreur = regle.message;
    } else if (!regle.test(valeur)) {
      erreur = regle.message;
    }

    afficherErreur(champ, erreur);
    return erreur === "";
  }

  function verifierConsentement() {
    const consent = byId("consent");
    if (!consent) return true;
    const ok = consent.checked;
    afficherErreur(consent, ok ? "" : "Merci de cocher cette case pour envoyer votre demande.");
    return ok;
  }

  function valeur(id) {
    const el = byId(id);
    return el ? el.value.trim() : "";
  }

  function construireMessage() {
    const item = trouver(valeur("formation"));
    const lignes = [
      "Bonjour ATELIER NOVA, je souhaite m'inscrire.",
      "",
      "Formation : " + (item ? item.nom : ""),
      "Nom : " + valeur("nom"),
      "Prénoms : " + valeur("prenoms"),
      "Téléphone : " + valeur("telephone"),
      "WhatsApp : " + (valeur("whatsapp") || valeur("telephone"))
    ];

    if (valeur("email")) lignes.push("E-mail : " + valeur("email"));
    if (valeur("message")) lignes.push("Message : " + valeur("message"));

    return lignes.join("\n");
  }

  function majFormationChoisie(select) {
    const carte = byId("selected-course");
    if (!carte) return;

    const item = trouver(select.value);
    carte.hidden = !item;
    if (!item) return;

    setText("selected-domain", DOMAINES[item.domaine]);
    setText("selected-title", item.nom);
    setText("selected-duration", formatDuree(dureeItem(item)));
    setText("selected-price", formatPrix(item.prix));

    const lien = byId("selected-link");
    if (lien) lien.href = "details.html?id=" + encodeURIComponent(item.id);
  }

  function remplirSelect(select) {
    const ordre = ["beaute", "couture", "graphisme", "artisanat", "packs"];

    ordre.forEach(function (domaine) {
      const items = CATALOGUE.filter(function (i) { return i.domaine === domaine; });
      if (!items.length) return;

      const groupe = document.createElement("optgroup");
      groupe.label = DOMAINES[domaine];

      items.forEach(function (item) {
        groupe.appendChild(new Option(item.nom, item.id));
      });

      select.appendChild(groupe);
    });
  }

  function initInscription() {
    const form = byId("registration-form");
    const select = byId("formation");
    if (!form || !select) return;

    remplirSelect(select);

    // Présélection : ?id= (depuis les détails) ou ?formation=
    const preselection = parametre("id") || parametre("formation");
    if (preselection && trouver(preselection)) {
      select.value = preselection;
    }

    majFormationChoisie(select);
    select.addEventListener("change", function () { majFormationChoisie(select); });
    const champs = CHAMPS_INSCRIPTION
      .map(function (id) { return byId(id); })
      .filter(Boolean);

    // Validation à la sortie d'un champ déjà rempli, ou en cas d'erreur à corriger
    champs.forEach(function (champ) {
      champ.addEventListener("blur", function () {
        if (champ.value.trim() !== "" || champ.getAttribute("aria-invalid") === "true") {
          verifierChamp(champ);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const resultats = champs.map(verifierChamp);
      const consentOk = verifierConsentement();

      if (resultats.indexOf(false) !== -1 || !consentOk) {
        const premier = champs.find(function (_, i) { return !resultats[i]; }) || byId("consent");
        if (premier) premier.focus();
        return;
      }

      const texte = construireMessage();
      const url = "https://wa.me/" + CONFIG.whatsappNumero + "?text=" + encodeURIComponent(texte);

      const lienWhatsApp = byId("whatsapp-link");
      if (lienWhatsApp) lienWhatsApp.href = url;

      const confirmation = byId("confirmation");
      if (confirmation) {
        confirmation.hidden = false;
        confirmation.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------- 8. Initialisation ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    initCatalogue();
    initDetails();
    initInscription();
  });
})();
