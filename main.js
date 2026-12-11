// NyuroLab v7: mobile menu, home carousel, tab/sub-nav highlight on scroll, pause demo video off-screen.
(function(){
  var nav=document.querySelector('.nav'), btn=document.querySelector('.nav-toggle');
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open'); btn.setAttribute('aria-expanded',open);
  });
  document.querySelectorAll('.menu a').forEach(function(a){
    a.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded',false);});
  });

  // home hero carousel
  var slides=[].slice.call(document.querySelectorAll('.slide'));
  if(slides.length){
    var dots=[].slice.call(document.querySelectorAll('.dots button')), cur=0, timer;
    var show=function(i){
      cur=(i+slides.length)%slides.length;
      slides.forEach(function(s,k){s.classList.toggle('is-on',k===cur);});
      dots.forEach(function(d,k){d.classList.toggle('is-on',k===cur);});
    };
    var stop=function(){ if(timer) clearInterval(timer); };
    var start=function(){ stop(); timer=setInterval(function(){show(cur+1);},8000); };
    document.querySelector('.hero-arrow.prev').addEventListener('click',function(){show(cur-1);start();});
    document.querySelector('.hero-arrow.next').addEventListener('click',function(){show(cur+1);start();});
    dots.forEach(function(d,k){d.addEventListener('click',function(){show(k);start();});});
    var hero=document.querySelector('.hero');
    hero.addEventListener('mouseenter',stop); hero.addEventListener('mouseleave',start);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start();
  }

  if(!('IntersectionObserver' in window)) return;
  // highlight the tab whose section is in view (home product tabs, product/solution sub-nav)
  [].slice.call(document.querySelectorAll('.tabbar,.subnav')).forEach(function(bar){
    var tabs=[].slice.call(bar.querySelectorAll('a'));
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting) tabs.forEach(function(t){t.classList.toggle('is-on',t.getAttribute('href')==='#'+e.target.id);});
      });
    },{rootMargin:'-45% 0px -50% 0px'});
    tabs.forEach(function(t){ var s=document.getElementById(t.getAttribute('href').slice(1)); if(s&&s.tagName==='SECTION') io.observe(s); });
  });
  var v=document.querySelector('.video video');
  if(v) new IntersectionObserver(function(e){ e[0].isIntersecting ? v.play().catch(function(){}) : v.pause(); },{threshold:.2}).observe(v);
})();
