'use strict';
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const app = express();
const port = Number(process.env.PORT || 3000);
const ledgerDir = path.join(__dirname, 'print-jobs');
fs.mkdirSync(ledgerDir, {recursive:true});
const allowed = new Set(['https://editor.p5js.org','https://preview.p5js.org',`http://localhost:${port}`,`http://127.0.0.1:${port}`]);
app.use((req,res,next)=>{
  const origin=req.headers.origin;
  if(origin && !allowed.has(origin)) return res.status(403).json({error:'Origin not allowed'});
  if(origin) res.set('Access-Control-Allow-Origin',origin).set('Vary','Origin');
  res.set('Access-Control-Allow-Methods','POST, GET, OPTIONS').set('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json({limit:'256kb'}));
app.use(express.static(path.join(__dirname,'public')));
let busy=false;
function packet(width,height,raster){
  const stride=width/8;
  return Buffer.concat([Buffer.from([27,64,27,97,1,29,118,48,0,stride&255,stride>>8,height&255,height>>8]),raster,Buffer.from([27,100,5]),...(process.env.PRINTER_CUT==='1'?[Buffer.from([29,86,0])]:[])]);
}
async function send(data){
  // Compatibility with usb 2.x: this is the usb.on fix supplied with the project.
  const usb=require('usb');
  if(!usb.on && usb.usb) for(const key of ['on','removeAllListeners']) usb[key]=usb.usb[key].bind(usb.usb);
  const USB=require('escpos-usb');
  const device=new USB(Number(process.env.PRINTER_VID||'0x0483'),Number(process.env.PRINTER_PID||'0x5720'));
  try {
    await new Promise((resolve,reject)=>{let settled=false;device.open(err=>{if(settled)return;settled=true;err?reject(err):resolve();});});
    await new Promise((resolve,reject)=>device.write(data,err=>err?reject(err):resolve()));
  } finally { await new Promise(resolve=>device.close(()=>resolve())); }
}
app.post('/print',async(req,res)=>{
  const {jobId,width,height,raster}=req.body||{};
  if(!/^[a-f0-9-]{36}$/.test(jobId||'') || width!==384 || !Number.isInteger(height) || height<1 || height>2000 || typeof raster!=='string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(raster)) return res.status(400).json({error:'Invalid receipt'});
  const bytes=Buffer.from(raster,'base64');
  if(bytes.length!==width/8*height) return res.status(400).json({error:'Invalid raster size'});
  const file=path.join(ledgerDir,jobId+'.json');
  const hash=crypto.createHash('sha256').update(bytes).digest('hex');
  if(fs.existsSync(file)) {const prior=JSON.parse(fs.readFileSync(file));return res.status(prior.status==='sent'?200:409).json(prior);}
  if(busy)return res.status(409).json({error:'Printer busy; no job submitted'});
  busy=true;
  const save=status=>fs.writeFileSync(file,JSON.stringify({jobId,status,hash}));
  try {
    save('started');
    if(process.env.PRINTER_DRY_RUN==='1'){
      fs.writeFileSync(path.join(ledgerDir,jobId+'.pbm'),Buffer.concat([Buffer.from(`P4\n${width} ${height}\n`),bytes]));
      save('preview'); res.json({status:'preview'});
    }else{await send(packet(width,height,bytes));save('sent');res.json({status:'sent'});}
  }catch(error){save('uncertain');console.error(error.message);res.status(503).json({status:'uncertain',error:'Printing not confirmed; check printer before restarting.'});}
  finally{busy=false;}
});
app.use((err,req,res,next)=>res.status(400).json({error:err.message}));
if(require.main===module)app.listen(port,'127.0.0.1',()=>console.log(`Sonnet ready: http://localhost:${port}`));
module.exports={app,packet};
