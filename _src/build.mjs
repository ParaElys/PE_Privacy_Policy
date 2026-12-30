// Generate full, directly linkable HTML for every language. Run with Node 20+.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { icon, flag } from './icons.mjs';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));

const origin = 'https://paraelys.github.io/PE_Privacy_Policy/';
const languages = {
  en:'English', uk:'Українська', ru:'Русский', de:'Deutsch', fr:'Français', es:'Español',
  it:'Italiano', pt:'Português (Brasil)', pl:'Polski', zh:'简体中文', ja:'日本語', ko:'한국어'
};
const codes = Object.keys(languages);
const bcp = lang => ({pt:'pt-BR',zh:'zh-Hans'}[lang] || lang);
const dir = lang => lang === 'en' ? '' : lang+'/';
const esc = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const email = 'paraelys.info@gmail.com';
const mail = `<a href="mailto:${email}">${email}</a>`;
const projects = [
  {key:'media', name:'Media', art:'media', date:'2026-11-15', systems:'Android', headings:[0,2,5,7,9,11]},
  {key:'jump-of-records', name:'Jump of Records', art:'jump', date:'2026-12-02', systems:'Android · Windows', policySystems:'Android', id:'com.paraelys.jumpofrecords', headings:[0,2,5,8,11,14,17]},
  {key:'elderdoom', name:'Elderdoom', art:'elder', date:'2026-12-21', systems:'Android · Windows', id:'com.paraelys.elderdoom', headings:[0,2,4,6,10,13,15]},
  {key:'nocthal', name:'NOCTHAL', art:'nocthal', date:'2026-12-29', systems:'Android · Windows', id:'com.paraelys.nocthal', directory:true, headings:[0,2,5,7]},
  {key:'domiternion', name:'Domiternion', art:'domiternion', image:'domiternion.png', date:'2026-12-30', systems:'Android · Windows', id:'com.paraelys.domiternion', directory:true, headings:[0,2,5,8,11,14,17]}
];
const file = p => p ? p.key+(p.directory ? '/' : '-privacy.html') : '';
const labels = Object.fromEntries(codes.map(lang=>[lang,JSON.parse(readFileSync('_src/i18n/'+lang+'.json','utf8'))]));
const tags = text => (text.match(/\{\/?[a-z]+\}/g)||[]).sort();
for(const [lang,d] of Object.entries(labels)){
  for(const key of Object.keys(labels.en.ui)) assert.ok(d.ui[key]?.trim(),lang+' '+key);
  for(const {key} of projects){
    assert.equal(d[key].length,labels.en[key].length,lang+' '+key);
    d[key].forEach((str,i)=>{
      assert.ok(str.trim());
      assert.deepEqual(tags(str),tags(labels.en[key][i]),lang+' '+key+' '+i);
    });
  }
}
function paragraph(str, p, lang){
  const urls = {
    google:'https://policies.google.com/privacy?hl='+({pt:'pt-BR',zh:'zh-CN'}[lang]||lang),
    github:'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    steam:'https://store.steampowered.com/privacy_agreement/',
    microsoft:'https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/data-privacy'
  };
  const values = {profiles:'%LOCALAPPDATA%\\ParaElys\\Elderdoom\\Profiles', file:'Elderdoom.profile', prefix:'path-', id:p.id};
  return esc(str).replace(/\{(google|github|steam|microsoft)\}(.+?)\{\/\1\}/g,(_,key,title)=>`<a href="${urls[key]}">${title}</a>`)
    .replace(/\{email\}/g,mail)
    .replace(/\{(file|profiles|prefix|id)\}/g,(_,key)=>'<code>'+values[key]+'</code>');
}
function build(lang, p) {
  const d = labels[lang];
  const u = Object.fromEntries(Object.entries(d.ui).map(([key,str])=>[key,esc(str)]));
  const homeLink = p?.directory ? '../' : './';
  const prefix = (p?.directory ? '../' : '')+(lang==='en' ? '' : '../');
  const local = file(p);
  const url = origin+dir(lang)+local;
  const title = p ? p.name+' — '+u.policy+' | ParaElys' : 'PE — '+u.policy;
  const desc = p ? p.name+' · '+u[p.art]+' · '+u.policy+' · ParaElys' : u.intro;
  const short = l=>l.toUpperCase();
  const date = obj=>`<time datetime="${obj.date}">${new Intl.DateTimeFormat(bcp(lang),{dateStyle:'medium',timeZone:'UTC'}).format(new Date(obj.date))}</time>`;
  const localePicker = `<details class="languages">
    <summary aria-label="${u.language} · ${languages[lang]}">${flag(lang)} ${short(lang)} ${icon('down')}</summary>
    <nav aria-label="${u.language}" class="choices">
      ${codes.map(l=>`<a rel="alternate" hreflang="${bcp(l)}" lang="${bcp(l)}" aria-label="${languages[l]}" data-lang="${l}" ${l===lang?'aria-current="true" ':''}href="${prefix}${dir(l)}${local||'./'}">${flag(l)} ${short(l)}</a>`).join('\n      ')}
    </nav>
  </details>`;
  const logo = obj=>`<img class="app-icon" alt="" src="${prefix}${obj.image || obj.art+'.svg'}" width="64" height="64">`;
  function home(){
    return `<section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><i></i> ParaElys <span> / </span> ${u.official}</p>
        <h1>${u.title} <span>${u.accent}</span></h1>
        <p class="intro">${u.intro}</p>
      </div>
      <img class="shield" alt="" src="${prefix}shield.svg" width="520" height="380">
    </section>
    <section class="directory" aria-labelledby="projects">
      <div class="section-heading">
        <h2 id="projects">${u.projects} <span id="count">${projects.length}</span></h2>
        <div role="search" class="search interactive">
          ${icon('search')}<input type="search" autocomplete="off" aria-label="${u.search}" placeholder="${u.search}">
          <button type="button" hidden aria-label="${u.clear}">${icon('close')}</button>
        </div>
      </div>
      <div class="cards">
        ${projects.map(obj=>`<a class="project ${obj.art}" href="${file(obj)}" data-name="${obj.name}">
          <div class="app-head">${logo(obj)}<span class="platform">${obj.systems}</span></div>
          <div class="card-text"><h3>${obj.name}</h3><p>${u[obj.art]}</p></div>
          <div class="read"><span>${u.read}</span>${icon('arrow')}</div>
        </a>`).join('\n        ')}
      </div>
      <p hidden id="empty" role="status">${u.empty}</p>
    </section>`;
  }
  function policy(){
    const lines = d[p.key];
    const navLinks = p.headings.map((i,j)=>`<a href="#section-${j+1}"><span>${j+1}</span>${esc(lines[i])}</a>`).join('\n');
    return `<div class="tools">
      <a class="all" href="${homeLink}">${icon('back')} ${u.home}</a>
      <div class="actions interactive">
        <button type="button" data-copy aria-label="${u.copy}" title="${u.copy}">${icon('copy')} <span>${u.copy}</span></button>
        <button type="button" data-print aria-label="${u.print}" title="${u.print}">${icon('print')}</button>
      </div>
    </div>
    <header class="document-head ${p.art}">
      ${logo(p)}
      <div><p class="platform">${p.policySystems ?? p.systems}</p><h1>${p.name}</h1>
        <p class="subtitle">${u.policy}</p>
        <p class="updated">${u.updated} · ${date(p)}</p></div>
    </header>
    <div class="reader">
      <aside>
        <nav aria-label="${u.toc}" class="toc"><h2>${u.toc}</h2>${navLinks}</nav>
        <details class="compact-toc"><summary>${icon('list')} ${u.toc} ${icon('down')}</summary>
          <nav aria-label="${u.toc}">${navLinks}</nav>
        </details>
      </aside>
      <article>
        ${p.headings.map((i,j)=>`<section id="section-${j+1}" tabindex="-1">
          <h2><span>${j+1}.</span> ${esc(lines[i])}</h2>
          ${lines.slice(i+1,p.headings[j+1]??lines.length).map(s=>'<p>'+paragraph(s,p,lang)+'</p>').join('\n          ')}
        </section>`).join('\n        ')}
        <a class="top" href="#top">${icon('up')} ${u.top}</a>
      </article>
    </div>
    <div role="status" class="toast" hidden>${icon('check')} ${u.copied}</div>
    <dialog><button aria-label="${u.close}">${icon('close')}</button><label>${u.fallback}<input readonly></label></dialog>`;
  }
  const output = `<!doctype html>
<html lang="${bcp(lang)}" data-code="${lang}" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#0c0d1b">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <link rel="canonical" href="${url}">
  ${codes.map(l=>`<link rel="alternate" hreflang="${bcp(l)}" data-code="${l}" href="${origin}${dir(l)}${local}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${origin}${local}">
  <link rel="icon" type="image/svg+xml" href="${prefix}favicon.svg">
  <link rel="stylesheet" href="${prefix}privacy.css">
  <script defer src="${prefix}privacy.js"></script>
</head>
<body class="${p?'document':'directory-page'}">
<a href="#main" class="skip">${u.skip}</a>
<header class="bar">
 <div class="wrap bar-content">
  <a class="brand" href="${homeLink}" aria-label="PE — ${u.policy}"><img src="${prefix}favicon.svg" alt="" width="40" height="40">
    <span>PE <b>—</b> ${u.policy}</span></a>
  <div class="controls">
    <a class="contact" href="mailto:${email}" aria-label="${u.contact}">${icon('mail')}<span>${u.contact}</span></a>
    ${localePicker}
  </div>
 </div>
</header>
<main id="main" class="wrap">${p?policy():home()}</main>
<footer class="wrap">
 <div class="foot"><div><strong>${u.questions}</strong> ${mail}</div><span>© 2026 ParaElys</span></div>
 <p class="notice">${u.notice}</p>
</footer>
</body>
</html>
`;
  assert.ok(!output.includes('undefined')&&!output.includes('{/'));
  if(p?.directory) mkdirSync(dir(lang)+local,{recursive:true});
  writeFileSync(dir(lang)+local+(!p || p.directory ? 'index.html' : ''),output);
}
const requested = process.argv.find(arg => arg.startsWith('--project='));
const selectedProject = requested ? requested.slice('--project='.length) : null;
assert.ok(!selectedProject || projects.some(p => p.key === selectedProject), 'Unknown project');
const urls=[];
for (const lang of codes){
  if(dir(lang)) mkdirSync(dir(lang),{recursive:true});
  for(const p of [null,...projects]){
    if(selectedProject && p?.key !== selectedProject) continue;
    build(lang,p);
    urls.push('  <url><loc>'+origin+dir(lang)+file(p)+'</loc></url>');
  }
}
if(!selectedProject) writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n');
if(!selectedProject) writeFileSync('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+origin+'sitemap.xml\n');
console.log('Built '+urls.length+' pages.');

