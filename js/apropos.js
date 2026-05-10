(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  /* ---- Validation ---- */
  var rules = {
    'f-nom':     { required: true,  minLen: 2,   label: 'Nom' },
    'f-prenom':  { required: true,  minLen: 2,   label: 'Prénom' },
    'f-email':   { required: true,  email: true, label: 'Email' },
    'f-sujet':   { required: true,               label: 'Sujet' },
    'f-message': { required: true,  minLen: 10,  label: 'Message' }
  };

  function validateField(id) {
    var rule  = rules[id];
    var input = document.getElementById(id);
    var err   = document.getElementById('err-' + id.replace('f-', ''));
    if (!rule || !input || !err) return true;

    var val = input.value.trim();
    var msg = '';

    if (rule.required && val === '') {
      msg = rule.label + ' est requis(e).';
    } else if (rule.minLen && val.length < rule.minLen) {
      msg = rule.label + ' doit contenir au moins ' + rule.minLen + ' caractères.';
    } else if (rule.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      msg = 'Adresse email invalide.';
    }

    err.textContent = msg;
    input.classList.toggle('is-error', msg !== '');
    return msg === '';
  }

  /* Validation en temps réel au blur */
  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('blur',  function () { validateField(id); });
    input.addEventListener('input', function () {
      if (input.classList.contains('is-error')) validateField(id);
    });
  });

  /* Soumission */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var valid = Object.keys(rules).map(validateField).every(Boolean);
    if (!valid) {
      /* Focus sur le premier champ invalide */
      var firstErr = form.querySelector('.is-error');
      if (firstErr) firstErr.focus();
      return;
    }

    /* Simuler l'envoi (pas de back-end) */
    var btn = form.querySelector('.form-submit');
    btn.disabled = true;
    btn.textContent = 'Envoi…';

    setTimeout(function () {
      form.reset();
      btn.disabled = false;
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Envoyer';

      var success = document.getElementById('form-success');
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      /* Masquer le message après 6s */
      setTimeout(function () { success.hidden = true; }, 6000);
    }, 900);
  });

}());
