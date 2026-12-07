/* SITE XPERIUM V1 : ce qui est commun à toutes les pages (menu, plan de la maison, journal, pied de page)
   et la salle de réunion de la page L'Équipe. Textes relus le 05/12/2026. */
(function () {
  "use strict";

  /* ---------- 1. Les 5 pièces (même ordre partout : menu, plan, pied de page) ----------
     lien : une page qui existe, ou une ancre de l'accueil tant que la page n'est pas construite. */
  var PIECES = [
    { id: "atelier", coupe: [470, 550, 835, 850], nom: "L'Atelier", sous: "nos logiciels", pour: "Pour les artisans", icone: "📐", lien: "#atelier", page: false,
      texte: "Des logiciels pensés sur les chantiers de rénovation, par un menuisier peintre, pour préparer un chantier plus vite et sans oubli. Le premier est en préparation." },
    { id: "salle-de-jeux", coupe: [455, 230, 800, 500], nom: "La Salle de jeux", sous: "guides et jeux", pour: "Pour les joueurs", icone: "🎮", lien: "https://hitmano-guides.github.io/", page: true,
      texte: "Des guides illustrés en français, à lire en ligne ou à télécharger, et bientôt nos propres jeux." },
    { id: "chantier", coupe: [1125, 550, 1490, 850], nom: "Le Chantier", sous: "projets, preuves, vidéos", pour: "Pour voir en vrai", icone: "🏗️", lien: "#chantier", page: false,
      texte: "Le chantier démarre : les premières photos et vidéos arriveront ici, avec leur date." },
    { id: "equipe", coupe: [810, 210, 1175, 500], nom: "L'Équipe", sous: "nos agents IA", pour: "Pour les curieux de l'IA", icone: "🌳", lien: "equipe.html", page: true,
      texte: "Les agents IA qui travaillent avec nous : chacun son métier, tous autour de la même table." },
    { id: "livre-de-bord", coupe: [1185, 230, 1515, 500], nom: "Le Livre de bord", sous: "notre histoire", pour: "Pour nous connaître", icone: "📖", lien: "#livre-de-bord", page: false,
      texte: "Un menuisier peintre, une passion pour l'informatique qui ne l'a jamais quitté, et l'IA pour donner vie aux idées." }
  ];
  /* Formulaire « Nous écrire » : AUCUNE adresse mail en clair sur le site (décision du 05/12/2026).
     Le site est statique : les messages passent par le service Web3Forms, qui les transmet par mail.
     La clé est rangée À PART, dans cle-formulaire.js (le seul fichier à toucher pour l'activer).
     Tant que ce fichier contient encore son repère d'origine, rien n'est envoyé et la fenêtre le dit. */
  var ENVOI = "https://api.web3forms.com/submit";
  var REPERE = "METTRE-ICI-LA-CLE-" + "WEB3FORMS";   /* coupé en deux : ce fichier-ci ne contient jamais le repère entier */
  var CLE = String(window.XP_CLE_FORMULAIRE || "").trim();
  var ACTIF = CLE !== "" && CLE !== REPERE;

  /* ---------- 2. Journal de chantier : nouveautés datées et vraies, les plus récentes en haut ----------
     Exemple : { date: "2026-12-05", titre: "…" }. Tant qu'il est vide, le bloc ne s'affiche pas. */
  var JOURNAL = [];

  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  var page = document.body.getAttribute("data-page") || "accueil";
  /* Une ancre « #atelier » vit sur l'accueil : depuis une autre page, on y retourne */
  function lienDe(p) { return p.lien.charAt(0) === "#" && page !== "accueil" ? "index.html" + p.lien : p.lien; }

  /* Menu du haut : nom + ligne d'explication toujours visible */
  var menu = $("xp-menu");
  if (menu) PIECES.forEach(function (p) {
    var a = el("a", { href: lienDe(p) }, "<b>" + p.nom + "</b><small>" + p.sous + "</small>");
    if (p.id === page) a.setAttribute("aria-current", "page");
    var li = el("li"); li.appendChild(a); menu.appendChild(li);
  });

  /* La barre du menu prend son fond dès qu'on défile */
  var entete = $("xp-entete");
  if (entete) {
    var suivre = function () { entete.classList.toggle("xp-defile", window.scrollY > 24); };
    window.addEventListener("scroll", suivre, { passive: true }); suivre();
  }

  /* Plan de la maison (accueil) — les coupes sont en pixels de l'image d'ouverture (1536 × 1024) : gauche, haut, droite, bas */
  /* une pièce qui a sa page est un lien ; les autres attendent leur page */
  var plan = $("xp-plan");
  if (plan) PIECES.forEach(function (p) {
    /* La pièce elle-même, recadrée dans l'image d'ouverture (aucun pixel changé) */
    var c = p.coupe, vue = "inset(" + c[1] + "px " + (1536 - c[2]) + "px " + (1024 - c[3]) + "px " + c[0] + "px)";
    var html = '<img class="xp-tuile-image" src="images/maison-xperium-technologique.webp" alt="" style="object-view-box:' + vue + ";aspect-ratio:" + (c[2] - c[0]) + "/" + (c[3] - c[1]) + '">' +
      (p.page ? '<span class="xp-fleche" aria-hidden="true">→</span>' : "") +
      "<b>" + p.nom + '</b><span class="xp-pour">' + p.pour + "</span><p>" + p.texte + "</p>";
    plan.appendChild(el(p.page ? "a" : "div", { class: "xp-tuile", id: p.id, href: p.page ? p.lien : null }, html));
  });

  /* Journal : s'il n'y a rien de vrai à dire, le bloc ne s'affiche pas */
  var journal = $("xp-journal");
  if (journal) {
    if (!JOURNAL.length) journal.closest(".xp-boite").hidden = true;
    JOURNAL.forEach(function (j) {
      var d = j.date.split("-");
      journal.appendChild(el("li", {}, '<time datetime="' + j.date + '">' + d[2] + "/" + d[1] + "/" + d[0] + "</time><span>" + j.titre + "</span>"));
    });
  }

  /* Pied de page : 3 colonnes (La maison, Nos autres sites, Nous écrire) et la ligne du bas */
  var pied = $("xp-pied");
  if (pied) {
    var maison = PIECES.map(function (p) { return '<li><a href="' + lienDe(p) + '">' + p.nom + "</a></li>"; }).join("");
    pied.innerHTML = '<div class="xp-cadre"><div class="xp-pied-colonnes">' +
      '<div><h2>La maison</h2><ul><li><a href="index.html">Accueil</a></li>' + maison + "</ul></div>" +
      '<div><h2>Nos autres sites</h2><ul><li><a href="https://hitmano-guides.github.io/">Les guides de jeux</a></li></ul></div>' +
      '<div><h2>Nous écrire</h2><ul><li><button type="button" class="xp-lien-ecrire" data-ecrire aria-haspopup="dialog">Envoyer un message</button></li></ul></div>' +
      '</div><p class="xp-pied-bas">© 2026 Xperium · par Hitmano · Site personnel, fait avec l\'aide d\'agents IA.</p></div>';
  }

  /* ---------- 3. Le formulaire « Nous écrire » (une petite fenêtre, ouverte par tous les boutons data-ecrire) ---------- */
  var fenetre = el("dialog", { class: "xp-ecrire", "aria-labelledby": "xp-ecrire-titre" },
    '<form method="dialog" class="xp-ecrire-form" novalidate>' +
      '<h2 id="xp-ecrire-titre">Nous écrire</h2>' +
      '<p class="xp-ecrire-intro">Une question, une idée, une remarque sur un guide ? Écris-nous ici, nous te répondons à l\x27adresse que tu donnes.</p>' +
      '<label>Ton prénom ou pseudo<input name="nom" autocomplete="nickname" maxlength="80" required></label>' +
      '<label>Ton adresse mail, pour la réponse<input name="email" type="email" autocomplete="email" maxlength="120" required></label>' +
      '<label>Ton message<textarea name="message" rows="6" maxlength="4000" required></textarea></label>' +
      /* Piège à robots : une case cachée que seuls les robots remplissent */
      '<label class="xp-piege" aria-hidden="true">Ne pas cocher<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label>' +
      '<p class="xp-ecrire-etat" role="status" aria-live="polite"></p>' +
      '<div class="xp-ecrire-boutons"><button type="button" class="xp-ecrire-fermer">Fermer</button><button type="submit" class="xp-bouton">Envoyer</button></div>' +
      /* Confidentialité (revue de sécurité du 07/12/2026) */
      '<p class="xp-ecrire-confid">🔒 Ton adresse sert seulement à te répondre. Ton message passe par le service Web3Forms&nbsp;; il n\x27est pas gardé sur ce site.</p>' +
    "</form>");
  document.body.appendChild(fenetre);
  var formulaire = fenetre.querySelector("form"), etat = fenetre.querySelector(".xp-ecrire-etat"), ouvreur = null;
  function dire(t, sorte) { etat.textContent = t; etat.className = "xp-ecrire-etat" + (sorte ? " xp-" + sorte : ""); }
  Array.prototype.forEach.call(document.querySelectorAll("[data-ecrire]"), function (b) {
    b.addEventListener("click", function () { ouvreur = b; dire(""); fenetre.showModal(); formulaire.elements.nom.focus(); });
  });
  fenetre.querySelector(".xp-ecrire-fermer").addEventListener("click", function () { fenetre.close(); });
  fenetre.addEventListener("close", function () { if (ouvreur) ouvreur.focus(); });
  fenetre.addEventListener("click", function (e) { if (e.target === fenetre) fenetre.close(); });   /* clic à côté = fermer */
  formulaire.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = formulaire.elements;
    if (f.botcheck.checked) return;
    if (!f.nom.value.trim() || !f.message.value.trim()) { dire("Écris ton prénom et ton message, s'il te plaît.", "erreur"); return; }
    if (!f.email.checkValidity() || !f.email.value.trim()) { dire("Ton adresse mail semble incomplète : vérifie-la pour qu'on puisse te répondre.", "erreur"); f.email.focus(); return; }
    if (!ACTIF) { dire("Le formulaire n'est pas encore activé : ton message n'a pas été envoyé. Reviens bientôt, merci !", "attente"); return; }
    dire("Envoi en cours…");
    var donnees = new FormData(formulaire);
    donnees.delete("botcheck");
    donnees.append("access_key", CLE);
    donnees.append("subject", "Site Xperium - Nous écrire : message de " + f.nom.value.trim());
    donnees.append("from_name", "Site Xperium");
    fetch(ENVOI, { method: "POST", headers: { Accept: "application/json" }, body: donnees })
      .then(function (r) { return r.json(); })
      .then(function (rep) {
        if (!rep || rep.success !== true) throw new Error("refusé");
        formulaire.reset(); dire("Merci ! Ton message est bien parti. Nous te répondons dès que possible.", "ok");
      })
      .catch(function () { dire("L'envoi n'a pas marché. Réessaie dans un moment, s'il te plaît.", "erreur"); });
  });

  /* ---------- 4. La salle de réunion (page L'Équipe) ---------- */
  var salle = $("xp-salle");
  if (salle && window.XP_EQUIPE) {
    var membres = window.XP_EQUIPE.membres, fiche = $("xp-fiche"), ouvert = null;
    var haut = $("xp-rangee-haut"), bas = $("xp-rangee-bas"), droite = $("xp-place-droite"), liste = $("xp-liste-corps");
    var n = membres.length, enHaut = Math.ceil((n - 1) / 2);
    function fermer() { if (ouvert) ouvert.setAttribute("aria-expanded", "false"); ouvert = null; fiche.hidden = true; }
    membres.forEach(function (m, i) {
      var b = el("button", { type: "button", class: "xp-siege", "aria-expanded": "false", "aria-controls": "xp-fiche" },
        '<span class="xp-insigne" aria-hidden="true">' + m.insigne + "</span><b>" + m.nom + "</b><small>" + m.equipe + "</small>");
      b.addEventListener("click", function () {
        if (ouvert === b) { fermer(); return; }
        if (ouvert) ouvert.setAttribute("aria-expanded", "false");
        ouvert = b; b.setAttribute("aria-expanded", "true");
        fiche.innerHTML = "<h3>" + m.nom + '</h3><p class="xp-fiche-equipe">' + m.equipe + "</p><p>" + m.role + "</p>";
        fiche.hidden = false;
      });
      /* Places : en haut de gauche à droite, puis le bout de table à droite (en face de la mascotte), puis en bas */
      if (i < enHaut) haut.appendChild(b); else if (i === enHaut) droite.appendChild(b); else bas.appendChild(b);
      liste.appendChild(el("tr", {}, '<th scope="row">' + m.nom + "</th><td>" + m.role + "</td><td>" + m.equipe + "</td>"));
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ouvert) { var b = ouvert; fermer(); b.focus(); } });
  }
})();
