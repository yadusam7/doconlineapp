const docs=[
{id:1,n:"Dr. Asha Rao",s:"General",e:"👩‍⚕️",r:4.9,x:12,f:15},
{id:2,n:"Dr. Kiran Shah",s:"Cardiology",e:"🫀",r:4.8,x:18,f:40},
{id:3,n:"Dr. Mei Lin",s:"Dermatology",e:"🧴",r:4.7,x:9,f:30},
{id:4,n:"Dr. Omar Khan",s:"Pediatrics",e:"🧸",r:4.9,x:14,f:25},
{id:5,n:"Dr. Priya Nair",s:"Mental Health",e:"🧠",r:4.8,x:11,f:35}];
const cats=[["General","🩺"],["Cardiology","🫀"],["Dermatology","🧴"],["Pediatrics","🧸"],["Mental Health","🧠"]];
const times=["09:00","10:30","12:00","14:30","16:00","18:00"];
let st=JSON.parse(localStorage.dc||'{"appts":[]}'),tab="home",cat=null,q="",pick=null,slot=null;
const save=()=>localStorage.dc=JSON.stringify(st);
const $=s=>document.querySelector(s);
const card=d=>`<div class="card"><div class="em">${d.e}</div><div class="i"><b>${d.n}</b><small>${d.s} · ${d.x} yrs</small><small><span class="star">★</span> ${d.r} · $${d.f}</small></div><button class="btn fill" onclick="book(${d.id})">Book</button></div>`;
const views={
home:()=>`<div class="hero"><h2 style="margin:0">Talk to a doctor now</h2><p>Video consult in under 10 minutes.</p><button class="btn" onclick="book(1)">Consult now</button></div>
<h2>Specialties</h2><div class="grid">${cats.map(c=>`<div class="cat" onclick="go('doctors','${c[0]}')"><span>${c[1]}</span>${c[0].split(' ')[0]}</div>`).join('')}</div>
<h2>Top doctors</h2>${docs.slice(0,3).map(card).join('')}`,
doctors:()=>`<input id="q" placeholder="Search doctors" value="${q}" oninput="q=this.value;list()"><div class="chips">${[null,...cats.map(c=>c[0])].map(c=>`<div class="chip ${c===cat?'on':''}" onclick="cat=${c?`'${c}'`:null};render()">${c||'All'}</div>`).join('')}</div><div id="list"></div>`,
book:()=>{const d=docs.find(x=>x.id==pick);return`<div class="card"><div class="em">${d.e}</div><div class="i"><b>${d.n}</b><small>${d.s}</small></div></div><h2>Pick a time (today)</h2><div class="chips">${times.map(t=>`<div class="chip ${t===slot?'on':''}" onclick="slot='${t}';render()">${t}</div>`).join('')}</div><button class="btn fill" style="width:100%;padding:15px" onclick="confirmBook()">Confirm · $${d.f}</button>`},
appts:()=>`${st.appts.length?st.appts.map((a,i)=>`<div class="card"><div class="em">📅</div><div class="i"><b>${a.n}</b><small>${a.s} · Today ${a.t}</small></div><button class="btn" onclick="st.appts.splice(${i},1);save();render()">Cancel</button></div>`).join(''):'<div class="empty">No appointments yet</div>'}`,
profile:()=>`<div class="card"><div class="avatar">A</div><div class="i"><b>Alex Morgan</b><small>alex@example.com</small></div></div><div class="card"><div class="i">Records, payments & settings coming soon</div></div>`};
const T={home:["Home","🏠"],doctors:["Doctors","🔍"],appts:["Visits","📅"],profile:["Profile","👤"]};
function list(){const r=docs.filter(d=>(!cat||d.s===cat)&&d.n.toLowerCase().includes(q.toLowerCase()));$('#list').innerHTML=r.map(card).join('')||'<div class="empty">No matches</div>'}
function render(){const v=tab==="book"?"book":tab;$('#title').textContent=v==="book"?"Book visit":T[v][0];$('#view').innerHTML=views[v]();if(v==="doctors")list();
$('#tabs').innerHTML=Object.entries(T).map(([k,[l,i]])=>`<button class="${k===tab?'on':''}" onclick="go('${k}')"><span>${i}</span>${l}</button>`).join('')}
function go(t,c){tab=t;if(c!==undefined)cat=c;render()}
function book(id){pick=id;slot=null;tab="book";render()}
function confirmBook(){if(!slot)return alert("Choose a time");const d=docs.find(x=>x.id==pick);st.appts.push({n:d.n,s:d.s,t:slot});save();go('appts')}
render();if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
