/* ==========================================================================
   Review only: container widths
   Sections marked data-wm-review get a small control (‹ width ›) that cycles
   their container through the widths below, so the team can compare them
   on the live page. The container is a centred column; the copy inside is
   left-aligned and fills it. It only swaps a class on the section's .wm-wrap; the
   widths themselves are in page.css (section 14).

   Temporary: remove this file, its <script> tag, the data-wm-review
   attributes and page.css section 14 once a width is chosen.
   ========================================================================== */

(() => {
  'use strict';

  // column widths in px, widest first. The column is centred on the page;
  // 660 is the old 60% text measure.
  const WIDTHS = [960, 840, 720, 660];

  const sections = document.querySelectorAll('[data-wm-review]');

  sections.forEach((section) => {
    const wrap = section.querySelector('.wm-wrap');
    if (!wrap) return;

    let index = 0;

    const control = document.createElement('div');
    control.className = 'wm-review';
    control.setAttribute('role', 'group');
    control.setAttribute('aria-label', 'Container width (review)');

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'wm-review__btn';
    prev.setAttribute('aria-label', 'Previous width');
    prev.textContent = '‹';

    const label = document.createElement('span');
    label.className = 'wm-review__label';
    label.setAttribute('aria-live', 'polite');

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'wm-review__btn';
    next.setAttribute('aria-label', 'Next width');
    next.textContent = '›';

    control.append(prev, label, next);
    section.prepend(control);

    const apply = () => {
      const width = WIDTHS[index];
      WIDTHS.forEach((w) => wrap.classList.remove(`wm-w-${w}`));
      wrap.classList.add(`wm-w-${width}`);
      label.innerHTML = `<b>${width}px</b>${width === 660 ? ' (60%)' : ''} <span>${index + 1}/${WIDTHS.length}</span>`;
    };

    prev.addEventListener('click', () => {
      index = (index - 1 + WIDTHS.length) % WIDTHS.length;
      apply();
    });

    next.addEventListener('click', () => {
      index = (index + 1) % WIDTHS.length;
      apply();
    });

    apply();
  });
})();
