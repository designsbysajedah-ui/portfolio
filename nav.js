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
