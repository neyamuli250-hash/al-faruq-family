/* theme.js — ক্রিম-সবুজ-সোনালি থিম + ক্যাটাগরি অ্যালবাম
   index.html-এ </body>-এর ঠিক আগে যোগ করুন: <script src="./theme.js"></script> */
(function(){
/* ---------- ১. থিম ---------- */
const css=`
:root{--cream:#faf7ef;--cream2:#f0e9d6;--gold:#b8943f;--line:#e4dcc4}
body{background:var(--cream)}
header.site-head{background:radial-gradient(120% 90% at 50% 0%,#12503a 0%,#0b2e22 55%,#06180f 100%)}
.top-tabs{background:#12392b;border-bottom:1px solid var(--gold)}
.person,.panel,.event-box,.fb-item,.stat,.filter-box{background:#fffdf7;border:1px solid var(--line);border-radius:20px;box-shadow:0 4px 18px #b8943f1f}
.person{border-inline-start:5px solid var(--gold)}
.notice{background:var(--cream2);border-color:var(--line)}
.section-title{background:var(--cream2);border:1px solid var(--line);color:#0f3d2e}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 18px}
.chip{border:1px solid var(--line);background:#fffdf7;color:#0f3d2e;padding:11px 18px;border-radius:999px;font-size:15px;font-weight:600;cursor:pointer}
.chip.active{background:#0f3d2e;color:#fff;border-color:#0f3d2e;box-shadow:0 4px 12px #0f3d2e33}
.gal-grid{gap:14px}
.gal-item{border-radius:20px;border:1px solid var(--line);background:#fffdf7;box-shadow:0 4px 18px #b8943f1f}
.gal-item p{padding:10px 12px;font-weight:500}
.gal-ph{grid-column:1/-1;min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;
  background:repeating-linear-gradient(135deg,#f0e9d6,#f0e9d6 14px,#f4eddb 14px,#f4eddb 28px);border:1px solid var(--line);border-radius:20px;color:#0f3d2e}
.gal-ph .ic{font-size:40px;color:var(--gold)}
.gal-ph small{color:var(--muted)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- ২. অ্যালবাম ক্যাটাগরি ---------- */
const CATS=[['all','সব অ্যালবাম'],['sommelon','আবনা ও ফুযালা সম্মেলন'],['old','পুরোনো স্মৃতিচারণ'],['madrasa','মাদ্রাসার স্মৃতি'],['pagri','পাগড়ী প্রদান অনুষ্ঠান'],['special','বিশেষ অনুষ্ঠান']];
let galCat='all';
/* ক্যাটাগরি ক্যাপশনের শুরুতে §কী§ হিসেবে জমা থাকে, তাই ডাটাবেসে কোনো পরিবর্তন লাগে না */
const parse=c=>{const m=String(c||'').match(/^§(\w+)§\s*([\s\S]*)$/);return m?{cat:m[1],cap:m[2]}:{cat:'other',cap:c||''};};
try{Object.assign(AR,{'সব অ্যালবাম':'كل الألبومات','আবনা ও ফুযালা সম্মেলন':'ملتقى الأبناء والفضلاء','পুরোনো স্মৃতিচারণ':'ذكريات قديمة','মাদ্রাসার স্মৃতি':'ذكريات المدرسة','পাগড়ী প্রদান অনুষ্ঠান':'حفل إهداء العمائم','বিশেষ অনুষ্ঠান':'حفل خاص','ছবি সংযোজনের স্থান':'مكان إضافة الصور'});}catch(e){}

renderGallery=function(){
  const g=$('galGrid');if(!g)return;
  if(!$('galChips')){
    const d=document.createElement('div');d.id='galChips';d.className='chips';g.before(d);
    d.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;galCat=b.dataset.cat;renderGallery();});
  }
  $('galChips').innerHTML=CATS.map(([k,l])=>`<button type="button" class="chip${k===galCat?' active':''}" data-cat="${k}">${l}</button>`).join('');
  const label=(CATS.find(c=>c[0]===galCat)||CATS[0])[1];
  const list=galItems.filter(x=>galCat==='all'||parse(x.caption).cat===galCat);
  g.innerHTML=list.length?list.map(x=>{
    const p=parse(x.caption);
    return `<div class="gal-item" data-id="${esc(x.id)}"><img loading="lazy" src="${esc(x.thumb)}" alt="">${p.cap?`<p>${esc(p.cap)}</p>`:''}${galAdmin?`<button type="button" class="gal-del" data-del="${esc(x.id)}">🗑 মুছুন</button>`:''}</div>`;
  }).join(''):`<div class="gal-ph"><span class="ic">🖼️</span><strong>${esc(label)}</strong><small>ছবি সংযোজনের স্থান</small></div>`;
};

/* লাইটবক্সে ক্যাপশন থেকে মার্কার সরানো */
const _openLb=openLightbox;
openLightbox=function(g){const r=_openLb(g);$('lbCap').textContent=parse(g.caption).cap;return r;};

/* অ্যাডমিন আপলোড ফর্মে ক্যাটাগরি বাছাই */
const _galAdm=renderGalAdmin;
renderGalAdmin=function(u){
  _galAdm(u);
  const cap=$('galCap');
  if(u&&cap&&!$('galCat')){
    const s=document.createElement('select');s.id='galCat';s.className='input';
    s.innerHTML=CATS.slice(1).map(([k,l])=>`<option value="${k}">${l}</option>`).join('');
    if(galCat!=='all')s.value=galCat;
    cap.before(s);
  }
};

/* আপলোডের সময় ক্যাটাগরি ক্যাপশনে জুড়ে দেওয়া */
addEventListener('galready',()=>{
  if(!window.GAL||window.GAL.__cat)return;
  const add=window.GAL.add;
  window.GAL.add=(t,f,c)=>add(t,f,'§'+(($('galCat')||{}).value||'special')+'§ '+(c||''));
  window.GAL.__cat=true;
});
renderGallery();
})();
