(function(){
  if(sessionStorage.getItem('auth') !== '1'){
    location.href = 'index.html';
    return;
  }
  document.getElementById('logout').addEventListener('click', function(){
    sessionStorage.removeItem('auth');
    location.href = 'index.html';
  });

  // Word-by-word reveal
  async function revealWords(containerSelector){
    const paras = document.querySelectorAll(containerSelector + ' p:not(.sign)');
    for(const p of paras){
      const text = p.textContent.trim();
      if(!text) continue;
      // mark paragraph revealed (restores color) before adding word spans
      p.classList.add('revealed');
      p.textContent = '';
      const words = text.split(/\s+/);
      for(let i=0;i<words.length;i++){
        const span = document.createElement('span');
        span.className = 'word';
        // use non-breaking space so adjacent inline-block spans keep spacing
        span.textContent = words[i] + (i < words.length - 1 ? '\u00A0' : '');
        p.appendChild(span);
        // small timeout to allow transition
        setTimeout(()=> span.classList.add('visible'), 10);
        await new Promise(r => setTimeout(r, 180));
      }
      // pause between paragraphs
      await new Promise(r => setTimeout(r, 350));
    }

    // reveal signature (smaller/faster)
    const sign = document.querySelector(containerSelector + ' .sign');
    if(sign){
      sign.classList.add('revealed');
      const text = sign.textContent.trim();
      sign.textContent = '';
      const words = text.split(/\s+/);
      for(let i=0;i<words.length;i++){
        const span = document.createElement('span');
        span.className = 'word sign-word';
        span.textContent = words[i] + (i < words.length - 1 ? '\u00A0' : '');
        sign.appendChild(span);
        setTimeout(()=> span.classList.add('visible'), 10);
        await new Promise(r => setTimeout(r, 160));
      }
    }
  }

  revealWords('.message');
})();
