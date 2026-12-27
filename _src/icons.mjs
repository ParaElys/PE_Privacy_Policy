// Shared inline SVGs keep both the controls and flags usable without system emoji fonts.
const paths = {
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  back: '<path d="M21 12H3m7-7-7 7 7 7"/>',
  arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>',
  print: '<path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6zM17 11h1"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
  shield: '<path d="M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6Z"/><path d="m8 12 3 3 5-6"/>'
};
export const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
const band=(color,x=0,y=0,width=30,height=20)=>'<rect fill="'+color+'" x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'"/>';
const white=band('#fff');
const flags={
 en:band('#203775')+'<path stroke="#fff" stroke-width="4" d="M0 0 30 20M30 0 0 20"/><path stroke="#d32240" stroke-width="1.8" d="M0 0 30 20M30 0 0 20"/><path stroke="white" stroke-width="7" d="M0 10h30M15 0v20"/><path stroke="#ce1630" stroke-width="4" d="M0 10h30M15 0v20"/>',
 uk:band('#0068d0')+band('#ffda16',0,10),
 ru:white+band('#1551a8',0,6.66)+band('#d32632',0,13.33),
 de:band('#151515')+band('#de1528',0,6.66)+band('#ffcf17',0,13.33),
 fr:white+band('#153988',0,0,10)+band('#eb2535',20),
 it:white+band('#01935d',0,0,10)+band('#d42238',20),
 es:band('#c62233')+band('#ffc52c',0,5,30,10)+'<path fill="#ae232a" d="M7 8h4v4l-2 1-2-1z"/><path fill="#fff" d="M6 8h1v5H6zm5 0h1v5h-1z"/>',
 pt:band('#00974c')+'<path fill="#ffdf00" d="M2 10 15 2 28 10 15 18Z"/><circle cx="15" cy="10" r="5" fill="#1c337d"/><path stroke="white" fill="none" d="M10 9q6-1 9.5 3"/>',
 pl:white+band('#dd143d',0,10),
 ja:white+'<circle fill="#c30030" cx="15" cy="10" r="6"/>',
 zh:band('#e12825')+'<path fill="#ffdf42" d="M6 2 8.3 9.5 2 5h8L3.7 9.5Z"/><g fill="#ffdf42"><circle cx="12" cy="2.3" r="1"/><circle cx="14.5" cy="5" r="1"/><circle cx="14.5" cy="8.3" r="1"/><circle cx="12" cy="11" r="1"/></g>',
 ko:white+'<g transform="rotate(32 15 10)"><circle cx="15" cy="10" r="5" fill="#d32243"/><path fill="#064fa0" d="M10 10a5 5 0 0 0 10 0 2.5 2.5 0 0 0-5 0 2.5 2.5 0 0 1-5 0"/></g><g stroke="#121927" stroke-width="1.1"><path d="m4 6 3-4M5 7l3-4M6 8l3-4m12 12 3-4m-2 5 3-4m-2 5 3-4M4 14l3 4m-2-5 3 4m-2-5 3 4M21 4l3 4m-2-5 3 4m-2-5 3 4"/></g>'
};
export const flag = lang=>'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">'+flags[lang]+'</svg>';
