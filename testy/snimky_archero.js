// Archero: projde záložky a všechny karty v okně na 390 / 1920 / 2560 px (přetečení, chyby, chybějící obrázky). Snímky karet: node testy/snimky_archero.js <id…|vse> → testy/vystup.
const http=require('http'),fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const KOREN=path.join(__dirname,'..'), VYSTUP=path.join(__dirname,'vystup'); fs.mkdirSync(VYSTUP,{recursive:true}); const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const c=path.join(KOREN,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')); if(!fs.existsSync(c)||fs.statSync(c).isDirectory()){r.writeHead(404);r.end();return;} r.writeHead(200,{'Content-Type':(T[path.extname(c)]||'application/octet-stream')+'; charset=utf-8'});fs.createReadStream(c).pipe(r);});
const MOTOR='https://script.google.com/macros/s/TEST-motor/exec';
const JEN=process.env.JEN||'', PORT=JEN?8981+['mobil','pc','siroky'].indexOf(JEN):8977; // JEN=mobil|pc|siroky = jen jedna šířka na vlastním portu, tři běhy jdou naráz
(async()=>{ await new Promise(a=>srv.listen(PORT,a)); const b=await chromium.launch(); const chyby=[]; const vysl=[];
 for(const [jm,w,h] of [['mobil',390,844],['pc',1920,1000],['siroky',2560,1300]].filter(x=>!JEN||x[0]===JEN)){
  const ctx=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block',colorScheme:'light'}); await ctx.addInitScript(([u,k])=>{localStorage.setItem('asistent.pripojeni',JSON.stringify({url:u,klic:k}));},[MOTOR,'k'.repeat(64)]);
  const p=await ctx.newPage(); p.on('pageerror',e=>chyby.push(jm+' '+e.message)); p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|404|ERR_/.test(m.text()))chyby.push(jm+' console '+m.text());}); p.on('response',r=>{if(r.status()===404&&/archero/.test(r.url()))chyby.push('404 '+r.url());});
  await p.route(MOTOR+'**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:'{"ok":false,"chyba":"zkouška"}'}));
  await p.goto('http://localhost:'+PORT+'/#archero'); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.waitForSelector('[data-ar-zalozka="postava"]',{timeout:8000}); await p.addStyleTag({content:'*{content-visibility:visible !important}'});
  const sirka=async(co)=>{const o=await p.evaluate(()=>({s:document.documentElement.scrollWidth,c:document.documentElement.clientWidth})); if(o.s>o.c+1) vysl.push(`PŘETÉKÁ ${jm} ${co}: ${o.s}>${o.c}`);};
  for(const z of ['dnes','postava','farma','zasoby']){ const t=await p.$(`[data-ar-zalozka="${z}"]`); if(!t){vysl.push(jm+' chybí záložka '+z);continue;} await t.click(); await p.waitForTimeout(400); await sirka(z); await p.screenshot({path:VYSTUP+`/archero_${jm}_${z}.png`,fullPage:true}); }
  // každá věc, na kterou se dá klepnout: karty, systémy, sloty, kniha a zdroje; v okně nesmí nic přetékat do stran
  const okno=async(cil,jmeno)=>{ await p.evaluate(async c=>{(await import('/js/archero.js')).otevriVysledek({slova:[],...c});},cil); const o=p.locator('[data-panel^="ar-"] .panel-telo').last();
    try{ await o.waitFor({timeout:4000}); }catch(e){ vysl.push(jm+' neotevřelo se '+jmeno); return; } await p.waitForTimeout(350); await sirka(jmeno);
    const s=await o.evaluate(x=>({s:x.scrollWidth,c:x.clientWidth,t:x.innerText.trim().length})); if(s.s>s.c+1) vysl.push(`OKNO PŘETÉKÁ ${jm} ${jmeno}: ${s.s}>${s.c}`); if(s.t<40) vysl.push(`PRÁZDNÉ OKNO ${jm} ${jmeno}`);
    if(process.argv.includes(jmeno)||process.argv.includes('vse')){ await p.addStyleTag({content:'.panel{max-height:none!important;height:auto!important;position:absolute!important}.panel-telo{overflow:visible!important;max-height:none!important}'}).then(async h=>{ await p.locator('[data-panel^="ar-"]').last().screenshot({path:VYSTUP+`/archero_${jm}_p_${jmeno}.png`}).catch(()=>{}); await h.evaluate(x=>x.remove()); }); }
    await p.keyboard.press('Escape'); await p.waitForTimeout(330); };
  const cile=await p.evaluate(async()=>{ const D=(await import('/js/archero_data.js')).DATA, C=(await import('/js/archero_cil_data.js')).CIL;
    return D.poradna.map(x=>[{otazka:x.id},x.id]).concat(C.systemy.filter(x=>!x.karta).map(x=>[{zalozka:'postava',detail:'y:'+x.id},'y_'+x.id]),Object.keys(C.postava.sloty).map(k=>[{zalozka:'postava',detail:'p:'+k},'p_'+k]),[[{sekce:'kniha'},'kniha'],[{sekce:'zdroje'},'zdroje']]); });
  for(const [cil,jmeno] of cile) await okno(cil,jmeno);
  await ctx.close(); }
 console.log(chyby.length?'CHYBY\n'+[...new Set(chyby)].join('\n'):'bez chyb'); console.log(vysl.join('\n')||'nic nepřetéká'); await b.close(); srv.close(); })();
