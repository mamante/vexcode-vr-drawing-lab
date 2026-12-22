/* Optional student guidance for Initials and Custom Art. The drawing model remains unchanged. */
const DrawingHints=(()=>{
 const T=typeof module!=='undefined'&&module.exports?require('./turn-tools.js'):DrawingTurns;
 const number=n=>Math.round(n);
 function rows(moves,art=false,mode='relative'){
  return T.expected(moves,art).map((m,i)=>({number:i+1,distance:number(m.distance),turn:mode==='heading'?T.norm(number(m.heading))+'° heading':T.label(number(m.turn)),draw:m.pen==='Down'}));
 }
 function instruction(row,mode='relative'){
  const turn=mode==='heading'?'Turn to heading '+row.turn.split(' ')[0]+'.':row.turn==='No turn'?'Keep facing the same direction.':'Turn '+row.turn.toLowerCase()+'.';
  return turn+' Drive forward '+row.distance+' mm.';
 }
 function movementText(row,{distance=true,turn=true,mode='relative'}={}){
  const turnText=mode==='heading'?'Heading '+row.turn.split(' ')[0]:row.turn;
  return [turn?turnText:'',distance?'Drive '+row.distance+' mm':''].filter(Boolean).join(' · ');
 }
 const setupTitle='Robot Initialization — Complete Once';
 const drawingTitle='Drawing Movements';
 const penReminder='Choose the pen position before each drive.';
 const finishText='Raise the pen and stop the project.';
 function setupSteps(mode='relative'){
  return T.setupText(mode).replace(/\.$/,'').split('; ').map(step=>step.charAt(0).toUpperCase()+step.slice(1)+'.');
 }
 function planText(data,mode='relative'){
  return ['Suggested pseudocode','',setupTitle,...setupSteps(mode).map(step=>'- '+step),'',drawingTitle,penReminder,...data.map(row=>row.number+'. '+instruction(row,mode)),'','Finish',finishText,'Test and refine in VEXcode VR.'].join('\n');
 }
 function renderPlanSections(panel,list,summary,data,opts){
  const make=(tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;return el;};
  let setup=panel.querySelector('#hintInitialization'),drawing=panel.querySelector('#hintDrawingTitle'),finish=panel.querySelector('#hintFinish');
  if(!setup){
   setup=make('div');setup.id='hintInitialization';
   setup.append(make('h4',setupTitle),make('ul'));
   drawing=make('div');drawing.id='hintDrawingTitle';drawing.append(make('h4',drawingTitle),make('p',penReminder));
   finish=make('div');finish.id='hintFinish';finish.append(make('h4','Finish'),make('p',finishText));
   panel.insertBefore(setup,summary);
   panel.insertBefore(drawing,summary);
   list.after(finish);
  }
  setup.hidden=drawing.hidden=finish.hidden=!data.length;
  setup.querySelector('ul').replaceChildren(...setupSteps(opts.mode).map(step=>make('li',step)));
  document.getElementById('hintTitle').textContent=opts.distance&&opts.turn?'Suggested pseudocode':'Suggested movements';
 }
 function settings(){return {distance:!!document.getElementById('showDistances')?.checked,turn:!!document.getElementById('showTurns')?.checked,mode:T.mode()};}
 function layout(data,paths,{distance=false,turn=false,travel=true,numbers=true}={}){
  if(!distance&&!turn)return {arrows:[],labels:[]};
  const occupied=[{l:580,r:1220,t:810,b:875},{l:0,r:390,t:1815,b:1870}];
  const labels=[],arrows=[];
  function point(p){return [p[0],1800-p[1]];}
  function box(text,cx,cy){const w=text.length*19+26,h=54;return {l:cx-w/2,r:cx+w/2,t:cy-h/2,b:cy+h/2};}
  function overlap(a,b){return a.l<b.r+10&&a.r>b.l-10&&a.t<b.b+10&&a.b>b.t-10;}
  function place(text,x,y,offsets,move,kind){
   if(labels.length>=80)return; // Keep complex imported artwork responsive; every move remains in the table.
   for(const [dx,dy] of offsets){
    const width=text.length*19+26,cx=Math.max(-90+width/2,Math.min(1890-width/2,x+dx)),cy=Math.max(-70,Math.min(1870,y+dy));
    const b=box(text,cx,cy);if(occupied.some(o=>overlap(b,o)))continue;
    occupied.push(b);labels.push({text,x,y,cx,cy,box:b,move,kind});return;
   }
  }
  // Reserve the movement-number circles before laying out hint labels.
  if(numbers)data.forEach((row,i)=>{if(!row.draw&&!travel)return;const [a,b]=paths[i].map(point),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;occupied.push({l:x-30,r:x+30,t:y-30,b:y+30});});
  data.forEach((row,i)=>{
   if(!row.draw&&!travel)return;
   const [a,b]=paths[i].map(point),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
   const nx=len?-dy/len:0,ny=len?dx/len:1;
   if(len>=95)arrows.push({x:a[0]+dx*.72,y:a[1]+dy*.72,angle:Math.atan2(dy,dx)*180/Math.PI,draw:row.draw});
   // One label per numbered movement, avoiding multiple competing callouts.
   const shortTurn=row.turn==='No turn'?'Straight':row.turn.replace('° heading','°').replace('Left ','L ').replace('Right ','R ');
   const text=row.number+': '+[turn?shortTurn:'',distance?row.distance+' mm':''].filter(Boolean).join(' / ');
   place(text,x,y,[[nx*68,ny*68],[-nx*68,-ny*68],[0,-105],[0,105],[150,-65],[-150,65],[260,-100],[-260,100],[0,-180],[0,180],[360,-170],[-360,-170],[360,170],[-360,170]],row.number,turn&&distance?'both':turn?'turn':'distance');
  });
  return {arrows,labels};
 }
 function render(svg,moves,paths,art=false){
  const panel=document.getElementById('movementHints');if(!panel||TeacherMode.active())return;
  const opts=settings(),data=rows(moves,art,opts.mode),visible=opts.distance||opts.turn;
  const heading=opts.mode==='heading';
  document.getElementById('hintTurnLabel').textContent=heading?'Show headings':'Show turns';
  panel.hidden=!visible;
  const list=document.getElementById('hintMoves');list.replaceChildren();
  document.getElementById('downloadHints').disabled=!data.length;
  svg.querySelector('.drawing-hint-overlay')?.remove();
  if(!visible)return;
  const summary=document.getElementById('hintSummary');
  renderPlanSections(panel,list,summary,data,opts);
  for(const row of data){const li=document.createElement('li');li.textContent=opts.distance&&opts.turn?instruction(row,opts.mode):movementText(row,opts);list.append(li);}
  summary.textContent=data.length?[opts.distance?'Estimated travel: '+data.reduce((s,r)=>s+r.distance,0).toLocaleString('en-US')+' mm (after setup)':'',data.length+' movements'].filter(Boolean).join(' · '):'Choose a letter or draw at least one segment to see hints.';
  const result=layout(data,paths,{...opts,travel:document.getElementById('travel').checked,numbers:document.getElementById('numbers').checked});
  const ns='http://www.w3.org/2000/svg',make=(tag,attrs,text)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;return n;};
  const g=make('g',{class:'drawing-hint-overlay','pointer-events':'none','aria-hidden':'true'});
  for(const a of result.arrows)g.append(make('path',{d:'M-19 -14 L0 0 L-19 14',transform:'translate('+a.x+' '+a.y+') rotate('+a.angle+')',fill:'none',stroke:a.draw?'#183b60':'#a65710','stroke-width':7,'stroke-linecap':'round','stroke-linejoin':'round'}));
  for(const l of result.labels){const b=l.box;g.append(make('line',{x1:l.x,y1:l.y,x2:l.cx,y2:l.cy,stroke:'#5a7894','stroke-width':2.5}),make('rect',{x:b.l,y:b.t,width:b.r-b.l,height:b.b-b.t,rx:10,fill:'white',stroke:'#9ab1c8','stroke-width':3}),make('text',{x:l.cx,y:l.cy+12,'text-anchor':'middle','font-size':35,'font-weight':700,fill:'#183b60'},l.text));}
  svg.append(g);
 }
 return {rows,instruction,movementText,planText,settings,layout,render};
})();
if(typeof module!=='undefined')module.exports=DrawingHints;
