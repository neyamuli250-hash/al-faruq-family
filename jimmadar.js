import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig={apiKey:"AIzaSyDX1LlHwduiK2LzHVatgLUkuMLza5CDkjM",authDomain:"abnaye-muhammadnagar.firebaseapp.com",projectId:"abnaye-muhammadnagar",storageBucket:"abnaye-muhammadnagar.firebasestorage.app",messagingSenderId:"706252909814",appId:"1:706252909814:web:ba4ccbd13a0055a1a090d7"};
const app=getApps().length?getApp():initializeApp(firebaseConfig);
const db=getFirestore(app);

const st=document.createElement('style');
st.textContent='.lightbox .mem-form p{color:var(--muted);margin:6px 0 0}';
document.head.appendChild(st);

const batchNum=b=>{const m=toEn(b).match(/\d+/);return m?parseInt(m[0],10):-1;};

function makeList(cfg){
  const P=cfg.id;
  let data=[],loaded=false,loginOpen=false,editId=null,sel='';
  const K=cfg.groupKey;

  document.querySelector('main.container').insertAdjacentHTML('beforeend',
  `<section id="${P}" class="page"><button class="back" onclick="history.back()">← ফিরে যান</button>
  <div class="list-head"><h2>${cfg.icon} ${cfg.title}</h2><p>${cfg.sub}</p></div>
  <div id="${P}_admin"></div>
  <input id="${P}_search" class="input" type="search" placeholder="${cfg.searchPh}">
  ${cfg.chips?`<div id="${P}_chips" class="years"></div>`:''}
  <div id="${P}_list"><p class="empty">তালিকা লোড হচ্ছে...</p></div></section>`);

  document.body.insertAdjacentHTML('beforeend',
  `<div id="${P}_modal" class="lightbox" hidden><div class="mem-form"><h3 id="${P}_title" style="margin:0 0 6px;color:var(--green)"></h3>`+
  cfg.fields.map(f=>`<label for="${P}_f_${f.key}">${f.label}</label><input id="${P}_f_${f.key}" class="input" maxlength="120" ${f.key===K?`list="${P}_dl"`:''} ${f.key==='phone'?'type="tel" inputmode="tel"':''} placeholder="${f.ph}">`).join('')+
  `<datalist id="${P}_dl"></datalist>
  <div class="btn-row"><button type="button" class="btn" id="${P}_save">সংরক্ষণ করুন</button><button type="button" class="btn outline" id="${P}_cancel">বাতিল</button></div><p class="subtext" id="${P}_msg"></p></div></div>`);

  pageIds.push(P);

  const grid=document.querySelector('#home .grid');
  if(grid){
    const after=[...grid.children].find(b=>(b.getAttribute('onclick')||'').includes("'"+cfg.afterPage+"'"));
    const html=`<button class="card" onclick="openPage('${P}')"><span class="icon">${cfg.icon}</span><h3>${cfg.title}</h3></button>`;
    if(after)after.insertAdjacentHTML('afterend',html);else grid.insertAdjacentHTML('beforeend',html);
  }

  function groupMap(list){
    const m=new Map();
    list.forEach(r=>{const k=r[K]||'অন্যান্য';if(!m.has(k))m.set(k,[]);m.get(k).push(r);});
    const g=[...m.entries()];
    g.forEach(x=>x[1].sort((a,b)=>a.no-b.no||a.t-b.t));
    g.sort((a,b)=>batchNum(b[0])-batchNum(a[0])||a[0].localeCompare(b[0],'bn'));
    return g;
  }

  function render(){
    if(!loaded)return;
    const q=norm($(P+'_search').value.trim()),adm=!!window.IS_ADMIN;
    const allG=groupMap(data);
    if(sel&&!allG.some(g=>g[0]===sel))sel='';
    if(cfg.chips){
      $(P+'_chips').innerHTML=data.length?
        `<button type="button" class="year-btn${sel===''?' active':''}" data-g="">সব (${bn(data.length)})</button>`+
        allG.map(([g,arr])=>`<button type="button" class="year-btn${sel===g?' active':''}" data-g="${esc(g)}">${esc(g)} (${bn(arr.length)})</button>`).join(''):'';
    }
    const pool=sel?data.filter(r=>(r[K]||'অন্যান্য')===sel):data;
    const found=pool.filter(r=>!q||norm(cfg.fields.map(f=>r[f.key]||'').join(' ')).includes(q));
    const groups=groupMap(found);
    $(P+'_list').innerHTML=`<div class="summary">👥 মোট ${bn(data.length)} জন${(q||sel)?` · দেখানো হচ্ছে ${bn(found.length)} জন`:''}</div>`+
    (!data.length?'<div class="empty">এখনো কোনো নাম যোগ করা হয়নি।</div>'
     :!found.length?'<div class="empty">অনুসন্ধানে কাউকে পাওয়া যায়নি।</div>'
     :groups.map(([g,arr])=>`<h3 class="section-title">${cfg.groupLabel}: ${esc(g)} (${bn(arr.length)} জন)</h3>`+arr.map(r=>{
        const h=card({title:r.name,lines:cfg.lines(r),phone:r.phone});
        return adm?h.replace(/<\/article>$/,`<div class="actions"><button type="button" class="adm-btn" data-edit="${esc(r.id)}">✏️ সম্পাদনা</button><button type="button" class="adm-btn del" data-del="${esc(r.id)}">🗑 মুছে ফেলুন</button></div></article>`):h;
     }).join('')).join(''));
  }

  if(cfg.chips){
    $(P+'_chips').addEventListener('click',e=>{
      const b=e.target.closest('.year-btn');if(!b)return;
      sel=b.dataset.g||'';render();
    });
  }

  function renderAdmin(){
    const box=$(P+'_admin');
    if(window.IS_ADMIN){
      box.innerHTML=`<div class="panel"><strong>🛠 অ্যাডমিন প্যানেল</strong><div class="btn-row"><button type="button" class="btn" id="${P}_add">➕ নতুন নাম যোগ করুন</button><button type="button" class="btn outline" id="${P}_out">লগআউট</button></div></div>`;
      $(P+'_add').onclick=()=>openModal(null);
      $(P+'_out').onclick=()=>window.GAL&&window.GAL.logout();
    }else if(loginOpen){
      box.innerHTML=`<div class="panel"><strong>🔐 অ্যাডমিন লগইন</strong><input id="${P}_email" class="input" type="email" placeholder="ইমেইল" autocomplete="username"><input id="${P}_pass" class="input" type="password" placeholder="পাসওয়ার্ড" autocomplete="current-password"><div class="btn-row"><button type="button" class="btn" id="${P}_in">লগইন</button><button type="button" class="btn outline" id="${P}_no">বাতিল</button></div><p class="subtext" id="${P}_lmsg"></p></div>`;
      $(P+'_no').onclick=()=>{loginOpen=false;renderAdmin();};
      $(P+'_in').onclick=async()=>{
        if(!window.GAL){$(P+'_lmsg').textContent='সংযোগ হচ্ছে, একটু পরে আবার চেষ্টা করুন।';return;}
        try{await window.GAL.login($(P+'_email').value.trim(),$(P+'_pass').value);}
        catch(e){$(P+'_lmsg').textContent='লগইন হয়নি। ইমেইল ও পাসওয়ার্ড যাচাই করুন।';}
      };
    }else{
      box.innerHTML=`<p class="subtext"><button type="button" class="gal-admin-link" id="${P}_link">🔐 অ্যাডমিন</button></p>`;
      $(P+'_link').onclick=()=>{loginOpen=true;renderAdmin();};
    }
  }

  function openModal(id){
    editId=id;const r=id?data.find(x=>x.id===id):null;
    $(P+'_title').textContent=r?'✏️ সম্পাদনা':'➕ নতুন নাম যোগ';
    cfg.fields.forEach(f=>{$(`${P}_f_${f.key}`).value=r?(r[f.key]||''):'';});
    if(!r&&sel&&sel!=='অন্যান্য')$(`${P}_f_${K}`).value=sel;
    $(P+'_dl').innerHTML=[...new Set(data.map(x=>x[K]).filter(Boolean))].map(v=>`<option value="${esc(v)}">`).join('');
    $(P+'_msg').textContent='';$(P+'_modal').hidden=false;
  }
  $(P+'_cancel').onclick=()=>{$(P+'_modal').hidden=true;};
  addEventListener('keydown',e=>{if(e.key==='Escape')$(P+'_modal').hidden=true;});
  $(P+'_save').onclick=async()=>{
    const v={};cfg.fields.forEach(f=>{v[f.key]=$(`${P}_f_${f.key}`).value.trim();});
    const msg=$(P+'_msg');
    const miss=cfg.fields.find(f=>f.req&&!v[f.key]);
    if(miss){msg.textContent=`"${miss.label}" লিখুন।`;return;}
    $(P+'_save').disabled=true;msg.textContent='সংরক্ষণ হচ্ছে...';
    try{
      if(editId)await updateDoc(doc(db,cfg.col,editId),v);
      else{
        const no=Math.max(0,...data.filter(x=>x[K]===v[K]).map(x=>x.no||0))+1;
        await addDoc(collection(db,cfg.col),{...v,no,createdAt:serverTimestamp()});
      }
      if(cfg.chips)sel=v[K];
      $(P+'_modal').hidden=true;
    }catch(e){console.error(e);msg.textContent='সংরক্ষণ হয়নি: '+(e.message||e);}
    $(P+'_save').disabled=false;
  };
  $(P+'_list').addEventListener('click',async e=>{
    const ed=e.target.closest('[data-edit]');if(ed){openModal(ed.dataset.edit);return;}
    const d=e.target.closest('[data-del]');if(!d)return;
    const r=data.find(x=>x.id===d.dataset.del);if(!r)return;
    if(!confirm(`"${r.name||'এই নাম'}" কে মুছে ফেলবেন?`))return;
    try{await deleteDoc(doc(db,cfg.col,r.id));}
    catch(err){console.error(err);alert('মুছতে ব্যর্থ: '+(err.message||err));}
  });
  $(P+'_search').addEventListener('input',render);
  addEventListener('adminchange',()=>{loginOpen=false;renderAdmin();render();});

  onSnapshot(collection(db,cfg.col),snap=>{
    data=snap.docs.map(d=>{
      const x=d.data(),r={id:d.id,no:Number(x.no)||0,t:x.createdAt&&x.createdAt.toMillis?x.createdAt.toMillis():0};
      cfg.fields.forEach(f=>{r[f.key]=(x[f.key]||'').toString().trim();});
      return r;
    });
    loaded=true;render();
  },err=>{
    console.error(cfg.col+' error:',err);
    $(P+'_list').innerHTML='<p class="empty">তালিকা লোড করা যায়নি। Firestore Rules যাচাই করুন।</p>';
  });

  renderAdmin();
  if(location.hash==='#'+P)showPage(P);
}

makeList({
  id:'jimmadar',col:'jimmadar',icon:'🧑‍🏫',title:'সালভিত্তিক জিম্মাদার',
  sub:'ব্যাচ / সাল অনুযায়ী জিম্মাদারদের তালিকা',
  searchPh:'নাম, ঠিকানা, ব্যাচ বা মোবাইল দিয়ে খুঁজুন...',
  afterPage:'members',groupKey:'batch',groupLabel:'ব্যাচ',chips:false,
  fields:[
    {key:'batch',label:'ব্যাচ নং / সাল',ph:'যেমন ১৪৪৫-৪৬ বা ২০২৪',req:true},
    {key:'name',label:'জিম্মাদারের নাম',ph:'নাম',req:true},
    {key:'address',label:'ঠিকানা',ph:'গ্রাম, থানা, জেলা'},
    {key:'phone',label:'মোবাইল নম্বর',ph:'01XXXXXXXXX'}],
  lines:r=>r.address?[ln('📍',r.address)]:[]
});

makeList({
  id:'hefz',col:'hefz',icon:'📖',title:'হেফজ সমাপনী তালিকা',
  sub:'সাল অনুযায়ী হেফজ ফারেগ ছাত্রদের তালিকা',
  searchPh:'নাম, পিতা, ঠিকানা বা মোবাইল দিয়ে খুঁজুন...',
  afterPage:'ifta',groupKey:'year',groupLabel:'সাল',chips:true,
  fields:[
    {key:'year',label:'সাল (হেফজ ফারেগের বছর)',ph:'যেমন ২০১০',req:true},
    {key:'name',label:'ছাত্রের নাম',ph:'নাম',req:true},
    {key:'father',label:'পিতার নাম',ph:'পিতার নাম'},
    {key:'address',label:'ঠিকানা',ph:'গ্রাম, থানা, জেলা'},
    {key:'phone',label:'মোবাইল নম্বর',ph:'01XXXXXXXXX'}],
  lines:r=>[...(r.father?[ln('👤 পিতা:',r.father)]:[]),...(r.address?[ln('📍',r.address)]:[])]
});

try{
  Object.assign(AR,{
    "সালভিত্তিক জিম্মাদার":"المسؤولون حسب السنة",
    "ব্যাচ / সাল অনুযায়ী জিম্মাদারদের তালিকা":"قائمة المسؤولين حسب الدفعة / السنة",
    "নাম, ঠিকানা, ব্যাচ বা মোবাইল দিয়ে খুঁজুন...":"ابحث بالاسم أو العنوان أو الدفعة أو الهاتف...",
    "হেফজ সমাপনী তালিকা":"قائمة المنهين لقسم الحفظ",
    "সাল অনুযায়ী হেফজ ফারেগ ছাত্রদের তালিকা":"قائمة خريجي قسم الحفظ حسب السنة",
    "নাম, পিতা, ঠিকানা বা মোবাইল দিয়ে খুঁজুন...":"ابحث بالاسم أو اسم الأب أو العنوان أو الهاتف...",
    "এখনো কোনো নাম যোগ করা হয়নি।":"لم تُضَف أسماء بعد.",
    "অনুসন্ধানে কাউকে পাওয়া যায়নি।":"لا توجد نتائج مطابقة للبحث."});
  AR_PAT.push(
    [/^ব্যাচ: (.+?)(?: \((.+?) জন\))?$/,m=>'الدفعة: '+m[1]+(m[2]?' ('+m[2]+')':'')],
    [/^সাল: (.+?)(?: \((.+?) জন\))?$/,m=>'السنة: '+m[1]+(m[2]?' ('+m[2]+')':'')]);
}catch(e){}
