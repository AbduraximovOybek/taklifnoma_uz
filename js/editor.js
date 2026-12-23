(function(){const f=document.getElementById('ef');if(!f)return;
const T=['type','title','groom','bride','owner','parents','msg','date','start','end','venue','city','address','map','bg','text','titleColor','font','size','radius'];
const B=['countdown','rsvp'];const pv=document.getElementById('pv');const q=new URLSearchParams(location.search);
let cur={id:null,image:'',created:null};const $=n=>f.elements[n];
function read(){const d={...cur};T.forEach(n=>d[n]=$(n).value);B.forEach(n=>d[n]=$(n).checked);d.tpl=+$('tpl').value;return d}
function write(d){if(d.tpl)$('tpl').value=d.tpl;T.forEach(n=>{if(d[n]!=null)$(n).value=d[n]});B.forEach(n=>{if(d[n]!=null)$(n).checked=!!d[n]})}
function applyTpl(id){const t=TK.TEMPLATES.find(x=>x.id==id);if(t){$('bg').value=t.bg;$('text').value=t.text;$('titleColor').value=t.title;$('font').value=t.font;$('tpl').value=t.id}}
function draw(){const d=read();pv.innerHTML=TK.render(d);TK.tick();if(!q.get('edit'))TK.store.set('draft',d)}
function validate(d){const e={};
 if(!d.title.trim()&&!(d.groom&&d.bride)&&!d.owner.trim())e.title="Tadbir nomi yoki ism kiriting";
 if(!d.date)e.date="Sanani tanlang";if(d.map&&!TK.okUrl(d.map))e.map="To'g'ri havola kiriting (https://...)";
 document.querySelectorAll('.err').forEach(x=>x.textContent=e[x.dataset.f]||'');return !Object.keys(e).length}
const keep=sessionStorage.getItem('keep');sessionStorage.removeItem('keep');
const ed=q.get('edit')&&TK.store.inv(q.get('edit'));
if(ed){cur=ed;write(ed);$('tpl').value=ed.tpl||'1'}
else if(q.get('tpl')&&!(keep&&TK.store.get('draft'))){applyTpl(q.get('tpl'))}
else{const dr=TK.store.get('draft');if(dr){cur.image=dr.image||'';write(dr)}else applyTpl(1)}
$('tpl').addEventListener('change',()=>{applyTpl($('tpl').value);draw()});
f.addEventListener('input',draw);
$('img').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;
 if(!/^image\/(png|jpe?g|webp)$/.test(file.type))return TK.toast("Faqat PNG, JPG yoki WEBP",1);
 if(file.size>400*1024)return TK.toast("Rasm 400 KB dan kichik bo'lsin",1);
 const r=new FileReader();r.onload=()=>{cur.image=r.result;draw()};r.readAsDataURL(file)});
document.getElementById('rmimg').onclick=()=>{cur.image='';$('img').value='';draw()};
f.addEventListener('submit',e=>{e.preventDefault();const d=read();if(!validate(d))return TK.toast("Xatolarni tuzating",1);
 d.id=d.id||TK.store.id();d.tpl=+$('tpl').value;d.created=d.created||new Date().toISOString();d.views=d.views||0;
 if(TK.store.saveInv(d)){localStorage.removeItem('tk_draft');TK.toast('Saqlandi!');setTimeout(()=>location.href='invitation.html?id='+d.id,600)}});
document.getElementById('t1').onclick=()=>document.getElementById('edw').classList.remove('pv');
document.getElementById('t2').onclick=()=>document.getElementById('edw').classList.add('pv');
draw()})();
