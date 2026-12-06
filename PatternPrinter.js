/* One receipt per visitor. No automatic retry after an ambiguous USB/network failure. */
// true: preview + console only. Set false when the powered printer and local server are ready.
const SIMULATE_PRINT = false;

class PatternPrinter {
  constructor(endpoint = 'http://localhost:3000/print') { this.endpoint = endpoint; this.reset(); }
  reset() {
    if (this.preview) this.preview.remove();
    if (this.previewButton) this.previewButton.remove();
    this.preview = null; this.previewButton = null;
    this.job = null; this.status = 'idle';
  }
  async printOnce(words, reading) {
    if (this.job) return;
    if (!words.length) return;
    const job = { id: crypto.randomUUID() }; this.job = job; this.status = 'printing';
    try {
      const canvas = this.receipt(words);
      const ctx = canvas.getContext('2d'), pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const bytes = new Uint8Array(canvas.width / 8 * canvas.height);
      for (let p = 0; p < pixels.length / 4; p++) if (pixels[p * 4] < 160) bytes[p >> 3] |= 128 >> (p & 7);
      let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte);
      this.showPreview(canvas, bytes, reading);
      if (SIMULATE_PRINT) {
        this.status = 'simulated';
        console.log('[PRINT SIMULATION] Receipt generated: ' + canvas.width + ' x ' + canvas.height + ' pixels; ' + bytes.length + ' raster bytes.');
        console.log('[PRINT SIMULATION] Print data ready. No USB request sent. Printer connection, power and paper are NOT verified.');
        console.log('[PRINT SIMULATION] Pattern raster plus separate native text: ' + reading);
        return;
      }
      const capability = await fetch(this.endpoint.replace(/\/print$/, '/capabilities'), { signal: AbortSignal.timeout(4000) });
      if (!capability.ok || (await capability.json()).receiptFormat !== 'image-text-v1') throw new Error('Start the updated image + text print server on localhost:3000.');
      const response = await fetch(this.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId: job.id, width: canvas.width, height: canvas.height, raster: btoa(binary), format: 'image-text-v1', text: reading }),
        signal: AbortSignal.timeout(20000) });
      const result = await response.json();
      if (!response.ok || result.status !== 'sent') throw new Error(result.error || result.status);
      if (this.job === job) { this.status = 'sent'; this.previewNote.textContent = 'Sent to printer · check the paper output.'; }
      console.log('[PRINT] Image and native text sent to printer.');
    } catch (error) {
      console.warn('Receipt not confirmed: ' + (error.message || String(error)));
      if (this.job === job) { this.status = 'error'; if (this.previewNote) this.previewNote.textContent = 'Print not confirmed. Check the local print server and USB connection. No automatic retry.'; }
    }
  }
  showPreview(canvas, bytes, reading) {
    // Reconstruct the actual 1-bit raster, including the thermal threshold.
    const previewCanvas = document.createElement('canvas');
    previewCanvas.width = canvas.width; previewCanvas.height = canvas.height;
    const context = previewCanvas.getContext('2d');
    const image = context.createImageData(canvas.width, canvas.height);
    for (let p = 0; p < canvas.width * canvas.height; p++) {
      const value = bytes[p >> 3] & (128 >> (p & 7)) ? 0 : 255;
      image.data[p*4] = image.data[p*4+1] = image.data[p*4+2] = value;
      image.data[p*4+3] = 255;
    }
    context.putImageData(image, 0, 0);
    const url = previewCanvas.toDataURL('image/png');
    const panel = document.createElement('section'); this.preview = panel;
    panel.setAttribute('aria-label', 'Receipt preview');
    Object.assign(panel.style, {position:'fixed', right:'18px', bottom:'18px', width:'min(300px, calc(100vw - 36px))', maxHeight:'75vh', overflowY:'auto', background:'#eeeae5', padding:'16px', boxSizing:'border-box', zIndex:'10000', boxShadow:'0 5px 30px #0002', font:'14px "Times New Roman", serif', color:'#333'});
    const heading = document.createElement('div'); heading.textContent = SIMULATE_PRINT ? 'Receipt preview · simulation' : 'Receipt preview';
    const note = document.createElement('p'); this.previewNote = note; note.textContent = SIMULATE_PRINT ? 'Not sent to a printer.' : 'Sending to printer…';
    const img = document.createElement('img'); img.src = url; img.alt = 'Your pattern and reading as a black-and-white receipt';
    Object.assign(img.style, {width:'100%', display:'block', margin:'12px 0', boxShadow:'0 2px 5px #0001'});
    const download = document.createElement('a'); download.href = url; download.download = 'sonnet-receipt.png'; download.textContent = 'Download pattern PNG';
    const close = document.createElement('button'); close.textContent = 'Close preview'; close.style.marginLeft = '12px';
    const reopen = document.createElement('button'); this.previewButton = reopen; reopen.textContent = 'Receipt preview';
    Object.assign(reopen.style, {position:'fixed', right:'18px', bottom:'18px', zIndex:'9999', font:'14px "Times New Roman", serif', padding:'8px 12px', display:'none'});
    close.onclick = () => { panel.style.display = 'none'; reopen.style.display = 'block'; };
    reopen.onclick = () => { panel.style.display = 'block'; reopen.style.display = 'none'; };
    const readingTitle = document.createElement('div');
    readingTitle.textContent = 'Possible reading of your path';
    Object.assign(readingTitle.style, {font:'bold 12px/1.5 monospace', background:'white', padding:'12px 16px 0'});
    const textPreview = document.createElement('div');
    textPreview.textContent = reading;
    Object.assign(textPreview.style, {font:'12px/1.5 monospace', whiteSpace:'pre-wrap', background:'white', padding:'16px', marginBottom:'12px'});
    const fontNote = document.createElement('p'); fontNote.textContent = 'Text preview is approximate; the printer uses its built-in font.';
    //panel.append(heading, note, img, readingTitle, textPreview, fontNote, download, close); document.body.append(panel, reopen);
  }
  receipt(words, reading) {
    const canvas = document.createElement('canvas'); canvas.width = 384; canvas.height = 2000;
    const ctx = canvas.getContext('2d'); ctx.fillStyle = 'white'; ctx.fillRect(0,0,384,2000);
    ctx.fillStyle = 'black'; ctx.textAlign = 'center'; ctx.font = 'bold 13px "Times New Roman", serif';
    const points = words.map(s => s.readingLayout || s.toFlat || s.flat || {x:0,y:0});
    const xs = points.map(p=>p.x), ys = points.map(p=>p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    ctx.font = 'bold 13px "Times New Roman", serif';
    const margin = Math.min(145, Math.max(...words.map(w=>ctx.measureText(w.text).width))/2+12);
    const scale = Math.min((384-2*margin)/Math.max(1,maxX-minX), 270/Math.max(1,maxY-minY));
    const mapped = points.map(p=>({x:192+(p.x-(minX+maxX)/2)*scale,y:165+(p.y-(minY+maxY)/2)*scale}));
    ctx.strokeStyle='black'; ctx.lineWidth=1.3; ctx.beginPath();
    mapped.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)); ctx.stroke();
    mapped.forEach((p,i)=>{const tw=ctx.measureText(words[i].text).width;ctx.fillStyle='white';ctx.fillRect(p.x-tw/2-2,p.y-11,tw+4,16);ctx.fillStyle='black';ctx.fillText(words[i].text,p.x,p.y,360);});
    const y = Math.max(...mapped.map(p=>p.y)) + 14;
    const result=document.createElement('canvas');result.width=384;result.height=Math.ceil(y+28);
    result.getContext('2d').drawImage(canvas,0,0);return result;
  }
}
