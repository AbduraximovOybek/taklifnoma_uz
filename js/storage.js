// LocalStorage qatlami: barcha o'qish/yozish shu yerda, xatolar try/catch bilan
window.TK=window.TK||{};
TK.store={
 get(k,def){try{const v=localStorage.getItem('tk_'+k);return v?JSON.parse(v):def}catch(e){return def}},
 set(k,v){try{localStorage.setItem('tk_'+k,JSON.stringify(v));return true}catch(e){TK.toast&&TK.toast("Xotira to'ldi. Kichikroq rasm tanlang.",1);return false}},
 id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)},
 invs(){return this.get('invs',[])},
 inv(id){return this.invs().find(i=>i.id===id)},
 saveInv(d){const a=this.invs();const i=a.findIndex(x=>x.id===d.id);if(i<0)a.push(d);else a[i]=d;return this.set('invs',a)},
 delInv(id){this.set('invs',this.invs().filter(i=>i.id!==id))},
 favs(){return this.get('favs',[])},
 toggleFav(id){let f=this.favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];this.set('favs',f);return f.includes(id)},
 rsvps(){return this.get('rsvps',[])},
 addRsvp(r){const a=this.rsvps();a.push(r);return this.set('rsvps',a)},
 user(){return this.get('user',null)}
};
