const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,menuBtn=$('#menuBtn'),navMenu=$('#navMenu'),themeBtn=$('#themeBtn'),topBtn=$('#topBtn');
$('#year').textContent=new Date().getFullYear();

// Mobile menu
menuBtn.addEventListener('click',()=>menuBtn.setAttribute('aria-expanded',navMenu.classList.toggle('open')));
$$('nav a').forEach(a=>a.addEventListener('click',()=>{navMenu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));

// Dark mode (remembers choice, defaults to the device setting)
let saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
const setTheme=t=>{root.dataset.theme=t;themeBtn.innerHTML=t==='dark'?'&#9728;':'&#9790;';themeBtn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')};
setTheme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
themeBtn.addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('theme',t)}catch(e){}});

// Project filter
$$('.filter').forEach(b=>b.addEventListener('click',()=>{
    $$('.filter').forEach(f=>{f.classList.toggle('active',f===b);f.setAttribute('aria-pressed',f===b)});
    $$('.sample-card').forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.cat!==b.dataset.filter);
}));

// Highlight the nav link of the section in view
const links=$$('nav a');
$$('main section').forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'}).observe(s));

// Back to top
addEventListener('scroll',()=>topBtn.classList.toggle('show',scrollY>400));
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// Print resume (always in light mode)
let prev;
addEventListener('beforeprint',()=>{prev=root.dataset.theme;root.dataset.theme='light'});
addEventListener('afterprint',()=>setTheme(prev));
$('#printResume').addEventListener('click',()=>print());

// Contact form: validate, then open the visitor's email app with the message filled in
const form=$('#contactForm'),msg=$('#formMessage');
form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=$('#name').value.trim(),email=$('#email').value.trim(),text=$('#message').value.trim();
    msg.className='form-message';
    if(!name||!text){msg.textContent='Please enter your name and message.';msg.classList.add('error');return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.textContent='Please enter a valid email address.';msg.classList.add('error');$('#email').focus();return}
    location.href=`mailto:darwinnorberte123@gmail.com?subject=${encodeURIComponent('Portfolio message from '+name)}&body=${encodeURIComponent(text+'\n\nFrom: '+name+' ('+email+')')}`;
    msg.textContent=`Thanks, ${name}! Your email app should open with the message ready to send.`;
    form.reset();
});
