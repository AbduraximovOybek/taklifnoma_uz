(function(){
const th=TK.store.get('theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.dataset.theme=th;
TK.toast=(m,err)=>{let b=document.getElementById('toasts');if(!b){b=document.createElement('div');b.id='toasts';document.body.append(b)}
 const t=document.createElement('div');t.className='toast'+(err?' e':'');t.textContent=m;b.append(t);setTimeout(()=>t.remove(),3500)};
const u=TK.store.user();
const nav=document.getElementById('nav');
if(nav)nav.innerHTML=`<div class="nav"><div class="wrap"><a class="logo" href="index.html">TAKLIFNOMA UZ</a>
<nav class="links" id="lk"><a href="index.html">Bosh sahifa</a><a href="templates.html">Shablonlar</a><a href="how.html">Qanday ishlaydi?</a><a href="faq.html">Savollar</a>
<a href="dashboard.html">Kabinet</a>${u?`<a href="#" id="out">Chiqish</a>`:'<a href="login.html">Kirish</a>'}<button class="btn alt sm" id="thm" aria-label="Mavzu">◐</button><a class="btn sm" href="create.html">Taklifnoma yaratish</a></nav>
<button class="btn alt sm burger" id="bg" aria-label="Menyu">☰</button></div></div>`;
const foot=document.getElementById('foot');if(foot)foot.innerHTML=`<footer><div class="wrap">© 2026 TAKLIFNOMA UZ. Barcha huquqlar himoyalangan.</div></footer>`;
document.addEventListener('click',e=>{const t=e.target;
 if(t.id==='bg')document.getElementById('lk').classList.toggle('open');
 if(t.id==='thm'){const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;TK.store.set('theme',n)}
 if(t.id==='out'){e.preventDefault();localStorage.removeItem('tk_user');location.href='index.html'}
 if(t.dataset&&t.dataset.fav){const on=TK.store.toggleFav(+t.dataset.fav);t.textContent=(on?'♥':'♡')+' Sevimli';TK.toast(on?"Sevimlilarga qo'shildi":"Sevimlilardan olindi")}});
})();
