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

  // Protect displayed content, including dynamically revealed contact text.
  // Never read or overwrite clipboard data. Preserve editing of visitor input.
  const editable = 'input:not([type="range"]),textarea,[contenteditable="true"]';
  const userInput = target => target instanceof Element && target.closest(editable);
  const protect = event => {
    if (!userInput(event.target)) event.preventDefault();
  };
  for (const name of ['copy', 'cut', 'paste', 'dragstart', 'selectstart']) {
    document.addEventListener(name, protect, true);
  }
  document.addEventListener('keydown', event => {
    if (event.altKey || userInput(event.target)) return;
    const key = event.key.toLowerCase();
    const command = event.metaKey || event.ctrlKey;
    if ((command && ['a','c','x','v','insert'].includes(key)) ||
        (event.shiftKey && key === 'insert')) event.preventDefault();
  }, true);
  document.addEventListener('contextmenu', event => {
    const node = event.target;
    if (!(node instanceof Element) || userInput(node)) return;
    if (node.closest('img,figure svg,#mail') ||
        (node.closest('[data-prose],main .content') && !node.closest('a,button,summary,input'))) {
      event.preventDefault();
    }
  }, true);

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
