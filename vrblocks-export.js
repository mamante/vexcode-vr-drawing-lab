/* Native VEXcode VR export for the Drawing Lab. No external dependencies. */
const DrawingVRBlocks = (() => {
  const metadata = {"mode":"Blocks","hardwareTarget":"brain","robotConfig":[],"slot":0,"platform":"PG","sdkVersion":"20240802.15.00.00","appVersion":"4.70.1","minVersion":"4.60.0","fileFormat":"2.0.0","targetBrainGen":"First","v5SoundsEnabled":false,"downloadLanguage":"python","aiVisionSettings":{"colors":[],"codes":[],"tags":true,"AIObjects":true,"AIObjectModel":[],"aiModelDropDownValue":null},"virtualSkillsYear":"2023","playground":"ArtCanvas","monitorList":{"complexVarList":[],"sensorList":[],"variableList":[]},"robotModel":"vr"};
  const colors = {BLACK:'#000000ff', RED:'#ff0000ff', GREEN:'#00ff00ff', BLUE:'#0000ffff'};
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
  const number = s => {if (String(s).trim()==='' || !Number.isFinite(Number(s))) throw Error('Invalid numeric input: '+s); return Number(s);};
  // Expand procedures without changing order, resolving numeric arguments.
  function flatten(model, comments=false, preserve=false, root=model.main, parameter=null) {
    const defs = new Map(model.defs.map(d=>[d.name,d]));
    const result=[];
    function walk(body, args={}, path=[]) {
      for (const b of body) {
        if (b.type==='custom') {
          const match=/^([\w]+)\(([^()]*)\)$/.exec(b.py);
          const d=match && defs.get(match[1]);
          if (!d || path.includes(d.name)) throw Error('Unknown or recursive procedure: '+b.py);
          if(preserve){
            if(!d.parameter && match[2]!=='') throw Error('Unexpected argument: '+b.py);
            result.push({kind:'call',name:d.name,...(d.parameter?{n:Object.hasOwn(args,match[2])?args[match[2]]:number(match[2])}:{})});
            continue;
          }
          const scope={};
          if(d.parameter) scope[d.parameter]=number(Object.hasOwn(args,match[2])?args[match[2]]:match[2]);
          walk(d.body, scope, [...path,d.name]);
        } else if (b.type==='comment'||b.type==='section') {
          if(comments) result.push({kind:'comment',text:b.text});
        } else {
          const py=b.py;
          let m;
          const val=s=>Object.hasOwn(args,s)?args[s]:number(s);
          if ((m=/^drivetrain\.set_(drive|turn)_velocity\(([^,]+), PERCENT\)$/.exec(py))) {
            result.push({kind:m[1]+'Velocity',n:val(m[2])});
          } else if ((m=/^drivetrain\.turn_to_heading\(([^,]+), DEGREES\)$/.exec(py))) {
            result.push({kind:'heading',n:val(m[1])});
          } else if ((m=/^drivetrain\.turn_for\((LEFT|RIGHT), ([^,]+), DEGREES\)$/.exec(py))) {
            result.push({kind:'turn',direction:m[1].toLowerCase(),n:val(m[2])});
          } else if ((m=/^drivetrain\.drive_for\((FORWARD|REVERSE), ([^,]+), MM\)$/.exec(py))) {
            result.push({kind:'drive',direction:m[1]==='FORWARD'?'fwd':'rev',n:val(m[2])});
          } else if ((m=/^pen\.move\((UP|DOWN)\)$/.exec(py))) {
            result.push({kind:'pen',position:m[1].toLowerCase()});
          } else if ((m=/^pen\.set_pen_color\((BLACK|RED|GREEN|BLUE)\)$/.exec(py))) {
            result.push({kind:'color',color:m[1]});
          } else if(py==='stop_project()') result.push({kind:'stop'});
          else throw Error('Unsupported command: '+py);
        }
      }
    }
    walk(root,parameter?{[parameter]:{parameter}}:{}); return result;
  }
  // Preserve the procedures in the shared model, or expand them for beginners.
  function prepare(model, comments=false, modular=true) {
    if(!modular) return {main:flatten(model,comments),defs:[]};
    const names=new Set();
    for(const d of model.defs){
      if(!/^\w+$/.test(d.name)||names.has(d.name))throw Error('Invalid or duplicate procedure: '+d.name);
      names.add(d.name);
    }
    // Validate the reachable call graph and numeric arguments before serializing.
    flatten(model,comments);
    return {main:flatten(model,comments,true),defs:model.defs.map(d=>({name:d.name,parameter:d.parameter,body:flatten(model,comments,true,d.body,d.parameter)}))};
  }
  function project(program) {
    if(Array.isArray(program))program={main:program,defs:[]};
    let serial=0;
    const id=()=>`drawinglab_${++serial}`;
    const field=(name,v)=>`<field name="${esc(name)}">${esc(v)}</field>`;
    const shadowTag=(type,f,v)=>`<shadow type="${type}" id="${id()}">${field(f,v)}</shadow>`;
    const value=(name,body)=>`<value name="${esc(name)}">${body}</value>`;
    const shadow=(name,type,f,v)=>value(name,shadowTag(type,f,v));
    const mutation=attrs=>`<mutation xmlns="http://www.w3.org/1999/xhtml" ${Object.entries(attrs).map(([k,v])=>`${k}="${esc(v)}"`).join(' ')}></mutation>`;
    const defs=new Map(program.defs.map(d=>[d.name,{...d,prototype:id(),argument:d.parameter?id():null}]));
    const attrs=d=>({proccode:d.name+(d.parameter?' %n':''),proceduredefid:d.prototype,argumentids:JSON.stringify(d.argument?[d.argument]:[]),warp:'false'});
    function reporter(d,tag){
      if(!d?.parameter)throw Error('Parameter used outside its definition');
      return `<${tag} type="argument_reporter_number" id="${id()}">${mutation({funcname:d.name+'_'+d.parameter,argumentid:d.argument,proceduredefid:d.prototype})}${field('VALUE',d.parameter)}</${tag}>`;
    }
    function num(name,n,scope,type='math_number',fallback=200){
      if(n && typeof n==='object'){
        if(n.parameter!==scope?.parameter)throw Error('Unresolved parameter: '+n.parameter);
        return value(name,shadowTag(type,'NUM',fallback)+reporter(scope,'block'));
      }
      return shadow(name,type,'NUM',number(n));
    }
    function encode(c,scope) {
      switch(c.kind) {
        case 'start': return ['pg_events_when_started',''];
        case 'driveVelocity': return ['pg_drivetrain_set_drive_velocity',field('UNITS','pct')+num('VELOCITY',c.n,scope,'math_number',50)];
        case 'turnVelocity': return ['pg_drivetrain_set_turn_velocity',field('UNITS','pct')+num('VELOCITY',c.n,scope,'math_number',50)];
        case 'heading': return ['pg_drivetrain_turn_to_heading',field('anddontwait_mutator','false')+num('HEADING',c.n,scope,'math_number',90)];
        case 'turn': return ['pg_drivetrain_turn_for',field('TURNDIRECTION',c.direction)+field('anddontwait_mutator','false')+num('AMOUNT',c.n,scope,'math_number',90)];
        case 'drive': return ['pg_drivetrain_drive_for',field('DIRECTION',c.direction)+field('UNITS','mm')+field('anddontwait_mutator','false')+num('AMOUNT',c.n,scope)];
        case 'pen': return ['pg_looks_move_pen',field('DIRECTIONS',c.position)];
        case 'color': if(!colors[c.color])throw Error('Unsupported pen color');return ['pg_looks_set_pen_color',field('COLORS',c.color.toLowerCase())];
        case 'comment': return ['aim_other_comment',shadow('COMMENT','comment_text','comment',c.text)];
        case 'stop': return ['pg_control_stop_project',''];
        case 'call': {
          const d=defs.get(c.name);if(!d)throw Error('Unknown procedure: '+c.name);
          return ['procedures_call',mutation(attrs(d))+(d.parameter?num(d.argument,c.n,scope,'math_number_string',0):'')];
        }
        default: throw Error('Unsupported block: '+c.kind);
      }
    }
    function stack(head,body,x,y,scope){
      const openings=[head,...body.map(c=>encode(c,scope))].map(([type,content],i)=>`<block type="${type}" id="${id()}"${i===0?` x="${x}" y="${y}"`:''}>${content}`);
      return openings.join('<next>')+'</block>'+'</next></block>'.repeat(openings.length-1);
    }
    let workspace='<xml xmlns="https://developers.google.com/blockly/xml"><variables><variable id="drawinglab_variable">myVariable</variable></variables>';
    workspace+=stack(encode({kind:'start'}),program.main,70,110);
    let i=0;
    for(const d of defs.values()){
      const prototype=`<statement name="custom_block"><shadow type="procedures_prototype" id="${d.prototype}">${mutation({...attrs(d),argumentnames:JSON.stringify(d.parameter?[d.parameter]:[]),argumentdefaults:JSON.stringify(d.parameter?['todo']:[]),argumenttypes:JSON.stringify(d.parameter?['n']:[])})}${d.parameter?value(d.argument,reporter(d,'shadow')):''}</shadow></statement>`;
      workspace+=stack(['procedures_definition',prototype],d.body,600+i*620,110,d);i++;
    }
    return {...metadata,workspace:workspace+'</xml>'};
  }
  const description = c => {
    const n=c.n?.parameter??c.n;
    switch(c.kind){
      case 'start':return ['event','when started'];
      case 'driveVelocity':return ['drive','set drive velocity to '+n+' %'];
      case 'turnVelocity':return ['drive','set turn velocity to '+n+' %'];
      case 'heading':return ['drive','turn to heading '+n+' degrees'];
      case 'turn':return ['drive','turn '+c.direction+' for '+n+' degrees'];
      case 'drive':return ['drive','drive '+(c.direction==='rev'?'reverse':'forward')+' for '+n+' mm'];
      case 'pen':return ['pen','move pen '+c.position];
      case 'color':return ['pen','set pen color to '+c.color.toLowerCase()];
      case 'comment':return ['comment',c.text];
      case 'stop':return ['control','stop project'];
      case 'call':return ['custom',c.name+(c.n!==undefined?' ('+n+')':'')];
      case 'definition':return ['custom','define '+c.name+(c.parameter?' ('+c.parameter+')':'')];
    }
  };
  function mount(model) {
    // Existing teacher mode is a classroom deterrent, not authentication.
    if(typeof TeacherMode==='undefined'||!TeacherMode.active())return;
    const anchor=document.getElementById('downloadPython');if(!anchor)return;
    let panel=document.getElementById('nativeVRBlocks');
    if(!panel){
      panel=document.createElement('details');panel.id='nativeVRBlocks';panel.className='native-vr-export';
      panel.innerHTML='<summary>Native VEXcode VR Blocks export</summary><p>Download an editable Blocks project. Open it in VEXcode VR (not V5). Art Canvas is selected in the project file; verify it before running.</p><label id="nativeVRStructureLabel">Program structure <select id="nativeVRStructure"><option value="modular">Native My Blocks</option><option value="sequential">Sequential Blocks</option></select></label><label><input type="checkbox" id="nativeVRComments"> Include experimental comment blocks</label><div><button type="button" id="nativeVRDownload">Download VEXcode VR Blocks (.vrblocks)</button> <a href="https://vr.vex.com/" target="_blank" rel="noopener noreferrer">Open VEXcode VR ↗</a></div><p id="nativeVRStatus" role="status"></p><div class="native-vr-stack" id="nativeVRPreview" aria-label="Preview of exported block sequence"></div>';
      // Insert after the existing code-tools row, inside its teacher-only parent.
      const row=anchor.closest('.code-tools')||anchor.parentElement;row.after(panel);
    }
    const toggle=panel.querySelector('#nativeVRComments'),btn=panel.querySelector('#nativeVRDownload'),status=panel.querySelector('#nativeVRStatus'),preview=panel.querySelector('#nativeVRPreview');
    const structure=panel.querySelector('#nativeVRStructure');
    panel.querySelector('#nativeVRStructureLabel').hidden=!model.defs.length;
    let program;
    function refresh(){
      try {
        program=prepare(model,toggle.checked,structure.value==='modular');preview.replaceChildren();
        const fragment=document.createDocumentFragment();
        function renderStack(commands){
          const group=document.createElement('div');group.className='native-vr-group';
          for(const c of commands){
            const [kind,label]=description(c);const block=document.createElement('div');block.className='native-vr-block native-'+kind;block.textContent=label;group.append(block);
          }
          fragment.append(group);
        }
        renderStack([{kind:'start'},...program.main]);
        for(const d of program.defs)renderStack([{kind:'definition',...d},...d.body]);
        preview.append(fragment);status.textContent=(1+program.main.length+program.defs.reduce((n,d)=>n+1+d.body.length,0))+' blocks, '+program.defs.length+' My Block definitions. Preview is illustrative; the downloaded project is editable in VEXcode VR.';btn.disabled=false;
      }catch(e){preview.replaceChildren();btn.disabled=true;status.textContent=e.message;}
    }
    toggle.onchange=refresh;structure.onchange=refresh;btn.onclick=()=>{
      if(!TeacherMode.active())return;
      try{const url=URL.createObjectURL(new Blob([JSON.stringify(project(program))],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=(location.pathname.endsWith('artwork.html')?'vex-drawing-art':'vex-drawing-initials')+'.vrblocks';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
      catch(e){status.textContent=e.message;}
    };refresh();
  }
  return {flatten,prepare,project,mount};
})();
if(typeof module!=='undefined')module.exports=DrawingVRBlocks;
