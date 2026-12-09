(function(){
  var lb=document.getElementById('lightbox'),img=lb.querySelector('img'),cap=lb.querySelector('figcaption');
  function open(src,c){img.src=src;img.alt=c;cap.textContent=c;lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.close').focus();}
  function close(){lb.hidden=true;img.src='';document.body.style.overflow='';}
  document.querySelectorAll('.thumb').forEach(function(b){b.addEventListener('click',function(){open(b.dataset.full,b.dataset.caption);});});
  lb.addEventListener('click',function(e){if(e.target!==img)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close();});
})();
