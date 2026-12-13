(() => {
  const episodes = window.PORTFOLIO_EPISODES || [];
  const grid = document.querySelector('#episode-grid');
  if (!grid) return;
  const search = document.querySelector('#episode-search'), filter = document.querySelector('#episode-filter');
  const count = document.querySelector('#episode-count'), empty = document.querySelector('#empty-state');
  const detail = document.querySelector('#detail-dialog'), content = document.querySelector('#dialog-content');
  const themes=[['classroom'],['learners'],['learners'],['learners'],['classroom'],['classroom'],['classroom'],['teaching'],['teaching'],['teaching'],['teaching'],['teaching'],null,['teacher'],['teacher'],['teacher']];
  const names={learners:'Learners & diversity',classroom:'Classroom practice',teaching:'Teaching & learning',teacher:'The teacher I’m becoming'};
  const category=ep=>themes[ep.number-1]?.[0]||'teaching';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(){
    const q=search.value.trim().toLowerCase(),selected=filter.value;
    const shown=episodes.filter(ep=>(selected==='all'||category(ep)===selected)&&(!q||`${ep.title} ${ep.reflection} episode ${ep.number}`.toLowerCase().includes(q)));
    grid.innerHTML=shown.map(ep=>{const excerpt=(ep.reflection||'').replace(/\s+/g,' ').trim();const preview=excerpt.length>145?`${excerpt.slice(0,145).replace(/\s+\S*$/,'')}…`:excerpt;return `<button class="episode-card reveal is-visible" data-episode="${ep.number}" aria-label="Read full reflection for episode ${ep.number}: ${esc(ep.title)}"><span class="reflection-envelope" aria-hidden="true"><span class="reflection-letter"></span><span class="reflection-lid"></span></span><span class="card-top"><span class="episode-no">FIELD STUDY · ${String(ep.number).padStart(2,'0')}</span><span class="episode-arrow" aria-hidden="true">↗</span></span><h3>${esc(ep.title)}</h3><span class="card-excerpt">${esc(preview)}</span><span class="card-bottom"><span class="tag">${names[category(ep)]}</span><span class="reflection-prompt">Read full reflection <b aria-hidden="true">↗</b></span></span><span class="pdf-mark">${ep.pdf?'Original PDF available':''}</span></button>`;}).join('');
    count.textContent=`${shown.length} ${shown.length===1?'reflection':'reflections'}`;empty.hidden=shown.length>0;grid.hidden=!shown.length;
  }
  function openEpisode(n){
    const ep=episodes.find(item=>item.number===n);if(!ep)return;
    const paras=(ep.reflection||'').split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('');
    const pdf=ep.pdf?`<a class="button button-outline" href="${encodeURI(ep.pdf)}" target="_blank" rel="noopener">Open original Field Study PDF <span>↗</span></a>`:'<span class="pdf-open">No matching PDF was included in the supplied folder.</span>';
    content.innerHTML=`<p class="eyebrow">FIELD STUDY 1 · EPISODE ${String(ep.number).padStart(2,'0')}</p><h2 id="dialog-title">${esc(ep.title)}</h2><div class="reflection-text">${paras||'<p>This reflection document did not include extractable narrative text.</p>'}</div><div class="dialog-actions">${pdf}</div>`;detail.showModal();
  }
  grid.addEventListener('click',e=>{const card=e.target.closest('[data-episode]');if(card)openEpisode(Number(card.dataset.episode));});
  search.addEventListener('input',render);filter.addEventListener('change',render);
  document.querySelector('#reset-search').addEventListener('click',()=>{search.value='';filter.value='all';render();search.focus();});
  document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  detail.addEventListener('click',e=>{if(e.target===detail)detail.close();});render();
})();
