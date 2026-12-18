(function(){
  var btn=document.querySelector('.burger'),menu=document.querySelector('.mobile-menu');
  if(!btn||!menu)return;
  var close=menu.querySelector('.close');
  function set(open){
    menu.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open?'true':'false');
    menu.setAttribute('aria-hidden',open?'false':'true');
    document.body.style.overflow=open?'hidden':'';
  }
  btn.addEventListener('click',function(){set(true);});
  close.addEventListener('click',function(){set(false);});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();
