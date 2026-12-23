(function(){const box=document.getElementById('inv');if(!box)return;
const q=new URLSearchParams(location.search);let d=null;
try{if(location.hash.startsWith('#d='))d=TK.unb64(location.hash.slice(3));else if(q.get('id'))d=TK.store.inv(q.get('id'))}catch(e){}
if(!d){box.innerHTML='<div class="empty">Taklifnoma topilmadi yoki havola buzilgan.<br><br><a class="btn" href="templates.html">Yangi yaratish</a></div>';document.getElementById('acts').hidden=true;document.getElementById('open').remove();return}
const own=!!d.id&&!!TK.store.inv(d.id);
if(own&&!sessionStorage.getItem('v'+d.id)){sessionStorage.setItem('v'+d.id,1);const o=TK.store.inv(d.id);o.views=(o.views||0)+1;TK.store.saveInv(o);d=o}
document.title=(d.title||d.groom||'Taklifnoma')+' — TAKLIFNOMA UZ';
box.innerHTML=TK.render(d);TK.tick();
const op=document.getElementById('open');document.getElementById('opn').onclick=()=>{op.classList.add('go');setTimeout(()=>op.remove(),900)};
const url=own?TK.shareUrl(d):location.href;
document.getElementById('tg').href='https://t.me/share/url?url='+encodeURIComponent(url);
document.getElementById('wa').href='https://wa.me/?text='+encodeURIComponent(url);
document.getElementById('cp').onclick=async()=>{try{if(navigator.share){await navigator.share({title:d.title||'Taklifnoma',url});return}await navigator.clipboard.writeText(url);TK.toast('Havola nusxalandi')}catch(e){prompt('Havolani nusxalang:',url)}};
box.addEventListener('submit',e=>{if(!e.target.classList.contains('rsvp-form'))return;e.preventDefault();
 const v=Object.fromEntries(new FormData(e.target));if(!v.name.trim())return TK.toast('Ismingizni kiriting',1);
 if(v.phone&&!/^\+?[0-9\s-]{9,15}$/.test(v.phone))return TK.toast("Telefon raqami noto'g'ri",1);
 if(TK.store.addRsvp({...v,inv:d.id,at:new Date().toISOString()})){TK.toast('Javobingiz yuborildi. Rahmat!');e.target.reset()}});
const shot=()=>html2canvas(box.firstElementChild,{scale:2,useCORS:true,backgroundColor:null});
document.getElementById('png').onclick=async()=>{try{const c=await shot();const a=document.createElement('a');a.download='taklifnoma.png';a.href=c.toDataURL('image/png');a.click()}catch(e){TK.toast("PNG yaratib bo'lmadi (internet kerak)",1)}};
document.getElementById('pdf').onclick=async()=>{try{const c=await shot();const {jsPDF}=window.jspdf;const w=190,h=c.height*w/c.width;const p=new jsPDF({unit:'mm',format:h>277?[210,h+20]:'a4'});p.addImage(c.toDataURL('image/jpeg',.95),'JPEG',10,10,w,h);p.save('taklifnoma.pdf')}catch(e){TK.toast("PDF yaratib bo'lmadi (internet kerak)",1)}};
const ed=document.getElementById('ed');if(own)ed.href='create.html?edit='+d.id;else ed.hidden=true;
})();
