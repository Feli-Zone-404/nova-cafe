const d=load(),forms={cat:$('cat'),item:$('item')};
function save(){try{localStorage.setItem('nova2',JSON.stringify(d))}catch(e){alert('حافظه مرورگر پر است؛ عکس‌ها را کمتر کنید و همین حالا data.js را دانلود کنید.')}draw()}
function row(type,x){return `<div class="row"><span>${esc(x.name)}</span><button data-e="${type}:${x.id}">ویرایش</button><button class="del" data-d="${type}:${x.id}">حذف</button></div>`}
function draw(){
 $('catList').innerHTML=d.cats.map(x=>row('cat',x)).join('');
 $('itemList').innerHTML=d.items.map(x=>row('item',x)).join('');
 forms.item.cat.innerHTML=d.cats.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('');
 $('stats').textContent=`دسته‌ها: ${d.cats.length} | محصولات: ${d.items.length} | ناموجود: ${d.items.filter(x=>!x.has).length}`;
}
const list=t=>t=='cat'?d.cats:d.items;
function put(t,o){const a=list(t),i=a.findIndex(x=>x.id==o.id);i<0?a.push(o):a[i]=o;forms[t].reset();forms[t].id.value='';save()}
forms.cat.onsubmit=e=>{e.preventDefault();const f=forms.cat;put('cat',{...d.cats.find(x=>x.id==f.id.value),id:+f.id.value||Date.now(),name:f.elements.name.value,on:f.on.checked})};
const shrink=file=>createImageBitmap(file).then(b=>{const c=document.createElement('canvas'),k=Math.min(1,500/b.width);c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.75)});
forms.item.onsubmit=async e=>{e.preventDefault();const f=forms.item,id=+f.id.value||Date.now(),old=d.items.find(x=>x.id==id);
 const img=f.file.files[0]?await shrink(f.file.files[0]):old?.img||'';
 put('item',{id,img,name:f.elements.name.value,cat:+f.cat.value,desc:f.desc.value,price:+f.price.value,on:f.on.checked,has:f.has.checked,star:f.star.checked})};
document.onclick=e=>{const b=e.target.dataset;
 if(b.d){const[t,id]=b.d.split(':');if(!confirm('حذف شود؟'))return;const a=list(t);a.splice(a.findIndex(x=>x.id==id),1);if(t=='cat')d.items=d.items.filter(x=>x.cat!=id);save()}
 if(b.e){const[t,id]=b.e.split(':'),o=list(t).find(x=>x.id==id),f=forms[t];for(const k in o){const el=f.elements[k];if(el)el.type=='checkbox'?el.checked=o[k]:el.value=o[k]}f.scrollIntoView()}
};
const cf=$('cafe');for(const k in d.cafe)if(cf.elements[k])cf.elements[k].value=d.cafe[k];
cf.onsubmit=e=>{e.preventDefault();d.cafe=Object.fromEntries(new FormData(cf));save();alert('ذخیره شد')};
function download(name,href){const a=document.createElement('a');a.href=href;a.download=name;a.click()}
$('pub').onclick=()=>download('data.js',URL.createObjectURL(new Blob(['window.MENU='+JSON.stringify(d)+';'],{type:'text/javascript'})));
$('make').onclick=()=>{const u=$('url').value.trim();if(!u.startsWith('http'))return alert('آدرس کامل سایت را بنویسید');$('qr').innerHTML='';
 new QRCode($('qr'),{text:u,width:1024,height:1024});
 const c=$('qr').querySelector('canvas'),o=document.createElement('canvas');o.width=o.height=1152;const g=o.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1152,1152);g.drawImage(c,64,64);
 $('qr').innerHTML='';const img=new Image();img.src=o.toDataURL();$('qr').append(img);download('nova-qr.png',img.src)};
draw();
