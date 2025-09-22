
(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const el = (tag, cls, html) => { const e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; };
  const today = new Date();

  function fmtDate(s){ try{ const d=new Date(s); return d.toLocaleDateString('ca-ES'); }catch(e){ return s; } }

  fetch('/data/site.json').then(r=>r.json()).then(site=>{
    const hero=document.getElementById('hero-img'); if(hero && site.hero) hero.src=site.hero;
    const email=document.getElementById('email-link'); if(email && site.email){ email.href='mailto:'+site.email; email.textContent=site.email; }
  }).catch(()=>{});

  // Banners
  fetch('/data/banners.json').then(r=>r.json()).then(list=>{
    const c = $('#banners'); if(!c) return;
    const active = list.filter(b=>!b.active===false?true:b.active).filter(b=>{
      if(!b.start && !b.end) return true;
      const s = b.start? new Date(b.start): null;
      const e = b.end? new Date(b.end): null;
      return (!s || today>=s) && (!e || today<=e);
    });
    active.forEach(b=>{
      const wrap = el('div','banner');
      const img = el('img'); img.src=b.image; img.alt=b.title||'Banner';
      const a = el('a'); a.href=b.link||'#'; a.target='_blank';
      wrap.appendChild(img); wrap.appendChild(a);
      c.appendChild(wrap);
    });
  }).catch(()=>{});

  // Notícies
  fetch('/data/noticies.json').then(r=>r.json()).then(list=>{
    const c = $('#noticies'); if(!c) return;
    if(!Array.isArray(list)) return;
    c.innerHTML = '<h2>Notícies</h2>';
    const grid = el('div','grid grid-3'); c.appendChild(grid);
    list.sort((a,b)=>new Date(b.date)-new Date(a.date)).forEach(n=>{
      const card = el('article','card noticia');
      const img = el('img'); img.src=n.image||''; img.alt=n.title||'';
      const body = el('div','body');
      body.appendChild(el('h3','',n.title||''));
      if(n.excerpt) body.appendChild(el('p','',n.excerpt));
      body.appendChild(el('div','meta', fmtDate(n.date)));
      card.appendChild(img); card.appendChild(body); grid.appendChild(card);
    });
  }).catch(()=>{});

  // Comerços
  fetch('/data/comercos.json').then(r=>r.json()).then(list=>{
    const c = $('#comercos'); if(!c) return;
    c.innerHTML = '<h2>Comerç local</h2>';
    const grid = el('div','grid grid-3'); c.appendChild(grid);
    (list||[]).filter(x=>x.active!==false).forEach(s=>{
      const card = el('article','card');
      const img = el('img'); img.src=s.image||''; img.alt=s.name||'';
      const body = el('div','body');
      body.appendChild(el('h3','',s.name||''));
      if(s.desc) body.appendChild(el('p','',s.desc));
      if(s.link){ const a = el('a','btn','Visitar'); a.href=s.link; a.target='_blank'; body.appendChild(a); }
      card.appendChild(img); card.appendChild(body); grid.appendChild(card);
    });
  }).catch(()=>{});

  // Història amb slider simple
  fetch('/data/historia.json').then(r=>r.json()).then(data=>{
    const c = $('#historia'); if(!c) return;
    c.innerHTML = '<h2>Història</h2>';
    (data.albums||[]).forEach(album=>{
      const wrap = el('section','album');
      wrap.appendChild(el('h3','', album.title||'Àlbum'));
      if(album.description) wrap.appendChild(el('p','', album.description));
      const slider = el('div','slider');
      const viewport = el('div','viewport');
      (album.images||[]).forEach((im,i)=>{
        const img = el('img', i===0?'active':'');
        img.src = im.src; img.alt = im.caption||album.title||'Foto';
        viewport.appendChild(img);
      });
      const controls = el('div','controls');
      const prev = el('button','btn','Anterior');
      const next = el('button','btn','Següent');
      let idx = 0;
      function sync(){
        const imgs = viewport.querySelectorAll('img');
        imgs.forEach((img,i)=> img.classList.toggle('active', i===idx));
      }
      prev.onclick = ()=>{ const n = viewport.querySelectorAll('img').length; idx = (idx - 1 + n) % n; sync(); };
      next.onclick = ()=>{ const n = viewport.querySelectorAll('img').length; idx = (idx + 1) % n; sync(); };
      controls.appendChild(prev); controls.appendChild(next);
      slider.appendChild(viewport); slider.appendChild(controls);
      wrap.appendChild(slider);
      c.appendChild(wrap);
    });
  }).catch(()=>{});

})();
