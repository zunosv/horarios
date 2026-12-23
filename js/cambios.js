'use strict';
let shiftLog=[];
function shiftButtons(){
  return '<button class="btn btn-outline btn-sm" onclick="openSwap()">Intercambiar turnos</button> <button class="btn btn-outline btn-sm" onclick="reviewShifts(false)">Revisar conflictos</button>';
}
function scheduleView(){
  const q=currentTab==='fut'?futureSchedules.find(x=>x.id===futActiveQid):null;
  const area=q?futActiveArea:currentTab;
  if(!TABS[area])return null;
  const previous=!q&&areaSubTab[area]==='prev'&&prevSchedules[area];
  const range=q||previous||{month:byId('month-picker').value,startDay,endDay};
  const groups=previous?{[area]:previous.employees}:q?.areas||employees;
  return {area,groups,rows:groups[area],month:range.month,first:range.startDay,last:range.endDay,
    qid:q?.id||null,readonly:!!previous};
}
function panel(title,label,action){
  const dialog=byId('tools-panel'),body=byId('tools-body'),button=byId('tools-action');
  byId('tools-title').textContent=title;
  body.replaceChildren();
  button.hidden=!label;button.disabled=false;button.textContent=label||'';
  button.onclick=()=>{if(action()!==false)dialog.close()};
  if(!dialog.open)dialog.showModal();
  return body;
}
function note(body,text){
  const p=document.createElement('p');p.textContent=text;body.append(p);return p;
}
function shiftDay(view,d){return String(d).padStart(2,'0')+'/'+view.month.split('-').reverse().join('/')}
function refreshView(){
  if(currentTab==='fut')renderFut();
  else if(TABS[currentTab])rerender();
  else if(currentTab==='gen')renderGen();
}
function trackShifts(edit,kind='Edición'){
  const v=scheduleView();
  if(!v||v.readonly)return;
  const before=v.rows.map(r=>({...r.days}));
  edit();
  const changes=[];
  v.rows.forEach((r,i)=>{
    for(let d=v.first;d<=v.last;d++){
      const from=before[i][d]||'',to=r.days[d]||'';
      if(from===to)continue;
      r.rowId??=person(r.name,r.role).id;
      changes.push({day:d,name:r.name,id:r.rowId,from,to});
    }
  });
  if(!changes.length)return;
  const {area,month,first,last,qid}=v;
  shiftLog.unshift({at:Date.now(),kind,area,month,first,last,qid,changes});
  shiftLog.length=Math.min(100,shiftLog.length);
  saveState();
}
function swap(v,a,b,day){
  if(!v||v.readonly||!Number.isInteger(day)||day<v.first||day>v.last)return false;
  const x=v.rows[a],y=v.rows[b];
  if(!x||!y||x===y||!x.days[day]||!y.days[day]||x.days[day]===y.days[day])return false;
  if([x,y].some(r=>r.days[day].startsWith('VACA')))return false;
  [x.days[day],y.days[day]]=[y.days[day],x.days[day]];
  return true;
}
function openSwap(){
  const v=scheduleView();
  if(!v||v.readonly)return;
  if(v.rows.length<2)return alert('Necesitas dos personas en esta área.');
  const body=panel('Intercambiar turnos · '+AREA_META[v.area].label,'Intercambiar',()=>{
    let ok=false;
    trackShifts(()=>{ok=swap(v,+a.value,+b.value,+date.value)},'Intercambio');
    if(ok)refreshView();
    return ok;
  });
  function choice(title,items){
    const label=document.createElement('label'),select=document.createElement('select');
    label.textContent=title;
    items.forEach(([text,value])=>select.add(new Option(text,value)));
    label.append(select);body.append(label);select.onchange=preview;return select;
  }
  const people=v.rows.map((r,i)=>[r.name+' · '+r.role,i]);
  const date=choice('Día',Array.from({length:v.last-v.first+1},(_,i)=>[shiftDay(v,v.first+i),v.first+i]));
  const a=choice('Primera persona',people),b=choice('Segunda persona',people);
  b.selectedIndex=1;
  const description=note(body,'');
  function preview(){
    const x=v.rows[a.value],y=v.rows[b.value],s=x.days[date.value],t=y.days[date.value];
    const error=x===y?'Selecciona dos personas distintas.':!s||!t?'Completa ambas casillas primero.':
      s===t?'Ambas personas tienen el mismo turno.':[s,t].some(k=>k.startsWith('VACA'))?'Las vacaciones no se intercambian.':'';
    byId('tools-action').disabled=!!error;
    description.textContent=error||x.name+' · '+s+' → '+t+'\n'+y.name+' · '+t+' → '+s;
  }
  preview();
}
function undoTargets(entry){
  if(!entry||entry.undone)return null;
  const q=entry.qid?futureSchedules.find(x=>x.id===entry.qid):null;
  if(entry.qid&&!q)return null;
  const range=q||{month:byId('month-picker').value,startDay:+byId('d-start').value,endDay:+byId('d-end').value};
  if(range.month!==entry.month||range.startDay!==entry.first||range.endDay!==entry.last)return null;
  const rows=(q?.areas||employees)[entry.area];
  const targets=entry.changes.map(c=>rows.find(r=>r.rowId===c.id&&r.name===c.name&&(r.days[c.day]||'')===c.to));
  return targets.every(Boolean)?targets:null;
}
function undoLatest(){
  const entry=shiftLog[0],targets=undoTargets(entry);
  if(!targets)return false;
  entry.changes.forEach((c,i)=>targets[i].days[c.day]=c.from);
  entry.undone=Date.now();saveState();refreshView();return true;
}
function openHistory(){
  const latest=shiftLog[0];
  const body=panel('Historial de turnos',undoTargets(latest)?'Deshacer último cambio':'',()=>{
    if(!confirm('¿Revertir todas las casillas del último cambio?'))return false;
    if(!undoLatest())alert('El horario cambió. No se modificó ninguna casilla.');
  });
  if(!latest)note(body,'Aquí aparecerán las próximas ediciones e intercambios.');
  else if(!latest.undone&&!undoTargets(latest))note(body,'El horario o las casillas cambiaron. No se puede deshacer con seguridad.');
  for(const item of shiftLog){
    const title=new Date(item.at).toLocaleString('es-SV')+' · '+AREA_META[item.area].label+' · '+item.kind+
      (item.qid?' (futuro)':'')+(item.undone?' · Deshecho':'');
    note(body,[title,...item.changes.map(c=>shiftDay(item,c.day)+' · '+c.name+' · '+(c.from||'Vacío')+' → '+(c.to||'Vacío'))].join('\n'));
  }
}
function findConflicts(v){
  const warnings=new Map();
  function warn(msg,d){
    if(!warnings.has(msg))warnings.set(msg,new Set());
    warnings.get(msg).add(d);
  }
  const shifts=TABS[v.area].turnos.filter(t=>t.id!=='especial');
  for(let d=v.first;d<=v.last;d++){
    const working=r=>r.days[d]&&r.days[d]!=='LIBRE'&&!r.days[d].startsWith('VACA');
    const present=v.rows.filter(working);
    const counts=new Map();
    const identity=r=>r.name.trim().toUpperCase().replace(/\s+/g,' ');
    for(const group of Object.values(v.groups))for(const r of group.filter(working)){
      const k=identity(r);counts.set(k,(counts.get(k)||0)+1);
    }
    for(const r of present)if(counts.get(identity(r))>1)warn('Posible doble asignación de '+r.name,d);
    for(const t of shifts){
      const assigned=present.filter(r=>{
        const code=r.days[d];
        if(v.area==='pst')return code===t.ds;
        if(/^T[123]$/.test(code))return t.id==code.slice(1);
        return r.turno==t.id;
      });
      if(!assigned.length)warn(t.label+' sin personal',d);
      else if(v.area==='pst'&&!assigned.some(r=>r.role==='JP'))warn(t.label+' sin jefe de pista',d);
    }
  }
  return Array.from(warnings,([label,days])=>label+' · Días '+Array.from(days).join(', '));
}
function reviewShifts(printing){
  const v=scheduleView();if(!v)return false;
  const messages=findConflicts(v);
  if(!messages.length&&printing)return false;
  const body=panel('Revisión · '+AREA_META[v.area].label,printing?'Imprimir de todos modos':'',()=>{
    byId('tools-panel').close();window.print();
  });
  note(body,shiftDay(v,v.first)+' – '+shiftDay(v,v.last));
  if(!messages.length)note(body,'Sin conflictos detectados.');
  for(const message of messages)note(body,message);
  if(v.readonly)note(body,'La revisión de la quincena anterior solo incluye esta área.');
  return true;
}
