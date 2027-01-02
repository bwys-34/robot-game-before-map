const {chromium}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:2384},deviceScaleFactor:1.5,hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(!r.ok())errors.push(r.url());});
  await page.addInitScript(()=>{
   localStorage.setItem('g1-drive-layout-v1','exhibition-android');
   window.pad={id:'Microsoft X-Box 360 pad (STANDARD GAMEPAD Vendor: 045e Product: 028e)',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
   Object.defineProperty(navigator,'getGamepads',{value:()=>[window.pad]});
   const fill=CanvasRenderingContext2D.prototype.fillText;window.labels=new Set();
   CanvasRenderingContext2D.prototype.fillText=function(text,...args){window.labels.add(text);return fill.call(this,text,...args);};
  });
  page.setDefaultTimeout(12000);
  await page.goto(process.env.DRIVE_URL||'http://127.0.0.1:8779/demos/g1/drive/');
  await page.waitForFunction(()=>document.body.dataset.ready==='true'&&document.body.dataset.padConnection==='compatible'&&labels.has('南昌艾溪嘻街 · 调试实验室'));
  assert.equal(await page.title(),'南昌艾溪嘻街 · G1 驾驶体验');
  const labels=await page.evaluate(()=>[...window.labels]);assert(labels.includes('南昌艾溪嘻街'));assert(labels.includes('NANCHANG / ROBOT GALLERY'));assert.doesNotMatch(labels.join(' '),/杭州|HANGZHOU/);
  assert.equal(await page.locator('#pad-layout,[data-guide-layout]').count(),0);
  const shot=name=>page.screenshot({path:`work/nc-${name}.png`,scale:'css'});
  await shot('drive');
  await page.click('#kb-settings');assert.doesNotMatch(await page.locator('body').innerText(),/展厅安卓|切换手柄布局/);await page.click('.kb-close');
  await page.click('.kb-all-keys:visible');assert.match(await page.locator('body').innerText(),/4 轴 \/ 17 键/);await shot('keys');await page.click('.kb-close');
  await page.waitForTimeout(350);
  const key=async(i,down)=>{await page.evaluate(([i,down])=>{pad.buttons[i]={pressed:down,value:Number(down)};},[i,down]);await page.waitForTimeout(180);};
  await key(9,true);await key(9,false);
  await page.waitForFunction(()=>document.body.dataset.input==='ready');
  const yaw=()=>page.evaluate(()=>Number(document.querySelector('#map-robot').dataset.yaw));const start=await yaw();
  await key(6,true);await key(6,false);await key(7,true);await key(7,false);assert.equal(await yaw(),start);
  await page.evaluate(()=>pad.axes[2]=1);await page.waitForFunction(y=>Number(document.querySelector('#map-robot').dataset.yaw)<y-.05,start);
  await page.evaluate(()=>pad.axes[2]=0);await page.waitForTimeout(300);
  const z=await page.evaluate(()=>+document.querySelector('#map-robot').dataset.z);
  await page.evaluate(()=>pad.axes[1]=-1);await page.waitForFunction(z=>Math.abs(+document.querySelector('#map-robot').dataset.z-z)>.015,z);
  await page.evaluate(()=>pad.axes[1]=0);await key(3,true);await key(3,false);await page.waitForFunction(()=>document.querySelector('#camera-toggle').dataset.overview==='true');await shot('overview');
  await page.evaluate(()=>{pad.buttons.pop();pad.buttons[6].value=pad.buttons[7].value=.5;});
  await page.waitForFunction(()=>document.body.dataset.padConnection==='mismatch'&&document.body.dataset.kbSource==='manual');
  assert.doesNotMatch(await page.locator('body').innerText(),/切换手柄布局/);
  assert.deepEqual(errors,[]);console.log('PASS: signs, stale cache, settings, key guide, START, triggers, right turn, forward, Y, legacy rejection and manual fallback');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;});
