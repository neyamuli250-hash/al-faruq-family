/* theme.js — ক্রিম-সবুজ-সোনালি থিম + ক্যাটাগরি অ্যালবাম
   index.html-এ </body>-এর ঠিক আগে যোগ করুন: <script src="./theme.js"></script> */
(function(){
/* ---------- ১. থিম ---------- */
const css=`
:root{--cream:#faf7ef;--cream2:#f0e9d6;--gold:#b8943f;--gold2:#d8c78a;--line:#e4dcc4}
body{background:var(--cream)}
header.site-head{background:radial-gradient(120% 90% at 50% 0%,#12503a 0%,#0b2e22 55%,#06180f 100%)}

/* ওপরের ট্যাব */
.top-tabs{background:#0f3d2e;border-bottom:2px solid var(--gold)}
.top-tab{color:#e3dcc0}
.top-tab.active{color:#fff;background:#164a39}

/* কার্ড: চিকন সোনালি বর্ডার, বাঁ পাশে সবুজ-সোনালি বার, ডান কোণে ব্র্যাকেট */
.person{position:relative;overflow:hidden;margin:14px 0;padding:20px;padding-inline-start:38px;
  background:linear-gradient(135deg,#f2ead6 0%,#fbf7ea 45%,#fffdf8 100%);
  border:1px solid var(--gold2);border-radius:24px;box-shadow:0 2px 12px #b8943f1f}
.person::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:16px;
  background:linear-gradient(180deg,#2d5a3f 0%,#b8943f 45%,#0f3d2e 100%)}
.person::after{content:"";position:absolute;top:18px;inset-inline-end:18px;width:44px;height:44px;
  border-top:2px solid var(--gold);border-inline-end:2px solid var(--gold);border-start-end-radius:10px;opacity:.85;pointer-events:none}
.person h3{font-size:22px;line-height:1.4;color:#10281e;font-weight:700;margin:0 0 8px;padding-inline-end:52px}
.person p{color:#4a5d52}

/* পদবি / ঠিকানা: গোলাকার ট্যাগ */
.person .role{display:inline-block;background:#e9ebe2;border:1px solid #d3d7c8;color:#1f4a37!important;
  border-radius:999px;padding:5px 18px;font-weight:600;font-size:15px;margin:2px 0 10px}
.person .badge-tag{background:#e9ebe2;border:1px solid #d3d7c8;color:#1f4a37}

/* ফোন নাম্বারের বক্স */
.person .pbox{margin-top:12px;padding:16px;background:#efede4;border:1px solid var(--gold2);border-radius:20px}
.person .pbox .ph{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:22px;font-weight:700;color:#10281e}
.person .pbox .ph svg{flex:none;color:var(--gold)}
.person .pbox .ph.none{font-size:15px;font-weight:500;color:var(--muted);margin:0}
.person .pbox .actions{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0}
.person .pbox .actions a{justify-content:center;gap:8px;padding:14px 8px;border-radius:14px;font-size:16px;font-weight:600;color:#fff}
.person .pbox .actions .call{background:#12392b}
.person .pbox .actions .wa{background:#1f7d4d}
.person>.actions{margin-top:12px}

/* অন্য বক্স */
.panel,.event-box,.fb-item,.stat,.filter-box{background:#fffdf7;border:1px solid var(--gold2);border-radius:20px;box-shadow:0 2px 12px #b8943f1f}
.notice{background:var(--cream2);border-color:var(--gold2)}
.section-title{background:var(--cream2);border:1px solid var(--gold2);color:#0f3d2e}

.chips{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 18px}
.chip{border:1px solid var(--gold2);background:#fffdf7;color:#0f3d2e;padding:11px 18px;border-radius:999px;font-size:15px;font-weight:600;cursor:pointer}
.chip.active{background:#0f3d2e;color:#fff;border-color:#0f3d2e;box-shadow:0 4px 12px #0f3d2e33}
.gal-grid{gap:14px}
.gal-item{border-radius:20px;border:1px solid var(--gold2);background:#fffdf7;box-shadow:0 2px 12px #b8943f1f}
.gal-item p{padding:10px 12px;font-weight:500}
.gal-ph{grid-column:1/-1;min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;
  background:repeating-linear-gradient(135deg,#f0e9d6,#f0e9d6 14px,#f4eddb 14px,#f4eddb 28px);border:1px solid var(--gold2);border-radius:20px;color:#0f3d2e}
.gal-ph .ic{font-size:40px;color:var(--gold)}
.gal-ph small{color:var(--muted)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- ২. কার্ডের গঠন: ফোন নাম্বার ও বাটন একটি বক্সে ---------- */
const SVG=p=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
const I_PHONE=SVG('M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z');
const I_WA=SVG('M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z');
card=function({title,role,lines=[],tags='',phone=''}){
  const n=normPhone(phone);
  return `<article class="person"><h3>${esc(title||'নাম দেওয়া হয়নি')}</h3>${role?`<p class="role">${esc(role)}</p>`:''}${tags}${lines.map(l=>`<p>${l}</p>`).join('')}`+
  `<div class="pbox">`+
  (phone?`<p class="ph">${I_PHONE}<span>${esc(phone)}${n?'':' <small class="warn">(নম্বরটি যাচাই করুন)</small>'}</span></p>`:'<p class="ph none">মোবাইল নম্বর দেওয়া নেই</p>')+
  (n?`<div class="actions"><a class="call" href="tel:${n}">${I_PHONE}ফোন করুন</a><a class="wa" href="https://wa.me/88${n}?text=${WA_TEXT}" target="_blank" rel="noopener">${I_WA}WhatsApp</a></div>`:'')+
  `</div></article>`;
};
/* theme.js লোড হওয়ার আগে যে তালিকাগুলো আঁকা হয়েছে সেগুলো নতুন কার্ডে আবার আঁকা */
try{renderIfta();renderDawra();if(commLoaded)renderCommittee();if(allMembers.length)applyMemberFilters();}catch(e){}

/* ---------- ৩. অ্যালবাম ক্যাটাগরি ---------- */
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
