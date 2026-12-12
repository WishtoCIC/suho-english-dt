// Worksheet ink uses a fixed coordinate system so rotation and app zoom preserve the strokes.
function sheetPenPad(key, label, notes=false) {
  const h=notes?160:88;
  return `<div class="pen-pad" data-pad="${key}">
    <svg viewBox="0 0 400 ${h}" role="img" aria-label="${label} 손글씨" style="aspect-ratio:400/${h}"></svg>
    <button type="button" class="pen-undo" aria-label="${label} 마지막 획 지우기">↶ 한 획 지우기</button></div>`;
}

function attachSheetPads(form, pen, invalidate) {
  for (const pad of form.querySelectorAll('[data-pad]')) {
    const key=pad.dataset.pad;
    const svg=pad.querySelector('svg');
    const undo=pad.querySelector('button');
    const strokes=pen.ink[key] ||= [];
    let active=null, points, path;
    function addPath(stroke) {
      const line=document.createElementNS('http://www.w3.org/2000/svg','polyline');
      svg.append(line);
      // Duplicate a single point so the round line cap renders a dot.
      line.setAttribute('points', (stroke.length===1?[stroke[0],stroke[0]]:stroke).join(' '));
      return line;
    }
    strokes.forEach(addPath);
    undo.disabled=!strokes.length;
    undo.onclick=()=>{
      if(active!==null||!strokes.length)return;
      strokes.pop();
      svg.lastElementChild.remove();
      undo.disabled=!strokes.length;
      invalidate(key);
    };
    function sample(e) {
      const r=svg.getBoundingClientRect(), box=svg.viewBox.baseVal;
      return [Math.round((e.clientX-r.left)*box.width/r.width),Math.round((e.clientY-r.top)*box.height/r.height)];
    }
    svg.onpointerdown=e=>{
      if(active!==null || !['pen','mouse'].includes(e.pointerType) || e.button!==0)return;
      e.preventDefault();
      active=e.pointerId;
      svg.setPointerCapture(active);
      points=[sample(e)];
      strokes.push(points);
      path=addPath(points);
      undo.disabled=false;
      invalidate(key);
    };
    svg.onpointermove=e=>{
      if(active!==e.pointerId)return;
      const samples=e.getCoalescedEvents?.();
      for(const ev of samples?.length?samples:[e]){
        const p=sample(ev), last=points[points.length-1];
        if(Math.abs(last[0]-p[0])+Math.abs(last[1]-p[1])>=2)points.push(p);
      }
      path.setAttribute('points', (points.length===1?[points[0],points[0]]:points).join(' '));
    };
    const end=e=>{
      if(e.pointerId!==active)return;
      active=null;
      save();
    };
    svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=end;
  }
}

// One model instance per grading run. The worker receives only strokes, never an answer key.
async function readSheetInk(form, pen, keys, progress) {
  const pending=keys.filter(key=>pen.ink[key]?.length && !pen.readings[key]);
  if(!pending.length)return;
  const worker=new Worker('./worker-pen-ocr.mjs',{type:'module'});
  try {
    for(const [i,key] of pending.entries()){
      if(!form.isConnected)return;
      progress.textContent=`손글씨 읽는 중 · ${i+1} / ${pending.length}칸`;
      const reading=await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(Error('필기 인식 시간 초과')),90000);
        worker.onmessage=({data})=>{
          clearTimeout(timeout);
          if(data.error)reject(Error(data.error)); else resolve(data);
        };
        worker.onerror=e=>{clearTimeout(timeout);reject(Error(e.message));};
        worker.postMessage(pen.ink[key]);
      });
      if(!form.isConnected)return;
      pen.readings[key]={text:reading.text, review:!reading.text||reading.confidence<0.75};
      const input=form.elements.namedItem(key);
      input.value=reading.text;
      input.parentElement.hidden=false;
      save();
    }
  } finally {worker.terminate();}
}
