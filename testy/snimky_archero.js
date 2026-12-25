// Archero: projde záložky a všechny karty Poradny na 390 / 1920 / 2560 px (přetečení, chyby, chybějící obrázky). Snímky karet: node testy/snimky_archero.js <id…|vse> → testy/vystup.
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
  await p.goto('http://localhost:'+PORT+'/#archero'); await p.waitForTimeout(1500); await p.evaluate(()=>window.asistentOtevri('archero')); await p.waitForSelector('[data-ar-zalozka="poradna"]',{timeout:8000}); await p.addStyleTag({content:'*{content-visibility:visible !important}'});
  const sirka=async(co)=>{const o=await p.evaluate(()=>({s:document.documentElement.scrollWidth,c:document.documentElement.clientWidth})); if(o.s>o.c+1) vysl.push(`PŘETÉKÁ ${jm} ${co}: ${o.s}>${o.c}`);};
  for(const z of ['cil','ucet','ted','penize','kniha']){ const t=await p.$(`[data-ar-zalozka="${z}"]`); if(!t){vysl.push(jm+' chybí záložka '+z);continue;} await t.click(); await p.waitForTimeout(400); await sirka(z); await p.screenshot({path:VYSTUP+`/archero_${jm}_${z}.png`,fullPage:true}); }
  await (await p.$('[data-ar-zalozka="poradna"]')).click(); await p.waitForTimeout(300);
  const ids=await p.$$eval('[data-ar-otazka]',e=>[...new Set(e.map(x=>x.dataset.arOtazka))]);
  for(const id of (await p.evaluate(async()=>(await import('/js/archero_data.js')).DATA.poradna.map(x=>x.id)))){ const el=await p.$(`[data-ar-otazka="${id}"]`); if(!el){vysl.push(jm+' chybí otázka '+id);continue;} await el.click(); await p.waitForTimeout(150); await sirka('poradna/'+id); if(process.argv.includes(id)||process.argv.includes('vse')) await p.screenshot({path:VYSTUP+`/archero_${jm}_p_${id}.png`,fullPage:true}); const zpet=await p.$('[data-ar-zpet]'); if(zpet&&await zpet.isVisible()) {await zpet.click(); await p.waitForTimeout(100);} }
  await ctx.close(); }
 console.log(chyby.length?'CHYBY\n'+[...new Set(chyby)].join('\n'):'bez chyb'); console.log(vysl.join('\n')||'nic nepřetéká'); await b.close(); srv.close(); })();
