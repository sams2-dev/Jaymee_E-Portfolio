(() => {
  const images=['Messenger_creation_1198BFE3-F77A-4A8F-84CE-03C316D1391D.jpeg','Messenger_creation_18F7F759-1932-468C-BF5C-4276F6C8D64C.jpeg','Messenger_creation_23C10895-9236-4456-8FF5-AB5D953472F8.jpeg','Messenger_creation_321A42EF-97E4-43A9-BBCF-B675DE4B1362.jpeg','Messenger_creation_9A468C0B-429B-4330-94DE-A8BCA1213644.jpeg','Messenger_creation_BEC50806-4F3C-4F09-8E06-154B8BD7CF3B.jpeg','Messenger_creation_E70CD078-6D66-4774-BBB7-8D7A44E676D3.jpeg','received_1061353782935503.jpeg','received_1521543989282129.jpeg','received_1986276065404339.jpeg','received_2236687160515731.jpeg','received_4452253811756407.jpeg','received_4793559217547341.jpeg'];
  const root='Pictures%20and%20Narratives/Others_/Evidence%20of%20Learning/';
  const grid=document.querySelector('#evidence-grid'),dialog=document.querySelector('#image-dialog'),photo=document.querySelector('#lightbox-image'),caption=document.querySelector('#lightbox-caption');let active=0;
  grid.innerHTML=images.map((file,i)=>`<button class="evidence-item reveal" data-photo="${i}" aria-label="View evidence photo ${i+1} of ${images.length}"><img src="${root}${file}" alt="Field Study 1 evidence photo ${String(i+1).padStart(2,'0')}" loading="lazy"><span>FIELD NOTES · ${String(i+1).padStart(2,'0')}</span></button>`).join('');
  grid.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));
  function show(index){active=(index+images.length)%images.length;photo.src=root+images[active];photo.alt=`Field Study 1 evidence photo ${active+1}`;caption.textContent=`FIELD NOTES · ${String(active+1).padStart(2,'0')} / ${String(images.length).padStart(2,'0')}`;}
  grid.addEventListener('click',event=>{const button=event.target.closest('[data-photo]');if(button){show(Number(button.dataset.photo));dialog.showModal();}});
  document.querySelector('.gallery-prev').addEventListener('click',()=>show(active-1));document.querySelector('.gallery-next').addEventListener('click',()=>show(active+1));
  document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  document.addEventListener('keydown',event=>{if(dialog.open&&event.key==='ArrowLeft')show(active-1);if(dialog.open&&event.key==='ArrowRight')show(active+1);});
})();
