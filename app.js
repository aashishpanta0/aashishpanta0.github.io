// Theme toggle with persistence
(() => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const saved = localStorage.getItem('theme');
  const initial = saved || (prefersDark ? 'dark' : 'light');
  document.body.setAttribute('data-theme', initial);
  const toggleBtn = document.getElementById('themeToggle');
  const updateIcon = () => toggleBtn.innerHTML = document.body.getAttribute('data-theme')==='dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
  updateIcon();
  toggleBtn.addEventListener('click', () => {
    const next = document.body.getAttribute('data-theme')==='dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon();
  });
})();

// Reveal on scroll
(() => {
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); obs.unobserve(e.target);} });
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
})();

// Back to top visibility
(() => {
  const back = document.getElementById('backToTop');
  window.addEventListener('scroll',()=>{ back.style.display = window.scrollY>800 ? 'inline-flex' : 'none';});
  back.addEventListener('click',()=> window.scrollTo({top:0, behavior:'smooth'}));
})();

// PDF modal link
(() => {
  const el = document.getElementById('view-pdf-link');
  if(el) el.addEventListener('click', (e)=>{
    e.preventDefault();
    const modal = new bootstrap.Modal(document.getElementById('pdfModal'));
    modal.show();
  });
})();

// Tiny toast helper
function toast(msg){
  const el = document.getElementById('liveToast');
  el.querySelector('.toast-body').textContent = msg;
  bootstrap.Toast.getOrCreateInstance(el, {delay: 2400}).show();
}

// Fancy card hover parallax
(() => {
  document.querySelectorAll('.hover-card').forEach(card=>{
    card.addEventListener('mousemove', (e)=>{
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width/2)) / r.width;
      const dy = (e.clientY - (r.top + r.height/2)) / r.height;
      card.style.transform = `translateY(-6px) rotateX(${(-dy*4).toFixed(2)}deg) rotateY(${(dx*6).toFixed(2)}deg)`;
    });
    card.addEventListener('mouseleave', ()=> card.style.transform='');
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();

// Experience section expand/collapse
(() => {
  document.querySelectorAll('.experience-item').forEach(item => {
    const toggle = item.querySelector('.experience-toggle');
    const details = item.querySelector('.experience-details');
    
    item.addEventListener('click', (e) => {
      // Don't toggle if clicking on a link inside
      if (e.target.tagName === 'A') return;
      
      const isExpanded = details.style.display !== 'none';
      
      if (isExpanded) {
        details.style.display = 'none';
        toggle.style.transform = 'rotate(0deg)';
        item.classList.remove('expanded');
      } else {
        details.style.display = 'block';
        toggle.style.transform = 'rotate(180deg)';
        item.classList.add('expanded');
      }
    });
  });
})();
