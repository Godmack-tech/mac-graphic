// Data for demo products (fictifs)
const products = [
  {id:1,cat:'printers',title:'Imprimante Laser Pro X1',price:150000,img:'https://images.unsplash.com/photo-1581091870622-3c2a3d8f4e1a?auto=format&fit=crop&w=800&q=60'},
  {id:2,cat:'printers',title:'Imprimante Jet A200',price:85000,img:'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=60'},
  {id:3,cat:'inks',title:'Cartouche Noir 450 ml',price:12000,img:'https://images.unsplash.com/photo-1585386959984-a415522b2a2b?auto=format&fit=crop&w=800&q=60'},
  {id:4,cat:'inks',title:'Pack Encres Couleurs',price:42000,img:'https://images.unsplash.com/photo-1597764695422-4d0f9ff3f23c?auto=format&fit=crop&w=800&q=60'},
  {id:5,cat:'paper',title:'Papier Photo 200g A4 (50pcs)',price:25000,img:'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=800&q=60'},
  {id:6,cat:'acc',title:'Rouleau de Nettoyage',price:7000,img:'https://images.unsplash.com/photo-1565613378428-1a6e9a7b1b1b?auto=format&fit=crop&w=800&q=60'}
];

// Utilities
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));

// Render products
function renderProducts(filter='all'){
  const grid = $('#productGrid');
  grid.innerHTML = '';
  const filtered = products.filter(p => filter === 'all' ? true : p.cat === filter);
  const tpl = $('#product-template').content;
  filtered.forEach(p => {
    const node = tpl.cloneNode(true);
    node.querySelector('.card-media').style.backgroundImage = url(${p.img});
    node.querySelector('.card-title').textContent = p.title;
    node.querySelector('.card-price').textContent = p.price.toLocaleString('fr-FR') + ' FCFA';
    node.querySelector('.addcart').addEventListener('click', () => addToCart(p));
    node.querySelector('.quickview').addEventListener('click', () => quickView(p));
    grid.appendChild(node);
  });
}

// Add to cart (demo toast)
function addToCart(p){
  const toast = $('#toast');
  toast.textContent = ${p.title} ajouté au panier — ${p.price.toLocaleString('fr-FR')} FCFA;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  setTimeout(()=>{ toast.style.opacity='0'; toast.style.transform='translateY(8px)'; }, 2200);
}

// Quick view (simple alert demo)
function quickView(p){
  alert(p.title + "\nPrix : " + p.price.toLocaleString('fr-FR') + ' FCFA');
}

// Filters
$$('.filter').forEach(btn => {
  btn.addEventListener('click', ()=>{
    $$('.filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.cat);
  });
});

// Contact form behaviour (no backend)
$('#contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = $('#name').value.trim(), email = $('#email').value.trim(), message = $('#message').value.trim();
  const msg = $('#formMsg');
  if(!name || !email || !message){ msg.textContent = 'Veuillez remplir tous les champs.'; return; }
  msg.textContent = 'Merci ! Votre message a été reçu (prototype).';
  $('#contactForm').reset();
});

// Sticky header on scroll
const header = document.querySelector('.site-header');
window.addEventListener('scroll', ()=>{
  if(window.scrollY > 40) header.classList.add('scrolled'); else header.classList.remove('scrolled');
});

// Mobile menu (simple)
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('menu-open');
  document.querySelector('.nav').classList.toggle('open');
});

// Smooth anchor scroll
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

// Init
renderProducts('all');

// Accessibility small improvement
document.addEventListener('keyup', (e)=>{ if(e.key==='Escape') document.body.classList.remove('menu-open'); });
