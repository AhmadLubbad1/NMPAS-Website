'use strict';
const lightbox=document.querySelector('#lightbox'),large=document.querySelector('#large-image');
document.querySelectorAll('.image-link').forEach(a=>a.addEventListener('click',e=>{if(!lightbox.showModal)return;e.preventDefault();large.src=a.getAttribute('href');large.alt=a.querySelector('img').alt;document.querySelector('#caption').textContent=a.dataset.caption;lightbox.showModal();}));document.querySelector('#close-lightbox').onclick=()=>lightbox.close();lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
function active(btn,selector){document.querySelectorAll(selector).forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});}
document.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{active(b,'[data-theme]');const path='assets/'+b.dataset.theme;document.querySelector('#theme-preview').src=path;document.querySelector('#theme-preview').alt=b.textContent+' theme preview';document.querySelector('#theme-link').href=path;});
const datasets=[{name:'Custom synthetic scenarios',accuracy:99.64,f1:99.64,recall:99.86},{name:'CICIDS2017 subset',accuracy:80.94,f1:80.34,recall:62.72},{name:'NSL-KDD filtered test',accuracy:77.62,f1:77.48,recall:62.13}];
function draw(metric){document.querySelector('#bars').innerHTML=datasets.map(x=>`<div class="metric-row"><div class="metric-label"><span>${x.name}</span><span>${x[metric].toFixed(2)}%</span></div><div class="track"><div class="fill" style="width:${x[metric]}%"></div></div></div>`).join('');}
document.querySelectorAll('[data-metric]').forEach(b=>b.onclick=()=>{active(b,'[data-metric]');draw(b.dataset.metric);});draw('accuracy');

// Replay the exact synthetic episode illustrated on the project poster.
const byId = id => document.getElementById(id);
const episode = window.NMPAS_FIXTURES.records.filter(r => r.payload.episode_id === 'episode-0013');
const lower = episode[episode.length-1].evidence.find(e => e.feature === 'throughput_mbps').normal_p05;
const x = i => 35 + 44 * i;
const y = v => 160 - v * 4.85;
const line = episode.map((r,i) => x(i) + ',' + y(r.payload.throughput_mbps)).join(' ');
byId('traceChart').innerHTML = `
  <defs><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#49efdc" stop-opacity=".28"/><stop offset="1" stop-color="#49efdc" stop-opacity=".015"/>
  </linearGradient></defs>
  ${[0,10,20,30].map(v=>`<path d="M35 ${y(v)}H519" stroke="#284255"/><text x="3" y="${y(v)+4}">${v}</text>`).join('')}
  <polygon fill="url(#mist)" points="35,160 ${line} 519,160"/>
  <path d="M35 ${y(lower)}H519" stroke="#ffbb7d" stroke-width="1.5" stroke-dasharray="6 5"/>
  <polyline points="${line}" stroke="#63f0e8" stroke-linejoin="round" fill="none" stroke-width="3"/>
  ${episode.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r.payload.throughput_mbps)}" r="4.4" fill="${r.payload.throughput_mbps<lower?'#ffbb7d':'#b4fff3'}" stroke="#0d2130" stroke-width="2"/>`).join('')}
  ${[0,2,4,6,8,11].map(i=>`<text x="${x(i)}" y="184" text-anchor="middle">${5*i}s</text>`).join('')}
  <line id="cursor" y1="7" y2="160" stroke="#c1fff9" stroke-dasharray="2 4" opacity=".6"/>
  <circle id="point" r="10" stroke-width="2" fill="none"/>`;
const slider = byId('sample');
let timer;
function selectSample(i) {
  const record = episode[i];
  const value = record.payload.throughput_mbps;
  const below = value < lower;
  slider.value = i*5;
  byId('rate').textContent = value.toFixed(2);
  byId('time').textContent = i*5+' s';
  byId('inspect').href = 'demo/index.html?record='+record.id;
  byId('delta').textContent = Math.abs(value-lower).toFixed(2)+' Mbps '+(below?'below':'above')+' the lower bound';
  byId('delta').style.color = below?'#ffbb7d':'#63f0e8';
  const point = byId('point');
  point.setAttribute('cx',x(i));
  point.setAttribute('cy',y(value));
  point.setAttribute('stroke',below?'#ffbb7d':'#63f0e8');
  for(const a of ['x1','x2']) byId('cursor').setAttribute(a,x(i));
}
function stop() {
  clearInterval(timer);
  timer = null;
  byId('play').textContent = slider.value==='55'?'▶ Replay':'▶ Play';
  byId('play').setAttribute('aria-label','Play sample sequence');
}
byId('play').onclick = () => {
  if(timer) return stop();
  if(slider.value==='55') selectSample(0);
  byId('play').textContent = 'Ⅱ Pause';
  byId('play').setAttribute('aria-label','Pause sample sequence');
  timer = setInterval(()=>{
    selectSample(Number(slider.value)/5+1);
    if(slider.value==='55') stop();
  },850);
};
slider.oninput = () => {selectSample(Number(slider.value)/5);stop();};
byId('traceChart').onclick = e=>{
  const box = e.currentTarget.getBoundingClientRect();
  selectSample(Math.max(0,Math.min(11,Math.round(((e.clientX-box.left)*540/box.width-35)/44))));
  stop();
};
selectSample(11);
const menu = byId('menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  byId('links').classList.toggle('expanded',open);
}
menu.onclick = ()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(e.target!==menu)setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus();}});
