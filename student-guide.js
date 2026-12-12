/* Student-facing geometry and plain-language planning, not executable code. */
const StudentGuide=(()=>{
 const panel=document.getElementById('studentGuide');
 if(!panel||TeacherMode.active())return {update(){}};
 const list=panel.querySelector('ol'),tbody=panel.querySelector('tbody'),summary=panel.querySelector('.guide-summary'),show=panel.querySelector('button'),detail=panel.querySelector('.guide-detail');
 let steps=[],rows=[];
 const n=x=>Math.round(x);
 const point=p=>`(${n(p[0])}, ${n(p[1])})`;
 const direction=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1];return [y>0?'up':y<0?'down':'',x>0?'right':x<0?'left':''].filter(Boolean).join(' and ');};
 function update(moves,art=false){
  rows=moves.map((m,i)=>({i:i+1,a:art?m.a:m.p,b:art?m.b:m.q,draw:art?m.down:m.d,color:art?m.color:'blue'}));
  list.replaceChildren();tbody.replaceChildren();
  if(!rows.length){summary.textContent='Draw a line or select a letter to create a guide.';detail.hidden=true;show.disabled=true;show.textContent='Generate Pseudocode & Program Plan';return;}
  show.disabled=false;summary.textContent=`${rows.length} planned movements · ${rows.filter(r=>r.draw).length} drawing segments. Coordinates and movement numbers begin at the lower-left drawing origin, after the setup.`;
  steps=['Prepare the robot and choose the drawing color. Setup (before Movement 1): '+DrawingTurns.setupText(DrawingTurns.mode())+' Start your drawing at the lower-left origin, facing up.'];
  for(const r of rows){const dir=direction(r.a,r.b);steps.push(`Movement ${r.i}: Travel ${dir} on the grid to ${point(r.b)}. Decide ${DrawingTurns.mode()==='relative'?'which way and how far to turn from the direction you are facing':'which heading to face'}.`);const tr=tbody.insertRow();for(const value of [r.i,point(r.a),point(r.b),dir,'—','—','—'])tr.insertCell().textContent=value;}
  steps.push('Decide where the pen needs to be raised or lowered. Finish by raising the pen and stopping the project.');for(const step of steps){const li=document.createElement('li');li.textContent=step;list.append(li);}
 }
 show.onclick=()=>{detail.hidden=!detail.hidden;show.textContent=detail.hidden?'Generate Pseudocode & Program Plan':'Hide Pseudocode & Program Plan';show.setAttribute('aria-expanded',String(!detail.hidden));};
 panel.querySelector('.guide-save').onclick=()=>{const text=['Planning guide — reference only','Coordinates in mm from the drawing origin, after setup. Calculate your own turns or headings and distances.',...steps.map((s,i)=>`${i+1}. ${s}`),'','Program plan (movement | start | end | grid direction | '+(DrawingTurns.mode()==='relative'?'turn direction and angle':'heading')+' | distance | pen)',...rows.map(r=>[r.i,point(r.a),point(r.b),direction(r.a,r.b),'—','—','—'].join(' | '))].join('\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='drawing-planning-guide.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return {update};
})();
