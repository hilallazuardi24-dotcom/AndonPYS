const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const A=Array.from({length:18},(_,i)=>"A"+(i+1)),B=Array.from({length:27},(_,i)=>"B"+(i+1)),LN=[...A,...B];
const IS=["Material","Mesin","Tooling","Quality issue"],T=[0],WHO=["Supervisor"];
const pad=n=>String(n).padStart(2,"0"),dstr=t=>{const x=new Date(t);return x.getFullYear()+"-"+pad(x.getMonth()+1)+"-"+pad(x.getDate())},day=n=>dstr(Date.now()-n*864e5),r1=x=>Math.round(x*10)/10;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let speed=1,cur="andon",M="";
const el=ts=>(Date.now()-ts)/6e4*speed;
const fmt=m=>{const s=Math.floor(m*60);return(s>=3600?Math.floor(s/3600)+":":"")+pad(Math.floor(s%3600/60))+":"+pad(s%60)};
function seed(){let s=7;const r=()=>(s=s*16807%2147483647)/2147483647,ev=[],nz={A:[],B:[]},ls={};
LN.forEach(l=>ls[l]=.5+r()*1.5);["A","B"].forEach(g=>{for(let i=0;i<400;i++)nz[g].push([r(),r()])});
for(let d=399;d>=0;d--){const ds=day(d);LN.forEach(l=>{const n=Math.floor(r()*2*ls[l]);for(let i=0;i<n;i++){const q=Math.floor(r()**1.5*4),dur=Math.round(4+r()*r()*50*(q==1?1.4:1));ev.push({date:ds,line:l,area:l[0],issue:IS[q],dur,resp:r1(.5+r()*.3*dur),note:""})}})}
return{ev,nz}}
const SEED=seed();let S;try{S=JSON.parse(localStorage.getItem("dt8"))}catch(e){}if(!S||!S.user)S={open:[],al:[],tgt:4,seq:1000,user:[]};
const EV=SEED.ev.concat(S.user);let IX=null;const addEv=e=>{S.user.push(e);EV.push(e);IX=null};
const save=()=>{try{localStorage.setItem("dt8",JSON.stringify(S))}catch(e){}};
const ix=()=>{if(!IX){IX={};EV.forEach(e=>{const k=e.date+e.area;IX[k]=(IX[k]||0)+e.dur})}return IX};
function stat(g,o){if(!g){const a=stat("A",o),b=stat("B",o);return{dt:(a.dt*18+b.dt*27)/45,oee:(a.oee*18+b.oee*27)/45,out:a.out+b.out}}
const n=g=="A"?18:27,dt=(ix()[day(o)+g]||0)/(480*n)*100,z=SEED.nz[g][o];return{dt,oee:92-dt*2.2+(z[0]-.5)*4,out:Math.round(n*700*(1-dt/100)*(.96+z[1]*.04))}}
const cor=(a,b)=>{const n=a.length,ma=a.reduce((x,y)=>x+y)/n,mb=b.reduce((x,y)=>x+y)/n;let s=0,x=0,y=0;a.forEach((v,i)=>{s+=(v-ma)*(b[i]-mb);x+=(v-ma)**2;y+=(b[i]-mb)**2});return s/Math.sqrt(x*y||1)};
const rl=r=>r<-.5?"negatif kuat":r<-.25?"negatif sedang":r>.5?"positif kuat":r>.25?"positif sedang":"lemah";
const bars=l=>{const mx=Math.max(S.tgt*1.6,...l.map(x=>x[1]));return l.map(([a,v])=>`<div class="br"><span>${a}</span><div class="tr"><i class="${v>S.tgt?"bd":"gd"}" style="width:${Math.min(100,v/mx*100)}%"></i><b style="left:${S.tgt/mx*100}%"></b></div><em>${v.toFixed(1)}%</em></div>`).join("")};
const av=(a,f)=>a.reduce((p,x)=>p+f(x),0)/a.length,MN=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
function dash(){const P=$("#per").value,G=$("#fl").value,nw=new Date(),N=P=="d"?1:P=="m"?nw.getDate():P=="y"?Math.floor((nw-new Date(nw.getFullYear(),0,1))/864e5)+1:+P,
LS=LN.filter(l=>!G||l[0]==G),fr=day(N-1),ev=EV.filter(e=>e.date>=fr&&(!G||e.area==G)),sum=a=>a.reduce((p,e)=>p+e.dur,0),cap=c=>480*N*c,pc=(f,c)=>sum(ev.filter(f))/cap(c)*100,
tot=sum(ev),dtp=tot/cap(LS.length)*100,rp=ev.length?av(ev,e=>e.resp):0,bl={};ev.forEach(e=>bl[e.line]=(bl[e.line]||0)+e.dur);
const dO=P=="d"?[6,5,4,3,2,1,0]:[...Array(N)].map((_,i)=>N-1-i),sd=dO.map(o=>stat(G||null,o)),gr={};
dO.forEach((o,i)=>{const k=P=="y"?day(o).slice(5,7):day(o).slice(5);(gr[k]=gr[k]||[]).push(sd[i])});
const st=Object.entries(gr).map(([k,a])=>({l:P=="y"?MN[+k-1]:k,dt:av(a,x=>x.dt),oee:av(a,x=>x.oee)})),
pr=IS.map(k=>{const f=ev.filter(e=>e.issue==k);return[k,sum(f),f.length,f.length?av(f,e=>e.resp):0]}).sort((a,b)=>b[1]-a[1]);let cu=0;
const W=640,H=210,p=32,mx=Math.max(S.tgt*1.5,...st.map(x=>x.dt))*1.1,X=i=>p+i*(W-2*p)/Math.max(1,st.length-1),Y1=v=>H-p-v/mx*(H-2*p),Y2=v=>H-p-Math.max(0,Math.min(1,(v-60)/40))*(H-2*p),
ln=(f,c)=>`<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${st.map((x,i)=>X(i)+","+f(x)).join(" ")}"/>`;
const svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Tren DT persen dan OEE"><line x1="${p}" x2="${W-p}" y1="${Y1(S.tgt)}" y2="${Y1(S.tgt)}" stroke="var(--tx)" stroke-dasharray="5 4"/><text x="${p+4}" y="${Y1(S.tgt)-5}" font-size="11" fill="var(--tx)">Batas atas ${S.tgt}%</text>${ln(x=>Y1(x.dt),"var(--bad)")}${ln(x=>Y2(x.oee),"var(--bl)")}${st.map((x,i)=>i%Math.ceil(st.length/7)?"":`<text x="${X(i)}" y="${H-10}" font-size="11" text-anchor="middle" fill="var(--mu)">${x.l}</text>`).join("")}</svg><span class="tag" style="color:var(--bad)">DT %</span> <span class="tag" style="color:var(--bl)">OEE % (skala 60–100)</span>`;
const cl=(G?[G]:["A","B"]).map(g=>{const s=dO.map(o=>stat(g,o)),a=cor(s.map(x=>x.dt),s.map(x=>x.oee)),b=cor(s.map(x=>x.dt),s.map(x=>x.out));return`<tr><td>Area ${g}</td><td>${a.toFixed(2)} <span class="mu">(${rl(a)})</span></td><td>${b.toFixed(2)} <span class="mu">(${rl(b)})</span></td></tr>`}).join("");
$("#tm").textContent="= "+(S.tgt*4.8).toFixed(1)+" menit per 8 jam kerja per line";
$("#dc").innerHTML=`<p class="mu">Periode ${fr} s.d. ${day(0)} (${N} hari). DT % = menit downtime dibagi (480 menit × jumlah line × jumlah hari); 480 menit = 8 jam kerja.</p><div class="g g4"><div class="k"><b>${dtp.toFixed(1)}%</b><span>DT rata-rata (batas ${S.tgt}%)</span></div><div class="k"><b>${tot.toFixed(0)} mnt</b><span>Total downtime</span></div><div class="k"><b>${rp.toFixed(1)} mnt</b><span>Rata-rata waktu respon</span></div><div class="k"><b>${av(sd,x=>x.oee).toFixed(1)}%</b><span>OEE rata-rata</span></div></div>
<div class="g g2" style="margin-top:14px"><div class="c"><h3>DT % per area</h3>${bars(["A","B"].filter(g=>!G||g==G).map(g=>["Area "+g,pc(e=>e.area==g,g=="A"?18:27)]))}<h3 style="margin-top:14px">DT % per issue</h3>${bars(IS.map(k=>[k,pc(e=>e.issue==k,LS.length)]))}<h3 style="margin-top:14px">Rata-rata waktu respon per issue</h3>${(m=>pr.slice().sort((a,b)=>b[3]-a[3]).map(([k,,n,r])=>`<div class="br"><span>${k}</span><div class="tr"><i style="width:${r/m*100}%;background:var(--bl)"></i></div><em style="white-space:nowrap">${r.toFixed(1)} mnt</em></div>`).join(""))(Math.max(1,...pr.map(x=>x[3])))}<p class="mu">Waktu dari Andon menyala sampai pengawas tiba.</p></div>
<div class="c"><h3>10 line dengan DT tertinggi (garis hitam = batas atas)</h3>${bars(LS.map(l=>[l,(bl[l]||0)/cap(1)*100]).sort((a,b)=>b[1]-a[1]).slice(0,10))}</div></div>
<div class="c"><h3>Tren ${P=="y"?"bulanan":"harian"}: DT % vs OEE</h3>${svg}</div>
<div class="g g2"><div class="c"><h3>Korelasi DT % dengan kinerja (data harian)</h3><table><tr><th>Area</th><th>DT vs OEE (r)</th><th>DT vs output (r)</th></tr>${cl}</table><p class="mu">Nilai r mendekati −1 berarti kenaikan downtime menurunkan OEE atau output.</p></div>
<div class="c"><h3>Pareto issue</h3><table><tr><th>Issue</th><th>Menit</th><th>Kejadian</th><th>Respon rata-rata</th><th>Kum.</th></tr>${pr.map(([k,v,n,r])=>{cu+=v;return`<tr><td>${k}</td><td>${v}</td><td>${n}</td><td>${r.toFixed(1)} mnt</td><td>${tot?(cu/tot*100).toFixed(0):0}%</td></tr>`}).join("")}</table></div></div>`}
const open_=l=>S.open.find(o=>o.line==l);
const over=()=>LN.filter(l=>{const o=open_(l);return EV.filter(e=>e.line==l&&e.date==day(0)).reduce((p,e)=>p+e.dur,0)+(o?el(o.t0):0)>S.tgt/100*480});
const warn=()=>{const v=over();return v.length?`<div class="wr"><b>Peringatan:</b> ${v.join(", ")} melewati batas DT ${S.tgt}% hari ini.</div>`:""};
const tile=l=>{const o=open_(l);return`<button class="t ${o?(o.st=="call"?"c":"r"):""}" data-l="${l}" ${o?`data-lv="${o.lv}"`:""}><b>${l}</b><small>${o?esc(o.issue)+(o.st=="call"?" · menunggu":" · ditangani"):"Normal"}</small>${o?`<span class="tm" data-t="${l}"></span>`:""}</button>`};
const andon=()=>{$("#ab").innerHTML=warn();$("#aa").innerHTML=A.map(tile).join("");$("#bb").innerHTML=B.map(tile).join("");tick()};
function mon(){const a=$("#mA").value,i=$("#mI").value,all=S.open,o=all.filter(x=>(!a||x.area==a)&&(!i||x.issue==i)).sort((x,y)=>x.t0-y.t0),cn=all.filter(x=>x.st=="call").length;
$("#mb2").innerHTML=warn()+`<div class="g g4" style="margin-bottom:14px"><div class="k"><b>${all.length}</b><span>Andon menyala</span></div><div class="k"><b>${cn}</b><span>Menunggu pengawas</span></div><div class="k"><b>${all.length-cn}</b><span>Sedang ditangani</span></div><div class="k"><b>${45-all.length}</b><span>Line normal</span></div></div><div class="c">${IS.map(k=>`<span class="tag">${k}: ${all.filter(x=>x.issue==k).length}</span>`).join(" ")}</div>`;
$("#mt").innerHTML=`<div class="c ov">${o.length?`<table><tr><th>Line</th><th>Issue</th><th>Status</th><th>Durasi</th><th>Waktu respon</th><th></th></tr>${o.map(x=>`<tr><td><b>${x.line}</b></td><td>${esc(x.issue)}</td><td><span class="tag ${x.st=="call"?"c":"r"}">${x.st=="call"?"Menunggu pengawas":"Sedang ditangani"}</span></td><td data-t="${x.line}"></td><td>${x.st=="call"?"belum":fmt(x.resp)}</td><td><button class="btn o" data-l="${x.line}">Buka</button></td></tr>`).join("")}</table>`:'<p class="mu">Tidak ada Andon yang menyala. Semua line normal.</p>'}</div>`;lg();tick()}
const lg=()=>{const e=$("#lg");if(e)e.innerHTML=S.al.slice(0,8).map(a=>`<div class="al l${a.lv}"><b>${a.to}</b> ${a.t}<br>${esc(a.msg)}</div>`).join("")||'<span class="mu">Belum ada notifikasi.</span>'};
function toast(a){const d=document.createElement("div");d.innerHTML=`<b>Andon → ${a.to}</b><br>${esc(a.msg)}`;$("#toast").append(d);setTimeout(()=>d.remove(),6000)}
function beep(){try{const c=new AudioContext(),o=c.createOscillator();o.connect(c.destination);o.frequency.value=880;o.start();o.stop(c.currentTime+.25)}catch(e){}}
function tick(){let ch=0;S.open.forEach(o=>{const m=el(o.t0);while(o.lv<1&&m>=T[o.lv]){const a={t:new Date().toLocaleTimeString("id-ID"),lv:o.lv+1,to:WHO[o.lv],msg:o.line+": issue "+o.issue+(o.lv?" belum selesai":" – Andon menyala")};o.lv++;S.al.unshift(a);toast(a);chime();ch=1}
const t=document.querySelector('.t[data-l="'+o.line+'"]');if(t)t.dataset.lv=o.lv});
$$("[data-t]").forEach(x=>{const o=open_(x.dataset.t);if(o)x.textContent=fmt(el(o.t0))});if(ch){save();lg()}}
function modal(l){const o=open_(l);M=l;let h=`<h3>${l}${o?" · "+esc(o.issue):""}</h3>`;
if(!o)h+=`<p>Pilih jenis issue untuk menyalakan Andon. Timer downtime langsung berjalan.</p><div class="is">${IS.map(i=>`<button class="btn y" data-i="${i}">${i}</button>`).join("")}</div>`;
else if(o.st=="call")h+=`<p>Andon menyala selama <b>${fmt(el(o.t0))}</b>. Tekan saat pengawas tiba untuk mencatat waktu respon.</p><p><button class="btn y" data-a="resp">Pengawas tiba (catat respon)</button></p><p><button class="btn o" data-a="cancel">Batalkan (salah tekan)</button></p>`;
else h+=`<p>Waktu respon tercatat <b>${fmt(o.resp)}</b>. Tekan setelah issue selesai untuk menghentikan timer.</p><label for="nt">Catatan penyelesaian</label><input id="nt" placeholder="Contoh: material sudah diisi"><p><button class="btn y" data-a="done">Issue selesai (hentikan timer)</button></p>`;
$("#mb").innerHTML=h+`<button class="btn o" data-a="x">Tutup</button>`;$("#md").hidden=false}
$("#mb").onclick=e=>{const b=e.target.closest("button");if(!b)return;const o=open_(M),d=b.dataset;
if(d.i)S.open.push({line:M,area:M[0],issue:d.i,t0:Date.now(),st:"call",lv:0,resp:0});
else if(d.a=="resp"&&o){o.st="resp";o.resp=r1(el(o.t0))}
else if(d.a=="cancel")S.open=S.open.filter(x=>x!=o);
else if(d.a=="done"&&o){addEv({id:++S.seq,date:dstr(o.t0),line:o.line,area:o.area,issue:o.issue,dur:r1(Math.max(.1,el(o.t0))),resp:o.resp,note:$("#nt").value.trim()});S.open=S.open.filter(x=>x!=o)}
$("#md").hidden=true;save();go(cur);tick()};
$("#md").onclick=e=>{if(e.target.id=="md")$("#md").hidden=true};
document.addEventListener("click",e=>{const b=e.target.closest("[data-l]");if(b)modal(b.dataset.l)});
$("#sim").onclick=()=>{const f=LN.filter(l=>!open_(l));if(!f.length)return;S.open.push({line:f[Math.floor(Math.random()*f.length)],issue:IS[Math.floor(Math.random()*4)],t0:Date.now(),st:"call",lv:0,resp:0});S.open.at(-1).area=S.open.at(-1).line[0];save();go(cur);tick()};
$("#dm").onchange=e=>{speed=e.target.checked?60:1};
$("#mI").innerHTML='<option value="">Semua</option>'+IS.map(i=>`<option>${i}</option>`).join("");$("#mA").onchange=$("#mI").onchange=mon;
$("#tg").value=S.tgt;$("#tg").onchange=e=>{S.tgt=+e.target.value||4;save();dash()};$("#per").onchange=$("#fl").onchange=dash;
const PH=["1. Pemicu","2. Respon","3. Pelaporan","4. Monitoring","5. Penutupan / eskalasi"],SW=[
["Leader Line","Line berhenti karena material, mesin, tooling, atau quality issue","Tekan nama line di Andon dan pilih jenis issue; timer DT mulai","Jelaskan kendala singkat ke pengawas","Pantau status line di tablet","Konfirmasi line siap jalan setelah issue selesai"],
["Pengawas (PIC Andon)","Terima notifikasi dan lihat line menyala di tab Monitoring","Datang ke line, tekan Andon: waktu respon tercatat","Panggil pihak terkait sesuai issue","Pantau durasi dan status di Monitoring","Tekan Andon lagi saat issue selesai: DT berhenti, isi catatan"],
["Pihak pendukung (Material, Maintenance, Tooling, QA)","Dipanggil pengawas sesuai jenis issue","Tangani: pasok material, perbaiki mesin, ganti tooling, atau sortir kualitas","Informasikan estimasi selesai ke pengawas","","Serahkan line ke produksi"]];
$("#sw").innerHTML="<table><tr><th>Peran</th>"+PH.map(p=>`<th>${p}</th>`).join("")+"</tr>"+SW.map(r=>"<tr>"+r.map((c,i)=>i&&!c?'<td class="no"></td>':`<td>${c}</td>`).join("")+"</tr>").join("")+"</table>";
const DL={save:async({filename,data})=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}};
const expSel=()=>{const f=$("#xf").value,t=$("#xt").value,a=$("#xa").value,i=$("#xi").value;return{f,t,rows:EV.filter(e=>e.date>=f&&e.date<=t&&(!a||e.area==a)&&(!i||e.issue==i)).sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:x.line.localeCompare(y.line,"id",{numeric:true}))}};
function expv(){const{rows}=expSel();$("#xn").textContent=rows.length+" kejadian downtime pada rentang ini";$("#xg").hidden=!DL;
$("#xp").innerHTML=rows.length?"<h3>Pratinjau (10 baris pertama)</h3><table><tr><th>Tanggal</th><th>Line</th><th>Issue</th><th>Durasi (mnt)</th><th>DT % dari 8 jam</th><th>Respon (mnt)</th></tr>"+rows.slice(0,10).map(e=>`<tr><td>${e.date}</td><td>${e.line}</td><td>${esc(e.issue)}</td><td>${e.dur}</td><td>${(e.dur/4.8).toFixed(2)}%</td><td>${e.resp}</td></tr>`).join("")+"</table>":""}
async function expgo(){const{rows,f,t}=expSel(),m=$("#xm");if(!rows.length){m.textContent="Tidak ada data pada rentang ini.";return}if(typeof XLSX=="undefined"){m.textContent="Pustaka Excel belum termuat. Muat ulang halaman.";return}
const nd=Math.max(1,Math.round((new Date(t)-new Date(f))/864e5)+1),wb=XLSX.utils.book_new(),grp=k=>{const o={};rows.forEach(e=>{const x=o[e[k]]=o[e[k]]||{m:0,n:0,r:0};x.m+=e.dur;x.n++;x.r+=e.resp});return o},sh=(n,a)=>XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(a),n);
sh("Data Downtime",rows.map(e=>({"Tanggal":e.date,"Line":e.line,"Area":e.area,"Issue":e.issue,"Durasi DT (menit)":e.dur,"DT (% dari 8 jam)":+(e.dur/4.8).toFixed(2),"Waktu respon (menit)":e.resp,"Catatan":e.note||""})));
const gl=grp("line"),gi=grp("issue");
sh("Ringkasan per Line",Object.keys(gl).sort((a,b)=>a.localeCompare(b,"id",{numeric:true})).map(k=>({"Line":k,"Kejadian":gl[k].n,"Total DT (menit)":r1(gl[k].m),"DT (% dari 8 jam)":+(gl[k].m/(480*nd)*100).toFixed(2),"Respon rata-rata (menit)":r1(gl[k].r/gl[k].n)})));
sh("Ringkasan per Issue",Object.keys(gi).map(k=>({"Issue":k,"Kejadian":gi[k].n,"Total DT (menit)":r1(gi[k].m),"Respon rata-rata (menit)":r1(gi[k].r/gi[k].n)})));
try{await DL.save({filename:"downtime_"+f+"_sd_"+t+".xlsx",data:XLSX.write(wb,{bookType:"xlsx",type:"array"})});m.textContent="File dikirim ke unduhan."}catch(e){m.textContent=e&&e.code=="declined"?"Unduhan dibatalkan.":"Gagal menyimpan file: "+(e&&e.message||e)}}
$("#xi").innerHTML='<option value="">Semua</option>'+IS.map(i=>`<option>${i}</option>`).join("");$("#xf").value=day(0).slice(0,8)+"01";$("#xt").value=day(0);
$("#xf").onchange=$("#xt").onchange=$("#xa").onchange=$("#xi").onchange=expv;$("#xb").onclick=expgo;
const TB=[["andon","Andon"],["mon","Monitoring"],["dash","Dashboard"],["exp","Export Excel"],["sop","SOP"]];
$("#nv").innerHTML=TB.map(t=>`<button data-t2="${t[0]}">${t[1]}</button>`).join("");$("#nv").onclick=e=>e.target.dataset.t2&&go(e.target.dataset.t2);
function go(t){cur=t;TB.forEach(x=>{$("#"+x[0]).hidden=x[0]!=t});$$("#nv button").forEach(b=>b.classList.toggle("on",b.dataset.t2==t));({andon,mon,dash,exp:expv}[t]||(()=>{}))();if(location.hash!="#"+t)try{history.replaceState(null,"","#"+t)}catch(e){}}
let AC=null,bzT=0;const ac=()=>{try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume()}catch(e){}return AC};
function buzz(f,d,v){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type="square";o.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+d);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d)}
function chime(){if(S.mute)return;const c=ac();if(!c)return;[[660,0],[880,.18]].forEach(([f,t])=>{const o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.12,c.currentTime+t+.03);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+.3);o.connect(g);g.connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+.32)})}
function buzzer(){if(S.mute)return;const n=Date.now();if(S.open.some(o=>o.st=="call")){if(n-bzT>=700){bzT=n;buzz(900,.3,.3)}}else if(S.open.length){if(n-bzT>=3000){bzT=n;buzz(500,.5,.05)}}}
const bzl=()=>$("#bz").textContent=S.mute?"Bunyi: mati":"Bunyi: nyala";bzl();$("#bz").onclick=()=>{S.mute=!S.mute;save();bzl();ac()};document.addEventListener("click",ac);
setInterval(tick,1000);setInterval(buzzer,250);go(TB.some(t=>"#"+t[0]==location.hash)?location.hash.slice(1):"andon");
