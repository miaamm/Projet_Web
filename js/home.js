/* home.js — Index page: slideshow, stat counters, news loader */
(function () {
  'use strict';

  /* Slideshow */
  var slideIndex = 1;
  var autoTimer  = null;

  function plusSlides(n) {
    showSlides(slideIndex += n);
    resetAuto();
  }

  function currentSlide(n) {
    showSlides(slideIndex = n);
    resetAuto();
  }

  function showSlides(n) {
    var i;
    var slides = document.getElementsByClassName('mySlides');
    var dots   = document.getElementsByClassName('dot');
    if (!slides.length) return;
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1)             { slideIndex = slides.length; }
    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = 'none';
    }
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(' active', '');
    }
    slides[slideIndex - 1].style.display = 'block';
    dots[slideIndex - 1].className += ' active';
  }

  function startAuto() {
    autoTimer = setInterval(function () {
      showSlides(slideIndex += 1);
    }, 3500);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  /* Pause on hover */
  var heroCarousel = document.querySelector('.hero-carousel');
  if (heroCarousel) {
    heroCarousel.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
    heroCarousel.addEventListener('mouseleave', startAuto);
  }

  /* Expose controls globally (used by onclick in HTML) */
  window.plusSlides   = plusSlides;
  window.currentSlide = currentSlide;

  showSlides(slideIndex);
  startAuto();

  /*Stat counter — animated on scroll via IntersectionObserver*/
  var statEls = document.querySelectorAll('.stat-number');

  if (statEls.length > 0 && 'IntersectionObserver' in window) {
    var DURATION = 1800; /* ms */

    function animateCounter(el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var start  = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / DURATION, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix;
        }
      }
      requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    statEls.forEach(function (el) {
      var target = el.getAttribute('data-target') || '0';
      var suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target + suffix;
    });
  }

  var ACTUS = [
    {
      titre:     'Hackathon IA : nos étudiants remportent le premier prix national',
      dateLabel: '28 mai 2025',
      categorie: 'Événement',
      image:     'media/images/pexels-andy-barbour-6684506.jpg',
      lien:      'actualites.html'
    },
    {
      titre:     'Conférence cybersécurité : retour sur les enjeux de 2025',
      dateLabel: '15 mai 2025',
      categorie: 'Conférence',
      image:     'media/images/pexels-tima-miroshnichenko-5380655.jpg',
      lien:      'actualites.html'
    },
    {
      titre:     'EFREI Paris dévoile son plan stratégique 2025-2030',
      dateLabel: '10 avril 2025',
      categorie: 'Événement',
      image:     'media/images/Efrei-plan-strategique.png',
      lien:      'actualites.html'
    }
  ];

  var newsList = document.getElementById('news-list');

  if (newsList) {
    var fragment = document.createDocumentFragment();

    ACTUS.forEach(function (item) {
      var li = document.createElement('li');

      var a = document.createElement('a');
      a.href      = item.lien;
      a.className = 'news-item';

      var img = document.createElement('img');
      img.src     = item.image;
      img.alt     = item.titre;
      img.className = 'news-item__img';
      img.width   = 400;
      img.height  = 160;
      img.loading = 'lazy';
      img.onerror = function () {
        var ph = document.createElement('div');
        ph.className = 'news-item__img-placeholder';
        ph.setAttribute('aria-hidden', 'true');
        a.replaceChild(ph, img);
      };

      var body = document.createElement('div');
      body.className = 'news-item__body';

      var title = document.createElement('span');
      title.className   = 'news-item__title';
      title.textContent = item.titre;

      var meta = document.createElement('div');
      meta.className = 'news-item__meta';

      var dateSpan = document.createElement('span');
      dateSpan.textContent = item.dateLabel;

      var catSpan = document.createElement('span');
      catSpan.className   = 'news-item__cat';
      catSpan.textContent = item.categorie;

      meta.appendChild(dateSpan);
      meta.appendChild(catSpan);
      body.appendChild(title);
      body.appendChild(meta);
      a.appendChild(img);
      a.appendChild(body);
      li.appendChild(a);
      fragment.appendChild(li);
    });

    newsList.appendChild(fragment);
  }

}());
