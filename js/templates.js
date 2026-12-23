(function(){const g=document.getElementById('tg');if(!g)return;
const $=id=>document.getElementById(id);$('cat').innerHTML='<option value="">Barcha kategoriyalar</option>'+TK.CATS.map(c=>`<option>${TK.esc(c)}</option>`).join('');
function draw(){let l=[...TK.TEMPLATES];const q=$('q').value.toLowerCase(),c=$('cat').value,p=$('pr').value,s=$('so').value;
 l=l.filter(t=>(!q||t.name.toLowerCase().includes(q)||t.cat.toLowerCase().includes(q))&&(!c||t.cat===c)&&(!p||(p==='free')===!t.premium));
 if(s==='az')l.sort((a,b)=>a.name.localeCompare(b.name));if(s==='lo')l.sort((a,b)=>a.price-b.price);if(s==='hi')l.sort((a,b)=>b.price-a.price);
 g.innerHTML=l.length?l.map(TK.tplCard).join(''):'<div class="empty" style="grid-column:1/-1">Hech narsa topilmadi. Filtrlarni o\'zgartirib ko\'ring.</div>'}
['q','cat','pr','so'].forEach(i=>$(i).addEventListener('input',draw));draw()})();
