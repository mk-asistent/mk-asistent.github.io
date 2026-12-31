// Archero → Dnes: zaškrtávání, ukládání přes napodobený motor, dvě zařízení, výpadek, starý motor. Spuštění: NODE_PATH=…/kbz_tipovacka/testy/node_modules node testy/test_archero_ukoly.js
const http=require('http'),fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const KOREN=path.join(__dirname,'..'), VYSTUP=path.join(__dirname,'vystup'); fs.mkdirSync(VYSTUP,{recursive:true}); const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const c=path.join(KOREN,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')); if(!fs.existsSync(c)||fs.statSync(c).isDirectory()){r.writeHead(404);r.end();return;} r.writeHead(200,{'Content-Type':(T[path.extname(c)]||'application/octet-stream')+'; charset=utf-8'});fs.createReadStream(c).pipe(r);});
const MOTOR='https://script.google.com/macros/s/TEST-motor/exec';
const vysl=[]; const ok=(p,t)=>vysl.push((p?'ok   ':'CHYBA ')+t);
(async()=>{ const {FRONTY}=await import('../js/archero_ukoly_data.js'); let HOTOVY=''; await new Promise(a=>srv.listen(8978,a)); const b=await chromium.launch(); const chyby=[];
 // sdílený „Disk“ napodobeného motoru
 let disk={}; let umi=true; let zapisy=0; let padni=false;
 for(const [jm,w,h] of [['mobil',390,844],['pc',1920,1000],['siroky',2560,1300]]){
  const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:jm==='mobil',isMobile:jm==='mobil',serviceWorkers:'block',colorScheme:'light',permissions:['clipboard-read','clipboard-write']});
  await ctx.addInitScript(([u,k])=>{localStorage.setItem('asistent.pripojeni',JSON.stringify({url:u,klic:k}));},[MOTOR,'k'.repeat(64)]);
  const p=await ctx.newPage(); p.on('pageerror',e=>chyby.push(jm+' '+e.message));
  const odp=(d)=>{ const a=d.akce; if(a==='info') return {ok:true,data:{verze:'t',akce:umi?['info','archeroUkoly','archeroUkolyUlozit']:['info']}};
    if(a==='davka') return {ok:true,data:{odpovedi:(d.dotazy||[]).map(x=>odp(x))}};
    if(padni&&/archeroUkoly/.test(a)) return {ok:false,chyba:'zkouška pádu'};
    if(a==='archeroUkoly') return {ok:true,data:{stavy:disk,ted:Date.now()}};
    if(a==='archeroUkolyUlozit'){zapisy++; for(const id in d.zmeny) if(!disk[id]||disk[id].kdy<=d.zmeny[id].kdy) disk[id]=d.zmeny[id]; return {ok:true,data:{stavy:disk,ted:Date.now()}};}
    return {ok:false,chyba:'zkouška'}; };
  await p.route(MOTOR+'**',r=>{ let d={}; try{d=JSON.parse(r.request().postData()||'{}');}catch(e){} r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(odp(d))}); });
  const otevri=async()=>{ await p.goto('http://localhost:8978/#archero'); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.click('[data-ar-zalozka="dnes"]'); await p.waitForSelector('.ar-ukoly'); await p.waitForTimeout(500); };
  await otevri(); await p.addStyleTag({content:'*{content-visibility:visible !important}'});
  const sirka=async(co)=>{const o=await p.evaluate(()=>({s:document.documentElement.scrollWidth,c:document.documentElement.clientWidth})); ok(o.s<=o.c+1,jm+' šířka '+co+' '+o.s+'/'+o.c);};
  await sirka('Dnes'); await p.screenshot({path:VYSTUP+`/archero_u_${jm}_dnes.png`,fullPage:true});
  const kroky=()=>p.$$eval('.ar-ted .ar-uk',(x)=>x.map((e)=>e.dataset.arKlic.slice(2)));
  if(jm==='mobil'){
   const k0=await kroky(); ok(k0.length>0&&k0.length<=5,'mobil nejvýš pět kroků: '+k0.join(', '));
   const vidno=await p.evaluate(()=>{ window.scrollTo(0,0); const lista=document.querySelector('.lista-dole, .mobil-lista, nav.dole'); const dno=lista&&lista.getBoundingClientRect().top>300?lista.getBoundingClientRect().top:innerHeight-90; return [...document.querySelectorAll('.ar-ted .ar-uk')].filter((e)=>e.getBoundingClientRect().bottom<=dno).length; });
   ok(vidno>=2,'mobil: bez posunu jsou vidět aspoň dva kroky: '+vidno);
   ok(await p.evaluate(()=>[...document.querySelectorAll('.ar-uk>.ar-uk__b,.ar-ru,.ar-fr>summary')].every(x=>x.offsetParent===null||x.getBoundingClientRect().height>=43.5)),'mobil tlačítka aspoň 44 px');
   ok(await p.evaluate(()=>[...document.querySelectorAll('.ar-ukoly img')].every(x=>!x.complete||x.naturalWidth>0)),'obrázky úkolů se načetly');
   // stránka se klepnutím nepohne
   HOTOVY=k0[0]; const t=p.locator('.ar-ted [data-ar-ukol="'+HOTOVY+'"][data-ar-stav="hotovo"]'); await t.scrollIntoViewIfNeeded(); const y1=(await t.boundingBox()).y; await t.tap(); await p.waitForTimeout(300); const y2=(await t.boundingBox()).y;
   ok(Math.abs(y1-y2)<1,'mobil klepnutí nic neposune '+y1+' → '+y2); ok(await t.getAttribute('aria-pressed')==='true','mobil Hotovo svítí');
   const k1=await kroky(); ok(k1[0]===HOTOVY,'odškrtnutý krok zůstane na místě'); ok(k1.length>=k0.length,'pod ním přibude další, když nějaký je: '+k0.length+' → '+k1.length);
   const ru=p.locator('.ar-ru').first(), ruId=await ru.getAttribute('data-ar-ukol'); await ru.tap(); await p.waitForTimeout(200); ok(await p.locator('.ar-ru[data-ar-ukol="'+ruId+'"]').getAttribute('aria-pressed')==='true','dlaždice rutiny svítí: '+ruId);
   // téma se rozbalí, úkol v něm taky, Nebudu se uloží
   const fr=p.locator('.ar-fr').first(); await fr.locator(':scope > summary').tap(); await p.waitForTimeout(300); const uk=fr.locator('.ar-uk').first(); await uk.locator('summary').tap(); await p.waitForTimeout(200);
   const neb=(await uk.getAttribute('data-ar-klic')).slice(2); await uk.locator('[data-ar-stav="nebudu"]').tap(); await p.waitForTimeout(2500);
   ok(disk[HOTOVY]&&disk[HOTOVY].stav==='hotovo'&&disk[neb]&&disk[neb].stav==='nebudu'&&disk[ruId],'mobil uloženo přes motor, zápisů '+zapisy); ok(await p.locator('.ar-fr[open]').count()>=1,'téma zůstalo rozbalené i po uložení');
   await p.screenshot({path:VYSTUP+`/archero_u_mobil_obrazovka.png`});
   await p.click('[data-ar-filtr="hotovo"]'); await p.waitForTimeout(200); ok(await p.locator('.ar-dalsi [data-ar-klic="u:'+HOTOVY+'"]').count()===1,'filtr Hotovo ukáže odškrtnutý krok');
   await p.click('[data-ar-filtr="nebudu"]'); await p.waitForTimeout(200); ok(await p.locator('.ar-dalsi [data-ar-klic="u:'+neb+'"]').count()===1,'filtr Nebudu ukáže '+neb);
   await p.click('[data-ar-filtr="zbyva"]'); await p.waitForTimeout(200); ok(!(await kroky()).includes(HOTOVY),'po změně filtru hotový krok zmizí');
   await p.click('[data-ar-kopie]'); await p.waitForTimeout(200); const s=await p.evaluate(()=>navigator.clipboard.readText()); ok(s.includes('['+HOTOVY+']')&&s.includes('['+neb+']'),'kopie stavu: '+s.split('\n').length+' řádků');
   const dalsi=(await kroky())[0]; padni=true; await p.click('.ar-ted [data-ar-ukol="'+dalsi+'"][data-ar-stav="hotovo"]'); await p.waitForTimeout(6000); ok(!disk[dalsi],'při výpadku se neuloží na Disk');
   const hl=await p.textContent('.ar-uk-pata'); ok(/zkusím/.test(hl),'hláška při výpadku: '+hl.slice(0,90)); padni=false; await p.reload(); await otevri(); await p.waitForTimeout(3500); ok(disk[dalsi]&&disk[dalsi].stav==='hotovo','po novém otevření se doposlalo');
  } else {
   if(jm==='pc'){ ok(!(await kroky()).includes(HOTOVY),'PC: co je hotové na mobilu, na PC mezi kroky není'); await p.click('[data-ar-filtr="hotovo"]'); await p.waitForTimeout(200); ok(await p.locator('.ar-dalsi [data-ar-klic="u:'+HOTOVY+'"]').count()===1,'PC vidí Hotovo z mobilu'); await p.click('[data-ar-filtr="zbyva"]'); }
   if(jm==='pc'){ const k=await p.evaluate(async()=>{ const m=await import('/js/archero_ukoly.js'), T=Date.UTC, u={id:'zk',az:'až',od:'2027-01-01T00:00Z',do:'2027-01-02'}, po=T(2027,0,2,17), odloz={zk:{stav:'pozdeji',kdy:1}}; const f=[{id:'a',ukoly:[{id:'a1',priorita:1},{id:'a2',priorita:3},{id:'a3',priorita:3},{id:'a4',priorita:3},{id:'a5',opak:'den'},{id:'a6',priorita:3,po:['b1']}]},{id:'b',ukoly:[{id:'b1',priorita:2},{id:'b2',do:'2027-01-02'},{id:'b3',priorita:0}]}]; const v=(st,t)=>m.vyberTed(st,t,f).map((x)=>x.u.id).join(' '); return { utc:m.konec({do:'2026-12-26',utc:12})===T(2026,11,26,12)&&m.konec({do:'2026-12-26',utc:0})===T(2026,11,26), reset:m.konec({do:'2026-12-26'})===T(2026,11,26,16), casy:[T(2026,11,31),T(2027,0,1,1),po].map(x=>m.skupina(u,{},x)).join(' '), bez:m.skupina({id:'zk',az:'až'},{},T(2027,5,1)), pozdeji:m.skupina(u,odloz,T(2027,0,1,1))+' '+m.skupina(u,odloz,po), v1:v({},T(2026,11,31)), v2:v({},T(2027,0,2,1)), v3:v({b1:{stav:'hotovo',kdy:1},a2:{stav:'hotovo',kdy:1},a3:{stav:'nebudu',kdy:1}},T(2026,11,31)) }; }); ok(k.utc&&k.reset,'konec úkolu v 17:00 i v jinou hodinu (utc)'); ok(k.casy==='potom ted skoncilo'&&k.bez==='potom','úkol s od se sám přesune mezi dnešní: '+k.casy); ok(k.pozdeji==='pozdeji skoncilo','Později po termínu skončí: '+k.pozdeji);
    ok(k.v1==='a2 a3 b1 b2','kroky: priorita, nejvýš dva z fronty, bez rutiny a bez čekajících: '+k.v1); ok(k.v2.startsWith('b2 '),'co končí do 24 hodin, je první: '+k.v2); ok(k.v3.split(' ').includes('a6'),'úkol po splněném předchozím se nabídne: '+k.v3); }
   await p.locator('.ar-fr > summary').first().click(); await p.waitForTimeout(300); await p.screenshot({path:VYSTUP+`/archero_u_${jm}_tema.png`,fullPage:true}); await sirka('rozbalené téma');
   const pole=p.locator('input[type=search], #ar-hledat, [data-ar-hledat]').first(); if(jm==='pc'&&await pole.count()){ await pole.fill('Griffin'); await p.waitForTimeout(500); const n=await p.locator('[data-ar-vysledek]').count(); ok(n>0,'hledání Griffin: '+n);
    const u=FRONTY.flatMap((f)=>f.ukoly.filter((x)=>x.opak!=='den').map((x)=>[f.id,x])).pop(); await pole.fill(u[1].co); await p.waitForTimeout(500); const r=p.locator('.ar-nal',{hasText:'Úkoly'}).locator('[data-ar-vysledek]').first(); if(await r.count()){ await r.click(); await p.waitForTimeout(500); ok(await p.locator('[data-ar-klic$=":'+u[1].id+'"]').first().isVisible(),'výsledek hledání ukáže úkol '+u[1].id); } else ok(false,'hledání nenašlo úkol '+u[1].co); }
  }
  await ctx.close(); }
 // starý motor
 umi=false; { const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}); await ctx.addInitScript(([u,k])=>{localStorage.setItem('asistent.pripojeni',JSON.stringify({url:u,klic:k}));},[MOTOR,'k'.repeat(64)]); const p=await ctx.newPage(); p.on('pageerror',e=>chyby.push('starý '+e.message)); await p.route(MOTOR+'**',r=>{let d={};try{d=JSON.parse(r.request().postData()||'{}');}catch(e){} r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(d.akce==='info'?{ok:true,data:{verze:'s',akce:['info']}}:{ok:false,chyba:'zkouška'})});});
  await p.goto('http://localhost:8978/#archero'); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.click('[data-ar-zalozka="dnes"]'); const t=p.locator('.ar-ted .ar-uk__b--hotovo').first(), id=await t.getAttribute('data-ar-ukol'); await t.click(); await p.waitForTimeout(300); ok(/jen v tomhle zařízení/.test(await p.textContent('.ar-uk-pata')),'starý motor: hláška'); await p.reload(); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.click('[data-ar-zalozka="dnes"]'); await p.click('[data-ar-filtr="hotovo"]'); ok(await p.locator('.ar-dalsi [data-ar-klic="u:'+id+'"]').count()===1,'starý motor: zaškrtnutí přežije obnovení'); await ctx.close(); }
 process.exitCode=chyby.length||vysl.some(x=>x.startsWith('CHYBA'))?1:0; console.log(vysl.join('\n')); console.log(chyby.length?'CHYBY JS\n'+[...new Set(chyby)].join('\n'):'bez chyb JS'); await b.close(); srv.close(); })().catch(e=>{console.log(vysl.join('\n'));console.error(e);process.exit(1);});
