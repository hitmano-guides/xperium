/* Xperium — maquette (02/12/2026).
   1. Accueil : l'image fixe d'abord (nette), puis la vidéo par-dessus quand la page est chargée, en boucle sans saut.
      « Réduire les animations » : l'image fixe seule, la vidéo n'est jamais chargée.
   2. Accueil : les zones cliquables des médaillons et la liste des univers, d'après XP_UNIVERS (univers.js).
   3. Page d'univers : le modèle unique rempli d'après la fiche (univers.html?u=…).
   Rien n'est envoyé sur Internet. */
(function () {
  var L = window.XP_UNIVERS || [], IM = window.XP_IMAGE, ETATS = window.XP_ETATS;
  var VIDEO_ACCUEIL = true;   /* true = la vidéo (v2) par-dessus ; false = garder l'image fixe seule */
  function lien(u) { return "univers.html?u=" + encodeURIComponent(u.id); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function etat(u) { return el("span", "xp-etat " + u.etat, ETATS[u.etat] || u.etat); }

  /* ================= 1 + 2. ACCUEIL ================= */
  var portes = document.getElementById("xp-portes"), grille = document.getElementById("xp-grille");
  if (portes) L.forEach(function (u) {
    if (!u.rond) return;
    var li = el("li"), a = el("a", "xp-porte");
    a.href = lien(u); a.setAttribute("aria-label", u.nom + " : " + u.phrase);
    a.style.setProperty("--c", u.couleur);
    a.style.left = (u.rond.x / IM.l * 100) + "%"; a.style.top = (u.rond.y / IM.h * 100) + "%";
    a.style.width = (u.rond.r * 2 / IM.l * 100) + "%";
    li.appendChild(a); portes.appendChild(li);
  });
  if (grille) L.forEach(function (u) {
    var li = el("li", u.grand ? "xp-grand" : ""), a = el("a", "xp-carte");
    a.href = lien(u); a.style.setProperty("--c", u.couleur);
    a.appendChild(el("b", "", u.nom)); a.appendChild(el("span", "", u.phrase)); a.appendChild(etat(u));
    li.appendChild(a); grille.appendChild(li);
  });

  var cadre = document.getElementById("xp-cadre");
  var calme = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (cadre && VIDEO_ACCUEIL && !calme) {
    var vids = [].slice.call(cadre.querySelectorAll("video")), actif = 0, relais = false;
    var lancer = function () {
      vids.forEach(function (v) { v.src = v.getAttribute("data-src"); v.load(); });
      var v = vids[0];
      v.addEventListener("playing", function () { v.classList.add("xp-devant"); }, { once: true });
      var p = v.play(); if (p && p.catch) p.catch(function () {});   /* si la vidéo ne se lit pas, l'image fixe reste */
      requestAnimationFrame(surveille);
    };
    /* 0,9 s avant la fin, l'autre copie repart du début et prend le relais en fondu : la boucle ne saute pas */
    var surveille = function () {
      var v = vids[actif], autre = vids[1 - actif];
      if (autre && !relais && v.duration && v.currentTime >= v.duration - .9) {
        relais = true; autre.currentTime = 0;
        var p = autre.play(); if (p && p.catch) p.catch(function () {});
        autre.classList.add("xp-relais", "xp-devant"); v.classList.add("xp-relais"); v.classList.remove("xp-devant");
        setTimeout(function () { v.pause(); actif = 1 - actif; relais = false; }, 950);
      }
      requestAnimationFrame(surveille);
    };
    if (document.readyState === "complete") setTimeout(lancer, 600);
    else window.addEventListener("load", function () { setTimeout(lancer, 600); });
  }

  /* la mascotte qui fait coucou : vidéo muette en boucle, jamais chargée en « mouvement réduit » (l'image fixe reste) */
  var masc = document.querySelector(".xp-mascotte > video[data-src]");
  if (masc && !calme) {
    masc.addEventListener("playing", function () { masc.classList.add("xp-devant"); }, { once: true });
    masc.src = masc.getAttribute("data-src");
    var pm = masc.play(); if (pm && pm.catch) pm.catch(function () {});   /* si elle ne se lit pas, l'image fixe reste */
  }

  /* les racines derrière le contenu : seulement si une image est donnée (data-src), en fondu une fois chargée */
  [].forEach.call(document.querySelectorAll(".xp-racines[data-src]"), function (r) {
    var src = r.getAttribute("data-src"); if (!src) return;
    var i = new Image(); i.onload = function () { r.style.backgroundImage = "url(" + src + ")"; r.classList.add("xp-pret"); }; i.src = src;
  });

  /* ================= 3. PAGE D'UNIVERS ================= */
  var page = document.getElementById("contenu"), menu = document.getElementById("xp-menu");
  if (!page || !document.body.classList.contains("xp-page")) return;
  var id = new URLSearchParams(location.search).get("u"), u = null;
  L.forEach(function (x) { if (x.id === id) u = x; });
  if (menu) L.forEach(function (x) {
    var li = el("li"), a = el("a", "", x.nom); a.href = lien(x); a.style.setProperty("--c", x.couleur);
    if (u && x.id === u.id) a.setAttribute("aria-current", "page");
    li.appendChild(a); menu.appendChild(li);
  });
  if (!u) { page.innerHTML = '<p>Cet univers n’existe pas (encore). <a href="index.html">Retour à l’accueil</a></p>'; return; }

  document.title = u.nom + " · Xperium";
  var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute("content", u.phrase);
  page.style.setProperty("--c", u.couleur);
  var tete = el("section", "xp-tete");
  if (u.rond) {   /* le médaillon de l'univers, pris tel quel dans l'image d'accueil */
    var e = el("div", "xp-embleme"), d = u.rond.r * 2;
    e.setAttribute("role", "img"); e.setAttribute("aria-label", "Le médaillon " + u.nom + " de l’arbre Xperium");
    e.style.backgroundImage = "url(" + IM.src + ")";
    e.style.backgroundSize = (IM.l / d * 100) + "% auto";
    e.style.backgroundPosition = ((u.rond.x - u.rond.r) / (IM.l - d) * 100) + "% " + ((u.rond.y - u.rond.r) / (IM.h - d) * 100) + "%";
    tete.appendChild(e);
  }
  var t = el("div"); t.appendChild(el("h1", "", u.nom)); t.appendChild(el("p", "xp-phrase", u.phrase)); t.appendChild(etat(u));
  tete.appendChild(t); page.appendChild(tete);
  var blocs = el("section", "xp-blocs"); blocs.setAttribute("aria-label", "En bref");
  (u.blocs || []).forEach(function (b) {
    var art = el("article", "xp-bloc"); art.appendChild(el("h2", "", b.titre)); art.appendChild(el("p", "", b.texte));
    if (b.bientot) art.appendChild(el("span", "xp-etat bientot", ETATS.bientot));
    blocs.appendChild(art);
  });
  page.appendChild(blocs);
  var act = el("div", "xp-actions");
  if (u.action) { var a2 = el("a", "xp-bouton", u.action.texte + " →"); a2.href = u.action.lien; act.appendChild(a2); }
  var r = el("a", "xp-bouton xp-retour", "← Retour à l’arbre"); r.href = "index.html"; act.appendChild(r);
  page.appendChild(act);
})();
