(function () {
  'use strict';

  /* ============================================================
     Données hardcodées
     ============================================================ */
  var ENSEIGNANTS = [
    {
      id: 'martin', civilite: 'Mme', nom: 'Claire Martin',
      titre: 'Professeure associée', specialite: 'Cybersécurité',
      email: 'c.martin@efrei.fr', initiales: 'CM',
      bio: 'Experte en sécurité des systèmes d\'information et cryptographie. Ancienne ingénieure chez Thales Group.',
      domaines: ['Cryptographie', 'Pentest', 'Audit SI']
    },
    {
      id: 'mercier', civilite: 'M.', nom: 'Laurent Mercier',
      titre: 'Chargé de cours', specialite: 'Cybersécurité',
      email: 'l.mercier@efrei.fr', initiales: 'LM',
      bio: 'Consultant en cybersécurité et réseaux. Certifié CISSP et CEH. Intervient également pour l\'ANSSI.',
      domaines: ['Réseaux', 'Forensique', 'SOC']
    },
    {
      id: 'benali', civilite: 'M.', nom: 'Karim Benali',
      titre: 'Maître de conférences', specialite: 'Cybersécurité',
      email: 'k.benali@efrei.fr', initiales: 'KB',
      bio: 'Spécialiste en cyberdéfense et gestion des incidents. Ancien officier COMCYBER, auteur de plusieurs publications sur la sécurité cloud.',
      domaines: ['Cyberdéfense', 'Cloud sécurisé', 'RGPD']
    },
    {
      id: 'dupont', civilite: 'M.', nom: 'Philippe Dupont',
      titre: 'Maître de conférences', specialite: 'IA & Data',
      email: 'p.dupont@efrei.fr', initiales: 'PD',
      bio: 'Chercheur en intelligence artificielle et traitement du langage naturel. Doctorat en informatique de Paris-Saclay.',
      domaines: ['Machine Learning', 'NLP', 'Data Engineering']
    },
    {
      id: 'garnier', civilite: 'Mme', nom: 'Hélène Garnier',
      titre: 'Maîtresse de conférences', specialite: 'IA & Data',
      email: 'h.garnier@efrei.fr', initiales: 'HG',
      bio: 'Spécialiste en visualisation de données et business intelligence. Ex-data scientist chez Société Générale.',
      domaines: ['Visualisation', 'BI', 'Data Science']
    },
    {
      id: 'nguyen', civilite: 'Mme', nom: 'Linh Nguyen',
      titre: 'Professeure associée', specialite: 'IA & Data',
      email: 'l.nguyen@efrei.fr', initiales: 'LN',
      bio: 'Docteure en deep learning appliqué à la vision par ordinateur. Collaboratrice du laboratoire LISSI de l\'UPEC.',
      domaines: ['Deep Learning', 'Computer Vision', 'IA générative']
    },
    {
      id: 'belkacem', civilite: 'Mme', nom: 'Nadia Belkacem',
      titre: 'Professeure associée', specialite: 'Dev logiciel',
      email: 'n.belkacem@efrei.fr', initiales: 'NB',
      bio: 'Architecte logicielle senior, 12 ans d\'expérience en développement fullstack et DevOps chez Capgemini.',
      domaines: ['Architecture', 'Web', 'DevOps']
    },
    {
      id: 'leclerc', civilite: 'M.', nom: 'Romain Leclerc',
      titre: 'Chargé de cours', specialite: 'Dev logiciel',
      email: 'r.leclerc@efrei.fr', initiales: 'RL',
      bio: 'Développeur fullstack et formateur. Passionné d\'open source, contributeur actif sur plusieurs projets GitHub.',
      domaines: ['Mobile', 'Web', 'Qualité logicielle']
    },
    {
      id: 'moreau', civilite: 'M.', nom: 'Thomas Moreau',
      titre: 'Maître de conférences', specialite: 'Dev logiciel',
      email: 't.moreau@efrei.fr', initiales: 'TM',
      bio: 'Expert en méthodologies agiles et génie logiciel. Certifié Scrum Master et SAFe. Ancien lead developer chez Dassault Systèmes.',
      domaines: ['Agile/Scrum', 'CI/CD', 'Cloud']
    }
  ];

  var PERMANENCES = {
    jours: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
    creneaux: [
      {
        heure: '09h – 10h',
        lundi:    'Mme Martin — Bat. H H204',
        mardi:    null,
        mercredi: 'Mme Belkacem — Bat. A A206',
        jeudi:    'M. Dupont — Bat. H H203',
        vendredi: null
      },
      {
        heure: '10h – 11h',
        lundi:    'M. Benali — Bat. K K105',
        mardi:    'M. Mercier — Bat. H H208',
        mercredi: 'Mme Nguyen — Bat. H H203',
        jeudi:    'Mme Garnier — Bat. B B001',
        vendredi: 'M. Leclerc — Bat. E E001'
      },
      {
        heure: '14h – 15h',
        lundi:    'M. Dupont — Bat. H H203',
        mardi:    'Mme Martin — Bat. H H204',
        mercredi: 'M. Mercier — Bat. H H208',
        jeudi:    'M. Moreau — Bat. A A206',
        vendredi: 'Mme Garnier — Bat. B B001'
      },
      {
        heure: '15h – 16h',
        lundi:    null,
        mardi:    'M. Benali — Bat. K K105',
        mercredi: 'M. Leclerc — Bat. E E001',
        jeudi:    'Mme Martin — Bat. H H204',
        vendredi: 'M. Moreau — Bat. H H208'
      },
      {
        heure: '16h – 17h',
        lundi:    'Mme Belkacem — Bat. A A206',
        mardi:    'Mme Nguyen — Bat. H H203',
        mercredi: null,
        jeudi:    'M. Dupont — Bat. H H208',
        vendredi: null
      }
    ]
  };

  /* ============================================================
     État
     ============================================================ */
  var activeFilter = 'tous';
  var searchQuery  = '';

  /* ============================================================
     Init
     ============================================================ */
  renderGrid();
  renderPermanences();
  initFilters();
  initSearch();

  /* ---- Grille enseignants ---- */
  function renderGrid() {
    var grid  = document.getElementById('eq-grid');
    var empty = document.getElementById('eq-empty');
    if (!grid) return;

    var list = ENSEIGNANTS.filter(function (p) {
      var matchFilter = activeFilter === 'tous' || p.specialite === activeFilter;
      var q = searchQuery.toLowerCase();
      var matchSearch = !q ||
        p.nom.toLowerCase().indexOf(q) !== -1 ||
        p.specialite.toLowerCase().indexOf(q) !== -1 ||
        p.email.toLowerCase().indexOf(q) !== -1;
      return matchFilter && matchSearch;
    });

    grid.innerHTML = '';

    if (list.length === 0) {
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    list.forEach(function (p) {
      var key = specKey(p.specialite);
      var li  = document.createElement('li');
      li.className = 'prof-card prof-card--' + key;

      li.innerHTML =
        '<div class="prof-avatar-wrap">' +
        '  <img class="prof-avatar" src="media/images/equipe/' + p.id + '.jpg" alt="Photo de ' + p.civilite + ' ' + p.nom + '"' +
        '    onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
        '  <div class="prof-avatar-fallback" style="display:none" aria-hidden="true">' + p.initiales + '</div>' +
        '</div>' +
        '<div class="prof-name">' + p.civilite + ' ' + p.nom + '</div>' +
        '<div class="prof-titre">' + p.titre + '</div>' +
        '<span class="prof-spec prof-spec--' + key + '">' + p.specialite + '</span>' +
        '<a href="mailto:' + p.email + '" class="prof-email">' + p.email + '</a>' +
        '<button class="prof-card__btn" onclick="openProfile(\'' + p.id + '\')">Voir le profil</button>';

      grid.appendChild(li);
    });
  }

  /* ---- Filtres ---- */
  function initFilters() {
    var btns = document.querySelectorAll('.eq-filter-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        activeFilter = btn.getAttribute('data-filter');
        renderGrid();
      });
    });
  }

  /* ---- Recherche ---- */
  function initSearch() {
    var input = document.getElementById('eq-search');
    if (!input) return;
    input.addEventListener('input', function () {
      searchQuery = input.value.trim();
      renderGrid();
    });
  }

  /* ---- Permanences ---- */
  function renderPermanences() {
    var thead = document.getElementById('perm-thead');
    var tbody = document.getElementById('perm-tbody');
    if (!thead || !tbody) return;

    var headRow = document.createElement('tr');
    var thHeure = document.createElement('th');
    thHeure.scope       = 'col';
    thHeure.textContent = 'Horaire';
    headRow.appendChild(thHeure);

    PERMANENCES.jours.forEach(function (j) {
      var th = document.createElement('th');
      th.scope       = 'col';
      th.textContent = j;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);

    var jourKeys = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
    PERMANENCES.creneaux.forEach(function (creneau) {
      var tr     = document.createElement('tr');
      var tdHeure = document.createElement('td');
      tdHeure.textContent = creneau.heure;
      tr.appendChild(tdHeure);

      jourKeys.forEach(function (k) {
        var td  = document.createElement('td');
        var val = creneau[k];
        if (val) {
          td.textContent = val;
        } else {
          td.textContent  = '—';
          td.className    = 'perm-cell--empty';
        }
        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });
  }

  /* ---- Modal profil ---- */
  window.openProfile = function (id) {
    var prof = null;
    for (var i = 0; i < ENSEIGNANTS.length; i++) {
      if (ENSEIGNANTS[i].id === id) { prof = ENSEIGNANTS[i]; break; }
    }
    if (!prof) return;

    var key = specKey(prof.specialite);
    var existing = document.getElementById('prof-modal');
    if (existing) existing.remove();

    var domainesHtml = prof.domaines.map(function (d) {
      return '<span class="prof-spec prof-spec--' + key + '">' + d + '</span>';
    }).join('');

    var overlay = document.createElement('div');
    overlay.id        = 'prof-modal';
    overlay.className = 'prof-modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Profil de ' + prof.civilite + ' ' + prof.nom);

    overlay.innerHTML =
      '<div class="prof-modal">' +
      '  <button class="prof-modal__close" aria-label="Fermer">&times;</button>' +
      '  <div class="prof-modal__avatar-wrap">' +
      '    <img src="media/images/equipe/' + prof.id + '.jpg" alt="" class="prof-avatar"' +
      '      onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
      '    <div class="prof-avatar-fallback prof-avatar-fallback--lg" style="display:none" aria-hidden="true">' + prof.initiales + '</div>' +
      '  </div>' +
      '  <div class="prof-modal__body">' +
      '    <div class="prof-modal__name">' + prof.civilite + ' ' + prof.nom + '</div>' +
      '    <div class="prof-titre">' + prof.titre + '</div>' +
      '    <span class="prof-spec prof-spec--' + key + ' prof-modal__spec">' + prof.specialite + '</span>' +
      '    <p class="prof-modal__bio">' + prof.bio + '</p>' +
      '    <div class="prof-modal__domaines">' + domainesHtml + '</div>' +
      '    <a href="mailto:' + prof.email + '" class="prof-email prof-modal__email">' + prof.email + '</a>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(overlay);

    overlay.querySelector('.prof-modal__close').addEventListener('click', function () {
      overlay.remove();
    });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.remove();
    });

    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', esc); }
    });
  };

  /* ---- Utilitaire ---- */
  function specKey(spec) {
    if (spec === 'Cybersécurité') return 'cyber';
    if (spec === 'IA & Data')     return 'ia';
    return 'dev';
  }

}());
