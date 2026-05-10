(function () {
  'use strict';

  /* ============================================================
     Données hardcodées (pas de fetch — fonctionne sans serveur)
     ============================================================ */
  var MATIERES = [
    { niveau: 'BAC+3', nom: 'Algorithmique & Structures de données', desc: 'Conception d\'algorithmes, complexité, listes, arbres et graphes', ects: 6 },
    { niveau: 'BAC+3', nom: 'Programmation orientée objet', desc: 'Java, Python, design patterns fondamentaux', ects: 5 },
    { niveau: 'BAC+3', nom: 'Réseaux & Protocoles', desc: 'TCP/IP, routage, switching, administration réseau', ects: 5 },
    { niveau: 'BAC+3', nom: 'Bases de données', desc: 'Modélisation relationnelle, SQL, introduction au NoSQL', ects: 4 },
    { niveau: 'BAC+3', nom: 'Mathématiques pour l\'ingénieur', desc: 'Algèbre linéaire, probabilités, statistiques', ects: 6 },
    { niveau: 'BAC+3', nom: 'Systèmes d\'exploitation', desc: 'Linux, gestion des processus, mémoire et systèmes de fichiers', ects: 4 },
    { niveau: 'BAC+4', nom: 'Architecture logicielle', desc: 'Design patterns avancés, microservices, API REST', ects: 5 },
    { niveau: 'BAC+4', nom: 'Développement Full Stack', desc: 'Front-end (React/Vue) et back-end (Node.js, Spring Boot)', ects: 6 },
    { niveau: 'BAC+4', nom: 'Administration réseaux & Cloud', desc: 'AWS, Azure, virtualisation, conteneurs Docker/Kubernetes', ects: 5 },
    { niveau: 'BAC+4', nom: 'Introduction au Machine Learning', desc: 'Régression, classification, évaluation de modèles avec Scikit-learn', ects: 5 },
    { niveau: 'BAC+4', nom: 'Sécurité des systèmes d\'information', desc: 'Cryptographie, PKI, protocoles sécurisés, tests d\'intrusion', ects: 5 },
    { niveau: 'BAC+4', nom: 'Projet intégrateur', desc: 'Développement agile d\'une application complète en équipe', ects: 6 },
    { niveau: 'BAC+5', nom: 'Cybersécurité & Cryptographie avancée', desc: 'Pentest, forensique, cyberdéfense, conformité RGPD', ects: 6 },
    { niveau: 'BAC+5', nom: 'Big Data & Machine Learning', desc: 'Hadoop, Spark, deep learning, déploiement de modèles en production', ects: 6 },
    { niveau: 'BAC+5', nom: 'Intelligence Artificielle appliquée', desc: 'NLP, computer vision, IA générative et LLM', ects: 5 },
    { niveau: 'BAC+5', nom: 'Cloud & DevOps', desc: 'CI/CD, Infrastructure as Code, Terraform, monitoring', ects: 5 },
    { niveau: 'BAC+5', nom: 'Systèmes embarqués & IoT', desc: 'Programmation bas niveau, temps réel, objets connectés', ects: 5 },
    { niveau: 'BAC+5', nom: 'Mémoire de fin d\'études', desc: 'Projet de recherche ou mission en entreprise (6 mois)', ects: 30 }
  ];

  var PARCOURS = [
    { titre: 'Bachelor Informatique', niveau: 'BAC+3', duree: '3 ans', desc: 'Licence en Sciences et Ingénierie — Informatique. Socle technique solide pour intégrer le cycle ingénieur ou le marché du travail.', couleur: 'blue' },
    { titre: 'Bachelor Cybersécurité & Réseaux', niveau: 'BAC+3', duree: '3 ans', desc: 'Licence spécialisée en sécurité des systèmes, réseaux et protection des données. Disponible en alternance.', couleur: 'cyan' },
    { titre: 'Cycle Ingénieur', niveau: 'BAC+5', duree: '3 à 5 ans', desc: 'Diplôme d\'ingénieur accrédité CTI. 4 filières et 13 majeures de spécialisation. Semestre international obligatoire.', couleur: 'indigo' },
    { titre: 'Mastère Spécialisé Cybersécurité', niveau: 'BAC+6', duree: '1 an', desc: 'Formation d\'excellence post-ingénieur avec 3 options : Cybersécurité & IA, Réseaux & Cloud, Cyberdéfense.', couleur: 'blue' },
    { titre: 'Mastère Data & Generative AI', niveau: 'BAC+6', duree: '1 an', desc: 'Expertise en IA générative, LLM et ingénierie des données pour les métiers de la Data Science avancée.', couleur: 'cyan' },
    { titre: 'Mastère Dev Manager Full Stack', niveau: 'BAC+6', duree: '1 an', desc: 'Management technique et développement full stack pour piloter des équipes et des projets numériques complexes.', couleur: 'indigo' }
  ];

  var SPECIALISATIONS = [
    {
      nom: 'Cybersécurité & Réseaux', couleur: 'blue',
      desc: 'Formez-vous aux métiers de la sécurité informatique : audit, pentest, cryptographie et protection des infrastructures critiques. Trois options : Cybersécurité & IA, Réseaux & Cloud, Cyberdéfense.',
      tags: ['Pentest', 'Cryptographie', 'Cloud sécurisé', 'Cyberdéfense', 'RGPD'],
      niveaux: ['BAC+3', 'BAC+5']
    },
    {
      nom: 'Data Science & IA', couleur: 'cyan',
      desc: 'Maîtrisez l\'intelligence artificielle, le Big Data et le Machine Learning. Du traitement de données massives aux modèles d\'IA générative, préparez-vous aux métiers les plus recherchés du numérique.',
      tags: ['Machine Learning', 'Big Data', 'Deep Learning', 'NLP', 'IA générative'],
      niveaux: ['BAC+3', 'BAC+5']
    },
    {
      nom: 'Logiciels & Systèmes d\'Information', couleur: 'indigo',
      desc: 'Concevez et développez des applications robustes : architecture logicielle, développement Full Stack, DevOps et transformation numérique des entreprises.',
      tags: ['Full Stack', 'Architecture', 'DevOps', 'Agile', 'Cloud'],
      niveaux: ['BAC+3', 'BAC+5']
    },
    {
      nom: 'Systèmes Embarqués & IoT', couleur: 'teal',
      desc: 'Programmez des systèmes embarqués, des objets connectés et des applications temps réel. Une filière unique pour maîtriser l\'informatique au plus proche du matériel.',
      tags: ['Embarqué', 'IoT', 'Temps réel', 'C/C++', 'FPGA'],
      niveaux: ['BAC+4', 'BAC+5']
    }
  ];

  /* ============================================================
     Initialisation
     ============================================================ */
  renderMatieres('tous');
  renderParcours();
  renderSpecs();
  initFilters();

  /* ---- Matières ---- */
  function renderMatieres(filter) {
    var tbody = document.getElementById('matieres-body');
    var empty = document.getElementById('matieres-empty');
    if (!tbody) return;

    var list = MATIERES.filter(function (m) {
      return filter === 'tous' || m.niveau === filter;
    });

    tbody.innerHTML = '';

    if (list.length === 0) {
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    list.forEach(function (m) {
      var key = niveauKey(m.niveau);
      var tr  = document.createElement('tr');
      tr.innerHTML =
        '<td><span class="niveau-badge niveau-badge--' + key + '">' + m.niveau + '</span></td>' +
        '<td><div class="matiere-nom">' + m.nom + '</div><div class="matiere-desc">' + m.desc + '</div></td>' +
        '<td class="td-ects">' + m.ects + '</td>';
      tbody.appendChild(tr);
    });
  }

  /* ---- Filtres ---- */
  function initFilters() {
    var btns = document.querySelectorAll('.filter-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        renderMatieres(btn.getAttribute('data-filter'));
      });
    });
  }

  /* ---- Parcours ---- */
  function renderParcours() {
    var grid = document.getElementById('parcours-grid');
    if (!grid) return;

    var niveauKeys = { 'BAC+3': 'bac3', 'BAC+5': 'bac5', 'BAC+6': 'bac6' };

    PARCOURS.forEach(function (p) {
      var li  = document.createElement('li');
      li.className = 'parcours-card parcours-card--' + p.couleur;
      var key = niveauKeys[p.niveau] || 'bac5';
      li.innerHTML =
        '<div class="parcours-card__head">' +
        '  <span class="niveau-badge niveau-badge--' + key + '">' + p.niveau + '</span>' +
        '  <span class="parcours-card__duree">' + p.duree + '</span>' +
        '</div>' +
        '<h3 class="parcours-card__title">' + p.titre + '</h3>' +
        '<p class="parcours-card__desc">' + p.desc + '</p>';
      grid.appendChild(li);
    });
  }

  /* ---- Spécialisations ---- */
  function renderSpecs() {
    var grid = document.getElementById('specs-grid');
    if (!grid) return;

    SPECIALISATIONS.forEach(function (s) {
      var li = document.createElement('li');
      li.className = 'spec-card spec-card--' + s.couleur;

      var tagsHtml = s.tags.map(function (t) {
        return '<span class="spec-tag">' + t + '</span>';
      }).join('');

      var niveauxHtml = s.niveaux.map(function (n) {
        return '<span class="niveau-badge niveau-badge--' + niveauKey(n) + '">' + n + '</span>';
      }).join('');

      li.innerHTML =
        '<div class="spec-card__header">' +
        '  <span class="spec-card__dot" aria-hidden="true"></span>' +
        '  <h3 class="spec-card__title">' + s.nom + '</h3>' +
        '</div>' +
        '<p class="spec-card__desc">' + s.desc + '</p>' +
        '<div class="spec-card__tags">' + tagsHtml + '</div>' +
        '<div class="spec-card__niveaux">' + niveauxHtml + '</div>';

      grid.appendChild(li);
    });
  }

  /* ---- Utilitaire ---- */
  function niveauKey(niveau) {
    return niveau.replace('+', '').toLowerCase();
  }

}());
