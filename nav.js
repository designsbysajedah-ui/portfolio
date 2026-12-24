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
  'nav.hbnav.open{display:flex!important;flex-direction:column;align-items:stretch;gap:0;position:fixed;left:0;right:0;top:var(--hbt,56px);background:var(--hbbg,#fff);padding:8px 20px 20px;border-bottom:1px solid rgba(128,128,128,.2);z-index:1000;animation:hbin .3s ease}'+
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
    if(o){var r=b.getBoundingClientRect();nav.style.setProperty('--hbt',Math.round(r.bottom+8)+'px');var c=getComputedStyle(document.body).backgroundColor;nav.style.setProperty('--hbbg',c==='rgba(0, 0, 0, 0)'?'#fff':c);}}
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
  '.nm-chain{position:fixed;top:0;right:12px;z-index:1002;width:28px;padding:0;border:0;background:none;cursor:grab;display:flex;flex-direction:column;align-items:center;touch-action:none;-webkit-tap-highlight-color:transparent;color:#1f44ff}'+
  '.nm-chain .ch{display:block;width:4px;height:calc(var(--len,62px) + var(--pull,0px));background:radial-gradient(circle,currentColor 1.4px,transparent 1.7px) 0 0/4px 5px repeat-y;transition:height .6s cubic-bezier(.3,1.6,.5,1)}'+
  '.nm-chain .kn{display:block;width:12px;height:18px;margin-top:-1px;border-radius:5px 5px 7px 7px;background:currentColor;box-shadow:inset 0 -3px 0 rgba(0,0,0,.18);transition:transform .3s}'+
  '.nm-chain:hover .kn{transform:translateY(2px)}.nm-chain.drag .ch{transition:none}.nm-chain:active{cursor:grabbing}'+
  '.nm-chain:focus-visible{outline:2px solid currentColor;outline-offset:4px;border-radius:6px}'+
  'html.night .nm-chain{color:'+C+'}'+
  '@media(max-width:720px){.nm-chain{right:2px}.nm-chain{--len:50px}}'+
  '@media(prefers-reduced-motion:reduce){.nm-chain .ch,.nm-chain .kn{transition:none}}'+
  'html.night{--bg:#0d0e12;--soft:#16182a;--ink:'+C+';--sec:rgba(117,138,247,.8);--mut:rgba(117,138,247,.62);--line:rgba(117,138,247,.2);--accent:'+C+';--on:#0d0e12;--page:#0d0e12;color-scheme:dark}'+
  'html.night .pf-bar{background:rgba(13,14,18,.92)!important;border-color:rgba(117,138,247,.2)!important}'+
  'html.night body{background:#0d0e12!important;color:'+C+'}'+
  'html.night h1,html.night h2,html.night h3,html.night h4,html.night p,html.night li,html.night td,html.night th,html.night dt,html.night dd,html.night figcaption,html.night blockquote,html.night label{color:'+C+'}'+
  'html.night header,html.night .top,html.night nav.hbnav.open{background:rgba(13,14,18,.92)!important;color:'+C+'}'+
  'html.night header a,html.night nav a,html.night .hb{color:'+C+'!important}'+
  'html.night footer{background:#000!important;color:'+C+'}html.night footer *{color:'+C+'}'+
  'html.night a{text-decoration-color:rgba(117,138,247,.6)}html.night a:hover{color:#fff}'+
  'html.night,html.night body{transition:background-color .5s,color .5s}'+
  '@media(prefers-reduced-motion:reduce){html.night,html.night body{transition:none}}';
  document.head.appendChild(s);
  var swap=[['logo-blue.svg','logo-night.svg'],['logo-white.svg','logo-night.svg'],['hey-im-saj.png','hey-im-saj-night.png']];
  function imgs(){var n=h.classList.contains('night');document.querySelectorAll('img').forEach(function(i){var a=i.dataset.day||i.getAttribute('src')||'';swap.forEach(function(p){if(p[0]==='logo-white.svg'&&!i.closest('header'))return;if(a.indexOf(p[0])>-1){i.dataset.day=a;i.setAttribute('src',n?a.replace(p[0],p[1]):a);}});});var w=document.querySelector('.hm-me img.nite');if(n&&w)w.loading='eager';}
  var old=document.getElementById('nightBtn');if(old)old.remove();
  if(!document.querySelector('header'))return;
  var b=document.createElement('button');b.className='nm-chain';b.id='nightBtn';b.type='button';
  b.setAttribute('aria-label','Pull for night mode');b.innerHTML='<span class="ch"></span><span class="kn"></span>';
  document.body.appendChild(b);
  function sync(){var n=h.classList.contains('night');b.setAttribute('aria-pressed',n);b.setAttribute('aria-label',n?'Pull for day mode':'Pull for night mode');imgs();}
  function flip(){h.classList.toggle('night');try{localStorage.night=h.classList.contains('night')?'1':'0'}catch(e){}sync();}
  function tug(){b.style.setProperty('--pull','26px');setTimeout(function(){b.style.setProperty('--pull','0px')},180);}
  sync();
  var y0=null,moved=0;
  b.addEventListener('pointerdown',function(e){y0=e.clientY;moved=0;b.classList.add('drag');b.setPointerCapture(e.pointerId);});
  b.addEventListener('pointermove',function(e){if(y0===null)return;moved=Math.max(0,Math.min(60,e.clientY-y0));b.style.setProperty('--pull',moved+'px');});
  function up(){if(y0===null)return;y0=null;b.classList.remove('drag');b.style.setProperty('--pull','0px');if(moved>24)flip();}
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
  b.addEventListener('click',function(e){if(moved>24){moved=0;return;}tug();flip();});
})();
