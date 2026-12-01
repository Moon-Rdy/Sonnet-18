const {test}=require('node:test');const assert=require('node:assert/strict');const {packet,app}=require('./server');
test('ESC/POS header, raster and paper feed',()=>{const p=packet(384,2,Buffer.alloc(96,0x80));assert.deepEqual([...p.subarray(5,13)],[29,118,48,0,48,0,2,0]);assert.equal(p.length,112);assert.deepEqual([...p.subarray(-3)],[27,100,5]);});
test('duplicate requests cannot submit another receipt',async()=>{process.env.PRINTER_DRY_RUN='1';const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));try{const url=`http://127.0.0.1:${server.address().port}/print`;const body=JSON.stringify({jobId:require('crypto').randomUUID(),width:384,height:1,raster:Buffer.alloc(48).toString('base64')});const send=()=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body});assert.equal((await (await send()).json()).status,'preview');assert.equal((await send()).status,409);assert.equal((await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,400);}finally{server.close();}});
test('browser class submits once per round and resets safely',async()=>{
 const vm=require('vm');let calls=0;
 const ctx=vm.createContext({crypto:require('crypto').webcrypto,AbortSignal,Uint8Array,btoa,console,fetch:async()=>{calls++;return{ok:true,json:async()=>({status:'sent'})};}});
 vm.runInContext(require('fs').readFileSync(__dirname+'/public/PatternPrinter.js','utf8')+'\nthis.Printer=PatternPrinter;',ctx);
 const p=new ctx.Printer();p.receipt=()=>({width:8,height:1,getContext:()=>({getImageData:()=>({data:new Uint8Array(32).fill(255)})})});
 await Promise.all([p.printOnce([],''),p.printOnce([],''),p.printOnce([],'')]);assert.equal(calls,1);assert.equal(p.status,'sent');p.reset();await p.printOnce([],'');assert.equal(calls,2);
});
