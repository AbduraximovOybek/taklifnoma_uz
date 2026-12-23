// DEMO rejim: Firebase ulanmagan. Ma'lumotlar faqat shu brauzerda saqlanadi — bu xavfsiz haqiqiy autentifikatsiya EMAS.
(function(){const f=document.getElementById('af');if(!f)return;const reg=f.dataset.mode==='reg';
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
f.addEventListener('submit',async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));const err=[];
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email||''))err.push("Email formati noto'g'ri");
 if((v.password||'').length<6)err.push("Parol kamida 6 belgi bo'lsin");
 if(reg){if(!(v.name||'').trim()||!(v.surname||'').trim())err.push('Ism va familiyani kiriting');if(!/^\+?[0-9\s-]{9,15}$/.test(v.phone||''))err.push("Telefon formati noto'g'ri");
  if(v.password!==v.password2)err.push('Parollar mos emas');if(!v.terms)err.push('Shartlarga rozilik kerak')}
 if(err.length)return TK.toast(err[0],1);
 if(!crypto.subtle)return TK.toast('Brauzer xavfsiz kontekstni talab qiladi (https yoki localhost)',1);
 const users=TK.store.get('users',[]);const h=await hash(v.password);
 if(reg){if(users.some(u=>u.email===v.email))return TK.toast("Bu email ro'yxatdan o'tgan",1);
  users.push({email:v.email,name:v.name,surname:v.surname,phone:v.phone,h});TK.store.set('users',users);TK.store.set('user',{email:v.email,name:v.name});TK.toast("Ro'yxatdan o'tdingiz (demo)")}
 else{const u=users.find(x=>x.email===v.email&&x.h===h);if(!u)return TK.toast("Email yoki parol noto'g'ri",1);TK.store.set('user',{email:u.email,name:u.name});TK.toast('Xush kelibsiz!')}
 setTimeout(()=>location.href='dashboard.html',600)});
const sp=document.getElementById('sp');if(sp)sp.onchange=()=>f.querySelectorAll('input[name^=password]').forEach(i=>i.type=sp.checked?'text':'password')})();
