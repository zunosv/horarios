'use strict';
const $ = id=>document.getElementById(id);
const dialog = document.querySelector('dialog');
const storageKey = 'noctis.plan.v1';
const week = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const backup = [], forward = [];
let plan, p=period(new Date()), area=0, brush='T1', blocked=false;
try {
  const saved=localStorage.getItem(storageKey);
  plan=saved?parsePlan(saved):createPlan(true);
  $('saved').textContent=saved?'✓ Guardado local':'Vista de ejemplo';
} catch {
  blocked=true;
  plan=createPlan(false);
  $('saved').textContent='No se pudo leer el almacenamiento. Usa un respaldo.';
}
const groups = ()=>plan.periods[p.key] || areas.map(()=>[]);
const rows = ()=>groups()[area];
const labels = ()=>({...plan.shifts,...special,'':'Borrar'});
const tone = k=>['T1','T2','T3','L','V','I',''].includes(k)?'c'+k:'other';
function persist() {
  try {
    if(blocked) throw Error();
    localStorage.setItem(storageKey,JSON.stringify(plan));
    $('saved').textContent='✓ Guardado local';
  } catch {
    $('saved').textContent='Sin guardar · Descarga un respaldo';
  }
  render();
}
function change(fn) {
  backup.push(JSON.stringify(plan));
  if(backup.length>40) backup.shift();
  forward.length=0;
  fn();
  persist();
}
function historyStep(from,to) {
  if(!from.length) return;
  to.push(JSON.stringify(plan));
  plan=JSON.parse(from.pop());
  persist();
}
$('undo').onclick=()=>historyStep(backup,forward);
$('redo').onclick=()=>historyStep(forward,backup);
function go(next,a=area) {
  p=next;
  if(area!==a) brush=defaults[a];
  area=a;
  $('search').value='';
  document.querySelector('.scroll').scrollLeft=0;
  render();
}
$('prev').onclick=()=>go(adjacent(p,-1));
$('next').onclick=()=>go(adjacent(p,1));
$('today').onclick=()=>go(period(new Date()));
$('search').oninput=render;
$('print').onclick=()=>window.print();
function render() {
  const codes=labels();
  if(!Object.hasOwn(codes,brush)) brush=defaults[area];
  const month=p.days[0].toLocaleString('es',{month:'long'});
  $('title').textContent=p.start+' – '+p.end+' de '+month+' '+p.year;
  $('demo').hidden=!plan.demo;
  $('undo').disabled=!backup.length;
  $('redo').disabled=!forward.length;
  $('areas').innerHTML=areas.map((a,i)=>`<button aria-pressed="${i===area}" data-a="${i}">${a} <b>${groups()[i].length}</b></button>`).join('');
  $('team').textContent=areas[area];
  $('palette').innerHTML=Object.entries(codes).map(([k,v])=>
    `<button data-code="${k}" aria-pressed="${brush===k}"><b class="${tone(k)}">${k||'×'}</b> ${v}</button>`).join('')+'<button id="custom">＋ Turno</button>';
  $('custom').onclick=customShift;
  const filter=$('search').value.trim().toLowerCase();
  const data=rows().map((r,i)=>({...r,i})).filter(r=>(r.name+' '+r.role).toLowerCase().includes(filter));
  let missing=0;
  const dates=p.days.map(d=>`<th class="${d.getDay()%6===0?'weekend':''}">${week[d.getDay()]}<strong>${d.getDate()}</strong></th>`).join('');
  const body=data.map(r=>{
    const cells=r.cells.map((k,j)=>{
      if(!k) missing++;
      const desc=esc(r.name)+' · '+p.days[j].getDate()+' · '+(k?k+' '+codes[k]:'Pendiente');
      return `<td><button data-row="${r.i}" data-day="${j}" class="${tone(k)}" title="${desc}" aria-label="${desc}">${k||'·'}</button></td>`;
    }).join('');
    return `<tr><th><button data-person="${r.i}">${esc(r.name)}<small>${esc(r.role)} · ${r.base}</small></button></th>${cells}</tr>`;
  }).join('');
  const counts=p.days.map((_,j)=>data.filter(r=>Object.hasOwn(plan.shifts,r.cells[j])).length);
  $('grid').innerHTML=`<thead><tr><th>Personal</th>${dates}</tr></thead><tbody>${body}</tbody>`+
    (data.length?`<tfoot><tr><th>En turno</th>${counts.map(n=>'<td class="'+(n?'':'warn')+'">'+n+'</td>').join('')}</tr></tfoot>`:'');
  $('summary').textContent=data.length?
    (filter?'Resultados filtrados · ':'')+data.length+' personas · '+missing+' casillas pendientes · '+counts.filter(n=>!n).length+' días sin cobertura':
    filter?'Sin coincidencias.':'Agrega una persona o genera el horario a partir de otra quincena.';
}
$('areas').onclick=e=>{
  const b=e.target.closest('[data-a]');
  if(b) go(p,+b.dataset.a);
};
$('palette').onclick=e=>{
  const b=e.target.closest('[data-code]');
  if(b) { brush=b.dataset.code; render(); }
};
$('grid').onclick=e=>{
  const b=e.target.closest('button');
  if(!b) return;
  const {person,row,day}=b.dataset;
  if(person!==undefined) return edit(+person);
  if(rows()[row].cells[day]!==brush) {
    change(()=>rows()[row].cells[day]=brush);
    $('grid').querySelector('[data-row="'+row+'"][data-day="'+day+'"]').focus({preventScroll:true});
  }
};
function modal(title,html,action,label='Guardar') {
  $('heading').textContent=title;
  $('fields').innerHTML=html;
  $('submit').hidden=!action;
  $('submit').textContent=label;
  $('form').onsubmit=e=>{
    e.preventDefault();
    if(action && action(new FormData(e.target))!==false) dialog.close();
  };
  dialog.showModal();
}
$('close').onclick=()=>dialog.close();
const options=(items,selected)=>Object.entries(items).map(([k,v])=>
  `<option value="${esc(k)}" ${k==selected?'selected':''}>${esc(v)}</option>`).join('');
function setRows(a,list) {
  plan.periods[p.key]??=groups();
  plan.periods[p.key][a]=list;
}
function edit(i) {
  const old=rows()[i];
  const r=old||{name:'',role:'AUX',base:defaults[area],off:0};
  modal(old?'Editar persona':'Agregar a '+areas[area],`
    <label>Nombre<input name="name" required maxlength="70" value="${esc(r.name)}"></label>
    <label>Cargo<input name="role" required maxlength="30" value="${esc(r.role)}"></label>
    <label>Turno base<select name="base">${options(Object.fromEntries(Object.entries(plan.shifts).map(([k,v])=>[k,k+' · '+v])),r.base)}</select></label>
    <label>Descanso semanal<select name="off">${options({...week,'-1':'Sin día fijo'},r.off)}</select></label>
    ${old?'<label><input type="checkbox" name="fill"> Rehacer toda la fila con el turno y descanso elegidos</label><button type="button" id="remove">Quitar de esta quincena</button>':''}`,f=>{
    const person={name:f.get('name').trim(),role:f.get('role').trim(),base:f.get('base'),off:+f.get('off')};
    if(!person.name||!person.role||rows().some((x,j)=>j!==i&&x.name.toLowerCase()===person.name.toLowerCase())) {
      alert('Revisa el nombre y el cargo. Usa un nombre único en esta área.'); return false;
    }
    const entry=old&&!f.has('fill')?{...person,cells:old.cells}:roster(p,area,[person])[0];
    change(()=>old?rows()[i]=entry:setRows(area,[...rows(),entry]));
    $('search').value='';
    render();
  });
  if(old) $('remove').onclick=()=>{
    if(confirm('¿Quitar a '+old.name+' de esta quincena?')) {
      change(()=>rows().splice(i,1)); dialog.close();
    }
  };
}
$('add').onclick=()=>edit();
function customShift() {
  modal('Crear turno',`<label>Código<input required name="code" pattern="[A-Za-z0-9]{1,4}" maxlength="4" placeholder="Ej. T4"></label>
    <label>Entrada<input type="time" required name="start"></label>
    <label>Salida<input type="time" required name="end"></label>`,f=>{
    const k=f.get('code').toUpperCase();
    if(Object.hasOwn(labels(),k)||f.get('start')===f.get('end')) {
      alert('Utiliza un código disponible y dos horas diferentes.');return false;
    }
    brush=k;
    change(()=>plan.shifts[k]=f.get('start')+'–'+f.get('end'));
  });
}
const dateLabel=key=>{
  const [y,m,d]=key.split('-');
  return (d==='1'?'Primera':'Segunda')+' quincena · '+m+'/'+y;
};
function savedPeriods() {
  return Object.keys(plan.periods).sort((a,b)=>{
    const stamp=k=>Date.UTC(...k.split('-').map(Number));
    return stamp(b)-stamp(a);
  });
}
$('jump').onclick=()=>{
  modal('Ir a quincena',`<label>Mes<input required type="month" name="month" min="1900-01" max="9999-12" value="${p.year}-${String(p.month+1).padStart(2,'0')}"></label>
  <label>Quincena<select name="day">${options({1:'Primera',16:'Segunda'},p.start)}</select></label>
  <small>Quincenas guardadas</small>${savedPeriods().map(k=>`<button type="button" data-key="${k}">${dateLabel(k)}</button>`).join('')}`,f=>{
    const [y,m]=f.get('month').split('-').map(Number);
    go(period(new Date(y,m-1,+f.get('day'))));
  },'Abrir');
  $('fields').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    const [y,m,d]=b.dataset.key.split('-').map(Number);
    go(period(new Date(y,m-1,d)));dialog.close();
  });
};
$('generate').onclick=()=>{
  const keys=savedPeriods().filter(k=>plan.periods[k].some(list=>list.length));
  if(!keys.length) return edit();
  const prev=adjacent(p,-1).key;
  modal('Generar horario',`<p>Destino · ${dateLabel(p.key)}</p>
    <label>Usar personal de<select name="source">${options(Object.fromEntries(keys.map(k=>[k,dateLabel(k)])),keys.includes(prev)?prev:p.key)}</select></label>
    <label>Áreas<select name="scope"><option value="one">${areas[area]}</option><option value="all">Todas las áreas con personal en origen</option></select></label>
    <label>Asignación<select name="mode"><option value="base">Turno base y descanso semanal</option><option value="rotate">Rotar T1 → T2 → T3 → T1 en Pista</option><option value="empty">Solo personal, sin asignaciones</option></select></label>
    <p>Reemplaza las filas de destino. Las vacaciones e incapacidades se asignan manualmente.</p>`,f=>{
    const src=plan.periods[f.get('source')];
    const targets=areas.map((_,i)=>i).filter(i=>(i===area||f.get('scope')==='all')&&src[i].length);
    if(!targets.length) {alert('No hay personal en esa área de origen.');return false;}
    if(targets.some(i=>groups()[i].length)&&!confirm('¿Reemplazar el horario existente en '+targets.map(i=>areas[i]).join(', ')+'?')) return false;
    change(()=>targets.forEach(i=>{
      const list=src[i].map(r=>({...r}));
      if(f.get('mode')==='rotate'&&i===0) for(const r of list) {
        r.base=({T1:'T2',T2:'T3',T3:'T1'})[r.base]||r.base;
      }
      const generated=roster(p,i,list);
      if(f.get('mode')==='empty') generated.forEach(r=>r.cells.fill(''));
      setRows(i,generated);
    }));
    go(p,targets.includes(area)?area:targets[0]);
  },'Generar');
};
$('reset').onclick=()=>{
  if(confirm('¿Borrar todo el plan de ejemplo, incluidos tus cambios? Puedes descargar un respaldo antes desde Archivos.')) {
    change(()=>plan=createPlan(false)); go(period(new Date()),0);
  }
};
function download(name,content,type) {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type}));
  a.download=name;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function exportCSV() {
  const table=[['Área','Nombre','Cargo',...p.days.map(d=>d.toLocaleDateString('es'))]];
  groups().forEach((list,i)=>list.forEach(r=>table.push([areas[i],r.name,r.role,...r.cells.map(k=>plan.shifts[k]?k+' '+plan.shifts[k]:special[k]||'')])));
  const quote=s=>'"'+(/^[\s]*[=+@-]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
  download('Horario-'+p.key+'.csv','\uFEFF'+table.map(row=>row.map(quote).join(';')).join('\r\n'),'text/csv');
}
function importTeam(html) {
  const block=html.match(/employees\.pst\s*=\s*\[([\s\S]*?)\n\s*\];/)?.[1]||'';
  const people=Array.from(block.matchAll(/name:'([^']+)',role:'([^']+)',turno:[^,]+,bs:'([^']+)'/g),
    ([,name,role,code])=>({name,role,base:Object.hasOwn(initial,code)?code:'D',off:-1}));
  if(!people.length) throw Error();
  if(!confirm('¿Importar '+people.length+' personas a Pista en '+dateLabel(p.key)+'? '+(plan.demo?'Se eliminará el plan de ejemplo completo y sus cambios.':'Se reemplazará esa lista.')+' Las casillas quedarán vacías para programar descansos y turnos.')) return;
  const list=roster(p,0,people);
  list.forEach(r=>r.cells.fill(''));
  change(()=>{
    if(plan.demo) plan=createPlan(false);
    setRows(0,list);
  });
  go(p,0);
}
$('files').onclick=()=>{
  modal('Archivos',`<button type="button" id="csv">Exportar quincena · CSV</button>
  <button type="button" id="save">Descargar respaldo completo</button>
  <label>Restaurar respaldo<input id="load" type="file" accept=".json"></label>
  <label>Importar personal de Pista desde el HTML original<input id="legacy" type="file" accept=".html"></label>
  <small>Los datos se guardan en este navegador. Usa un respaldo para cambiar de dispositivo.</small>`);
  $('csv').onclick=exportCSV;
  $('save').onclick=()=>download('Noctis-'+p.key+'.json',JSON.stringify(plan),'application/json');
  for(const id of ['load','legacy']) $(id).onchange=async e=>{
    const file=e.target.files[0];
    if(!file) return;
    try {
      const content=await file.text();
      if(id==='legacy') importTeam(content);
      else {
        const restored=parsePlan(content);
        if(!confirm('¿Reemplazar todos los horarios con este respaldo?')) return;
        blocked=false;
        change(()=>plan=restored);
        const key=savedPeriods()[0];
        if(key) {
          const [y,m,d]=key.split('-').map(Number);
          go(period(new Date(y,m-1,d)),0);
        }
      }
      dialog.close();
    } catch { alert('No se pudo importar. Verifica el formato del archivo.'); }
    finally { e.target.value=''; }
  };
};
render();
