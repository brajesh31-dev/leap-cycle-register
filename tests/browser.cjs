const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/leap-cycle-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.getElementById("cycle").children.length===400);
  assert.equal(await p.locator("#cells td").count(),42);
  assert.equal(await p.locator("#cycle .leap").count(),97);
  assert.equal(await p.locator("#cycle .selected").getAttribute("data-year"),"2024");
  assert.match(await read("cycle-receipt"),/2000–2399 · 97 leap \/ 303 common · selected offset 24/);
  assert.equal(await read("applied-receipt"),"29 February 2024 · Thursday · day 60 / 366 · leap");
  const selected=()=>p.locator("#cells td").evaluateAll(a=>a.findIndex(x=>x.classList.contains("chosen")));
  assert.equal(await selected(),32);
  await click("preset-0");
  assert.equal(await read("draft-receipt"),"28 February 1900 · Wednesday · day 59 / 365 · common");
  assert.equal(await selected(),32);assert.equal(await value("day"),"28");
  await click("apply");assert.equal(await selected(),31);
  assert.equal(await p.locator("#cycle .selected").getAttribute("data-year"),"1900");
  assert.equal(await p.locator("#cycle .selected").getAttribute("data-leap"),"false");
  assert.equal(await read("history"),"1");
  await click("undo");assert.equal(await selected(),32);
  await p.locator("#year").fill("2100");
  assert.equal(await value("day"),"28");assert.equal(await p.locator("#day").getAttribute("max"),"28");
  assert.match(await read("draft-receipt"),/28 February 2100/);
  await click("preset-1");await click("apply");
  assert.equal(await read("applied-receipt"),"29 February 2000 · Tuesday · day 60 / 366 · leap");
  assert.equal(await selected(),30);
  await p.locator("#day").focus();await p.keyboard.press("ArrowDown");
  assert.equal(await value("day"),"28");
  await p.locator("#month").selectOption("4");
  await p.locator("#day").fill("31");
  assert.equal(await read("draft-receipt"),"Invalid draft");
  assert.ok(await p.locator("#apply").isDisabled());
  await p.locator("#month").selectOption("6");
  assert.equal(await value("day"),"30");
  await click("reset");assert.equal(await read("history"),"0");
  assert.equal(await selected(),32);
  const layout=await p.evaluate(()=>({viewport:innerWidth,
    width:document.documentElement.scrollWidth,cycle:document.querySelector(".cyclewrap").clientWidth,
    cycleScroll:document.querySelector(".cyclewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.cycleScroll>layout.cycle);
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
