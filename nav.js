// Phone menu: hides the top nav links behind a hamburger button at 720px and below.
(function(){
  var nav=document.querySelector('nav[aria-label="Main"],nav[aria-label="Gallery"]');
  if(!nav) return;
  var s=document.createElement('style');
  s.textContent='.hb{display:none}@media(max-width:720px){'+
  '.hb{display:inline-flex;flex-direction:column;justify-content:center;gap:5px;width:40px;height:40px;padding:0 9px;margin-left:auto;background:none;border:0;cursor:pointer;position:relative;z-index:1001}'+
  '.hb i{display:block;height:2px;background:currentColor;border-radius:2px;transition:transform .3s,opacity .3s}'+
  '.hb[aria-expanded=true] i:nth-child(1){transform:translateY(7px) rotate(45deg)}.hb[aria-expanded=true] i:nth-child(2){opacity:0}.hb[aria-expanded=true] i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}'+
  'nav.hbnav{display:none!important}'+
  'nav.hbnav.open{display:flex!important;flex-direction:column;align-items:stretch;gap:0;position:fixed;left:0;right:0;top:var(--hbt,56px);background:var(--bg,#fff);padding:8px 20px 20px;border-bottom:1px solid rgba(128,128,128,.2);z-index:1000;animation:hbin .3s ease}'+
  'nav.hbnav.open a{display:block!important;padding:14px 0;font-size:18px;border-bottom:1px solid rgba(128,128,128,.2);margin:0}'+
  'nav.hbnav.open a:last-child{border-bottom:0}'+
  '@keyframes hbin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}}'+
  '@media(prefers-reduced-motion:reduce){.hb i,nav.hbnav.open{transition:none;animation:none}}';
  document.head.appendChild(s);
  nav.classList.add('hbnav');nav.id=nav.id||'hbnav';
  var b=document.createElement('button');
  b.className='hb';b.type='button';b.setAttribute('aria-label','Menu');b.setAttribute('aria-controls',nav.id);b.setAttribute('aria-expanded','false');
  b.style.color=getComputedStyle(nav.querySelector('a')).color;b.innerHTML='<i></i><i></i><i></i>';
  nav.parentNode.insertBefore(b,nav.nextSibling);
  function set(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);
    if(o){var r=b.getBoundingClientRect();nav.style.setProperty('--hbt',Math.round(r.bottom+8)+'px');}}
  b.addEventListener('click',function(){set(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  addEventListener('scroll',function(){if(nav.classList.contains('open'))set(false)},{passive:true});
})();

// Night mode for every page: toggle button next to the nav, choice saved in localStorage.
(function(){
  var h=document.documentElement,C='#758af7';
  try{if(localStorage.night==='1')h.classList.add('night')}catch(e){}
  var s=document.createElement('style');
  s.textContent=
  '.nm-btn{display:inline-grid;place-items:center;width:36px;height:36px;margin-left:8px;flex:none;border-radius:50%;border:1px solid rgba(128,128,128,.3);background:none;color:inherit;cursor:pointer;transition:color .3s}'+
  '.nm-btn:hover{color:'+C+'}.nm-btn svg{width:17px;height:17px}.nm-btn .sun,html.night .nm-btn .moon{display:none}html.night .nm-btn .sun{display:block}'+
  'html.night{--bg:#0d0e12;--soft:#16182a;--ink:'+C+';--sec:rgba(117,138,247,.8);--mut:rgba(117,138,247,.62);--line:rgba(117,138,247,.2);--accent:'+C+';--on:#0d0e12;--page:#0d0e12;color-scheme:dark}'+
  'html.night .pf-bar{background:rgba(13,14,18,.92)!important;border-color:rgba(117,138,247,.2)!important}'+
  'html.night body{background:#0d0e12!important;color:'+C+'}'+
  'html.night h1,html.night h2,html.night h3,html.night h4,html.night p,html.night li,html.night td,html.night th,html.night dt,html.night dd,html.night figcaption,html.night blockquote,html.night label{color:'+C+'}'+
  'html.night header,html.night .top{background:rgba(13,14,18,.92)!important;color:'+C+'}html.night nav.hbnav.open{background:#0d0e12!important}'+
  'html.night header a,html.night nav a,html.night .hb{color:'+C+'!important}'+
  'html.night footer{background:#000!important;color:'+C+'}html.night footer *{color:'+C+'}'+
  'html.night a{text-decoration-color:rgba(117,138,247,.6)}html.night a:hover{color:#fff}'+
  'html.night .nm-btn{border-color:rgba(117,138,247,.35);color:'+C+'}'+
  'html.night,html.night body{transition:background-color .5s,color .5s}'+
  '@media(prefers-reduced-motion:reduce){html.night,html.night body{transition:none}}';
  document.head.appendChild(s);
  var swap=[['logo-blue.svg','logo-night.svg'],['logo-white.svg','logo-night.svg'],['hey-im-saj.png','hey-im-saj-night.png']];
  function imgs(){var n=h.classList.contains('night');document.querySelectorAll('img').forEach(function(i){var a=i.dataset.day||i.getAttribute('src')||'';swap.forEach(function(p){if(p[0]==='logo-white.svg'&&!i.closest('header'))return;if(a.indexOf(p[0])>-1){i.dataset.day=a;i.setAttribute('src',n?a.replace(p[0],p[1]):a);}});});var w=document.querySelector('.hm-me img.nite');if(n&&w)w.loading='eager';}
  var b=document.getElementById('nightBtn');
  if(!b){var nav=document.querySelector('nav[aria-label="Main"],nav[aria-label="Gallery"]');if(!nav)return;
    b=document.createElement('button');b.className='nm-btn';b.id='nightBtn';b.type='button';
    b.innerHTML='<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    nav.parentNode.insertBefore(b,nav.nextSibling);}
  b.setAttribute('aria-label','Night mode');
  function sync(){b.setAttribute('aria-pressed',h.classList.contains('night'));imgs();var hb=document.querySelector('.hb'),na=document.querySelector('nav.hbnav a');if(hb&&na)setTimeout(function(){if(!h.classList.contains('night'))hb.style.color=getComputedStyle(na).color},700);}
  sync();
  b.addEventListener('click',function(){h.classList.toggle('night');try{localStorage.night=h.classList.contains('night')?'1':'0'}catch(e){}sync();});
})();
