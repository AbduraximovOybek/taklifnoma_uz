// Taklifnomani xavfsiz chizish (barcha matn esc() orqali) va countdown
window.TK=window.TK||{};
TK.esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
TK.okUrl=u=>{try{const x=new URL(u);return x.protocol==='https:'||x.protocol==='http:'}catch(e){return false}};
TK.MONTHS={uz:['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
TK.fmtDate=s=>{const d=new Date(s+'T00:00');if(isNaN(d))return '';const L=TK.store.get('lang','uz'),m=(TK.MONTHS[L]||TK.MONTHS.uz)[d.getMonth()];return L==='en'?`${m} ${d.getDate()}, ${d.getFullYear()}`:`${d.getDate()} ${m} ${d.getFullYear()}`};
TK.when=d=>new Date(`${d.date}T${d.start||'00:00'}`);
TK.tplCard=t=>`<article class="card tpl"><div class="pv" style="background:${t.bg};color:${t.text};font-family:'${t.font}'"><span style="color:${t.title}">&#10022;</span><b>${TK.esc(t.name)}</b><small>${TK.esc(t.cat)}</small></div>
<div class="b"><b>${TK.esc(t.name)}</b><div class="row"><span class="tag ${t.premium?'':'free'}">${t.premium?'Premium':'Bepul'}</span><span>${t.premium?t.price.toLocaleString('ru-RU')+" so'm":"0 so'm"}</span></div>
<div class="row"><a class="btn alt sm" href="create.html?tpl=${t.id}">Ko'rish</a><a class="btn sm" href="create.html?tpl=${t.id}">Tanlash</a><button class="btn alt sm" data-fav="${t.id}">${TK.store.favs().includes(t.id)?'♥':'♡'} Sevimli</button></div></div></article>`;
TK.render=d=>{const e=TK.esc,img=d.image&&/^data:image\/(png|jpe?g|webp);base64,/.test(d.image)?d.image:'';
 const names=d.groom&&d.bride?`${e(d.groom)} &amp; ${e(d.bride)}`:e(d.owner||d.title||'Tadbir');
 const map=d.map&&TK.okUrl(d.map)?`<a class="btn sm" target="_blank" rel="noopener" href="${e(d.map)}">Xaritada ko'rish</a>`:'';
 return `<div class="inv" style="background:${e(d.bg)};color:${e(d.text)};font-family:'${e(d.font)}',serif;font-size:${+d.size||16}px;border-radius:${+d.radius||0}px">
 ${img?`<img class="hero-img" src="${img}" alt="Taklifnoma rasmi">`:''}
 <p style="color:${e(d.titleColor)}">&#10022; ${e(d.type||'Taklifnoma')} &#10022;</p>
 <h1 style="color:${e(d.titleColor)}">${names}</h1>
 ${d.title&&(d.groom||d.owner)?`<p><b>${e(d.title)}</b></p>`:''}
 ${d.parents?`<p>Ota-onalar: ${e(d.parents)}</p>`:''}
 <p style="margin:12px 0">${e(d.msg||"Sizni quvonchli kunimizda ko'rishdan baxtiyormiz!").replace(/\n/g,'<br>')}</p>
 <p><b>${d.date?TK.fmtDate(d.date):'Sana tanlanmagan'}</b><br>${e(d.start||'')}${d.end?' – '+e(d.end):''}</p>
 <p>${e(d.venue||'')}${d.city?', '+e(d.city):''}<br>${e(d.address||'')}</p>
 ${d.countdown&&d.date?`<div class="cd" data-t="${TK.when(d).toISOString()}"></div>`:''}${map}
 ${d.rsvp?`<form class="rsvp-form"><h3 style="margin-top:14px">Javobingiz</h3>
 <input name="name" placeholder="Ismingiz" required maxlength="60"><input name="phone" placeholder="Telefon (+998...)" maxlength="20">
 <select name="status"><option value="Kelaman">Kelaman</option><option value="Qatnasha olmayman">Qatnasha olmayman</option></select>
 <input name="guests" type="number" min="1" max="20" value="1"><textarea name="note" placeholder="Izoh" maxlength="200"></textarea>
 <button class="btn sm" type="submit">Yuborish</button></form>`:''}</div>`};
TK.tick=()=>{document.querySelectorAll('.cd').forEach(el=>{let s=Math.floor((new Date(el.dataset.t)-Date.now())/1000);
 if(isNaN(s))return;if(s<=0){el.textContent='Tadbir boshlandi!';return}
 el.innerHTML=[['kun',86400],['soat',3600],['daqiqa',60],['soniya',1]].map(([n,m])=>{const v=Math.floor(s/m);s%=m;return `<div><b>${v}</b>${n}</div>`}).join('')})};
setInterval(()=>TK.tick(),1000);
TK.b64=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
TK.unb64=s=>JSON.parse(decodeURIComponent(escape(atob(s))));
// Ulashish havolasi: ma'lumotlar havolaning o'zida (rasmsiz) — boshqa qurilmada ham ochiladi
TK.shareUrl=d=>location.href.split('#')[0].replace(/[^/]*$/,'').split('?')[0]+'invitation.html#d='+TK.b64({...d,image:''});
