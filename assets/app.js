/* Offline lightbox: click / Enter on any a.zoom opens an accessible dialog with the
   (annotated) image, title, numbered legend, note and a link to the unannotated original. */
(function(){
  var lb=document.createElement('div');
  lb.className='lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-labelledby','lb-title'); lb.hidden=true;
  lb.innerHTML='<div class="lb-panel"><img alt=""><div class="lb-body"><div class="lb-head"><p class="lb-title" id="lb-title"></p>'+
    '<button type="button" class="lb-close" aria-label="Close (Esc)">Close ✕</button></div><ol class="lb-legend"></ol><p class="lb-note"></p>'+
    '<a class="lb-orig" href="#" target="_blank" rel="noopener">Open original screenshot (no markings)</a></div></div>';
  document.body.appendChild(lb);
  var panel=lb.querySelector('.lb-panel'),img=lb.querySelector('img'),title=lb.querySelector('.lb-title'),
      legend=lb.querySelector('.lb-legend'),note=lb.querySelector('.lb-note'),orig=lb.querySelector('.lb-orig'),
      closeBtn=lb.querySelector('.lb-close'),opener=null;
  function open(a){
    opener=a;
    var fig=a.closest('figure'),cap=fig&&fig.querySelector('figcaption');
    var t=a.getAttribute('data-title')||(cap?cap.textContent:'')||(a.querySelector('img')||{}).alt||'';
    img.src=a.getAttribute('href'); img.alt=t; title.textContent=t;
    legend.innerHTML='';
    var L=[];try{L=JSON.parse(a.getAttribute('data-legend')||'[]');}catch(e){}
    L.forEach(function(s,i){var li=document.createElement('li');var n=document.createElement('span');n.className='n';n.textContent=i+1;
      li.appendChild(n);li.appendChild(document.createTextNode(s));legend.appendChild(li);});
    note.textContent=a.getAttribute('data-note')||'';
    var o=a.getAttribute('data-orig'); if(o){orig.href=o;orig.style.display='';}else{orig.style.display='none';}
    lb.hidden=false; lb.classList.add('on'); document.body.style.overflow='hidden'; closeBtn.focus();
  }
  function close(){ if(!lb.classList.contains('on'))return; lb.classList.remove('on'); lb.hidden=true; img.removeAttribute('src');
    document.body.style.overflow=''; if(opener){opener.focus();} }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.zoom');
    if(a&&!lb.contains(a)){e.preventDefault();open(a);}
  });
  lb.addEventListener('click',function(e){ if(!panel.contains(e.target)) close(); });  // backdrop
  closeBtn.addEventListener('click',close);
  document.addEventListener('keydown',function(e){
    if(!lb.classList.contains('on'))return;
    if(e.key==='Escape'){e.preventDefault();close();}
    else if(e.key==='Tab'){ // trap focus between Close and the original link
      var f=[closeBtn]; if(orig.style.display!=='none')f.push(orig);
      var i=f.indexOf(document.activeElement); e.preventDefault();
      f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();
    }
  });
  window.__lightbox={open:open,close:close};
})();

/* collapsible matrix groups */
document.querySelectorAll('.grp-btn').forEach(function(b){
  b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',open?'false':'true');
    document.querySelectorAll('tr.'+b.getAttribute('data-group')).forEach(function(r){r.classList.toggle('collapsed',open);});});
});
