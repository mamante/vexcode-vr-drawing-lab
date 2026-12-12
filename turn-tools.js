/* Shared relative-turn/absolute-heading model and student worksheet. */
const DrawingTurns = (() => {
  const norm = n => Number((((n % 360) + 360) % 360).toFixed(8)) % 360;
  const tidy = n => Number(n.toFixed(8));
  function delta(from, to) {
    const d = tidy(norm(to - from + 180) - 180);
    return d === -180 ? 180 : d; // either direction is equivalent for a U-turn
  }
  function mode() {
    return typeof document !== 'undefined' && document.getElementById('turnMode')?.value === 'heading' ? 'heading' : 'relative';
  }
  const label = d => d===0?'No turn':`${d<0?'Left':'Right'} ${Math.abs(d)}°`;
  const setupText = m => m==='heading' ? 'Move pen up; turn to heading 180°; drive forward 900 mm; turn to heading 270°; drive forward 900 mm; turn to heading 0°.' : 'Move pen up; turn right 180°; drive forward 900 mm; turn right 90°; drive forward 900 mm; turn right 90°.';
  function syncPage() {
    const m=mode();
    const el=document.getElementById('setupInstructions'); if(el)el.textContent=setupText(m);
    const head=document.getElementById('teacherTurnColumn'); if(head)head.textContent=m==='relative'?'Turn(s) before drive':'Heading (°)';
    const guide=document.getElementById('guideTurnColumn'); if(guide)guide.textContent=m==='relative'?'Turn (left/right, °)':'Heading (°)';
  }
  // Convert the complete command model, including calls. The geometry is unchanged.
  // Each reusable definition must have a consistent entry orientation; the current
  // Drawing Lab generators return components to their own origin facing up.
  function convertModel(model, requested='relative') {
    if(requested==='heading')return {...model,turnMode:'heading'};
    const original=new Map(model.defs.map(d=>[d.name,d]));
    const compiled=new Map(), active=new Set();
    function compileDef(name, entry) {
      if(active.has(name))throw Error('Recursive drawing procedure: '+name);
      if(compiled.has(name)) {
        const c=compiled.get(name);
        if(Math.abs(delta(c.entry,entry))>1e-7)throw Error('Procedure '+name+' has inconsistent entry directions. Use absolute headings for this design.');
        return c;
      }
      const d=original.get(name);if(!d)throw Error('Unknown drawing procedure: '+name);
      active.add(name);const r=walk(d.body,entry);active.delete(name);
      const c={entry,exit:r.heading,definition:{...d,body:r.body}};compiled.set(name,c);return c;
    }
    function walk(body, entry) {
      let heading=entry;const result=[];
      for(const b of body) {
        const h=/^drivetrain\.turn_to_heading\(([^,]+), DEGREES\)$/.exec(b.py);
        if(h) {
          const target=norm(Number(h[1]));if(!Number.isFinite(target))throw Error('Invalid heading');
          const d=delta(heading,target);heading=target;
          if(d!==0){const dir=d<0?'left':'right';result.push({...b,text:`turn ${dir} for ${Math.abs(d)} degrees`,py:`drivetrain.turn_for(${dir.toUpperCase()}, ${Math.abs(d)}, DEGREES)`});}
        } else if(b.type==='custom') {
          const name=b.py.split('(')[0];const c=compileDef(name,heading);result.push({...b});heading=c.exit;
        } else result.push({...b});
      }
      return {body:result,heading};
    }
    const main=walk(model.main,0);
    for(const d of model.defs)if(!compiled.has(d.name))compileDef(d.name,0);
    return {...model,turnMode:'relative',main:main.body,defs:model.defs.map(d=>compiled.get(d.name).definition)};
  }
  function expected(moves,art=false) {
    let last=0;
    return moves.map(m=>{const heading=norm(art?m.h:m.angle),turn=delta(last,heading);last=heading;return {heading,turn,distance:m.dist,pen:(art?m.down:m.d)?'Down':'Up'};});
  }
  function validTurn(direction, angle) {
    return angle!=='' && Number.isInteger(Number(angle)) && Number(angle)>=0 && Number(angle)<=180 && ['left','right','straight'].includes(direction) && (direction!=='straight'||Number(angle)===0);
  }
  function matches(target,answer,m) {
    if(answer.angle===''||answer.distance===''||!Number.isInteger(+answer.angle)||!Number.isInteger(+answer.distance)||+answer.distance<0)return false;
    const d=+answer.angle;
    const ok=m==='heading'?d>=0&&d<=360&&Math.abs(delta(d,target.heading))<=.6:validTurn(answer.direction,answer.angle)&&Math.abs(delta((answer.direction==='left'?-1:1)*d,target.turn))<=.6;
    return ok&&Math.abs(+answer.distance-target.distance)<=1&&answer.pen===target.pen;
  }
  const drafts=new Map();
  function worksheet(root,moves,art=false,signature='') {
    if(!root)return;
    const m=mode(), targets=expected(moves,art), key=(art?'art:':'initials:')+m+':'+signature+':'+JSON.stringify(targets);
    if(!drafts.has(key))drafts.set(key,{});
    const answers=drafts.get(key);
    let tbody,button,feedback;
    if(root.tagName==='TBODY') {
      tbody=root;const table=root.closest('table');table.tHead.innerHTML=`<tr><th>Move</th><th>${m==='relative'?'Turn direction and angle (°)':'Heading (°)'}</th><th>Distance (mm)</th><th>Pen</th></tr>`;
      button=document.getElementById('check');feedback=document.getElementById('feedback');
    } else {
      root.innerHTML=moves.length?`<div style="overflow-x:auto"><table style="width:100%;font-size:13px;margin-top:16px;border-collapse:collapse"><thead><tr><th>Move</th><th>${m==='relative'?'Turn direction and angle (°)':'Heading (°)'}</th><th>Distance (mm)</th><th>Pen</th></tr></thead><tbody></tbody></table></div><button type="button" id="check" class="secondary" style="margin-top:12px">Check my plan</button><p id="feedback" role="status" class="muted"></p>`:'';
      if(!moves.length)return;
      tbody=root.querySelector('tbody');button=root.querySelector('#check');feedback=root.querySelector('#feedback');
    }
    tbody.replaceChildren();feedback.textContent='';
    targets.forEach((target,i)=>{
      const row=tbody.insertRow(), answer=answers[i]||(answers[i]={direction:'',angle:'',distance:'',pen:''});
      row.insertCell().textContent=i+1;
      const cell=row.insertCell();
      if(m==='relative') {
        const select=document.createElement('select');select.setAttribute('aria-label',`Move ${i+1} turn direction`);
        select.innerHTML='<option value="">Choose</option><option value="left">Left</option><option value="right">Right</option><option value="straight">No turn</option>';select.value=answer.direction;cell.append(select);
        select.onchange=()=>{answer.direction=select.value;if(select.value==='straight'){angle.value='0';answer.angle='0';}angle.disabled=select.value==='straight';};
      }
      const angle=document.createElement('input');angle.type='number';angle.min='0';angle.max=m==='relative'?'180':'360';angle.step='1';angle.style.width='78px';angle.style.maxWidth='100%';angle.setAttribute('aria-label',`Move ${i+1} ${m==='relative'?'turn angle':'heading'}`);angle.value=answer.angle;angle.disabled=m==='relative'&&answer.direction==='straight';angle.oninput=()=>{answer.angle=angle.value};cell.append(angle);
      const dist=document.createElement('input');dist.type='number';dist.min='0';dist.step='1';dist.style.width='90px';dist.style.maxWidth='100%';dist.setAttribute('aria-label',`Move ${i+1} distance`);dist.value=answer.distance;dist.oninput=()=>{answer.distance=dist.value};row.insertCell().append(dist);
      const pen=document.createElement('select');pen.setAttribute('aria-label',`Move ${i+1} pen`);pen.innerHTML='<option value="">—</option><option>Up</option><option>Down</option>';pen.value=answer.pen;pen.onchange=()=>{answer.pen=pen.value};row.insertCell().append(pen);
    });
    button.onclick=()=>{
      let correct=0;targets.forEach((t,i)=>{const ok=matches(t,answers[i],m);if(ok)correct++;tbody.rows[i].style.background=ok?'#eaf6ed':'#fff1e4';});
      feedback.textContent=targets.length?`${correct} of ${targets.length} movements correct (${m==='relative'?'turn':'heading'} within 0.6°, distance within 1 mm).`:'Draw at least one line first.';
    };
  }
  return {norm,delta,mode,label,setupText,syncPage,convertModel,expected,validTurn,matches,worksheet};
})();
if(typeof module!=='undefined')module.exports=DrawingTurns;
