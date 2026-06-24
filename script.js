// Avatar: try loading a photo if one is ever dropped in at ./avatar.jpg; otherwise keep monogram.
  (function(){
    const img = document.getElementById('avatarImg');
    const fallback = document.getElementById('avatarFallback');
    img.addEventListener('load', () => { img.style.display='block'; fallback.style.display='none'; });
    img.addEventListener('error', () => { img.style.display='none'; });
  })();

  // Scroll reveal
  (function(){
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(t => t.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(t => io.observe(t));
  })();

  const lines = [
    { k: 'name', v: 'Vikash Gupta' },
    { k: 'role', v: 'Backend Software Developer' },
    { k: 'stack', v: 'Java · Spring Boot · Kafka · Redis · MongoDB' },
    { k: 'status', v: 'available_for_hire = true' },
  ];

  const body = document.getElementById('termBody');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render(){
    body.innerHTML = lines.map(l =>
      `<div class="term-line"><span class="ok">$</span> <span class="key">${l.k}</span><span class="val">: "${l.v}"</span></div>`
    ).join('') + '<div class="term-line"><span class="ok">$</span> <span class="cursor"></span></div>';
  }

  if (reduceMotion) {
    render();
  } else {
    let i = 0;
    function typeNext(){
      if (i >= lines.length){ return; }
      const l = lines[i];
      let shown = '';
      const full = `<span class="ok">$</span> <span class="key">${l.k}</span><span class="val">: "${l.v}"</span>`;
      // simple line-by-line reveal (typing per-char on a plain string, then swap in markup)
      const plain = `$ ${l.k}: "${l.v}"`;
      let charIndex = 0;
      const tempDiv = document.createElement('div');
      tempDiv.className = 'term-line';
      body.appendChild(tempDiv);
      const interval = setInterval(() => {
        charIndex++;
        tempDiv.textContent = plain.slice(0, charIndex);
        if (charIndex >= plain.length){
          clearInterval(interval);
          tempDiv.innerHTML = full;
          i++;
          setTimeout(typeNext, 180);
        }
      }, 18);
    }
    typeNext();
    setTimeout(() => {
      const cur = document.createElement('div');
      cur.className = 'term-line';
      cur.innerHTML = '<span class="ok">$</span> <span class="cursor"></span>';
      body.appendChild(cur);
    }, lines.length * 700 + 400);
  }