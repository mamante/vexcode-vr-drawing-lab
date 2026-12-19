/* Run: node test-planning-hints.js */
const assert=require('node:assert/strict'),H=require('./planning-hints.js'),T=require('./turn-tools.js'),C=require('./code-tools.js');
const moves=[{p:[0,0],q:[0,200],angle:0,dist:200,d:true},{p:[0,200],q:[200,200],angle:90,dist:200,d:true},{p:[200,200],q:[0,0],angle:225,dist:283,d:false}];
const rows=H.rows(moves),paths=C.predict(moves,false).paths;
assert.deepEqual(rows.map(r=>r.turn),['No turn','Right 90°','Right 135°']);
assert.deepEqual(rows.map(r=>r.distance),[200,200,283]);
assert.deepEqual(H.rows(moves,false,'heading').map(r=>r.turn),['0° heading','90° heading','225° heading']);
const art=moves.map(m=>({a:m.p,b:m.q,h:m.angle,dist:m.dist,down:m.d,color:'blue'}));assert.deepEqual(H.rows(art,true),rows);
assert.deepEqual(H.rows([]),[]);
assert.deepEqual(H.layout(rows,paths,{}),{arrows:[],labels:[]});
const distance=H.layout(rows,paths,{distance:true,travel:true,numbers:true});assert.equal(distance.arrows.length,3);assert(distance.labels.length);assert(distance.labels.every(l=>l.kind==='distance'&&l.text.endsWith(' mm')));
const turn=H.layout(rows,paths,{turn:true,travel:false,numbers:true});assert.equal(turn.arrows.length,2);assert(turn.labels.length);assert(turn.labels.every(l=>l.move!==3&&l.kind==='turn'));
const both=H.layout(rows,paths,{turn:true,distance:true,travel:true,numbers:true});assert(both.labels.length);assert(both.labels.every(l=>l.kind==='both'));assert(new Set(both.labels.map(l=>l.move)).size===both.labels.length);
for(const l of both.labels){assert(l.box.l>=-90&&l.box.r<=1890);assert(Number.isFinite(l.cx)&&Number.isFinite(l.cy));}
for(let i=0;i<both.labels.length;i++)for(let j=i+1;j<both.labels.length;j++){const a=both.labels[i].box,b=both.labels[j].box;assert(a.r<=b.l||a.l>=b.r||a.b<=b.t||a.t>=b.b);}
const expected=T.expected(moves);let heading=0,x=0,y=0;
rows.forEach((row,i)=>{const t=expected[i];heading=T.norm(heading+t.turn);x+=row.distance*Math.sin(heading*Math.PI/180);y+=row.distance*Math.cos(heading*Math.PI/180);assert(Math.hypot(x-paths[i][1][0],y-paths[i][1][1])<1e-7);assert(T.matches(t,{angle:String(Math.abs(t.turn)),direction:t.turn===0?'straight':t.turn<0?'left':'right',distance:String(row.distance),pen:t.pen},'relative'));});
const dense=Array.from({length:80},(_,i)=>({number:i+1,distance:25,turn:'Left 90°',draw:true}));const repeated=dense.map(()=>[[200,200],[225,200]]);assert(H.layout(dense,repeated,{turn:true,distance:true}).labels.length<dense.length*2);assert.equal(dense.length,80);
console.log('PASS planning hint values, relative/heading consistency, travel visibility, arrow direction, dense layout, and replay');

// Shared list rendering with a DOM double.
class Node{constructor(tag=''){this.tag=tag;this.children=[];this.attrs={};this.hidden=false;this.textContent='';}append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n);}}replaceChildren(){this.children=[];}setAttribute(k,v){this.attrs[k]=v;}remove(){this.parent.children=this.parent.children.filter(n=>n!==this);}querySelector(s){return this.children.find(n=>'.'+n.attrs.class===s);}}
const ids=Object.fromEntries(['movementHints','showDistances','showTurns','hintTurnLabel','hintSummary','hintMoves','downloadHints','travel','numbers','turnMode'].map(id=>[id,new Node()]));ids.travel.checked=true;ids.numbers.checked=true;ids.turnMode.value='relative';const grid=new Node('svg');global.document={getElementById:id=>ids[id],createElement:tag=>new Node(tag),createElementNS:(_,tag)=>new Node(tag)};global.TeacherMode={active:()=>false};
H.render(grid,moves,paths,false);assert(ids.movementHints.hidden);assert.equal(grid.children.length,0);
ids.showDistances.checked=true;H.render(grid,moves,paths,false);assert(!ids.movementHints.hidden);assert.equal(ids.hintMoves.children.length,3);assert.equal(ids.hintMoves.children[0].textContent,'Drive 200 mm');assert.match(ids.hintSummary.textContent,/683 mm/);assert.equal(grid.children.length,1);
ids.showTurns.checked=true;ids.turnMode.value='heading';H.render(grid,art,paths,true);assert.equal(ids.hintTurnLabel.textContent,'Show headings');assert.equal(ids.hintMoves.children[1].textContent,'Heading 90° · Drive 200 mm');assert.equal(grid.children.length,1);
ids.showDistances.checked=false;ids.showTurns.checked=false;H.render(grid,[],[],true);assert(ids.movementHints.hidden);assert.equal(grid.children.length,0);assert.equal(ids.hintMoves.children.length,0);
delete global.document;delete global.TeacherMode;console.log('PASS shared hint list and turning method switch (DOM double)');
assert.equal(H.movementText(rows[1]),'Right 90° · Drive 200 mm');assert.equal(H.movementText(rows[1],{distance:false,turn:true}),'Right 90°');assert.match(H.planText(rows),/2\. Turn right 90°. Drive forward 200 mm\./);assert.match(H.planText(rows),/Setup \(before Movement 1\)/);
assert.equal(H.instruction(rows[0]),'Keep facing the same direction. Drive forward 200 mm.');assert.equal(H.instruction(rows[1]),'Turn right 90°. Drive forward 200 mm.');assert.equal(H.instruction(H.rows(moves,false,'heading')[2],'heading'),'Turn to heading 225°. Drive forward 283 mm.');console.log('PASS explicit student pseudocode instructions');

// The redesigned student workflow has no second command-entry environment.
const fs=require('node:fs');for(const file of ['index.html','artwork.html']){const html=fs.readFileSync(__dirname+'/'+file,'utf8');assert(!/id="(?:worksheet|studentMovePanel|studentMoves|check-work)"/.test(html));assert(!html.includes('student-moves.js'));assert(!html.includes('DrawingTurns.worksheet('));assert.match(html,/id="test-refine"/);assert.match(html,/id="teacher-reference" data-teacher=""/);assert.match(html,/id="teacherPlanRows"/);assert.match(html,/id="downloadHints"/);assert.match(html,/vrblocks-export.js/);}console.log('PASS student workflow and retained teacher controls');
