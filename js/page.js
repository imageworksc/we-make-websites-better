/* ==========================================================================
   We Make Websites Better · page script
   1. Form: preselected interest, validation, sent state
   2. Form drop-down: opened by every link to the form
   3. Call bar (phones): hidden while the hero card or the form is on screen
   script.js (AI Website Design) runs the reveals; chrome.js runs the nav.
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Form
     ------------------------------------------------------------------------ */
  const formWrap = document.querySelector('.wm-form');
  const form = document.getElementById('form-el');
  const interest = document.getElementById('f-interest');

  // Links that carry an interest preselect it in the form.
  document.querySelectorAll('[data-interest]').forEach((link) => {
    link.addEventListener('click', () => {
      interest.value = link.dataset.interest;
      interest.closest('.wm-field').classList.remove('is-error');
    });
  });

  const isValid = (field) => {
    const value = (field.value || '').trim();
    if (field.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (field.type === 'tel') return value.replace(/\D/g, '').length >= 7;
    if (field.type === 'url') return value.length > 3;
    return value.length > 0;
  };

  if (formWrap && form) {
    const required = form.querySelectorAll('[required]');

    // A field clears its error as soon as it becomes valid.
    required.forEach((field) => {
      const clear = () => {
        if (isValid(field)) field.closest('.wm-field').classList.remove('is-error');
      };
      field.addEventListener('input', clear);
      field.addEventListener('change', clear);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;
      required.forEach((field) => {
        const invalid = !isValid(field);
        field.closest('.wm-field').classList.toggle('is-error', invalid);
        if (invalid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Hook the form handler / CRM here.
      formWrap.classList.add('is-sent');
    });
  }

  /* 2. Form drop-down
     ------------------------------------------------------------------------
     The hero link opens and closes it; any other link to the form opens it.
     Opening leaves the link's own jump alone, so the page scrolls there. */
  const panel = document.getElementById('project-form');
  const toggle = document.querySelector('.wm-call-card__toggle');

  if (panel && toggle) {
    const setOpen = (open, instant = false) => {
      panel.classList.toggle('is-instant', instant);
      panel.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    document.querySelectorAll('a[href="#project-form"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (link !== toggle) {
          setOpen(true, true);
        } else if (panel.classList.contains('is-open')) {
          event.preventDefault();
          setOpen(false);
        } else {
          setOpen(true);
        }
      });
    });

    if (window.location.hash === '#project-form') setOpen(true, true);
  }

  /* 3. Call bar (phones)
     ------------------------------------------------------------------------ */
  const bar = document.getElementById('mbar');
  const heroButtons = document.getElementById('hero-cta');

  if (bar && heroButtons && panel && 'IntersectionObserver' in window) {
    let heroVisible = true;
    let formVisible = false;
    const update = () => bar.classList.toggle('is-on', !heroVisible && !formVisible);

    new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      update();
    }).observe(heroButtons);

    new IntersectionObserver(([entry]) => {
      formVisible = entry.isIntersecting;
      update();
    }, { threshold: 0.1 }).observe(panel);
  }
})();
