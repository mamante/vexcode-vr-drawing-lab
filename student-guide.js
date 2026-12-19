/* Show one shared suggested plan instead of duplicating it across panels. */
const StudentGuide=(()=>{
 const btn=document.getElementById('showGuide'),save=document.getElementById('downloadHints');
 if(!btn||!save||TeacherMode.active())return {update(){}};
 let rows=[],mode='relative';
 function update(moves,art=false){mode=DrawingTurns.mode();rows=DrawingHints.rows(moves,art,mode);btn.disabled=save.disabled=!rows.length;}
 btn.onclick=()=>{document.getElementById('showDistances').checked=true;document.getElementById('showTurns').checked=true;document.getElementById('showDistances').dispatchEvent(new Event('change'));document.getElementById('movementHints').scrollIntoView({block:'nearest'});document.getElementById('hintTitle').focus({preventScroll:true});};
 save.onclick=()=>{if(!rows.length)return;const url=URL.createObjectURL(new Blob([DrawingHints.planText(rows,mode)],{type:'text/plain'}));const link=document.createElement('a');link.href=url;link.download='drawing-planning-guide.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return {update};
})();
