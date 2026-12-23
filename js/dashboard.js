(function(){const L=document.getElementById('list');if(!L)return;let flt='all';
const st=i=>{const t=i.date?TK.when(i):null;return t&&t<Date.now()?'ended':'active'};
function draw(){const a=TK.store.invs(),r=TK.store.rsvps();
 s1.textContent=a.length;s2.textContent=a.filter(i=>st(i)==='active').length;s3.textContent=a.reduce((s,i)=>s+(i.views||0),0);s4.textContent=r.length;
 const l=a.filter(i=>flt==='all'||st(i)===flt);
 L.innerHTML=l.length?l.map(i=>`<div class="card"><b>${TK.esc(i.title||i.groom||'Nomsiz')}</b><p style="color:var(--mut);font-size:13px">Tadbir: ${i.date?TK.fmtDate(i.date):'—'}<br>Yaratilgan: ${new Date(i.created).toLocaleDateString('ru-RU')}<br>Ko'rishlar: ${i.views||0}</p>
 <div class="row"><a class="btn sm" href="invitation.html?id=${i.id}">Ko'rish</a><a class="btn alt sm" href="create.html?edit=${i.id}">Tahrirlash</a><button class="btn alt sm" data-a="dup" data-i="${i.id}">Nusxa</button><button class="btn alt sm" data-a="share" data-i="${i.id}">Ulashish</button><button class="btn red sm" data-a="del" data-i="${i.id}">O'chirish</button></div></div>`).join('')
 :`<div class="empty" style="grid-column:1/-1"><h3>Hali taklifnoma yo'q</h3><p>Birinchi taklifnomangizni 5 daqiqada yarating.</p><br><a class="btn" href="templates.html">Shablon tanlash</a></div>`;
 rs.innerHTML=r.length?`<div class="tw"><table><tr><th>Ism</th><th>Telefon</th><th>Javob</th><th>Soni</th><th>Izoh</th></tr>${r.map(x=>`<tr><td>${TK.esc(x.name)}</td><td>${TK.esc(x.phone)}</td><td>${TK.esc(x.status)}</td><td>${TK.esc(x.guests)}</td><td>${TK.esc(x.note)}</td></tr>`).join('')}</table></div>`:'<div class="empty">RSVP javoblari hozircha yo\'q.</div>';
 const fv=TK.store.favs();fvl.innerHTML=fv.length?TK.TEMPLATES.filter(t=>fv.includes(t.id)).map(TK.tplCard).join(''):'<div class="empty" style="grid-column:1/-1">Sevimli shablonlar yo\'q.</div>'}
document.addEventListener('click',async e=>{const b=e.target;if(b.dataset.f){flt=b.dataset.f;draw()}
 const id=b.dataset.i;if(!id)return;const i=TK.store.inv(id);
 if(b.dataset.a==='del'&&confirm("Bu taklifnomani o'chirishni tasdiqlaysizmi?")){TK.store.delInv(id);TK.toast("O'chirildi");draw()}
 if(b.dataset.a==='dup'){TK.store.saveInv({...i,id:TK.store.id(),title:(i.title||'')+' (nusxa)',created:new Date().toISOString(),views:0});TK.toast('Nusxa olindi');draw()}
 if(b.dataset.a==='share'){const u=TK.shareUrl(i);try{await navigator.clipboard.writeText(u);TK.toast('Havola nusxalandi')}catch(x){prompt('Havola:',u)}}});
draw()})();
