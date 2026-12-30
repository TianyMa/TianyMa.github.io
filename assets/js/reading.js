(() => {
  'use strict';
  const theme = document.querySelector('#colour');
  if (theme) {
    theme.hidden = false;
    theme.addEventListener('click', () => {
      const root = document.documentElement;
      const dark = getComputedStyle(root).colorScheme === 'dark';
      root.dataset.mode = dark ? 'light' : 'dark';
      try { localStorage.setItem('tm-colour', root.dataset.mode); } catch {}
    });
  }

  // Discourage bulk copying. Never interfere with pasting, screen readers,
  // keyboard navigation, the browser's link menu or text in editable controls.
  const protectedAreas = document.querySelectorAll('[data-prose],main .content');
  const exempt = 'input,textarea,select,[contenteditable="true"],[data-contact]';
  const permitted = node => (node?.nodeType === 1 ? node : node?.parentElement)?.closest(exempt);
  const onCopy = event => {
    const selection = window.getSelection();
    if (permitted(event.target) || !selection?.rangeCount || selection.isCollapsed) return;
    if (permitted(selection.anchorNode) && permitted(selection.anchorNode) === permitted(selection.focusNode)) return;
    for (let i=0; i<selection.rangeCount; i++) {
      const range = selection.getRangeAt(i);
      if (Array.from(protectedAreas).some(area => range.intersectsNode(area))) {
        event.preventDefault();
        return;
      }
    }
  };
  document.addEventListener('copy', onCopy);
  document.addEventListener('cut', onCopy);
  protectedAreas.forEach(area => {
    area.addEventListener('dragstart', event => {
      if (!event.target.closest('a,' + exempt)) event.preventDefault();
    });
    area.addEventListener('contextmenu', event => {
      if (event.target.closest('img,figure svg') && !event.target.closest('a')) event.preventDefault();
    });
  });

  // Assemble the address after a deliberate action, outside the static HTML and metadata.
  const show = document.getElementById('reveal');
  if (show) {
    show.hidden = false;
    show.addEventListener('click', () => {
      const address = [atob('VGlhbnlpLU1h'),atob('b3V0bG9vay5jb20=')].join('@');
      const box = document.getElementById('mail');
      const mail = document.createElement('a');
      mail.href = 'mailto:' + address;
      mail.textContent = address;
      const cv = document.createElement('a');
      cv.href = mail.href + '?subject=' + encodeURIComponent('CV request — Quantitative research');
      cv.textContent = 'Request a CV →';
      box.append(mail, cv);
      box.hidden = false;
      show.hidden = true;
      mail.focus();
    }, {once:true});
  }
})();
