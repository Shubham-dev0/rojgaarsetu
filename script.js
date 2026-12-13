/* RojgaarSetu prototype – all data below is DEMO data stored in localStorage */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const W=['Sowing','Harvesting','Irrigation','Planting','Fertilizer Application','General Agricultural Work'];
const CR=['Paddy','Wheat','Maize','Mustard','Pulses'],SO=['Alluvial','Loamy','Clay','Sandy loam'],YN=['Yes','No','Seasonal'];
const T=(k,l,t='text',o)=>({k,l,t,o});
const base=[T('name','Full Name'),T('mobile','Mobile Number','tel'),T('village','Village','vil'),T('district','District')];
const land=[T('area','Land Area (Acres)','number'),T('water','Water Availability','select',YN),T('road','Road Connectivity','select',['Good','Average','Poor'])];
const loc=x=>`${x.village}, ${x.district}`;
const C={
 workers:{ic:'👷',add:'Register as Worker',tab:'Worker Listings',tp:'skills',pr:'wage',h:x=>x.name,
  f:[...base,T('skills','Skills','select',W),T('exp','Work Experience (years)','number'),T('wage','Expected Daily Wage (₹)','number'),T('avail','Availability','select',['Available now','Next week','Seasonal only'])],
  meta:x=>[['Skills',x.skills],['Experience',x.exp+' years'],['Wage','₹'+x.wage+'/day'],['Available',x.avail]]},
 jobs:{ic:'🌾',add:'Post Labour Requirement',tab:'Labour Requirements',tp:'work',pr:'wage',h:x=>`${x.work} – ${x.count} workers`,
  f:[...base,T('work','Type of Work','select',W),T('count','Workers Required','number'),T('start','Work Start Date','date'),T('dur','Work Duration (days)','number'),T('wage','Daily Wage Offered (₹)','number'),T('note','Additional Details','textarea')],
  meta:x=>[['Farmer',x.name],['Starts',x.start],['Duration',x.dur+' days'],['Wage','₹'+x.wage+'/day']]},
 crops:{ic:'🌽',add:'List My Crop',img:1,tp:'crop',pr:'price',h:x=>x.crop,
  f:[...base.slice(0,3),T('crop','Crop Name','select',CR),T('cat','Crop Category','select',['Cereal','Pulse','Oilseed']),T('qty','Available Quantity (Quintal)','number'),T('price','Expected Price per Quintal (₹)','number'),T('harvest','Harvest Date','date'),T('note','Crop Description','textarea')],
  meta:x=>[['Farmer',x.name],['Quantity',x.qty+' quintal'],['Price','₹'+x.price+'/quintal'],['Harvest',x.harvest]]},
 rent:{ic:'🏞️',add:'List Land for Rent',img:1,tp:'soil',pr:'rent',h:x=>`${x.area} acres for rent`,
  f:[...base,...land,T('rent','Expected Rent (₹ per month)','number'),T('soil','Soil Type','select',SO),T('note','Land Description','textarea')],
  meta:x=>[['Owner',x.name],['Rent','₹'+x.rent+'/month'],['Water',x.water],['Road',x.road]]},
 sale:{ic:'📜',add:'List Land for Sale',img:1,tp:'soil',pr:'price',h:x=>`${x.area} acres for sale`,
  f:[...base,...land,T('price','Expected Selling Price (₹)','number'),T('soil','Land Type','select',SO),T('note','Land Description','textarea')],
  meta:x=>[['Owner',x.name],['Price','₹'+Number(x.price).toLocaleString('en-IN')],['Water',x.water],['Road',x.road]]}
};
const MOD={
 labour:{ic:'👷',t:'Labour Connect',c:['jobs','workers'],d:'Farmers post work. Workers register and find jobs.'},
 crops:{ic:'🌾',t:'Crop Marketplace',c:['crops'],d:'List your crop. Buyers send offers. Compare and choose.'},
 rent:{ic:'🏞️',t:'Land Renting',c:['rent'],d:'Find land on rent or list your own land.'},
 sale:{ic:'📜',t:'Land Buy & Sell',c:['sale'],d:'Land listings show "Verification Pending" until real checks are done offline.'}
};
const ROLES={farmer:'Farmer',worker:'Agricultural Worker',buyer:'Buyer',landowner:'Landowner',agent:'Local Agent'};
const HI={nHome:'होम',nSvc:'सेवाएँ',nHow:'कैसे काम करता है',nAbout:'हमारे बारे में',nContact:'संपर्क',h1:'ग्रामीण लोगों को अवसरों से जोड़ना।',sub:'खेतिहर मज़दूर खोजें, अपनी फ़सल बेचें, किराये की ज़मीन ढूँढें और खरीदारों से सीधे जुड़ें।',cta1:'सेवाएँ देखें',cta2:'रोज़गारसेतु से जुड़ें',login:'लॉगिन',reg:'रजिस्टर'};

/* ---------- data ---------- */
function seed(){
 const d=o=>({id:uid(),owner:'demo',demo:1,status:'Active',...o}),G='Gaya';
 const crops=[
  d({name:'Ramesh Yadav',mobile:'9000000011',village:'Tekari',district:G,crop:'Paddy',cat:'Cereal',qty:120,price:2300,harvest:'2026-11-20',note:'Medium grain paddy, dry and clean.'}),
  d({name:'Anita Devi',mobile:'9000000012',village:'Manpur',district:G,crop:'Wheat',cat:'Cereal',qty:80,price:2400,harvest:'2026-04-15',note:'Good quality wheat.'}),
  d({name:'Suresh Prasad',mobile:'9000000013',village:'Belaganj',district:G,crop:'Mustard',cat:'Oilseed',qty:30,price:5600,harvest:'2026-03-10',note:'High oil content.',status:'Pending'}),
  d({name:'Mohan Singh',mobile:'9000000014',village:'Sherghati',district:G,crop:'Maize',cat:'Cereal',qty:60,price:2000,harvest:'2026-09-05',note:'Yellow maize.'})];
 const o=(i,n,p)=>({id:uid(),lid:crops[i].id,by:'demo',byName:n,price:p,t:Date.now(),acc:0});
 return{users:[],crops,
  workers:[d({name:'Ramesh Manjhi',mobile:'9000000001',village:'Bodh Gaya',district:G,skills:'Harvesting',exp:8,wage:450,avail:'Available now'}),d({name:'Sunita Devi',mobile:'9000000002',village:'Tekari',district:G,skills:'Planting',exp:5,wage:400,avail:'Next week'}),d({name:'Kailash Ram',mobile:'9000000003',village:'Wazirganj',district:G,skills:'Irrigation',exp:3,wage:380,avail:'Seasonal only'})],
  jobs:[d({name:'Dinesh Singh',mobile:'9000000004',village:'Manpur',district:G,work:'Harvesting',count:10,start:'2026-04-10',dur:7,wage:480,note:'Wheat harvest. Meals provided.'}),d({name:'Geeta Devi',mobile:'9000000005',village:'Belaganj',district:G,work:'Sowing',count:5,start:'2026-06-20',dur:4,wage:420,note:'Paddy sowing.'})],
  rent:[d({name:'Bhola Pandey',mobile:'9000000021',village:'Bodh Gaya',district:G,area:3,water:'Yes',road:'Good',rent:6000,soil:'Alluvial',note:'Tube well available.'}),d({name:'Lalita Devi',mobile:'9000000022',village:'Wazirganj',district:G,area:1.5,water:'Seasonal',road:'Average',rent:2500,soil:'Loamy',note:'Good for vegetables.'})],
  sale:[d({name:'Harihar Sharma',mobile:'9000000031',village:'Sherghati',district:G,area:4,water:'Yes',road:'Good',price:2400000,soil:'Alluvial',note:'Near main road.'}),d({name:'Rekha Kumari',mobile:'9000000032',village:'Tekari',district:G,area:2,water:'No',road:'Average',price:900000,soil:'Clay',note:'Rain-fed land.'})],
  saved:{},offers:[o(0,'Gaya Agro Traders',2250),o(0,'Bihar Rice Mill (demo)',2380),o(0,'Local Mandi Buyer',2310)],apps:[],enq:[],notes:[],act:[]};
}
let db=JSON.parse(localStorage.getItem('rs_db')||'null')||seed();
const save=()=>localStorage.setItem('rs_db',JSON.stringify(db));
let U=db.users.find(u=>u.mobile==localStorage.rs_user)||null;
let S={m:'labour',c:'jobs',q:'',tp:'',pr:'',dv:'ov',lang:localStorage.rs_lang||'en'};
const find=id=>{for(const c in C){const x=db[c].find(i=>i.id==id);if(x)return[c,x]}return[]};
const mine=c=>db[c].filter(x=>U&&x.owner==U.mobile);
const mySaved=()=>db.saved[U?.mobile]||[];
const note=(to,msg)=>{db.notes.push({to,msg,t:Date.now()});save()};
const act=msg=>{if(U){db.act.push({u:U.mobile,msg,t:Date.now()});save()}};
function toast(m,bad){const t=$('#toast');t.textContent=m;t.className='show'+(bad?' bad':'');clearTimeout(toast.h);toast.h=setTimeout(()=>t.className='',2600)}
function modal(h){$('#mbody').innerHTML=h;$('#modal').hidden=false}
const close=()=>$('#modal').hidden=true;

/* ---------- navigation, auth box, language ---------- */
function go(v,anchor){
 $$('.view').forEach(s=>s.hidden=s.id!='v-'+v);
 if(v=='svc')svc();if(v=='dash')dash();
 $('#menu').classList.remove('open');
 anchor?$('#'+anchor)?.scrollIntoView({behavior:'smooth'}):scrollTo(0,0);
}
function head(){
 $('#authbox').innerHTML=U?`<a data-a="go" data-id="dash"><b>📊 ${esc(U.name.split(' ')[0])}</b></a><button class="ghost" data-a="logout">Logout</button>`
  :`<button class="ghost" data-a="auth" data-id="login">${tr('login','Login')}</button> <button class="btn sm" data-a="auth" data-id="reg">${tr('reg','Register')}</button>`;
 const n=db.notes.filter(x=>U&&x.to==U.mobile).length;$('#bellN').textContent=n||'';
}
const tr=(k,en)=>S.lang=='hi'&&HI[k]?HI[k]:en;
function i18n(){$$('[data-i18n]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=tr(e.dataset.i18n,e.dataset.en)});$('#lang').textContent=S.lang=='hi'?'English':'हिंदी';head()}

/* ---------- forms ---------- */
function fld(f,v=''){
 const r=f.t=='textarea'?'':'required',n=`name="${f.k}" ${r}`;
 const inp=f.t=='select'?`<select ${n}><option value="">Select…</option>${f.o.map(o=>`<option ${o==v?'selected':''}>${o}</option>`).join('')}</select>`
  :f.t=='textarea'?`<textarea ${n} rows="3">${esc(v)}</textarea>`
  :`<input ${n} type="${f.t=='vil'?'text':f.t}" ${f.t=='vil'?'list="vil"':''} value="${esc(v)}" ${f.t=='tel'?'inputmode="numeric" maxlength="10"':''}>`;
 return `<label>${f.l}${inp}</label>`;
}
function valid(form){
 let ok=true;
 $$('[name]',form).forEach(i=>{
  const v=i.value.trim(),bad=(i.required&&!v)||(i.type=='tel'&&v&&!/^[6-9]\d{9}$/.test(v))||(i.type=='number'&&v&&+v<0)||(i.name=='password'&&v.length<4);
  i.classList.toggle('err',!!bad);if(bad)ok=false;
 });
 if(!ok)toast('Please check the red fields. Mobile number must be 10 digits.',1);
 return ok;
}
const data=form=>Object.fromEntries($$('[name]',form).filter(i=>i.type!='file').map(i=>[i.name,i.value.trim()]));

function openForm(c,id){
 if(!U)return needLogin();
 const x=id?find(id)[1]:(U.role=='agent'?{}:{name:U.name,mobile:U.mobile,village:U.village,district:U.district});
 modal(`<h2>${id?'Edit listing':C[c].add}</h2><form id="lf" data-c="${c}" data-id="${id||''}" novalidate><div class="two">${C[c].f.map(f=>fld(f,x[f.k])).join('')}</div>${C[c].img?'<label>Upload Image (small file)<input type="file" name="img" accept="image/*"></label>':''}<button class="btn big">${id?'Save changes':C[c].add}</button></form>`);
}
function needLogin(){toast('Please login or register first.',1);authForm('login')}
function authForm(m){
 const reg=m=='reg';
 modal(`<h2>${reg?'Create your account':'Login'}</h2><form id="af" data-m="${m}" novalidate>${reg?`<div class="two">${base.map(f=>fld(f)).join('')}</div><label>I am a<select name="role" required>${Object.entries(ROLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>`:fld(base[1])}<label>Password<input name="password" type="password" required></label><button class="btn big">${reg?'Register':'Login'}</button></form><p class="muted">${reg?'Already have an account? <a data-a="auth" data-id="login">Login</a>':'New here? <a data-a="auth" data-id="reg">Register</a>'}</p><p class="muted"><small>Prototype only. Passwords are stored in your browser for the demo. No real OTP.</small></p>`);
}
function readImg(form){return new Promise(r=>{const f=$('[name=img]',form)?.files[0];if(!f)return r(null);if(f.size>250000){toast('Image too large. Using no image.',1);return r(null)}const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)})}

document.addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target;if(!valid(f))return;const d=data(f);
 if(f.id=='lf'){
  const c=f.dataset.c,img=await readImg(f);
  if(f.dataset.id){const x=find(f.dataset.id)[1];Object.assign(x,d);if(img)x.img=img;toast('Listing updated.')}
  else{db[c].unshift({id:uid(),owner:U.mobile,by:U.mobile,status:'Active',...d,img});toast('Listing published.');act('Created '+C[c].add)}
  save();close();refresh();
 }else if(f.id=='af'){
  if(f.dataset.m=='reg'){
   if(db.users.some(u=>u.mobile==d.mobile))return toast('This mobile number is already registered.',1);
   const u={...d,by:U?.role=='agent'?U.mobile:null};db.users.push(u);save();
   if(U?.role=='agent'){act('Registered '+d.name);toast('User registered by agent.');close();return refresh()}
   U=u;localStorage.rs_user=u.mobile;toast('Welcome to RojgaarSetu!');
  }else{
   const u=db.users.find(u=>u.mobile==d.mobile&&u.password==d.password);
   if(!u)return toast('Mobile number or password is wrong.',1);
   U=u;localStorage.rs_user=u.mobile;toast('Login successful.');
  }
  close();head();go('dash');
 }else if(f.id=='of'){
  const[,x]=find(f.dataset.id);db.offers.push({id:uid(),lid:x.id,by:U.mobile,byName:U.name,price:+d.price,t:Date.now(),acc:0});
  note(x.owner,`${U.name} offered ₹${d.price}/quintal for your ${x.crop}.`);act(`Offer on ${x.crop}`);save();toast('Offer sent to the farmer.');close();refresh();
 }else if(f.id=='pf'){Object.assign(U,d);save();toast('Profile saved.');head();dash()}
 else if(f.id=='sf'){act('Support note: '+d.msg);toast('Support note saved.');close()}
});

/* ---------- services page ---------- */
function svc(){
 const M=MOD[S.m],c=C[S.c],tpOpts=c.f.find(f=>f.k==c.tp).o;
 $('#v-svc').innerHTML=`<div class="wrap"><h1>Our Services</h1>
 <div class="tabs">${Object.entries(MOD).map(([k,m])=>`<button class="${k==S.m?'on':''}" data-a="mod" data-id="${k}">${m.ic} ${m.t}</button>`).join('')}</div>
 <p class="muted">${M.d}</p>
 ${M.c.length>1?`<div class="tabs sub">${M.c.map(k=>`<button class="${k==S.c?'on':''}" data-a="col" data-id="${k}">${C[k].tab}</button>`).join('')}</div>`:''}
 <div class="filters"><input id="fq" placeholder="Search village, name or crop" value="${esc(S.q)}"><select id="ftp"><option value="">All types</option>${tpOpts.map(o=>`<option ${o==S.tp?'selected':''}>${o}</option>`).join('')}</select><input id="fpr" type="number" placeholder="Maximum price ₹" value="${S.pr}"><button class="btn" data-a="add">+ ${c.add}</button></div>
 <div id="grid" class="grid"></div></div>`;grid();
}
function grid(){
 const c=C[S.c],q=S.q.toLowerCase();
 const a=db[S.c].filter(x=>(!q||Object.values(x).filter(v=>typeof v=='string'&&v.length<120).join(' ').toLowerCase().includes(q))&&(!S.tp||x[c.tp]==S.tp)&&(!S.pr||+x[c.pr]<=+S.pr));
 $('#grid').innerHTML=a.length?a.map(card).join(''):`<div class="empty"><h3>No listings found</h3>Try another search, or add the first listing.</div>`;
}
function card(x){
 const c=C[S.c],me=U&&x.owner==U.mobile,sv=mySaved().includes(x.id);
 return `<article class="card"><div class="thumb">${x.img?`<img src="${x.img}" alt="">`:c.ic}<span class="b ${x.status}">${x.status}</span>${x.demo?'<span class="b demo">Demo</span>':''}<button class="heart" data-a="save" data-id="${x.id}" aria-label="Save">${sv?'♥':'♡'}</button></div>
 <div class="cb"><h3>${esc(c.h(x))}</h3><p class="loc">📍 ${esc(loc(x))}</p><dl>${c.meta(x).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>${S.c=='sale'?'<span class="vp">Verification Pending</span>':''}
 <div class="acts"><button class="btn sm" data-a="view" data-id="${x.id}">Details</button><button class="btn sm alt" data-a="contact" data-id="${x.id}">Contact</button>
 ${S.c=='crops'&&!me?`<button class="btn sm gold" data-a="offer" data-id="${x.id}">Make an Offer</button>`:''}${S.c=='jobs'&&U?.role=='worker'?`<button class="btn sm gold" data-a="apply" data-id="${x.id}">Apply</button>`:''}
 ${me?`<button class="btn sm alt" data-a="edit" data-id="${x.id}">Edit</button><button class="btn sm del" data-a="del" data-id="${x.id}">Delete</button>`:''}</div></div></article>`;
}
function detail(id){
 const[c,x]=find(id),me=U&&x.owner==U.mobile;
 const rows=C[c].f.filter(f=>f.k!='mobile'&&f.k!='note').map(f=>`<dt>${f.l}</dt><dd>${esc(x[f.k])}</dd>`).join('');
 let off='';
 if(c=='crops'){const os=db.offers.filter(o=>o.lid==id).sort((a,b)=>b.price-a.price);
  off=`<h3>Buyer offers (${os.length})</h3>${os.map((o,i)=>`<div class="offer ${i?'':'top'}"><span><b>₹${o.price}</b>/quintal · ${esc(o.byName)}${i?'':' · highest'}${o.acc?' · ✔ Accepted':''}</span>${me&&!o.acc&&x.status!='Completed'?`<button class="btn sm" data-a="accept" data-id="${o.id}">Accept</button>`:''}</div>`).join('')||'<p class="muted">No offers yet.</p>'}`}
 modal(`<h2>${esc(C[c].h(x))}</h2><p class="loc">📍 ${esc(loc(x))} ${x.demo?'· Demo listing':''}</p>${c=='sale'?'<span class="vp">Verification Pending</span>':''}<dl>${rows}</dl><p>${esc(x.note||'')}</p>${off}<div class="acts"><button class="btn" data-a="contact" data-id="${id}">Contact</button></div>`);
}
function contact(id){
 const[c,x]=find(id);
 if(U&&x.owner!=U.mobile&&x.owner!='demo'){db.enq.push({lid:id,by:U.mobile,t:Date.now()});note(x.owner,`${U.name} is interested in your ${C[c].add.replace(/^(List|Post|Register as) /,'')} listing.`)}
 else if(U&&x.owner=='demo'){db.enq.push({lid:id,by:U.mobile,t:Date.now()})}
 save();
 modal(`<h2>Contact ${esc(x.name)}</h2><p>📍 ${esc(loc(x))}<br>📞 ${esc(x.mobile)} <small class="muted">(demo number)</small></p><div class="acts"><a class="btn" href="tel:${esc(x.mobile)}">📞 Call</a><a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/91${esc(x.mobile)}?text=${encodeURIComponent('Hello, I saw your listing on RojgaarSetu.')}">💬 WhatsApp</a></div>`);
}

/* ---------- dashboard ---------- */
const cnt=(...cs)=>mySaved().filter(id=>cs.includes(find(id)[0])).length;
const enq=c=>db.enq.filter(e=>mine(c).some(x=>x.id==e.lid)).length;
const offersMine=()=>db.offers.filter(o=>mine('crops').some(x=>x.id==o.lid));
const ROLE={
 farmer:{st:[['Total Labour Requests',()=>mine('jobs').length],['My Crop Listings',()=>mine('crops').length],['Buyer Offers',()=>offersMine().length],['Saved Land Listings',()=>cnt('rent','sale')]],qa:[['jobs','Post Labour Requirement'],['crops','List My Crop'],['svc:rent','Find Land for Rent']]},
 worker:{st:[['Worker Profile',()=>mine('workers').length?'Active':'Not created'],['Available Jobs',()=>db.jobs.filter(j=>j.status=='Active').length],['My Applications',()=>db.apps.filter(a=>a.by==U.mobile).length],['Saved Jobs',()=>cnt('jobs')]],qa:[['workers','Create Worker Profile'],['svc:jobs','Browse Jobs']]},
 buyer:{st:[['Crops to Browse',()=>db.crops.filter(c=>c.status!='Completed').length],['My Offers',()=>db.offers.filter(o=>o.by==U.mobile).length],['Interested Farmers',()=>new Set(db.offers.filter(o=>o.by==U.mobile).map(o=>find(o.lid)[1]?.owner)).size],['Saved Listings',()=>mySaved().length]],qa:[['svc:crops','Browse Crops']]},
 landowner:{st:[['My Land Listings',()=>mine('rent').length+mine('sale').length],['Rental Enquiries',()=>enq('rent')],['Purchase Enquiries',()=>enq('sale')],['Active Listings',()=>[...mine('rent'),...mine('sale')].filter(x=>x.status=='Active').length]],qa:[['rent','List Land for Rent'],['sale','List Land for Sale']]},
 agent:{st:[['Users Registered',()=>db.users.filter(u=>u.by==U.mobile).length],['Listings Created',()=>Object.keys(C).reduce((n,c)=>n+mine(c).length,0)],['Support Notes',()=>db.act.filter(a=>a.u==U.mobile&&a.msg.startsWith('Support')).length]],qa:[['ag','Register New User'],['workers','Assist Worker'],['jobs','Assist Farmer (Labour)'],['crops','Help Create Crop Listing'],['rent','Help Create Land Listing'],['sale','Help Create Land Sale'],['sup','User Support']]}
};
function dash(){
 if(!U){go('home');return needLogin()}
 const R=ROLE[U.role],V=[['ov','🏠 Overview'],['my','📋 My Listings'],['sv','♥ Saved'],['nt','🔔 Notifications'],['pf','👤 Profile']];
 let body='';
 if(S.dv=='ov')body=`<h1>${ROLES[U.role]} Dashboard</h1><div class="stats">${R.st.map(([l,f])=>`<div class="stat"><b>${f()}</b><span>${l}</span></div>`).join('')}</div><h2>Quick actions</h2><div class="acts">${R.qa.map(([a,l])=>`<button class="btn" data-a="qa" data-id="${a}">${l}</button>`).join('')}</div><h2>Recent activity</h2><ul class="plain">${db.act.filter(a=>a.u==U.mobile).slice(-6).reverse().map(a=>`<li>${esc(a.msg)} <small class="muted">${new Date(a.t).toLocaleString()}</small></li>`).join('')||'<li class="muted">Nothing yet. Use a quick action to start.</li>'}</ul>`;
 if(S.dv=='my'){const rows=Object.keys(C).flatMap(c=>mine(c).map(x=>[c,x]));
  body=`<h1>My Listings</h1>${rows.length?`<div class="tblw"><table class="tbl"><tr><th>Listing</th><th>Location</th><th>Status</th><th>Actions</th></tr>${rows.map(([c,x])=>`<tr><td>${C[c].ic} ${esc(C[c].h(x))}</td><td>${esc(loc(x))}</td><td><select data-a="status" data-id="${x.id}">${['Active','Pending','Completed'].map(s=>`<option ${s==x.status?'selected':''}>${s}</option>`).join('')}</select></td><td class="acts"><button class="btn sm alt" data-a="view" data-id="${x.id}">View</button><button class="btn sm alt" data-a="edit" data-id="${x.id}">Edit</button><button class="btn sm del" data-a="del" data-id="${x.id}">Delete</button></td></tr>`).join('')}</table></div>`:'<div class="empty">You have no listings yet.</div>'}`}
 if(S.dv=='sv')body=`<h1>Saved Listings</h1><ul class="plain">${mySaved().map(id=>find(id)).filter(a=>a[0]).map(([c,x])=>`<li>${C[c].ic} ${esc(C[c].h(x))} · ${esc(loc(x))} <button class="btn sm alt" data-a="view" data-id="${x.id}">View</button></li>`).join('')||'<li class="muted">Tap ♡ on any listing to save it.</li>'}</ul>`;
 if(S.dv=='nt')body=`<h1>Notifications</h1><ul class="plain">${db.notes.filter(n=>n.to==U.mobile).reverse().map(n=>`<li>${esc(n.msg)} <small class="muted">${new Date(n.t).toLocaleString()}</small></li>`).join('')||'<li class="muted">No notifications.</li>'}</ul>`;
 if(S.dv=='pf')body=`<h1>My Profile</h1><form id="pf" class="box" novalidate><div class="two">${[base[0],base[2],base[3]].map(f=>fld(f,U[f.k])).join('')}<label>Mobile Number<input value="${esc(U.mobile)}" disabled></label></div><button class="btn">Save profile</button></form>`;
 if(S.dv=='ag')body=`<h1>Register New User</h1><p class="muted">Help someone who cannot use a smartphone.</p><button class="btn" data-a="auth" data-id="reg">Open registration form</button>`;
 $('#v-dash').innerHTML=`<div class="dash"><aside class="side"><p>${esc(U.name)}<br>${ROLES[U.role]}</p>${V.map(([k,l])=>`<button class="${k==S.dv?'on':''}" data-a="dv" data-id="${k}">${l}</button>`).join('')}</aside><div class="dmain">${body}</div></div>`;
}
function refresh(){head();if(!$('#v-svc').hidden)grid();if(!$('#v-dash').hidden)dash()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;
 if(a=='go'){const[v,h]=id.split('#');go(v,h)}
 else if(a=='svc'){const[m,c]=id.split(':');S={...S,m,c,q:'',tp:'',pr:''};go('svc')}
 else if(a=='mod'){S.m=id;S.c=MOD[id].c[0];S.tp='';svc()}
 else if(a=='col'){S.c=id;S.tp='';svc()}
 else if(a=='add')openForm(S.c);
 else if(a=='auth')authForm(id);
 else if(a=='close')close();
 else if(a=='lang'){S.lang=S.lang=='hi'?'en':'hi';localStorage.rs_lang=S.lang;i18n()}
 else if(a=='logout'){U=null;localStorage.removeItem('rs_user');head();go('home');toast('Logged out.')}
 else if(a=='view')detail(id);
 else if(a=='contact')contact(id);
 else if(a=='save'){if(!U)return needLogin();const s=db.saved[U.mobile]||=[];const i=s.indexOf(id);i<0?s.push(id):s.splice(i,1);save();toast(i<0?'Saved.':'Removed from saved.');refresh()}
 else if(a=='offer'){if(!U)return needLogin();const[,x]=find(id);modal(`<h2>Make an offer for ${esc(x.crop)}</h2><p class="muted">Farmer asks ₹${x.price} per quintal.</p><form id="of" data-id="${id}" novalidate><label>Your price per quintal (₹)<input name="price" type="number" required></label><button class="btn big">Send Offer</button></form>`)}
 else if(a=='accept'){const o=db.offers.find(o=>o.id==id);o.acc=1;const x=find(o.lid)[1];x.status='Completed';note(o.by,`Your offer of ₹${o.price} for ${x.crop} was accepted.`);act('Accepted offer on '+x.crop);save();toast('Offer accepted. Listing marked Completed.');detail(x.id);refresh()}
 else if(a=='apply'){if(db.apps.some(p=>p.lid==id&&p.by==U.mobile))return toast('You already applied.',1);const[,x]=find(id);db.apps.push({lid:id,by:U.mobile});note(x.owner,`${U.name} applied for your ${x.work} work.`);act('Applied for '+x.work);save();toast('Application sent.')}
 else if(a=='edit'){close();openForm(find(id)[0],id)}
 else if(a=='del'){if(confirm('Delete this listing?')){const c=find(id)[0];db[c]=db[c].filter(x=>x.id!=id);save();toast('Listing deleted.');refresh()}}
 else if(a=='notes'){if(!U)return needLogin();S.dv='nt';go('dash')}
 else if(a=='dv'){S.dv=id;dash()}
 else if(a=='qa'){
  if(id.startsWith('svc:')){S={...S,m:id.slice(4)=='jobs'?'labour':id.slice(4),c:id.slice(4),q:'',tp:'',pr:''};go('svc')}
  else if(id=='ag'){S.dv='ag';dash()}
  else if(id=='sup')modal(`<h2>User Support</h2><form id="sf" novalidate><label>Note about the help you gave<textarea name="msg" required rows="4"></textarea></label><button class="btn big">Save note</button></form>`);
  else openForm(id)}
});
document.addEventListener('input',e=>{
 if(e.target.id=='fq'){S.q=e.target.value;grid()}if(e.target.id=='fpr'){S.pr=e.target.value;grid()}
});
document.addEventListener('change',e=>{
 const t=e.target;if(t.id=='ftp'){S.tp=t.value;grid()}
 if(t.dataset.a=='status'){find(t.dataset.id)[1].status=t.value;save();toast('Status updated.')}
});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$('#modal').addEventListener('click',e=>{if(e.target.id=='modal')close()});
document.addEventListener('keydown',e=>{if(e.key=='Escape')close()});
save();i18n();
