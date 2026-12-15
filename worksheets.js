(() => {
  const grid=document.querySelector('#worksheet-grid');
  if(!grid)return;
  const episodes=Array.isArray(window.PORTFOLIO_EPISODES)?window.PORTFOLIO_EPISODES:[];
  const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const topicArt={
    1:'<path d="M18 43 50 20l32 23v34H18z"/><path d="M12 44 50 16l38 28M31 48h12v12H31zM57 48h12v12H57zM44 77V61h13v16"/><path class="art-fill" d="M74 24c-8 2-12 8-11 15 8 0 13-4 14-12-4 2-7 5-9 8"/>',
    2:'<circle cx="50" cy="29" r="9"/><circle cx="27" cy="37" r="7"/><circle cx="73" cy="37" r="7"/><path d="M33 76c1-15 7-23 17-23s16 8 17 23M12 75c1-12 6-19 15-19 5 0 9 2 12 7M88 75c-1-12-6-19-15-19-5 0-9 2-12 7"/>',
    3:'<circle cx="50" cy="28" r="8"/><circle cx="27" cy="37" r="7"/><circle cx="73" cy="37" r="7"/><path d="M33 75c1-14 7-22 17-22s16 8 17 22M12 74c1-11 6-18 15-18 5 0 9 2 12 7M88 74c-1-11-6-18-15-18-5 0-9 2-12 7"/><path class="art-fill" d="m50 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
    4:'<path d="m15 47 35-29 35 29M22 42v38h56V42M42 80V57h16v23M31 50h8v8h-8zM62 50h8v8h-8z"/><path class="art-fill" d="M15 47 50 18l10 8-35 29z"/>',
    5:'<rect x="16" y="22" width="68" height="50" rx="4"/><path d="M24 30h52M28 42h30M28 52h42M47 72v9M37 81h28"/><path class="art-fill" d="M28 59h24v4H28z"/>',
    6:'<circle cx="50" cy="50" r="32"/><path d="M50 29v22l15 9M38 12h24M50 12v6M77 25l6-6M22 25l-6-6"/><path class="art-fill" d="M46 47h8v8h-8z"/>',
    7:'<circle cx="50" cy="29" r="10"/><path d="M31 80V65c0-13 7-21 19-21s19 8 19 21v15M39 57h22M43 70h14"/><circle cx="77" cy="29" r="9"/><path d="M73 45c9 1 14 8 15 17"/><path class="art-fill" d="M47 52h6v6h-6z"/>',
    8:'<path d="M50 31c-10-8-22-10-34-7v47c12-3 24-1 34 7 10-8 22-10 34-7V24c-12-3-24-1-34 7zM50 31v47M25 36c7 0 13 1 18 4M75 36c-7 0-13 1-18 4M25 47c7 0 13 1 18 4M75 47c-7 0-13 1-18 4"/>',
    9:'<rect x="20" y="22" width="60" height="58" rx="5"/><path d="M20 39h60M34 15v14M66 15v14M31 51h8v8h-8zM46 54h22M31 66h8v8h-8zM46 69h22"/><path class="art-fill" d="M32 53h6v5h-6z"/>',
    10:'<path d="M75 36a28 28 0 0 0-48-8M25 64a28 28 0 0 0 48 8M24 21v11h12M76 79V68H64M50 30v20l14 8"/><circle cx="50" cy="50" r="4" class="art-fill"/>',
    11:'<rect x="16" y="25" width="52" height="38" rx="3"/><path d="M11 70h62l-5-7H16zM76 39h12v37H70V47zM78 48h8M78 55h8M78 62h8"/><path class="art-fill" d="M24 33h36v3H24z"/>',
    12:'<rect x="20" y="19" width="60" height="62" rx="5"/><path d="M36 16v9M64 16v9M31 39l4 4 7-8M48 40h20M31 56l4 4 7-8M48 57h20M31 72l4 4 7-8M48 73h20"/><path class="art-fill" d="M34 39h4v4h-4z"/>',
    13:'<rect x="25" y="18" width="50" height="64" rx="5"/><path d="M40 18v-5h20v5M34 39l5 5 8-10M53 40h14M34 56l5 5 8-10M53 57h14M34 73l5 5 8-10M53 74h14"/><path class="art-fill" d="M56 22h9v3h-9z"/>',
    14:'<circle cx="50" cy="30" r="11"/><path d="M28 79c2-19 9-29 22-29s20 10 22 29M37 58l13 9 13-9M43 79l7-12 7 12"/><path class="art-fill" d="m50 55 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>',
    15:'<circle cx="50" cy="50" r="32"/><path d="M18 50h64M50 18c11 10 16 21 16 32S61 72 50 82M50 18C39 28 34 39 34 50s5 22 16 32M27 31h46M27 69h46"/><path class="art-fill" d="M68 25c-7 1-11 5-12 12 7 0 12-4 13-10"/>',
    16:'<path d="M50 17a25 25 0 0 0-15 45c4 3 6 7 6 12h18c0-5 2-9 6-12A25 25 0 0 0 50 17zM41 81h18M43 88h14M50 29v20M41 40h18"/><path class="art-fill" d="M47 49h6v10h-6z"/>'
  };
  if(!episodes.length){
    grid.innerHTML='<p class="worksheet-load-note" role="status">The worksheet list could not be loaded. Please refresh the page; your files have not been changed.</p>';
    return;
  }
  grid.innerHTML=episodes.map(ep=>{
    const number=String(ep.number).padStart(2,'0');
    const art=topicArt[ep.number]||topicArt[8];
    const title=esc(ep.title||`Field Study episode ${number}`);
    const pdf=typeof ep.pdf==='string'&&ep.pdf.trim()?encodeURI(ep.pdf):'';
    return `<article class="worksheet-card reveal is-visible">
      <i class="worksheet-color-strip" aria-hidden="true"><b></b><b></b><b></b></i>
      <svg class="worksheet-topic-art" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${art}</svg>
      <div class="worksheet-card-head">
        <div class="worksheet-card-top">
          <div class="worksheet-logos" aria-label="Academic institutions">
            <img src="assets/ucn-logo.jpg" alt="University of Camarines Norte logo">
            <img src="assets/cnsc-coed.png" alt="University of Camarines Norte College of Education logo">
          </div>
          <span class="worksheet-icon" aria-hidden="true">PDF</span>
        </div>
        <div class="worksheet-card-meta">
          <span class="worksheet-field-study">Field Study</span>
          <span class="worksheet-epn"><small>Episode</small><span class="worksheet-episode-number" aria-hidden="true">${number}</span></span>
        </div>
      </div>
      <div class="worksheet-card-body">
        <h2>${title}</h2>
        <div class="worksheet-actions">
          ${pdf?`<a class="button button-dark" href="${pdf}" target="_blank" rel="noopener">View worksheet <span>↗</span></a>`:'<span class="worksheet-missing-pdf">PDF not available</span>'}
        </div>
      </div>
    </article>`;
  }).join('');
})();
