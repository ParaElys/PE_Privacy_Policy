(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const language = document.documentElement.dataset.code;
  const menu = $('.languages');
  const links = all('.choices a');
  const storageKey = 'pe.privacy.language';
  const readLanguage = () => {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  };
  function remember(code) {
    try { localStorage.setItem(storageKey, code); } catch { /* Storage is optional. */ }
  }

  // Earlier releases linked directly to #ru, #uk or #english on policy pages.
  const legacyCodes = { '#ru':'ru', '#uk':'uk', '#en':'en', '#english':'en' };
  function followLanguage(legacy, saved) {
    const requested = legacy || saved;
    const target = links.find(a => a.dataset.lang === requested);
    if (legacy) remember(legacy);
    if (target && requested !== language) {
      const url = new URL(target.getAttribute('href'), location.href);
      url.hash = legacy ? '' : location.hash;
      location.replace(url.href);
      return true;
    }
    if (legacy) history.replaceState(null, '', location.pathname + location.search);
    return false;
  }
  if (followLanguage(legacyCodes[location.hash], language === 'en' ? readLanguage() : null)) return;
  window.addEventListener('hashchange',()=>followLanguage(legacyCodes[location.hash]));

  const sections = all('article section');
  const toc = all('.reader nav a');
  const compact = $('.compact-toc');
  let current = '';
  function updateSection() {
    if (!sections.length) return;
    let active = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 151) active = section.id;
    }
    if (window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-4) {
      active = sections.at(-1).id;
    }
    if (current !== active) {
      current = active;
      for (const a of toc) {
        if (a.hash === '#'+current) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      }
    }
  }
  function updateLinks() {
    updateSection();
    for (const a of links) a.hash = current;
  }
  menu.addEventListener('toggle',() => {
    if (menu.open) {
      if (compact) compact.open = false;
      updateLinks();
    }
  });
  for (const a of links) {
    a.addEventListener('click',e=>{
      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) remember(a.dataset.lang);
      menu.open = false;
    });
  }
  const details = all('details');
  for (const event of ['click','focusin']) {
    document.addEventListener(event, e => {
      for (const el of details) if (el.open && !el.contains(e.target)) el.open = false;
    });
  }
  document.addEventListener('keydown',e=>{
    if (e.key === 'Escape') {
      for (const el of details) if (el.open) {
        el.open = false;
        el.querySelector('summary').focus();
      }
    }
  });
  if (sections.length) {
    updateSection();
    window.addEventListener('scroll',updateSection,{passive:true});
    window.addEventListener('resize',updateSection);
    for (const a of toc) a.addEventListener('click',()=>{compact.open=false;});
    $('[data-print]').addEventListener('click',()=>window.print());
    const toast = $('.toast');
    const dialog = $('dialog');
    const field = dialog.querySelector('input');
    dialog.querySelector('button').addEventListener('click',()=>dialog.close());
    let timer;
    $('[data-copy]').addEventListener('click',async()=>{
      const url = $('link[rel="canonical"]').href;
      try {
        await navigator.clipboard.writeText(url);
        toast.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(()=>{toast.hidden=true;},2300);
      } catch {
        field.value = url;
        dialog.showModal();
        field.select();
      }
    });
  } else {
    const input = $('.search input');
    const clear = $('.search button');
    const cards = all('.project');
    const normal = s => s.trim().toLowerCase().replace(/[\s-]/g,'');
    function filter() {
      const value = normal(input.value);
      let matches = 0;
      for (const card of cards) {
        card.hidden = !normal(card.dataset.name).includes(value);
        if (!card.hidden) matches++;
      }
      $('#count').textContent = matches;
      $('#empty').hidden = matches !== 0;
      clear.hidden = !input.value;
    }
    input.addEventListener('input',filter);
    clear.addEventListener('click',()=>{input.value='';filter();input.focus();});
    window.addEventListener('pageshow',filter);
    filter();
  }
  document.documentElement.classList.add('js');
})();
