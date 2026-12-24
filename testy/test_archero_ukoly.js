// Archero → Co teď: zaškrtávání, ukládání přes napodobený motor, dvě zařízení, výpadek, starý motor. Spuštění: NODE_PATH=…/kbz_tipovacka/testy/node_modules node testy/test_archero_ukoly.js
const http=require('http'),fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const KOREN=path.join(__dirname,'..'), VYSTUP=path.join(__dirname,'vystup'); fs.mkdirSync(VYSTUP,{recursive:true}); const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const c=path.join(KOREN,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')); if(!fs.existsSync(c)||fs.statSync(c).isDirectory()){r.writeHead(404);r.end();return;} r.writeHead(200,{'Content-Type':(T[path.extname(c)]||'application/octet-stream')+'; charset=utf-8'});fs.createReadStream(c).pipe(r);});
const MOTOR='https://script.google.com/macros/s/TEST-motor/exec';
const vysl=[]; const ok=(p,t)=>vysl.push((p?'ok   ':'CHYBA ')+t);
(async()=>{ await new Promise(a=>srv.listen(8978,a)); const b=await chromium.launch(); const chyby=[];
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
  const otevri=async()=>{ await p.goto('http://localhost:8978/#archero'); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.click('[data-ar-zalozka="ted"]'); await p.waitForSelector('.ar-ukoly'); await p.waitForTimeout(500); };
  await otevri(); await p.addStyleTag({content:'*{content-visibility:visible !important}'});
  const sirka=async(co)=>{const o=await p.evaluate(()=>({s:document.documentElement.scrollWidth,c:document.documentElement.clientWidth})); ok(o.s<=o.c+1,jm+' šířka '+co+' '+o.s+'/'+o.c);};
  await sirka('úkoly'); await p.screenshot({path:VYSTUP+`/archero_u_${jm}_vse.png`,fullPage:true});
  if(jm==='mobil'){
   ok(await p.evaluate(()=>[...document.querySelectorAll('.ar-uk__b,.ar-fronta')].every(x=>x.getBoundingClientRect().height>=43.5)),'mobil tlačítka aspoň 44 px');
   // stránka se klepnutím nepohne
   const t=p.locator('[data-ar-ukol="pet-penguin"][data-ar-stav="hotovo"]'); await t.scrollIntoViewIfNeeded(); const y1=(await t.boundingBox()).y; await t.tap(); await p.waitForTimeout(300); const y2=(await t.boundingBox()).y;
   ok(Math.abs(y1-y2)<1,'mobil klepnutí nic neposune '+y1+' → '+y2); ok(await t.getAttribute('aria-pressed')==='true','mobil Hotovo svítí');
   await p.locator('[data-ar-ukol="skin-urasil"][data-ar-stav="nebudu"]').tap(); await p.locator('[data-ar-ukol="den-klan"][data-ar-stav="hotovo"]').tap(); await p.waitForTimeout(2500);
   ok(disk['pet-penguin']&&disk['pet-penguin'].stav==='hotovo'&&disk['skin-urasil'].stav==='nebudu','mobil uloženo přes motor, zápisů '+zapisy);
   await p.screenshot({path:VYSTUP+`/archero_u_mobil_obrazovka.png`});
   await p.click('[data-ar-filtr="hotovo"]'); await p.waitForTimeout(200); ok(await p.locator('.ar-uk').count()===2,'filtr Hotovo ukáže 2: '+await p.locator('.ar-uk').count());
   await p.click('[data-ar-filtr="zbyva"]'); await p.waitForTimeout(200); ok(await p.locator('[data-ar-klic="pet-penguin"]').count()===0,'po změně filtru hotový zmizí ze Zbývá');
   await p.click('[data-ar-fronta="runy"]'); await p.waitForTimeout(900); await p.screenshot({path:VYSTUP+'/archero_u_mobil_runy.png'}); ok(await p.locator('.ar-fr').count()===1,'jen fronta runy');
   await p.click('[data-ar-kopie]'); await p.waitForTimeout(200); const s=await p.evaluate(()=>navigator.clipboard.readText()); ok(/Penguin/.test(s)&&/pet-penguin/.test(s),'kopie stavu: '+s.split('\n').length+' řádků');
   padni=true; await p.click('[data-ar-ukol="runy-power-900"][data-ar-stav="pozdeji"]'); await p.waitForTimeout(6000); ok(!disk['runy-power-900'],'při výpadku se neuloží na Disk'); 
   const hl=await p.textContent('.ar-uk-hlava__stav'); ok(/zkusím/.test(hl),'hláška při výpadku: '+hl.slice(0,90)); padni=false; await p.reload(); await otevri(); await p.waitForTimeout(3500); ok(disk['runy-power-900']&&disk['runy-power-900'].stav==='pozdeji','po novém otevření se doposlalo');
  } else {
   const d=await p.locator('[data-ar-ukol="pet-penguin"][data-ar-stav="hotovo"]').count(); if(jm==='pc'){ ok(d===0,'PC: co je hotové na mobilu, na PC v Zbývá není'); await p.click('[data-ar-filtr="vse"]'); await p.waitForTimeout(200); ok(await p.locator('[data-ar-ukol="pet-penguin"][data-ar-stav="hotovo"][aria-pressed="true"]').count()===1,'PC vidí Hotovo z mobilu'); await p.click('[data-ar-filtr="zbyva"]'); }
   if(jm==='pc'){ const k=await p.evaluate(async()=>{ const m=await import('/js/archero_ukoly.js'), T=Date.UTC, u={id:'zk',az:'až',od:'2027-01-01T00:00Z',do:'2027-01-02'}, po=T(2027,0,2,17), odloz={zk:{stav:'pozdeji',kdy:1}}; return { utc:m.konec({do:'2026-12-26',utc:12})===T(2026,11,26,12)&&m.konec({do:'2026-12-26',utc:0})===T(2026,11,26), reset:m.konec({do:'2026-12-26'})===T(2026,11,26,16), casy:[T(2026,11,31),T(2027,0,1,1),po].map(x=>m.skupina(u,{},x)).join(' '), bez:m.skupina({id:'zk',az:'až'},{},T(2027,5,1)), pozdeji:m.skupina(u,odloz,T(2027,0,1,1))+' '+m.skupina(u,odloz,po), dalsi:m.dalsiZmena(T(2026,11,25),[T(2026,11,25,0,1)])===T(2026,11,25,0,1) }; }); ok(k.utc&&k.reset,'konec úkolu v 17:00 i v jinou hodinu (utc)'); ok(k.casy==='potom ted skoncilo'&&k.bez==='potom','úkol s od se sám přesune mezi dnešní: '+k.casy); ok(k.pozdeji==='pozdeji skoncilo','Později po termínu skončí: '+k.pozdeji); ok(k.dalsi,'nejbližší změna výběru'); }
   await p.click('[data-ar-fronta="vybava"]'); await p.waitForTimeout(500); await p.screenshot({path:VYSTUP+`/archero_u_${jm}_vybava.png`,fullPage:true}); await sirka('výbava'); await p.click('[data-ar-fronta=""]');
   const pole=p.locator('input[type=search], #ar-hledat, [data-ar-hledat]').first(); if(jm==='pc'&&await pole.count()){ await pole.fill('Griffin'); await p.waitForTimeout(500); const n=await p.locator('[data-ar-vysledek]').count(); ok(n>0,'hledání Griffin: '+n); const r=p.locator('.ar-nal',{hasText:'Co teď'}).locator('[data-ar-vysledek]').first(); if(await r.count()){ await r.click(); await p.waitForTimeout(500); ok(await p.locator('#ar-fr-totemy').count()===1,'výsledek hledání otevře frontu Totemy'); } else ok(false,'hledání nenašlo úkol'); }
  }
  await ctx.close(); }
 // starý motor
 umi=false; { const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}); await ctx.addInitScript(([u,k])=>{localStorage.setItem('asistent.pripojeni',JSON.stringify({url:u,klic:k}));},[MOTOR,'k'.repeat(64)]); const p=await ctx.newPage(); p.on('pageerror',e=>chyby.push('starý '+e.message)); await p.route(MOTOR+'**',r=>{let d={};try{d=JSON.parse(r.request().postData()||'{}');}catch(e){} r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(d.akce==='info'?{ok:true,data:{verze:'s',akce:['info']}}:{ok:false,chyba:'zkouška'})});});
  await p.goto('http://localhost:8978/#archero'); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.click('[data-ar-zalozka="ted"]'); await p.click('[data-ar-ukol="pet-penguin"][data-ar-stav="hotovo"]'); await p.waitForTimeout(300); ok(/jen v tomhle zařízení/.test(await p.textContent('.ar-uk-hlava__stav')),'starý motor: hláška'); await p.reload(); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.click('[data-ar-zalozka="ted"]'); await p.click('[data-ar-filtr="hotovo"]'); ok(await p.locator('.ar-uk').count()===1,'starý motor: zaškrtnutí přežije obnovení'); await ctx.close(); }
 process.exitCode=chyby.length||vysl.some(x=>x.startsWith('CHYBA'))?1:0; console.log(vysl.join('\n')); console.log(chyby.length?'CHYBY JS\n'+[...new Set(chyby)].join('\n'):'bez chyb JS'); await b.close(); srv.close(); })().catch(e=>{console.log(vysl.join('\n'));console.error(e);process.exit(1);});
