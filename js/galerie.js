(function () {
  'use strict';

  var ALL_ITEMS    = [
    { id: 1,  titre: 'Hackathon EFREI 2024',               categorie: 'Hackathons',          image: 'media/images/pexels-andy-barbour-6684506.jpg',              date: 'Mars 2024' },
    { id: 2,  titre: 'Remise des diplômes — Promotion 2024', categorie: 'Remises de diplômes', image: 'media/images/pexels-karola-g-8106629.jpg',                 date: 'Juin 2024' },
    { id: 3,  titre: 'Conférence IA & Data Science',        categorie: 'Conférences',         image: 'media/images/pexels-doan-thanh-binh-2147604563-36834057.jpg', date: 'Octobre 2024' },
    { id: 4,  titre: 'Vainqueurs Hackathon Cybersécurité',  categorie: 'Hackathons',          image: 'media/images/pexels-pavel-danilyuk-5496464.jpg',             date: 'Novembre 2024' },
    { id: 5,  titre: 'Journée Portes Ouvertes 2024',        categorie: 'Événements',          image: 'media/images/Efrei-plan-strategique.png',                   date: 'Janvier 2024' },
    { id: 6,  titre: 'Table ronde — Transformation numérique', categorie: 'Conférences',      image: 'media/images/pexels-kampus-8428081.jpg',                    date: 'Février 2024' },
    { id: 7,  titre: 'Soutenances projets — L3 Info',       categorie: 'Événements',          image: 'media/images/pexels-zandatsu-36819187.jpg',                 date: 'Mai 2024' },
    { id: 8,  titre: 'Atelier Robotique & IoT',             categorie: 'Événements',          image: 'media/images/pexels-mikhail-nilov-7988115.jpg',             date: 'Avril 2024' },
    { id: 9,  titre: 'Promotion M2 — Cérémonie 2023',       categorie: 'Remises de diplômes', image: 'media/images/pexels-karola-g-8106629.jpg',                 date: 'Juin 2023' },
    { id: 10, titre: 'Hackathon IA — 48h non-stop',         categorie: 'Hackathons',          image: 'media/images/pexels-tima-miroshnichenko-5380655.jpg',       date: 'Décembre 2023' },
    { id: 11, titre: 'Conférence Cybersécurité & RGPD',     categorie: 'Conférences',         image: 'media/images/pexels-kampus-8441780.jpg',                    date: 'Septembre 2023' },
    { id: 12, titre: 'Partenariat Capgemini — Immersion pro', categorie: 'Événements',        image: 'media/images/pexels-yankrukov-7693144.jpg',                 date: 'Mars 2023' }
  ];

  var filtered     = [];
  var visibleCount = 0;
  var PAGE_SIZE    = 6;

  /* Couleurs de fallback par catégorie */
  var CAT_GRADIENTS = {
    'Hackathons':          'linear-gradient(135deg, #001566, #003189)',
    'Remises de diplômes': 'linear-gradient(135deg, #004f7c, #0077b6)',
    'Conférences':         'linear-gradient(135deg, #005f88, #0096c7)',
    'Événements':          'linear-gradient(135deg, #2c3699, #4361ee)'
  };

  applyFilter('tous');
  initFilters();
  initLoadMore();
  initLightbox();

  /* ---- Filtre ---- */
  function applyFilter(cat) {
    filtered = cat === 'tous'
      ? ALL_ITEMS.slice()
      : ALL_ITEMS.filter(function (item) { return item.categorie === cat; });
    visibleCount = 0;
    document.getElementById('gal-grid').innerHTML = '';
    loadMore();
  }

  function initFilters() {
    var btns = document.querySelectorAll('.gal-filter-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
  }

  /* ---- Charger plus ---- */
  function loadMore() {
    var grid    = document.getElementById('gal-grid');
    var empty   = document.getElementById('gal-empty');
    var loadWrap = document.getElementById('gal-load-wrap');

    if (filtered.length === 0) {
      empty.hidden = false;
      loadWrap.hidden = true;
      return;
    }
    empty.hidden = true;

    var next = filtered.slice(visibleCount, visibleCount + PAGE_SIZE);
    next.forEach(function (item, idx) {
      var card = buildCard(item, visibleCount + idx);
      grid.appendChild(card);
    });
    visibleCount += next.length;

    loadWrap.hidden = visibleCount >= filtered.length;
  }

  function initLoadMore() {
    var btn = document.getElementById('gal-load-btn');
    if (btn) {
      btn.addEventListener('click', loadMore);
    }
  }

  /* ---- Construction d'une carte ---- */
  function buildCard(item, index) {
    var div = document.createElement('div');
    div.className = 'gal-card';
    div.setAttribute('data-index', index);
    div.setAttribute('tabindex', '0');
    div.setAttribute('role', 'button');
    div.setAttribute('aria-label', 'Voir ' + item.titre);

    var grad = CAT_GRADIENTS[item.categorie] || 'linear-gradient(135deg, #001566, #003189)';

    div.innerHTML =
      '<img class="gal-card__img" src="' + item.image + '" alt="' + item.titre + '" loading="lazy"' +
      ' onerror="this.style.display=\'none\';this.nextElementSibling.style.background=\'' + grad + '\'">' +
      '<div class="gal-card__placeholder" style="background:' + grad + ';display:none"></div>' +
      '<div class="gal-card__overlay">' +
      '  <span class="gal-card__cat">' + item.categorie + '</span>' +
      '  <p class="gal-card__title">' + item.titre + '</p>' +
      '</div>' +
      '<div class="gal-card__zoom" aria-hidden="true">' +
      '  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="22" height="22">' +
      '    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' +
      '    <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>' +
      '  </svg>' +
      '</div>';

    div.addEventListener('click',   function () { openLightbox(index); });
    div.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(index); } });

    return div;
  }

  /* ---- Lightbox ---- */
  var lbIndex = 0;

  function initLightbox() {
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', function () { showLb(lbIndex - 1); });
    document.getElementById('lb-next').addEventListener('click', function () { showLb(lbIndex + 1); });

    document.getElementById('lightbox').addEventListener('click', function (e) {
      if (e.target === this) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      var lb = document.getElementById('lightbox');
      if (lb.hidden) return;
      if (e.key === 'Escape')     closeLightbox();
      if (e.key === 'ArrowLeft')  showLb(lbIndex - 1);
      if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    });
  }

  function openLightbox(index) {
    lbIndex = index;
    var lb = document.getElementById('lightbox');
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    showLb(index);
  }

  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    lb.hidden = true;
    document.body.style.overflow = '';
  }

  function showLb(index) {
    if (index < 0 || index >= filtered.length) return;
    lbIndex = index;

    var item = filtered[index];
    var grad = CAT_GRADIENTS[item.categorie] || 'linear-gradient(135deg, #001566, #003189)';

    var img  = document.getElementById('lb-img');
    var ph   = document.getElementById('lb-placeholder');

    img.src   = item.image || '';
    img.alt   = item.titre;
    img.style.display = '';
    ph.hidden = true;

    img.onerror = function () {
      img.style.display = 'none';
      ph.style.background = grad;
      ph.hidden = false;
    };

    document.getElementById('lb-cat').textContent     = item.categorie;
    document.getElementById('lb-title').textContent   = item.titre;
    document.getElementById('lb-date').textContent    = item.date || '';
    document.getElementById('lb-counter').textContent = (index + 1) + ' / ' + filtered.length;

    document.getElementById('lb-prev').disabled = index === 0;
    document.getElementById('lb-next').disabled = index === filtered.length - 1;
  }

}());
