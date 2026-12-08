/* Native VEXcode VR export for the Drawing Lab. No external dependencies. */
const DrawingVRBlocks = (() => {
  const metadata = {"mode":"Blocks","rconfig":[],"slot":0,"platform":"PG","sdkVersion":"20220726.10.00.00","appVersion":"3.0.5","minVersion":"3.0.0","fileFormat":"1.2.0","icon":"","targetBrainGen":"First","v5SoundsEnabled":false,"downloadLanguage":"python","cppStatus":"true","playground":"Grid","monitorList":{"sensorList":[],"variableList":[],"complexVarList":[]},"robotModel":"vr","target":"Physical"};
  const colors = {BLACK:'#000000ff', RED:'#ff0000ff', GREEN:'#00ff00ff', BLUE:'#0000ffff'};
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
  const number = s => {if (String(s).trim()==='' || !Number.isFinite(Number(s))) throw Error('Invalid numeric input: '+s); return Number(s);};
  // Expand procedures without changing order, resolving numeric arguments.
  function flatten(model, comments=false) {
    const defs = new Map(model.defs.map(d=>[d.name,d]));
    const result=[];
    function walk(body, args={}, path=[]) {
      for (const b of body) {
        if (b.type==='custom') {
          const match=/^([\w]+)\(([^()]*)\)$/.exec(b.py);
          const d=match && defs.get(match[1]);
          if (!d || path.includes(d.name)) throw Error('Unknown or recursive procedure: '+b.py);
          const scope={};
          if(d.parameter) scope[d.parameter]=number(Object.hasOwn(args,match[2])?args[match[2]]:match[2]);
          walk(d.body, scope, [...path,d.name]);
        } else if (b.type==='comment'||b.type==='section') {
          if(comments) result.push({kind:'comment',text:b.text});
        } else {
          const py=b.py;
          let m;
          const val=s=>number(Object.hasOwn(args,s)?args[s]:s);
          if ((m=/^drivetrain\.set_(drive|turn)_velocity\(([^,]+), PERCENT\)$/.exec(py))) {
            result.push({kind:m[1]+'Velocity',n:val(m[2])});
          } else if ((m=/^drivetrain\.turn_to_heading\(([^,]+), DEGREES\)$/.exec(py))) {
            result.push({kind:'heading',n:val(m[1])});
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
    walk(model.main); return result;
  }
  function project(commands) {
    let serial=0;
    const id=()=>`drawinglab_${++serial}`;
    const field=(name,v)=>`<field name="${name}">${esc(v)}</field>`;
    const shadow=(name,type,f,v)=>`<value name="${name}"><shadow type="${type}" id="${id()}">${field(f,v)}</shadow></value>`;
    const num=(name,n)=>shadow(name,'math_number','NUM',number(n));
    function encode(c) {
      switch(c.kind) {
        case 'start': return ['pg_events_when_started',''];
        case 'driveVelocity': return ['pg_drivetrain_set_drive_velocity',num('VELOCITY',c.n)];
        case 'turnVelocity': return ['pg_drivetrain_set_turn_velocity',num('VELOCITY',c.n)];
        case 'heading': return ['pg_drivetrain_turn_to_heading',field('anddontwait_mutator','false')+num('HEADING',c.n)];
        case 'drive': return ['pg_drivetrain_drive_for',field('DIRECTION',c.direction)+field('UNITS','mm')+field('anddontwait_mutator','false')+num('AMOUNT',c.n)];
        case 'pen': return ['pg_looks_move_pen',field('DIRECTIONS',c.position)];
        case 'color': if(!colors[c.color])throw Error('Unsupported pen color');return ['pg_looks_set_pen_color_plus',shadow('COLOR','colour_picker_rgb','COLOUR',colors[c.color])];
        case 'comment': return ['aim_other_comment',shadow('COMMENT','comment_text','comment',c.text)];
        case 'stop': return ['pg_control_stop_project',''];
        default: throw Error('Unsupported block: '+c.kind);
      }
    }
    // Iterative construction avoids JavaScript call-stack limits for long drawings.
    const all=[{kind:'start'},...commands];
    const openings=all.map((c,i)=>{const [type,body]=encode(c);return `<block type="${type}" id="${id()}"${i===0?' x="70" y="110"':''}>${body}`;});
    const workspace='<xml xmlns="https://developers.google.com/blockly/xml"><variables><variable id="drawinglab_variable">myVariable</variable></variables>'+openings.join('<next>')+'</block>'+'</next></block>'.repeat(openings.length-1)+'</xml>';
    // Keep the proven Grid project metadata. Select Art Canvas manually after opening.
    return {...metadata,workspace};
  }
  const description = c => {
    switch(c.kind){
      case 'start':return ['event','when started'];
      case 'driveVelocity':return ['drive','set drive velocity to '+c.n+' %'];
      case 'turnVelocity':return ['drive','set turn velocity to '+c.n+' %'];
      case 'heading':return ['drive','turn to heading '+c.n+' degrees'];
      case 'drive':return ['drive','drive '+(c.direction==='rev'?'reverse':'forward')+' for '+c.n+' mm'];
      case 'pen':return ['pen','move pen '+c.position];
      case 'color':return ['pen','set pen color to '+c.color.toLowerCase()];
      case 'comment':return ['comment',c.text];
      case 'stop':return ['control','stop project'];
    }
  };
  function mount(model) {
    // Existing teacher mode is a classroom deterrent, not authentication.
    if(typeof TeacherMode==='undefined'||!TeacherMode.active())return;
    const anchor=document.getElementById('downloadPython');if(!anchor)return;
    let panel=document.getElementById('nativeVRBlocks');
    if(!panel){
      panel=document.createElement('details');panel.id='nativeVRBlocks';panel.className='native-vr-export';
      panel.innerHTML='<summary>Native VEXcode VR Blocks export (beta)</summary><p>Download an editable Blocks project. Open it in VEXcode VR (not V5), then select the free Art Canvas playground before running. My Blocks are expanded into sequential commands in this version.</p><label><input type="checkbox" id="nativeVRComments"> Include experimental comment blocks</label><div><button type="button" id="nativeVRDownload">Download VEXcode VR Blocks (.vrblocks)</button> <a href="https://vr.vex.com/" target="_blank" rel="noopener noreferrer">Open VEXcode VR ↗</a></div><p id="nativeVRStatus" role="status"></p><div class="native-vr-stack" id="nativeVRPreview" aria-label="Preview of exported block sequence"></div>';
      // Insert after the existing code-tools row, inside its teacher-only parent.
      const row=anchor.closest('.code-tools')||anchor.parentElement;row.after(panel);
    }
    const toggle=panel.querySelector('#nativeVRComments'),btn=panel.querySelector('#nativeVRDownload'),status=panel.querySelector('#nativeVRStatus'),preview=panel.querySelector('#nativeVRPreview');
    let commands=[];
    function refresh(){
      try {
        commands=flatten(model,toggle.checked);preview.replaceChildren();
        const fragment=document.createDocumentFragment();
        for(const c of [{kind:'start'},...commands]){
          const [kind,label]=description(c);const block=document.createElement('div');block.className='native-vr-block native-'+kind;block.textContent=label;fragment.append(block);
        }
        preview.append(fragment);status.textContent=(commands.length+1)+' connected blocks. Preview is illustrative; the downloaded project is editable in VEXcode VR.';btn.disabled=false;
      }catch(e){preview.replaceChildren();btn.disabled=true;status.textContent=e.message;}
    }
    toggle.onchange=refresh;btn.onclick=()=>{
      if(!TeacherMode.active())return;
      try{const url=URL.createObjectURL(new Blob([JSON.stringify(project(commands))],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=(location.pathname.endsWith('artwork.html')?'vex-drawing-art':'vex-drawing-initials')+'.vrblocks';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
      catch(e){status.textContent=e.message;}
    };refresh();
  }
  return {flatten,project,mount};
})();
if(typeof module!=='undefined')module.exports=DrawingVRBlocks;
