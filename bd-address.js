/* bd-address.js : delivery address box + bottom panel */
window.BDA=(()=>{
const BASE='https://cdn.jsdelivr.net/gh/nuhil/bangladesh-geocode@master/';
/* City thana (upazila list-e thake na) */
const METRO={
Dhaka:'Adabor|Airport|Badda|Banani|Bangshal|Bhashantek|Cantonment|Chackbazar|Dakshin Khan|Darus Salam|Demra|Dhanmondi|Gandaria|Gulshan|Hatirjheel|Hazaribagh|Jatrabari|Kadamtoli|Kafrul|Kalabagan|Kamrangirchar|Khilgaon|Khilkhet|Kotwali|Lalbagh|Mirpur|Mohammadpur|Motijheel|Mugda|New Market|Pallabi|Paltan|Ramna|Rampura|Rupnagar|Sabujbagh|Shah Ali|Shahbag|Shahjahanpur|Sher-e-Bangla Nagar|Shyampur|Sutrapur|Tejgaon|Tejgaon Industrial|Turag|Uttar Khan|Uttara East|Uttara West|Vatara|Wari',
Chattogram:'Akbar Shah|Bakalia|Bandar|Bayazid Bostami|Chandgaon|Chawkbazar|Double Mooring|EPZ|Halishahar|Karnaphuli|Khulshi|Kotwali|Pahartali|Panchlaish|Patenga|Sadarghat',
Khulna:'Aranghata|Daulatpur|Harintana|Khalishpur|Khan Jahan Ali|Khulna Sadar|Labanchara|Sonadanga',
Rajshahi:'Airport|Belpukur|Boalia|Chandrima|Damkura|Karnahar|Kashiadanga|Katakhali|Motihar|Rajpara|Shah Makhdum',
Sylhet:'Airport|Jalalabad|Kotwali|Moglabazar|Shah Poran|South Surma',
Barishal:'Airport|Bandar|Kawnia|Kotwali',
Rangpur:'Haragach|Hazirhat|Kotwali|Mahiganj|Parshuram|Tajhat',
Gazipur:'Basan|Gacha|Gazipur Sadar|Kashimpur|Konabari|Pubail|Tongi East|Tongi West'};
METRO.Chittagong=METRO.Chattogram;METRO.Barisal=METRO.Barishal;
/* Porichito area (Dhaka) */
const AREAS={
Mirpur:'Mirpur 1|Mirpur 2|Mirpur 6|Mirpur 10|Kazipara|Shewrapara',
Pallabi:'Mirpur 11|Mirpur 11.5|Mirpur 12|Kalshi',
Gulshan:'Gulshan 1|Gulshan 2|Niketan',
Banani:'Banani|Banani DOHS|Mohakhali DOHS',
Badda:'Merul Badda|Middle Badda|North Badda|Shahjadpur',
Vatara:'Bashundhara R/A|Nadda|Notun Bazar',
Dhanmondi:'Dhanmondi 27|Dhanmondi 32|Jigatola|Shukrabad',
Mohammadpur:'Lalmatia|Mohammadia Housing|Shyamoli|Town Hall',
'Uttara East':'Sector 4|Sector 6|Sector 8',
'Uttara West':'Sector 3|Sector 7|Sector 9|Sector 11|Sector 13',
Tejgaon:'Farmgate|Nakhalpara|Tejkunipara',
Khilgaon:'Goran|Taltola|Tilpapara',
Rampura:'Banasree|East Rampura|West Rampura',
Ramna:'Eskaton|Moghbazar|Siddheswari',
Jatrabari:'Dholaipar|Saidabad|Shanir Akhra'};

const $=s=>document.querySelector(s),KEYS=['district','thana','area'],
NAMES={district:'District',thana:'Thana',area:'Area'};
const rows=j=>(Array.isArray(j)&&j.find(x=>x.type==='table')?.data)||j.data||j;
let db,s={},open=false;
const load=()=>db||(db=Promise.all(['districts','upazilas','unions','postcodes'].map(n=>
  fetch(BASE+n+'/'+n+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(rows)
)).catch(e=>{db=null;throw e}));

async function options(k){
  const [d,u,un,pc]=await load();
  if(k==='district')return d.map(x=>x.name);
  const D=d.find(x=>x.name===s.district),ups=D?u.filter(x=>x.district_id==D.id):[];
  if(k==='thana')return ups.map(x=>x.name).concat(METRO[s.district]?.split('|')||[]);
  const up=ups.find(x=>x.name===s.thana);
  const own=(s.district==='Dhaka'&&AREAS[s.thana]?.split('|')||[])
    .concat(up?un.filter(x=>x.upazilla_id==up.id).map(x=>x.name):[],
      D?pc.filter(x=>x.district_id==D.id&&x.thana===s.thana).map(x=>x.post_office):[]);
  if(own.length)return own;
  /* city thana-r nijer list na thakle puro jelar area dekhabe */
  return (s.district==='Dhaka'?Object.values(AREAS).flatMap(x=>x.split('|')):[])
    .concat(D?pc.filter(x=>x.district_id==D.id).map(x=>x.post_office):[]);
}

const I={
pin:'M12 21c-1 0-7-5.4-7-11a7 7 0 0 1 14 0c0 5.6-6 11-7 11zM12 12.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z',
home:'M4 10.6c0-1.1.4-1.8 1.2-2.5l4.9-3.8c1.1-.9 2.7-.9 3.8 0l4.9 3.8c.8.7 1.2 1.4 1.2 2.5V16c0 2.6-1.4 4-4 4H8c-2.6 0-4-1.4-4-4zM9.5 20v-3.5a2.5 2.5 0 0 1 5 0V20',
office:'M7 7.5h10c2.6 0 4 1.4 4 4V16c0 2.6-1.4 4-4 4H7c-2.6 0-4-1.4-4-4v-4.5c0-2.6 1.4-4 4-4zM8.5 7.5V7c0-1.9 1.1-3 3-3h1c1.9 0 3 1.1 3 3v.5M3.5 13h17M12 13v1.8',
next:'M9 6l6 6-6 6',
x:'M6 6l12 12M18 6L6 18'};
const ico=d=>`<svg class="bdi" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

document.head.insertAdjacentHTML('beforeend',`<style>
.bdi{width:20px;height:20px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.adBox{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border:1px solid var(--line,#e4e7ec);border-radius:12px;background:#fff;color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.adBox:hover{border-color:var(--acc,#0a7cff)}
.adBox.bad{border-color:#b00020}
.adBox .bi{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;border-radius:10px;background:#eef5ff;color:var(--acc,#0a7cff)}
.adBox .tx{flex:1;min-width:0;display:grid;gap:2px;overflow-wrap:anywhere}
.adBox b{font-size:14px}
.adBox small{font-size:12px;color:var(--mut)}
.adBox>.bdi{color:var(--mut)}
#bdp{position:fixed;inset:0;z-index:20;background:rgba(16,24,40,.45);display:flex;align-items:flex-end;justify-content:center}
#bdp .sh{width:100%;max-width:520px;max-height:88%;overflow:auto;display:grid;align-content:start;gap:10px;padding:16px 16px max(16px,env(safe-area-inset-bottom));background:#f4f6f9;border-radius:20px 20px 0 0;animation:bdup .25s}
@keyframes bdup{from{transform:translateY(40%)}}
#bdp .hd{display:flex;justify-content:space-between;align-items:center}
#bdp .hd b{display:flex;align-items:center;gap:8px;font-size:17px}
#bdp .hd b .bdi{color:var(--acc,#0a7cff)}
#bdp .pclose{display:grid;place-items:center;width:36px;height:36px;padding:0;background:#fff;border:1px solid var(--line,#e4e7ec)}
#bdp .sel,#bdp input[type=search],#bdp input.oth,#bdp textarea{width:100%;font:inherit;font-size:16px;text-align:left;padding:13px 14px;border:1px solid var(--line,#e4e7ec);border-radius:10px;background:#fff;color:var(--ink)}
#bdp .sel{padding-right:40px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23667085' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center/18px}
#bdp input:focus,#bdp textarea:focus{outline:2px solid var(--acc,#0a7cff);outline-offset:-1px}
#bdp [data-p]{margin-top:10px}
#bdp .sb{position:relative}
#bdp .sb .bdi{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--mut,#667085);pointer-events:none}
#bdp .sb input[type=search]{-webkit-appearance:none;appearance:none;padding-left:44px}
#bdp .list{max-height:210px;overflow:auto;margin-top:6px;background:#fff;border:1px solid var(--line,#e4e7ec);border-radius:10px}
#bdp .list button{display:block;width:100%;text-align:left;padding:12px 14px;border:0;border-bottom:1px solid var(--line,#e4e7ec);background:none;font:inherit;color:var(--ink)}
#bdp .list button:hover{background:#f5f9ff}
#bdp .pl{display:flex;gap:8px}
#bdp .pl label{position:relative;flex:1;flex-direction:column;justify-content:center;gap:6px;padding:12px 4px}
#bdp .pl label input{position:absolute;opacity:0;pointer-events:none}
#bdp .pl label:has(:checked){color:var(--acc,#0a7cff)}
#bdp .pl label:has(:focus-visible){outline:2px solid var(--acc,#0a7cff)}
#bdp #bdErr{color:#b00020;margin:0;font-size:13px}
#bdp #bdErr:empty{display:none}
#bdp .buy{width:100%;height:52px;border-radius:12px;background:var(--acc,#0a7cff)}
#bdp[hidden],#bdp [hidden]{display:none}
@media(min-width:700px){#bdp{align-items:center}#bdp .sh{border-radius:16px}}
</style>`);

/* checkout ar profile, duita form e ek-i address box */
const CO=$('#coForm'),ACC=$('#acc'),FORMS=[CO,ACC].filter(Boolean),boxes=new Map();
let cur=CO;
FORMS.forEach(form=>{
  const b=document.createElement('button');b.type='button';b.className='adBox';
  form.elements.district.before(b);b.onclick=()=>show(form);boxes.set(form,b);
});
($('#co')||document.body).insertAdjacentHTML('beforeend',`<div id="bdp" hidden><div class="sh" role="dialog" aria-label="Delivery address">
<div class="hd"><b>${ico(I.pin)}Delivery address</b><button type="button" class="pclose" data-x aria-label="Close">${ico(I.x)}</button></div>
${KEYS.map(k=>`<div><button type="button" class="sel" data-k="${k}"></button><div data-p="${k}" hidden><div class="sb">${ico('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5')}<input type="search" placeholder="Search or type ${NAMES[k].toLowerCase()}"></div><div class="list"></div></div></div>`).join('')}
<textarea rows="2" placeholder="Full address (house, road)" aria-label="Full address"></textarea>
<div class="pl">${['Home','Office','Others'].map(v=>`<label class="coopt"><input type="radio" name="bdPlace" value="${v}">${ico(v==='Home'?I.home:v==='Office'?I.office:I.pin)}${v}</label>`).join('')}</div>
<input class="oth" placeholder="Enter place name" aria-label="Place name" hidden>
<p id="bdErr" role="alert"></p><button type="button" class="buy" data-save>Save</button></div></div>`);
const p=$('#bdp'),ta=p.querySelector('textarea'),oth=p.querySelector('.oth'),f=()=>cur.elements,
read=form=>Object.fromEntries([...KEYS,'address','place'].map(n=>[n,form.elements[n].value]));

const labels=()=>KEYS.forEach(k=>p.querySelector(`[data-k="${k}"]`).textContent=s[k]||'Select '+NAMES[k].toLowerCase());
const closeLists=()=>p.querySelectorAll('[data-p]').forEach(x=>x.hidden=true);

async function pick(k){
  const w=p.querySelector(`[data-p="${k}"]`),was=!w.hidden;closeLists();
  if(was)return;
  if(k!=='district'&&!s[KEYS[KEYS.indexOf(k)-1]]){$('#bdErr').textContent='Please select the field above first';return}
  w.hidden=false;
  const q=w.querySelector('input'),list=w.querySelector('.list');
  q.value='';list.textContent='Loading...';
  let all=[],fail=false;
  try{all=[...new Set((await options(k)).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))}catch(e){fail=true}
  const add=(text,val)=>{
    const b=document.createElement('button');b.type='button';b.textContent=text;
    b.onclick=()=>{
      if(s[k]!==val)KEYS.slice(KEYS.indexOf(k)+1).forEach(n=>s[n]='');
      s[k]=val;w.hidden=true;$('#bdErr').textContent='';labels();
    };
    list.append(b);
  };
  (q.oninput=()=>{
    const t=q.value.trim(),low=t.toLowerCase();
    list.textContent=fail?'Could not load the list. Please type it':'';
    all.filter(n=>n.toLowerCase().includes(low)).forEach(n=>add(n,n));
    if(t&&!all.some(n=>n.toLowerCase()===low))add('Not listed? Use "'+t+'"',t);
    if(!t){
      if(k==='area')add('Continue without area ('+s.thana+')',s.thana);
      else{const h=document.createElement('button');h.type='button';h.disabled=true;h.textContent='Not listed? Type the name above';list.append(h)}
    }
  })();
}

function render(form){
  const v=read(form),box=boxes.get(form);
  const ok=v.district&&v.thana&&v.address,type=ok?v.place:'';
  box.innerHTML=`<span class="bi">${ico(type==='Home'?I.home:type==='Office'?I.office:I.pin)}</span><span class="tx"><b></b><small></small></span>${ico(I.next)}`;
  box.querySelector('b').textContent=ok?(v.place?v.place+' · ':'')+v.thana+', '+v.district:'Add delivery address';
  box.querySelector('small').textContent=ok?[v.address,v.area].filter(Boolean).join(', '):'District, thana and full address';
  if(ok)box.classList.remove('bad');
}
function zone(){
  if(typeof coDraw==='function')coDraw();
}
function sync(){
  FORMS.forEach(render);if(CO.elements.district.value)zone();
}
function show(form){
  if(open)return;
  cur=form;s=read(form);(form.host||$(form===CO?'#co':'#pg')).append(p);
  labels();closeLists();load().catch(()=>{});
  ta.value=s.address;$('#bdErr').textContent='';
  const custom=s.place&&!['Home','Office'].includes(s.place);
  p.querySelectorAll('[name=bdPlace]').forEach(r=>r.checked=r.value===(custom?'Others':s.place));
  oth.hidden=!custom;oth.value=custom?s.place:'';
  p.hidden=false;open=true;history.pushState({bd:1},'');
}
function save(){
  const r=p.querySelector('[name=bdPlace]:checked')?.value;
  const place=r==='Others'?oth.value.trim():r,address=ta.value.trim();
  /* likhe list-e tap na korleo lekha-ta nibe */
  KEYS.forEach(k=>{const w=p.querySelector(`[data-p="${k}"]`),t=w.querySelector('input').value.trim();if(!w.hidden&&t&&!s[k])s[k]=t});
  if(!s.area)s.area=s.thana; /* area optional */
  labels();
  const miss=KEYS.filter(k=>!s[k]).map(k=>NAMES[k]);
  if(!address)miss.push('Full address');
  if(!place)miss.push(r==='Others'?'Place name':'Home/Office/Others');
  if(miss.length){$('#bdErr').textContent='Please complete: '+miss.join(', ');return}
  Object.assign(s,{address,place});
  const data={};[...KEYS,'address','place'].forEach(n=>data[n]=f()[n].value=s[n]);
  if(cur===CO)dispatchEvent(new CustomEvent('fr:address',{detail:data}));
  if(cur.done){history.back();cur.done(data);return} /* admin POS */
  render(cur);history.back();
  if(cur===CO){zone();$('#coErr').textContent='';return}
  /* profile: sathe sathe account e save */
  ACC.dispatchEvent(new Event('input',{bubbles:true}));ACC.requestSubmit();
}

p.onclick=e=>{
  const t=e.target;
  if(t===p||t.closest('[data-x]'))return history.back();
  if(t.dataset.k)pick(t.dataset.k);
  if(t.name==='bdPlace')oth.hidden=t.value!=='Others';
  if(t.hasAttribute('data-save'))save();
};
addEventListener('popstate',e=>{if(open){e.stopImmediatePropagation();open=false;p.hidden=true}},true);
FORMS.forEach(x=>x.addEventListener('reset',()=>setTimeout(sync)));
FORMS.forEach(render);

/* form chara onno page (admin POS) theke panel khola */
function edit(values,host,done){
  show({elements:Object.fromEntries([...KEYS,'address','place'].map(n=>[n,{value:values[n]||''}])),host,done});
}

return{edit,sync,open:()=>show(CO),ok(){
  const ok=['district','thana','area','address'].every(n=>CO.elements[n].value.trim());
  boxes.get(CO).classList.toggle('bad',!ok);return ok;
}};
})();