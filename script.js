const portfolioData = [
  {id:1, title:'Viral Instagram Reels', cat:'short', icon:'📱', desc:'2.5M Views', tags:['Instagram','Trending']},
  {id:2, title:'TikTok Series', cat:'short', icon:'🎵', desc:'1.8M Views', tags:['TikTok','Series']},
  {id:3, title:'YouTube Shorts', cat:'short', icon:'▶️', desc:'3.2M Views', tags:['YouTube','Shorts']},
  {id:4, title:'Documentary Film', cat:'long', icon:'🎬', desc:'890K Views', tags:['Documentary','Cinematic']},
  {id:5, title:'Podcast Episodes', cat:'long', icon:'🎙️', desc:'654K Views', tags:['Podcast','Interview']},
  {id:6, title:'Event Coverage', cat:'long', icon:'🎉', desc:'567K Views', tags:['Events','Live']},
  {id:7, title:'Gaming Montage', cat:'gaming', icon:'🎮', desc:'5.4M Views', tags:['Gaming','Montage']},
  {id:8, title:'Live Streams', cat:'gaming', icon:'⚡', desc:'3.1M Views', tags:['Streaming','Gameplay']},
  {id:9, title:'Game Trailers', cat:'gaming', icon:'🔥', desc:'1.2M Views', tags:['Trailer','Hype']},
  {id:10, title:'Football Highlights', cat:'sports', icon:'⚽', desc:'2.7M Views', tags:['Football','Sports']},
  {id:11, title:'Match Analysis', cat:'sports', icon:'📊', desc:'1.4M Views', tags:['Analysis','Strategy']},
  {id:12, title:'Player Profiles', cat:'sports', icon:'⭐', desc:'896K Views', tags:['Profile']},
  {id:13, title:'Product Showcase', cat:'ecom', icon:'🛒', desc:'4.2M Views', tags:['Products','Ads']},
  {id:14, title:'Brand Ads', cat:'ecom', icon:'💼', desc:'3.8M Views', tags:['Advertising','Brand']},
  {id:15, title:'Unboxing Videos', cat:'ecom', icon:'📦', desc:'2.1M Views', tags:['Review','Product']},
  {id:16, title:'Cinematic Color Grade', cat:'color', icon:'🎨', desc:'1.6M Views', tags:['Color','Cinematic']},
  {id:17, title:'Anime Opening', cat:'anime', icon:'⚔️', desc:'4.9M Views', tags:['Anime','Opening']},
  {id:18, title:'Anime Promo', cat:'anime', icon:'✨', desc:'3.5M Views', tags:['Anime','Promo']}
];

function renderPortfolio(filter='all'){
  const grid = document.getElementById('portfolioGrid');
  const filtered = filter === 'all' ? portfolioData : portfolioData.filter(i => i.cat === filter);

  grid.innerHTML = '';

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'portfolio-card';
    card.innerHTML = `
      <div class="card-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <div class="card-tags">
        ${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    `;
    grid.appendChild(card);
  });
}

function setupFilters(){
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.filter-btn.active').classList.remove('active');
      btn.classList.add('active');
      renderPortfolio(btn.dataset.filter);
    });
  });
}

function handleForm(){
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-primary');
    btn.textContent = '✓ Message Sent!';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      form.reset();
    }, 2000);
  });
}

function addSmoothScroll(){
  document.querySelectorAll('a[href^="#"]').forEach(anchor =>{
    anchor.addEventListener('click', e =>{
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if(target) target.scrollIntoView({ behavior:'smooth' });
    });
  });
}

function addScrollAnimations(){
  const observer = new IntersectionObserver(entries =>{
    entries.forEach(entry =>{
      if(entry.isIntersecting){
        entry.target.style.animation = 'slideUp 0.7s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.1});

  document.querySelectorAll('.section-header, .portfolio-card, .stat-card')
    .forEach(el =>{
      el.style.opacity = '0';
      observer.observe(el);
    });
}



document.addEventListener('DOMContentLoaded', () =>{
  renderPortfolio();
  setupFilters();
  handleForm();
  addSmoothScroll();
  addScrollAnimations();
});
