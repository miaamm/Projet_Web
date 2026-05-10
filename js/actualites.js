(function () {
  'use strict';

  var ACTUS = [
    {
      titre:     'Hackathon IA : nos étudiants remportent le premier prix national',
      resume:    'L\'équipe EFREILab a décroché la première place au concours national Data Challenge avec un projet de détection précoce de pannes industrielles par apprentissage automatique.',
      dateLabel: '28 mai 2025',
      date:      '2025-05-28',
      categorie: 'Événement',
      image:     'media/images/pexels-andy-barbour-6684506.jpg',
      lien:      'https://www.efrei.fr/vie-etudiante/associations-clubs/challenges-competition/'
    },
    {
      titre:     'Conférence cybersécurité : retour sur les enjeux de 2025',
      resume:    'Experts du CERT national, chercheurs et praticiens se sont réunis pour analyser les grandes tendances cyber : ransomwares, IA offensive et sécurité des architectures cloud.',
      dateLabel: '15 mai 2025',
      date:      '2025-05-15',
      categorie: 'Conférence',
      image:     'media/images/pexels-tima-miroshnichenko-5380655.jpg',
      lien:      'https://www.ssi.gouv.fr/actualite/'
    },
    {
      titre:     'EFREI Paris dévoile son plan stratégique 2025-2030',
      resume:    'L\'école présente sa nouvelle feuille de route : renforcement des partenariats industriels, ouverture de nouveaux campus et développement de filières d\'excellence en IA et cybersécurité.',
      dateLabel: '10 avril 2025',
      date:      '2025-04-10',
      categorie: 'Événement',
      image:     'media/images/Efrei-plan-strategique.png',
      lien:      'https://www.efrei.fr/lecole/presentation/'
    },
    {
      titre:     'Partenariat pédagogique avec Microsoft France',
      resume:    'Un accord cadre avec Microsoft France permettra aux étudiants d\'accéder à des certifications Azure, à des ressources cloud et à des ateliers animés par des ingénieurs Microsoft.',
      dateLabel: '8 avril 2025',
      date:      '2025-04-08',
      categorie: 'Partenariat',
      image:     'media/images/pexels-yankrukov-7693144.jpg',
      lien:      'https://azure.microsoft.com/fr-fr/training/learning-paths/'
    },
    {
      titre:     'Nouveau partenariat stratégique avec Capgemini Engineering',
      resume:    'Le département informatique signe un accord de collaboration avec Capgemini Engineering portant sur des stages privilégiés, des projets de fin d\'études encadrés et des interventions professionnelles.',
      dateLabel: '14 février 2025',
      date:      '2025-02-14',
      categorie: 'Partenariat',
      image:     'media/images/pexels-kampus-8441780.jpg',
      lien:      'https://www.capgemini.com/fr-fr/carrieres/etudiants/'
    },
    {
      titre:     'Conférence : L\'intelligence artificielle au service de la santé',
      resume:    'Le département a accueilli le Dr. Marianne Tessier, chercheuse en IA appliquée, pour une conférence sur les avancées du deep learning dans le diagnostic médical assisté par ordinateur.',
      dateLabel: '12 mars 2025',
      date:      '2025-03-12',
      categorie: 'Conférence',
      image:     'media/images/pexels-doan-thanh-binh-2147604563-36834057.jpg',
      lien:      'https://www.inria.fr/fr/sante-numerique-ia'
    },
    {
      titre:     'Projet de recherche : navigation autonome par vision embarquée',
      resume:    'Une équipe de cinq étudiants de M2 a développé un système de navigation autonome utilisant la vision par ordinateur pour des drones d\'inspection industrielle, en partenariat avec le laboratoire LISSI.',
      dateLabel: '5 décembre 2024',
      date:      '2024-12-05',
      categorie: 'Projet',
      image:     'media/images/pexels-zandatsu-36819187.jpg',
      lien:      'https://www.efrei.fr/recherche/'
    },
    {
      titre:     'Cérémonie de remise des diplômes — Promotion 2024',
      resume:    'La promotion 2024 a officiellement reçu ses diplômes lors d\'une cérémonie émouvante réunissant étudiants, familles et enseignants au sein du campus EFREI Villejuif.',
      dateLabel: '28 juin 2024',
      date:      '2024-06-28',
      categorie: 'Événement',
      image:     'media/images/pexels-karola-g-8106629.jpg',
      lien:      'https://www.efrei.fr/actualites/'
    },
    {
      titre:     'Les étudiants EFREI au CES de Las Vegas 2025',
      resume:    'Six étudiants du département informatique ont représenté l\'EFREI au Consumer Electronics Show de Las Vegas, présentant leur prototype de système de surveillance IoT intelligent.',
      dateLabel: '10 janvier 2025',
      date:      '2025-01-10',
      categorie: 'Événement',
      image:     'media/images/pexels-tahir-35138560.jpg',
      lien:      'https://www.ces.tech'
    },
    {
      titre:     'Accréditation CTI renouvelée jusqu\'en 2030',
      resume:    'La Commission des Titres d\'Ingénieur a renouvelé l\'accréditation du diplôme d\'ingénieur EFREI jusqu\'en 2030, confirmant l\'excellence et la rigueur de la formation proposée.',
      dateLabel: '3 novembre 2024',
      date:      '2024-11-03',
      categorie: 'Événement',
      image:     'media/images/pexels-kampus-8428081.jpg',
      lien:      'https://www.cti-commission.fr'
    },
    {
      titre:     'Hackathon cybersécurité 48h : 120 étudiants mobilisés',
      resume:    'Plus de 120 étudiants ont relevé des défis concrets proposés par des entreprises partenaires autour de la sécurisation des systèmes embarqués et de la détection d\'intrusion.',
      dateLabel: '28 février 2025',
      date:      '2025-02-28',
      categorie: 'Événement',
      image:     'media/images/pexels-pavel-danilyuk-5496464.jpg',
      lien:      'https://www.efrei.fr/vie-etudiante/associations-clubs/challenges-competition/'
    },
    {
      titre:     'Projet IA générative : créer des assistants pédagogiques',
      resume:    'Des étudiants de 4ème année ont développé un assistant pédagogique basé sur un LLM open source, capable de répondre aux questions des étudiants sur les cours de mathématiques et d\'algorithmique.',
      dateLabel: '20 octobre 2024',
      date:      '2024-10-20',
      categorie: 'Projet',
      image:     'media/images/pexels-mikhail-nilov-7988115.jpg',
      lien:      'https://huggingface.co/models'
    }
  ];

  /* Tri du plus récent au plus ancien */
  ACTUS.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });

  var activeFilter = 'toutes';

  renderGrid();
  initFilters();

  /* ---- Rendu ---- */
  function renderGrid() {
    var grid  = document.getElementById('actu-grid');
    var empty = document.getElementById('actu-empty');
    var count = document.getElementById('actu-count');
    if (!grid) return;

    var list = ACTUS.filter(function (item) {
      return activeFilter === 'toutes' || item.categorie === activeFilter;
    });

    grid.innerHTML = '';

    if (list.length === 0) {
      empty.hidden = false;
      count.textContent = '';
      return;
    }
    empty.hidden = true;

    list.forEach(function (item) {
      var li     = document.createElement('li');
      li.className = 'actu-card';

      var catKey = catClass(item.categorie);

      var imgHtml = item.image
        ? '<img class="actu-card__img" src="' + item.image + '" alt="' + item.titre + '" width="600" height="230" loading="lazy"' +
          ' onerror="this.outerHTML=\'<div class=\\\"actu-card__img-placeholder\\\" aria-hidden=\\\"true\\\"></div>\'">'
        : '<div class="actu-card__img-placeholder" aria-hidden="true"></div>';

      li.innerHTML =
        '<div class="actu-card__img-wrap">' + imgHtml + '</div>' +
        '<div class="actu-card__body">' +
        '  <span class="actu-badge actu-badge--' + catKey + '">' + item.categorie + '</span>' +
        '  <a href="' + item.lien + '" class="actu-card__title" target="_blank" rel="noopener noreferrer">' + item.titre + '</a>' +
        '  <p class="actu-card__resume">' + item.resume + '</p>' +
        '  <div class="actu-card__footer">' +
        '    <span class="actu-card__date">' +
        '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' +
        '      ' + item.dateLabel +
        '    </span>' +
        '    <a href="' + item.lien + '" class="actu-card__link" target="_blank" rel="noopener noreferrer">Lire la suite' +
        '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>' +
        '    </a>' +
        '  </div>' +
        '</div>';

      grid.appendChild(li);
    });

    count.textContent = list.length + ' article' + (list.length > 1 ? 's' : '') + ' affiché' + (list.length > 1 ? 's' : '');
  }

  /* ---- Filtres ---- */
  function initFilters() {
    var btns = document.querySelectorAll('.actu-filter-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        activeFilter = btn.getAttribute('data-filter');
        renderGrid();
      });
    });
  }

  /* ---- Utilitaire ---- */
  function catClass(cat) {
    var map = { 'Événement': 'evenement', 'Conférence': 'conference', 'Partenariat': 'partenariat', 'Projet': 'projet' };
    return map[cat] || 'evenement';
  }

}());
