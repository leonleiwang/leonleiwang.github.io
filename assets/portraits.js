(() => {
 const album=document.querySelector('.portraits'), view=document.querySelector('#portrait-view');
 const photos=[...album.querySelectorAll('img')], image=view.querySelector('img');
 const notes=album.closest('details');
 function load(){
   if(!notes.open)return;
   photos.forEach((img,i)=>img.src=img.dataset.src);
   notes.removeEventListener("toggle",load);
 }
 notes.addEventListener('toggle',load);
 let index=0;
 function show(n){
   index=(n+photos.length)%photos.length;
   image.src=photos[index].src;
   image.alt=photos[index].alt;
   view.querySelector('output').textContent=photos[index].dataset.title+' · '+(index+1)+' / '+photos.length;
 }
 photos.forEach((img,i)=>img.parentElement.onclick=()=>{show(i);view.showModal()});
 view.querySelector('.dismiss').onclick=()=>view.close();
 view.querySelector('.prev').onclick=()=>show(index-1);
 view.querySelector('.next').onclick=()=>show(index+1);
 view.onclick=e=>{if(e.target===view)view.close()};
 view.onkeydown=e=>{
   if(e.key==='ArrowRight') show(index+1);
   if(e.key==='ArrowLeft') show(index-1);
 };
 let start;
 image.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null;
 image.ontouchend=e=>{
   if(!start)return;
   const end=e.changedTouches[0],dx=end.clientX-start.clientX;
   if(Math.abs(dx)>Math.max(40,Math.abs(end.clientY-start.clientY)))show(index-Math.sign(dx));
   start=null;
 };
})();
