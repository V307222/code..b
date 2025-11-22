(() => {
  const canvas = document.getElementById('matrix');
  const ctx = canvas.getContext('2d');

  let width, height, columns, fontSize = 16, drops;

  // Use a custom phrase so the streams spell out the message.
  // You can change this phrase to anything; include spaces for gaps and a heart for flair.
  const phrase = 'VICKY \u2665 CYNTHIA   ';
  const chars = phrase.split('');

  function resize(){
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    columns = Math.floor(width / fontSize) + 1;
    drops = new Array(columns).fill(0).map(()=> Math.floor(Math.random()*height));
    // per-column index into the phrase so each column cycles through the phrase characters
    indices = new Array(columns).fill(0).map(()=> Math.floor(Math.random()*chars.length));
  }

  window.addEventListener('resize', resize);
  resize();

  // draw loop: draws characters moving upwards
  function draw(){
    // semi-transparent black to create trail
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    ctx.fillRect(0,0,width,height);

    ctx.font = fontSize + 'px monospace';

    for(let i=0;i<columns;i++){
      // pick the next character in this column's phrase cycle
      const text = chars[indices[i]];
      indices[i] = (indices[i] + 1) % chars.length;
      // alternate slight color variance for depth
      ctx.fillStyle = i % 2 === 0 ? '#7CFC00' : '#00ff44';
      // draw at column x, y from drops[]
      ctx.fillText(text, i*fontSize, drops[i]);

      // move up
      drops[i] -= fontSize;

      // reset when goes off top
      if(drops[i] < -fontSize) {
        drops[i] = height + Math.random()*1000;
      }
    }
  }

  // frame interval
  let t = setInterval(draw, 50);

  // expose a small API in case page wants to tweak (optional)
  window._matrix = {resize, stop: ()=> clearInterval(t), start: ()=> t = setInterval(draw,50)};
})();