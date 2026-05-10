// Pentspeck — script.js
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({duration:700,once:true});
  const productGrid = document.getElementById('product-grid');
  const searchInput = document.getElementById('search');
  const filters = document.getElementById('filters');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const backTop = document.getElementById('back-to-top');
  const progress = document.getElementById('progress');

  // Sample products
  const products = [
    {
      id: 'fx-991cw', name: 'fx-991CW', category: 'scientific', price: 'Rs.7899/-',
      img: 'Casio Fx-991CW..webp',
      short: 'Powerful scientific calculator with 540+ functions.',
      description: 'The fx-991CW is a cutting-edge scientific calculator featuring 540+ functions. Perfect for advanced mathematics, engineering, and scientific calculations. Supports general calculations, complex numbers, equations, statistics, calculus, and advanced matrix operations (up to 4x4). Ideal for students, engineers, and professionals.',
      features: ['540+ Functions','General calculation mode','Complex number calculations','Equation / Function mode','Statistics & Calculus','Table, Vector, Ratio modes','4x4 Matrix operations','High-resolution display','Durable build quality'],
      specs: {model:'fx-991CW',warranty:'1 Year Replacement',payment:'COD & Online',display:'High-resolution LCD',battery:'Solar + AAA'}
    },
    {
      id: 'fx-991cw-pink', name: 'fx-991CW (Pink)', category: 'scientific', price: 'Rs.9399/-',
      img: 'Casio fx-991cw - Pink.avif',
      short: 'Premium scientific calculator in elegant pink finish.',
      description: 'Exclusive pink edition of the fx-991CW with 540+ functions. A stylish and powerful scientific calculator combining functionality with modern design. Perfect for students and professionals who want both performance and aesthetics. All features of the standard fx-991CW with premium pink exterior.',
      features: ['540+ Functions','General calculation mode','Complex number calculations','Equation / Function mode','Statistics & Calculus','Table, Vector, Ratio modes','4x4 Matrix operations','Elegant Pink Finish','Premium quality build'],
      specs: {model:'fx-991CW Pink',warranty:'1 Year Replacement',payment:'COD & Online',color:'Premium Pink',battery:'Solar + AAA'}
    },
    {
      id: 'fx-991es', name: 'fx-991ES Plus (2nd edition)', category: 'scientific', price: 'Rs.6899/-',
      img: 'Casio Fx-991ES Plus.jpg',
      short: 'Reliable scientific calculator with advanced features.',
      description: 'The fx-991ES Plus (2nd edition) is a trusted choice for students and professionals. Features 417 built-in functions with support for general calculations, complex numbers, equations, statistics, table mode, and matrix calculations. Natural display shows expressions exactly as written in textbooks. Perfect for mathematics, physics, and engineering.',
      features: ['417 Built-in functions','Natural textbook display','General calculation mode','Complex number calculations','Equation / Function mode','Statistics, Table & Matrix modes','Numeric calculus','Dual power (Solar + Battery)','Compact and portable'],
      specs: {model:'fx-991ES Plus',warranty:'1 Year Replacement',payment:'COD & Online',functions:'417',battery:'Solar + AAA'}
    },
    {
      id: 'fx-991es-pink', name: 'fx-991ES Plus (Pink)', category: 'scientific', price: 'Rs.8399/-',
      img: 'Casio Fx-991ES Plus - Pink.jpg',
      short: 'Scientific calculator with premium pink finish.',
      description: 'The fx-991ES Plus (2nd edition) in beautiful pink finish. Combines style with substance — featuring 417 functions, natural display, and comprehensive calculation modes. Great for students who want a reliable calculator that looks good. Perfect for mathematics, statistics, and scientific calculations with modern aesthetics.',
      features: ['417 Built-in functions','Natural textbook display','General calculation mode','Complex number calculations','Equation / Function mode','Statistics, Table & Matrix modes','Numeric calculus','Stunning Pink Finish','Portable and lightweight'],
      specs: {model:'fx-991ES Plus Pink',warranty:'1 Year Replacement',payment:'COD & Online',color:'Premium Pink',functions:'417'}
    }
  ];

  // Render products
  function render(list){
    productGrid.innerHTML = '';
    if(!list.length) productGrid.innerHTML = '<p class="muted">No products found.</p>';
    list.forEach(p => {
      const card = document.createElement('div'); card.className='card';
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <h3>${p.name}</h3>
        <p>${p.short}</p>
        <div class="meta">
          <div class="price">${p.price || ''}</div>
          <button class="btn ghost view" data-id="${p.id}">View Details</button>
        </div>`;
      productGrid.appendChild(card);
    });
  }

  render(products);

  // Filter and search
  function applyFilters(){
    const q = (searchInput.value||'').trim().toLowerCase();
    const active = filters.querySelector('button.active')?.dataset.filter || 'all';
    const out = products.filter(p => {
      const matchFilter = active==='all' || p.category===active;
      const matchSearch = !q || (p.name+p.short+p.description).toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
    render(out);
  }

  searchInput.addEventListener('input', applyFilters);
  filters.addEventListener('click', e=>{
    if(e.target.tagName!=='BUTTON') return;
    filters.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
    e.target.classList.add('active');
    applyFilters();
  });

  // Delegate view details
  productGrid.addEventListener('click', e=>{
    const btn = e.target.closest('.view'); if(!btn) return;
    const id = btn.dataset.id; const p = products.find(x=>x.id===id); if(p) openModal(p);
  });

  // Modal open/close
  function openModal(p){
    modal.setAttribute('aria-hidden','false');
    modalBody.innerHTML = `
      <div class="modal-media"><img src="${p.img}" alt="${p.name}" style="width:100%;border-radius:8px;margin-bottom:12px"/></div>
      <h2>${p.name} <span style="font-size:0.9rem;color:var(--muted);margin-left:8px">${p.price || ''}</span></h2>
      <p class="muted">${p.description}</p>
      <h4>Features</h4>
      <ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
      <h4>Specifications</h4>
      <pre>${Object.entries(p.specs).map(([k,v])=>k+': '+v).join('\n')}</pre>
      <h4>Warranty</h4>
      <p>Includes <strong>1-Year Calculator-to-Calculator Replacement Warranty</strong>. If any issue arises, we’ll replace it within 1 year.</p>
      <h4>Payment Methods</h4>
      <p>Cash On Delivery (COD), Online Payments</p>
      <div style="margin-top:18px;display:flex;gap:12px">
        <a class="btn primary order-now" href="https://forms.gle/TyP7BwGcFxpLq1EN6" target="_blank">Order Now</a>
        <button class="btn ghost" id="modal-close-2">Close</button>
      </div>
    `;
    // animate modal content
    gsap.from('.modal-panel', {y:40,opacity:0,duration:.45,ease:'power2.out'});
  }
  function closeModal(){ modal.setAttribute('aria-hidden','true'); modalBody.innerHTML=''; }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e=>{ if(e.target.classList.contains('modal-backdrop')) closeModal(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

  // Dark mode always on (removed toggle)

  // Hamburger
  hamburger.addEventListener('click', ()=>{
    navLinks.style.display = navLinks.style.display === 'flex' ? '' : 'flex';
  });

  // Smooth scroll with small offset for sticky nav
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href'); if(href==='#') return;
      const el = document.querySelector(href);
      if(el){ e.preventDefault(); window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 72, behavior:'smooth'});
      }
    });
  });

  // Back to top & scroll progress
  window.addEventListener('scroll', ()=>{
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    progress.style.width = Math.min(100, Math.max(0, pct*100)) + '%';
    backTop.style.display = window.scrollY>400? 'flex' : 'none';
  });
  backTop.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
});
