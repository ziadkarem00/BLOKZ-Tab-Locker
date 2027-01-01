const {chromium}=require('playwright-core'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const dir=path.resolve(process.argv[2]);
 const ctx=await chromium.launchPersistentContext('',{executablePath:process.env.TEST_BROWSER,channel:'chromium',headless:true,args:['--disable-extensions-except='+dir,'--load-extension='+dir,'--disable-background-networking']});
 try{
 const popup=await ctx.newPage();popup.setDefaultTimeout(5000);
 await popup.goto('chrome://extensions/');const id=await popup.locator('extensions-item').first().getAttribute('id');
 const url='chrome-extension://'+id+'/';
 await popup.goto(url+require(path.join(dir,'manifest.json')).action.default_popup);
 const p=await ctx.newPage();p.setDefaultTimeout(4500);
 await p.route('http://localhost:4567/',r=>r.fulfill({contentType:'text/html',body:'<input id="a"><textarea id="t"></textarea><div id="ed" contenteditable="true"></div><input type=password id="pass">'}));
 await p.goto('http://localhost:4567/');
 await p.waitForTimeout(400);
assert.equal(await popup.evaluate(()=>chrome.runtime.getManifest().version),'1.4.1');
assert(await popup.getByText(/A screen cover only/).isVisible());
assert(!/anti-uninstall/i.test(await popup.innerText('body')));
console.log('First-run overlay disclosure and manifest match');
 }finally{await ctx.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
