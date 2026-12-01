/* One receipt per visitor. No automatic retry after an ambiguous USB/network failure. */
class PatternPrinter {
  constructor(endpoint = 'http://localhost:3000/print') { this.endpoint = endpoint; this.reset(); }
  reset() { this.job = null; this.status = 'idle'; }
  async printOnce(words, reading) {
    if (this.job) return;
    const job = { id: crypto.randomUUID() }; this.job = job; this.status = 'printing';
    try {
      const canvas = this.receipt(words, reading);
      const ctx = canvas.getContext('2d'), pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const bytes = new Uint8Array(canvas.width / 8 * canvas.height);
      for (let p = 0; p < pixels.length / 4; p++) if (pixels[p * 4] < 160) bytes[p >> 3] |= 128 >> (p & 7);
      let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte);
      const response = await fetch(this.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId: job.id, width: canvas.width, height: canvas.height, raster: btoa(binary) }),
        signal: AbortSignal.timeout(20000) });
      const result = await response.json();
      if (!response.ok || result.status !== 'sent') throw new Error(result.error || result.status);
      if (this.job === job) this.status = 'sent';
    } catch (error) {
      console.warn('Receipt not confirmed:', error);
      if (this.job === job) this.status = 'error';
    }
  }
  receipt(words, reading) {
    const canvas = document.createElement('canvas'); canvas.width = 384; canvas.height = 2000;
    const ctx = canvas.getContext('2d'); ctx.fillStyle = 'white'; ctx.fillRect(0,0,384,2000);
    ctx.fillStyle = 'black'; ctx.textAlign = 'center'; ctx.font = 'bold 23px Georgia';
    ctx.fillText('Your words. Your pattern.',192,38);
    ctx.font = '14px Georgia'; ctx.fillText('A personal reading of Sonnet 18',192,65);
    const points = words.map(s => s.readingLayout || s.toFlat || s.flat || {x:0,y:0});
    const xs = points.map(p=>p.x), ys = points.map(p=>p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    ctx.font = 'bold 13px Georgia';
    const margin = Math.min(145, Math.max(...words.map(w=>ctx.measureText(w.text).width))/2+12);
    const scale = Math.min((384-2*margin)/Math.max(1,maxX-minX), 270/Math.max(1,maxY-minY));
    const mapped = points.map(p=>({x:192+(p.x-(minX+maxX)/2)*scale,y:240+(p.y-(minY+maxY)/2)*scale}));
    ctx.strokeStyle='black'; ctx.lineWidth=1.3; ctx.beginPath();
    mapped.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)); ctx.stroke();
    mapped.forEach((p,i)=>{const tw=ctx.measureText(words[i].text).width;ctx.fillStyle='white';ctx.fillRect(p.x-tw/2-2,p.y-11,tw+4,16);ctx.fillStyle='black';ctx.fillText(words[i].text,p.x,p.y,360);});
    let y = Math.max(...mapped.map(p=>p.y)) + 48;
    ctx.font = 'bold 18px Georgia';ctx.fillText('A possible reading',192,y);y+=29;
    const paragraph = (text,font,lineHeight) => {
      ctx.font=font;let line='';
      for(const word of text.split(/\s+/)){const next=line?line+' '+word:word;if(ctx.measureText(next).width>344&&line){ctx.fillText(line,192,y);y+=lineHeight;line=word;}else line=next;}
      if(line){ctx.fillText(line,192,y);y+=lineHeight;}
    };
    paragraph(reading,'18px Georgia',25); y+=20;
    paragraph('Positions reflect word embeddings. The line follows your selection order.','13px Georgia',19);
    y+=25; paragraph('This reading is yours to take with you.','italic 15px Georgia',21);
    const result=document.createElement('canvas');result.width=384;result.height=Math.ceil(y+28);
    result.getContext('2d').drawImage(canvas,0,0);return result;
  }
}