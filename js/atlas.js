const atlasIcons={
  pst:'<path d="M3 22V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><line x1="3" y1="22" x2="15" y2="22"/><path d="M15 8h2a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2V9l-2-2"/><rect x="5" y="8" width="6" height="5" rx="1"/>',
  tda:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  caf:'<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
  mtto:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  adm:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  save:'<path d="M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8"/>',
  bolt:'<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>',
  tip:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4"/>',
  warn:'<path d="M12 3 2 21h20zM12 9v5m0 3v.1"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  undo:'<path d="M9 4 3 10l6 6M3 10h11a7 7 0 0 1 7 7v3"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  grip:'<path stroke-width="3" d="M8 5v.1M16 5v.1M8 12v.1M16 12v.1M8 19v.1M16 19v.1"/>',
};
function atlasIcon(key,size=14){
  return `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none">${atlasIcons[key]}</svg>`;
}

// ══════════════════════════════════════════════
// DATA CONFIG
// ══════════════════════════════════════════════
const DAYS_ES=['DOM','LUN','MAR','MIE','JUE','VIE','SAB'];

const TABS={
  pst:{label:'HORARIO DE PISTA',isHora:false,
    turnos:[
      {id:1,label:'TURNO 1',sub:'(5:00am – 1:00pm)',ds:'T1'},
      {id:2,label:'TURNO 2',sub:'(1:00pm – 9:00pm)',ds:'T2'},
      {id:3,label:'TURNO 3',sub:'(9:00pm – 5:00am)',ds:'T3'},
      {id:'especial',label:'ESPECIAL',sub:'',ds:'T1'},
    ],
    roles:['JP','CAJ','AUX'],
    statuses:['T1','T2','T3','LIBRE','VACA.','T2 TIENDA','9-5PM'],
  },
  tda:{label:'HORARIO DE TIENDA',isHora:false,
    turnos:[
      {id:1,label:'TURNO 1',sub:'(5:00am – 1:00pm)',ds:'TDA'},
      {id:2,label:'TURNO 2',sub:'(1:00pm – 9:00pm)',ds:'TDA'},
      {id:'especial',label:'ESPECIAL',sub:'',ds:'TDA'},
    ],
    roles:['CAJ','AUX','NORMAL'],
    statuses:['TDA','T1','T2','LIBRE','VACA.','9-5PM'],
  },
  caf:{label:'HORARIO CAFETERÍA',isHora:false,
    turnos:[
      {id:1,label:'TURNO 1',sub:'(5:00am – 1:00pm)',ds:'CAF'},
      {id:2,label:'TURNO 2',sub:'(1:00pm – 9:00pm)',ds:'CAF'},
    ],
    roles:['CAJ','AUX','NORMAL'],
    statuses:['CAF','T1','T2','LIBRE','VACA.','9-5PM'],
  },
  mtto:{label:'HORARIO MANTENIMIENTO',isHora:true,
    turnos:[{id:1,label:'MANTENIMIENTO',sub:'',ds:'09:00-17:00'}],
    roles:['NORMAL'],
    statuses:['LIBRE','VACA.'],
    presets:['07:00-15:00','08:00-16:00','09:00-17:00','10:00-18:00'],
  },
  adm:{label:'HORARIO ADMINISTRACIÓN',isHora:true,
    turnos:[{id:1,label:'ADMINISTRATIVO',sub:'',ds:'08:00-17:00'}],
    roles:['NORMAL','JP'],
    statuses:['LIBRE','VACA.'],
    presets:['07:00-15:00','08:00-16:00','08:00-17:00','09:00-17:00'],
  },
};

const employees={pst:[],tda:[],caf:[],mtto:[],adm:[]};

// ── FUTURE SCHEDULES STORE ──
// Array of quincena objects:
// { id, label, month, startDay, endDay, createdAt, areas:{pst,tda,caf,mtto,adm} }
let futureSchedules=[];
let futActiveQid=null;   // active quincena id
let futActiveArea='pst'; // active area within that quincena

let empDB=[];
// ══════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════
let currentTab='pst', ctxTarget=null, horaTarget=null;
let startDay=16, endDay=31;

// ══════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════
function getDays(){
  const[yr,mo]=document.getElementById('month-picker').value.split('-').map(Number);
  startDay=parseInt(document.getElementById('d-start').value);
  endDay=parseInt(document.getElementById('d-end').value);
  startDay=Math.max(1,Math.min(startDay||1,new Date(yr,mo,0).getDate()));
  endDay=Math.max(startDay,Math.min(endDay||startDay,new Date(yr,mo,0).getDate()));
  document.getElementById('d-start').value=startDay;
  document.getElementById('d-end').value=endDay;
  const days=[];
  for(let d=startDay;d<=endDay;d++){
    const dt=new Date(yr,mo-1,d);
    days.push({num:d,dn:DAYS_ES[dt.getDay()],sun:dt.getDay()===0});
  }
  return days;
}
function getMonthLabel(){
  const[yr,mo]=document.getElementById('month-picker').value.split('-').map(Number);
  return new Date(yr,mo-1,1).toLocaleDateString('es-ES',{month:'long',year:'numeric'}).toUpperCase();
}
function sCls(s,isHora){
  if(!s)return'';
  if(s==='LIBRE')return's-libre';
  if(s.startsWith('VACA'))return's-vaca';
  if(s==='T2 TIENDA')return's-t2tienda';
  if(['T1','T2','T3'].includes(s))return's-'+s.toLowerCase();
  if(s==='TDA'||s==='CAF')return's-tda';
  if(s==='MTTO')return's-mtto';
  if(s==='ADM')return's-adm';
  if(isHora&&s.includes('-'))return's-hora';
  return's-custom';
}
function rCls(r){return{JP:'role-jp',AUX:'role-aux',CAJ:'role-caj'}[r]||'role-n';}
function fmtHora(s){
  if(!s||!s.includes('-'))return s;
  const[f,t]=s.split('-');return fmtT(f)+'–'+fmtT(t);
}
function fmtT(t){
  const[h,m]=t.split(':').map(Number);
  const ap=h<12?'AM':'PM';const hh=h===0?12:h>12?h-12:h;
  return m===0?hh+ap:hh+':'+String(m).padStart(2,'0')+ap;
}
// ══════════════════════════════════════════════
// TAB SWITCH
// ══════════════════════════════════════════════
function updateTopbar(){
  const colors={pst:'#C8102E',tda:'#c8860a',caf:'#E65100',mtto:'#2E7D32',adm:'#6A1B9A',gen:'#0d47a1',trn:'#00695C',fut:'#0d47a1'};
  const labels={ctrl:'Horas extras',pst:'Pista',tda:'Tienda',caf:'Cafetería',mtto:'MTTO',adm:'Admin',gen:'Generar Horario Siguiente',trn:'Gestión de Turnos',fut:'Horarios Futuros'};
  document.getElementById('tb-lbl').textContent=labels[currentTab]||currentTab;
  document.getElementById('tb-lbl').style.color=colors[currentTab]||'#333';
  const ht=document.getElementById('hora-toolbar');
  ht.style.display=(TABS[currentTab]&&TABS[currentTab].isHora)?'flex':'none';
}
function switchTab(tab,btn){
  currentTab=tab;
  document.querySelectorAll('.sb-item').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  // show/hide topbar controls
  const mainTabs=['pst','tda','caf','mtto','adm'];
  const isMainTab=mainTabs.includes(tab);
  const isFut=tab==='fut';
  const isGen=tab==='gen';
  document.getElementById('tb-main-controls').style.display=isMainTab?'flex':'none';
  document.getElementById('tb-sep1').style.display=isMainTab?'block':'none';
  document.getElementById('main-toolbar').style.display=isMainTab?'flex':'none';
  // Future tab chrome
  document.getElementById('fut-layer-tabs').style.display=isFut||isGen?'flex':'none';
  document.getElementById('fut-area-tabs').style.display='none';
  document.getElementById('fut-q-bar').style.display='none';
  if(tab==='gen')renderGen();
  else if(tab==='ctrl'){updateTopbar();document.getElementById('content').replaceChildren();}
  else if(tab==='trn')renderTurnos();
  else if(tab==='fut')renderFut();
  else rerender();
  updateFutureBadge();
}
function toggleSB(){document.getElementById('sidebar').classList.toggle('collapsed');}

// ══════════════════════════════════════════════
// RENDER SCHEDULE (pst/tda/caf/mtto/adm)
// ══════════════════════════════════════════════
// Previous quincena storage per area: {pst:{month,startDay,endDay,employees[]}, ...}
const prevSchedules={pst:null,tda:null,caf:null,mtto:null,adm:null};
// Which sub-tab is active per area: 'current' | 'prev'
const areaSubTab={pst:'current',tda:'current',caf:'current',mtto:'current',adm:'current'};

function saveCurrentAsPrev(areaKey){
  const[yr,mo]=document.getElementById('month-picker').value.split('-').map(Number);
  prevSchedules[areaKey]={
    month:document.getElementById('month-picker').value,
    startDay, endDay,
    employees: employees[areaKey].map(e=>({...e,days:{...e.days}}))
  };
  alert(`Quincena actual de ${AREA_META[areaKey].label} guardada como "15na anterior".`);
  rerender();
}

function renderAreaSubTabs(areaKey){
  const hasPrev=prevSchedules[areaKey]&&prevSchedules[areaKey].employees.length>0;
  const active=areaSubTab[areaKey]||'current';
  const color=AREA_META[areaKey]?.color||'#333';
  return`
  <div style="display:flex;align-items:center;gap:0;background:#f8f9fc;border-bottom:1px solid #dde;margin-bottom:0;flex-shrink:0">
    <button onclick="areaSubTab['${areaKey}']='current';rerender()"
      style="padding:6px 16px;font-size:11px;font-weight:700;border:none;background:transparent;cursor:pointer;
             color:${active==='current'?color:'#888'};border-bottom:2px solid ${active==='current'?color:'transparent'}">
      ${atlasIcon('calendar',14)} Quincena Actual
    </button>
    ${hasPrev?`<button onclick="areaSubTab['${areaKey}']='prev';rerender()"
      style="padding:6px 16px;font-size:11px;font-weight:700;border:none;background:transparent;cursor:pointer;
             color:${active==='prev'?color:'#888'};border-bottom:2px solid ${active==='prev'?color:'transparent'}">
      ${atlasIcon('clock',14)} 15na Anterior <span style="font-size:9px;background:${color}22;color:${color};padding:1px 6px;border-radius:8px;margin-left:3px">${prevSchedules[areaKey].month} · ${prevSchedules[areaKey].startDay}–${prevSchedules[areaKey].endDay}</span>
    </button>`:''}
    <div style="flex:1"></div>
    <button class="btn btn-outline btn-sm" style="margin:4px 10px;font-size:10px" onclick="saveCurrentAsPrev('${areaKey}')" title="Guardar quincena actual como 15na anterior">
      ${atlasIcon('save',13)} Guardar como 15na ant.
    </button>
  </div>`;
}

// Sort turno employees: JP always first, rest keep original order
function sortTurno(emps){
  const jp=emps.filter(e=>e.role==='JP');
  const rest=emps.filter(e=>e.role!=='JP');
  return [...jp,...rest];
}

// Inline remove button next to role badge
function roleCellHTML(emp,ei,qid,area,isFut){
  const badge=`<span class="${rCls(emp.role)}">${emp.role}</span>`;
  const xBtn=isFut
    ?`<button class="del-role-btn" onclick="futRemoveEmp('${qid}','${area}',${ei})" title="Quitar" aria-label="Quitar">${atlasIcon('close',11)}</button>`
    :`<button class="del-role-btn" onclick="deleteEmp(${ei})" title="Quitar" aria-label="Quitar">${atlasIcon('close',11)}</button>`;
  return`<td class="rc" style="white-space:nowrap;padding:2px 5px">${badge}${xBtn}</td>`;
}

function futRemoveEmp(qid,area,ei){
  const q=futureSchedules.find(q=>q.id===qid);if(!q)return;
  if(confirm(`¿Quitar a ${q.areas[area][ei]?.name}?`)){q.areas[area].splice(ei,1);renderFut();}
}

function rerender(){
  updateTopbar();
  const tab=TABS[currentTab];
  if(!tab)return;

  const isMainArea=['pst','tda','caf','mtto','adm'].includes(currentTab);
  const subTabsHTML=isMainArea?renderAreaSubTabs(currentTab):'';
  const isSubPrev=isMainArea&&areaSubTab[currentTab]==='prev'&&prevSchedules[currentTab];
  const emps=isSubPrev?prevSchedules[currentTab].employees:employees[currentTab];
  const days=isSubPrev?getPrevDays(currentTab):getDays();
  const isHora=tab.isHora;
  const monthLbl=isSubPrev?getPrevMonthLabel(currentTab):getMonthLabel();
  const rangeLabel=isSubPrev?`Días ${prevSchedules[currentTab].startDay} al ${prevSchedules[currentTab].endDay}`:`Días ${startDay} al ${endDay}`;

  let h=`${subTabsHTML}
  <div style="padding:13px 0 0">
  <div class="sched-title">${tab.label} — ${document.getElementById('station').value}</div>
  <div class="sched-sub">${monthLbl} · ${rangeLabel}</div>
  <div style="overflow-x:auto"><table class="sched"><thead>
  <tr class="h-main">
    <th colspan="2" style="text-align:left;padding-left:8px">NOMBRES</th>
    <th class="xc"></th>
    ${days.map(d=>`<th class="${d.sun?'is-sun':''}">${d.dn}</th>`).join('')}
  </tr>
  <tr class="h-date"><th colspan="2"></th><th class="xc"></th>
    ${days.map(d=>`<th class="${d.sun?'is-sun':''}">${d.num}</th>`).join('')}
  </tr></thead><tbody>`;

  tab.turnos.forEach(turno=>{
    const te=sortTurno(emps.filter(e=>e.turno==turno.id));
    h+=`<tr class="th-r"><td colspan="${3+days.length}">${turno.label}${turno.sub?` <span style="font-weight:400;font-style:italic;font-size:10px">${turno.sub}</span>`:''}</td></tr>`;
    te.forEach(emp=>{
      const ei=emps.indexOf(emp);
      h+=`<tr><td class="nc" style="${emp.role==='JP'?'color:#C8102E':''}">${emp.name}</td>
        ${isSubPrev
          ?`<td class="rc"><span class="${rCls(emp.role)}">${emp.role}</span></td>`
          :roleCellHTML(emp,ei,null,null,false)}
        <td style="padding:0;border:none;width:0"></td>`;
      days.forEach(d=>{
        const s=emp.days[d.num]||'';
        if(isHora&&s!=='LIBRE'&&!s.startsWith('VACA')){
          if(isSubPrev) h+=`<td class="dc hm ${d.sun?'is-sun':''} s-hora">${s?fmtHora(s):'—'}</td>`;
          else h+=`<td class="dc hm ${d.sun?'is-sun':''} s-hora" onclick="openHoraPop(event,${ei},${d.num})">${s?fmtHora(s):'—'}</td>`;
        } else {
          if(isSubPrev) h+=`<td class="dc ${sCls(s,isHora)}${d.sun?' is-sun':''}">${s}</td>`;
          else h+=`<td class="dc ${sCls(s,isHora)}${d.sun?' is-sun':''}" onclick="openCtx(event,${ei},${d.num})" oncontextmenu="openCtx(event,${ei},${d.num})">${s}</td>`;
        }
      });
      h+=`</tr>`;
    });
    if(isHora&&!isSubPrev&&te.length){
      h+=`<tr class="apply-row"><td class="apply-label" colspan="2" style="text-align:left;padding:3px 7px;font-size:10px;font-weight:700;color:#3949ab">${atlasIcon('bolt',13)} Aplicar a todos:</td>
        <td style="padding:0;border:none;width:0"></td>
        ${days.map(d=>`<td style="padding:2px 3px;background:#f0f4ff;border:1px solid #c5d3f5"><button class="apply-btn" onclick="applyHoraDay(${d.num},'${turno.id}')">${atlasIcon('check',10)}${d.num}</button></td>`).join('')}</tr>`;
    }
    if(!te.length)h+=`<tr><td colspan="${3+days.length}" style="color:#bbb;text-align:center;padding:6px;font-size:11px;font-style:italic">Sin empleados</td></tr>`;
  });

  h+=`</tbody></table></div>`;
  if(isSubPrev)h+='<button class="btn btn-outline btn-sm" onclick="reviewShifts(false)">Revisar conflictos</button>';
  if(!isSubPrev)h+=`<div style="margin-top:9px"><button class="btn btn-dark btn-sm" onclick="openAddModal()">+ Agregar empleado</button> ${shiftButtons()}</div>`;
  h+=`</div>`;
  document.getElementById('content').innerHTML=h;
  document.getElementById('ctx-tda').style.display=currentTab==='tda'?'block':'none';
  document.getElementById('ctx-caf').style.display=currentTab==='caf'?'block':'none';
}

function getPrevDays(areaKey){
  const p=prevSchedules[areaKey];if(!p)return[];
  const[yr,mo]=p.month.split('-').map(Number);
  const days=[];
  for(let d=p.startDay;d<=p.endDay;d++){
    const dt=new Date(yr,mo-1,d);
    days.push({num:d,dn:DAYS_ES[dt.getDay()],sun:dt.getDay()===0});
  }
  return days;
}
function getPrevMonthLabel(areaKey){
  const p=prevSchedules[areaKey];if(!p)return'';
  const[yr,mo]=p.month.split('-').map(Number);
  return new Date(yr,mo-1,1).toLocaleDateString('es-ES',{month:'long',year:'numeric'}).toUpperCase();
}

// ══════════════════════════════════════════════
// GESTIÓN DE TURNOS
// ══════════════════════════════════════════════
let trnSelectedTab='pst'; // which schedule is being edited

const ALL_SCHEDULE_TABS=[
  {k:'pst',label:'Pista',color:'#C8102E',icon:atlasIcon('pst')},
  {k:'tda',label:'Tienda',color:'#F9A825',icon:atlasIcon('tda')},
  {k:'caf',label:'Cafetería',color:'#E65100',icon:atlasIcon('caf')},
  {k:'mtto',label:'MTTO',color:'#2E7D32',icon:atlasIcon('mtto')},
  {k:'adm',label:'Admin',color:'#6A1B9A',icon:atlasIcon('adm')},
];

const ALL_POSSIBLE_ROLES=['JP','CAJ','AUX','NORMAL'];
const ALL_POSSIBLE_STATUSES=['T1','T2','T3','TDA','CAF','MTTO','ADM','LIBRE','VACA.','9-5PM','T2 TIENDA'];

function renderTurnos(){
  updateTopbar();
  document.getElementById('content').innerHTML=buildTrnHTML();
}

function buildTrnHTML(){
  const tabInfo=ALL_SCHEDULE_TABS.find(t=>t.k===trnSelectedTab)||ALL_SCHEDULE_TABS[0];
  const tab=TABS[trnSelectedTab];

  // Tab selector row
  const tabSel=ALL_SCHEDULE_TABS.map(t=>`
    <button class="trn-tab-btn${trnSelectedTab===t.k?' sel':''}"
      onclick="trnSelectedTab='${t.k}';renderTurnos()"
      style="${trnSelectedTab===t.k?`border-color:${t.color};color:${t.color};background:${t.color}18`:''}">
      <span>${t.icon}</span> ${t.label}
      <span class="trn-preview-badge" style="background:${t.color}22;color:${t.color}">${TABS[t.k].turnos.length} turno${TABS[t.k].turnos.length!==1?'s':''}</span>
    </button>`).join('');

  // Turnos list for selected schedule
  const turnosRows=tab.turnos.map((trn,idx)=>{
    const numColors=['#C8102E','#F9A825','#2E7D32','#6A1B9A','#0277BD','#E65100'];
    const color=numColors[idx%numColors.length];
    const affectedCount=employees[trnSelectedTab].filter(e=>e.turno==trn.id).length;
    return`
    <div class="trn-row" id="trow-${idx}">
      <span class="trn-row-drag" title="Arrastrar para reordenar">${atlasIcon('grip',15)}</span>
      <span class="trn-row-num" style="background:${color}22;color:${color}">${idx+1}</span>

      <div class="trn-field" style="min-width:130px;flex:2">
        <label>Nombre del turno</label>
        <input type="text" value="${trn.label}" onchange="TABS['${trnSelectedTab}'].turnos[${idx}].label=this.value;updateScheduleAfterTrnEdit('${trnSelectedTab}')">
      </div>

      <div class="trn-field" style="min-width:130px;flex:2">
        <label>Descripción / Horario</label>
        <input type="text" value="${trn.sub||''}" placeholder="ej. (5:00am – 1:00pm)" onchange="TABS['${trnSelectedTab}'].turnos[${idx}].sub=this.value">
      </div>

      ${tab.isHora?`
      <div class="trn-field" style="min-width:150px;flex:2">
        <label>Horario base (entrada–salida)</label>
        <div style="display:flex;gap:4px;align-items:center">
          <input type="time" value="${(trn.ds||'09:00-17:00').split('-')[0]||'09:00'}" style="flex:1"
            onchange="updateHoraTrnDs('${trnSelectedTab}',${idx},this.value,'from')">
          <span style="color:#999;font-size:11px">–</span>
          <input type="time" value="${(trn.ds||'09:00-17:00').split('-')[1]||'17:00'}" style="flex:1"
            onchange="updateHoraTrnDs('${trnSelectedTab}',${idx},this.value,'to')">
        </div>
      </div>`:`
      <div class="trn-field" style="min-width:100px">
        <label>ID / Código</label>
        <input type="text" value="${trn.id}" style="font-family:monospace;font-weight:700"
          onchange="renameTurnoId('${trnSelectedTab}',${idx},this.value)">
      </div>
      <div class="trn-field" style="min-width:100px">
        <label>Estado base</label>
        <select onchange="TABS['${trnSelectedTab}'].turnos[${idx}].ds=this.value">
          ${ALL_POSSIBLE_STATUSES.map(s=>`<option value="${s}" ${trn.ds===s?'selected':''}>${s}</option>`).join('')}
        </select>
      </div>`}

      <div style="display:flex;flex-direction:column;align-items:center;gap:2px;flex-shrink:0">
        <span style="font-size:9px;color:#aaa">Emp.</span>
        <span style="font-size:13px;font-weight:800;color:${affectedCount>0?color:'#ccc'}">${affectedCount}</span>
      </div>

      <button class="trn-del-btn" aria-label="Eliminar turno" onclick="deleteTurno('${trnSelectedTab}',${idx})"
        title="${affectedCount>0?`¡Tiene ${affectedCount} empleado(s)!`:'Eliminar turno'}">
        ${atlasIcon(affectedCount>0?'warn':'close',16)}
      </button>
    </div>`;
  }).join('');

  // Roles editor
  const rolesHTML=`
    <div class="trn-roles-editor">
      <h4>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
        Roles disponibles en este horario
      </h4>
      <div class="trn-role-tags" id="trn-roles-tags">
        ${tab.roles.map(r=>`
          <span class="trn-role-tag">
            <span class="${rCls(r)}">${r}</span>
            <button onclick="removeRole('${trnSelectedTab}','${r}')" title="Quitar rol">${atlasIcon('close',11)}</button>
          </span>`).join('')}
      </div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <select id="trn-add-role-sel" style="padding:4px 8px;border:1.5px solid #ccc;border-radius:5px;font-size:12px">
          ${ALL_POSSIBLE_ROLES.filter(r=>!tab.roles.includes(r)).map(r=>`<option value="${r}">${r}</option>`).join('')||'<option disabled>Todos los roles ya están agregados</option>'}
        </select>
        <button class="btn btn-sm" style="background:#2E7D32;color:#fff" onclick="addRole('${trnSelectedTab}')">+ Agregar rol</button>
      </div>
    </div>`;

  // Statuses editor
  const statusesHTML=`
    <div class="trn-statuses-editor">
      <h4>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="15" x2="12" y2="15"/></svg>
        Estados disponibles en el menú de celda
      </h4>
      <div class="trn-status-tags" id="trn-status-tags">
        ${tab.statuses.map(s=>`
          <span class="trn-status-tag">
            <span class="${sCls(s,false)||'s-custom'}" style="font-size:9px;padding:1px 5px;border-radius:2px;display:inline-block">${s}</span>
            <button onclick="removeStatus('${trnSelectedTab}','${s}')" title="Quitar">${atlasIcon('close',11)}</button>
          </span>`).join('')}
      </div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <select id="trn-add-status-sel" style="padding:4px 8px;border:1.5px solid #ccc;border-radius:5px;font-size:12px">
          ${ALL_POSSIBLE_STATUSES.filter(s=>!tab.statuses.includes(s)).map(s=>`<option value="${s}">${s}</option>`).join('')||'<option disabled>Todos los estados ya están</option>'}
        </select>
        <button class="btn btn-sm" style="background:#1565C0;color:#fff" onclick="addStatus('${trnSelectedTab}')">+ Agregar estado</button>
      </div>
    </div>`;

  // isHora toggle
  const horaToggle=`
    <div class="trn-isHora-toggle">
      <input type="checkbox" id="trn-isHora" ${tab.isHora?'checked':''} onchange="TABS['${trnSelectedTab}'].isHora=this.checked;renderTurnos()">
      <label for="trn-isHora" style="cursor:pointer">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        Modo horario por hora (entrada/salida) — activo para MTTO y Admin
      </label>
    </div>`;

  return`
  <div class="trn-panel">
    <h3>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00695C" stroke-width="2.2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="8" x2="12" y2="13"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><line x1="12" y1="13" x2="5" y2="16"/><line x1="12" y1="13" x2="19" y2="16"/></svg>
      Gestión de Turnos
    </h3>
    <p style="font-size:11px;color:#777;margin-bottom:12px">Configura los turnos de cada horario. Los cambios se reflejan inmediatamente en el horario.</p>

    <!-- Schedule selector -->
    <div class="trn-tab-sel">${tabSel}</div>

    <!-- Turnos block for selected schedule -->
    <div class="trn-horario-block">
      <div class="trn-block-hdr">
        <span class="trn-block-hdr-title"><span style="color:${tabInfo.color}">${tabInfo.icon}</span> ${tabInfo.label}</span>
        <span class="trn-block-hdr-badge" style="background:${tabInfo.color}22;color:${tabInfo.color}">
          ${tab.turnos.length} turno${tab.turnos.length!==1?'s':''}
        </span>
        <span style="font-size:10px;color:#aaa;margin-left:4px">·</span>
        <span style="font-size:10px;color:#aaa">${employees[trnSelectedTab].length} empleado${employees[trnSelectedTab].length!==1?'s':''}</span>
      </div>

      <div class="trn-turnos-list">
        ${turnosRows||'<div style="padding:14px;color:#bbb;text-align:center;font-size:12px">Sin turnos configurados</div>'}
      </div>

      <div class="trn-add-row">
        <button class="btn btn-sm" style="background:${tabInfo.color};color:#fff" onclick="addTurno('${trnSelectedTab}')">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Agregar turno a ${tabInfo.label}
        </button>
        <span style="font-size:10px;color:#aaa;margin-left:10px">Los empleados sin turno asignado quedarán en el primer turno.</span>
      </div>
    </div>

    ${horaToggle}
    ${rolesHTML}
    ${statusesHTML}

    <div style="margin-top:14px;padding:10px 13px;background:#f0faf8;border:1.5px solid #b2dfdb;border-radius:8px;font-size:11px;color:#00695C;line-height:1.7">
      <strong>${atlasIcon('tip',14)} Tip:</strong> Para pasar de 2 a 3 turnos en Tienda, clic en <em>Tienda</em> arriba → <em>Agregar turno</em> → define nombre y horario → los empleados existentes quedan en sus turnos y podés reasignarlos desde el horario.
    </div>
  </div>`;
}

// ── Turno CRUD ──
function addTurno(tabKey){
  const tab=TABS[tabKey];
  const n=tab.turnos.length+1;
  const newId=tab.isHora?n:n; // numeric id
  // Generate a default based on isHora
  const ds=tab.isHora?'09:00-17:00':(tab.turnos[0]?.ds||'T'+n);
  tab.turnos.push({id:newId,label:'TURNO '+n,sub:'',ds});
  renderTurnos();
}

function deleteTurno(tabKey,idx){
  const tab=TABS[tabKey];
  const trn=tab.turnos[idx];
  const affected=employees[tabKey].filter(e=>e.turno==trn.id).length;
  const msg=affected>0
    ?`Este turno tiene ${affected} empleado(s). ¿Eliminar el turno? Los empleados quedarán sin turno asignado (se moverán al turno 1).`
    :'¿Eliminar este turno?';
  if(!confirm(msg))return;
  // Move affected employees to first remaining turno
  if(affected>0){
    const remaining=tab.turnos.filter((_,i)=>i!==idx);
    const fallback=remaining[0]?.id||1;
    employees[tabKey].forEach(e=>{if(e.turno==trn.id)e.turno=fallback;});
  }
  tab.turnos.splice(idx,1);
  renderTurnos();
}

function renameTurnoId(tabKey,idx,newId){
  const tab=TABS[tabKey];
  const oldId=tab.turnos[idx].id;
  // Update employee references
  employees[tabKey].forEach(e=>{if(e.turno==oldId)e.turno=isNaN(newId)?newId:parseInt(newId);});
  tab.turnos[idx].id=isNaN(newId)?newId:parseInt(newId);
}

function updateHoraTrnDs(tabKey,idx,val,part){
  const tab=TABS[tabKey];
  const cur=tab.turnos[idx].ds||'09:00-17:00';
  const[f,t]=cur.split('-');
  tab.turnos[idx].ds=part==='from'?val+'-'+t:f+'-'+val;
}

function updateScheduleAfterTrnEdit(tabKey){
  // Nothing extra needed — label changes are live via direct TABS mutation
}

// ── Roles ──
function addRole(tabKey){
  const sel=document.getElementById('trn-add-role-sel');
  if(!sel||!sel.value||sel.disabled)return;
  const role=sel.value;
  if(!TABS[tabKey].roles.includes(role))TABS[tabKey].roles.push(role);
  renderTurnos();
}
function removeRole(tabKey,role){
  const affected=employees[tabKey].filter(e=>e.role===role).length;
  if(affected>0&&!confirm(`Hay ${affected} empleado(s) con rol ${role}. ¿Quitar el rol del menú de opciones?`))return;
  TABS[tabKey].roles=TABS[tabKey].roles.filter(r=>r!==role);
  renderTurnos();
}

// ── Statuses ──
function addStatus(tabKey){
  const sel=document.getElementById('trn-add-status-sel');
  if(!sel||!sel.value||sel.disabled)return;
  const s=sel.value;
  if(!TABS[tabKey].statuses.includes(s))TABS[tabKey].statuses.push(s);
  renderTurnos();
}
function removeStatus(tabKey,s){
  TABS[tabKey].statuses=TABS[tabKey].statuses.filter(x=>x!==s);
  renderTurnos();
}

// ══════════════════════════════════════════════
// GENERAR SIGUIENTE HORARIO → saves to futureSchedules
// ══════════════════════════════════════════════

// genList: {area→[{...emp, include:bool}]}
let genList={};

function renderGen(){
  updateTopbar();
  renderFutLayerTabs();

  const curMonth=document.getElementById('month-picker').value||'2026-07';
  const curStart=parseInt(document.getElementById('d-start').value||16);
  let sugMonth=curMonth,sugStart=1,sugEnd=15;
  if(curStart<16){const [y,m]=curMonth.split('-').map(Number);sugStart=16;sugEnd=new Date(y,m,0).getDate();}
  else{const[y,m]=curMonth.split('-').map(Number);const nm=m===12?1:m+1;const ny=m===12?y+1:y;sugMonth=`${ny}-${String(nm).padStart(2,'0')}`;sugStart=1;sugEnd=15;}

  // Default suggested label
  const[sy,sm]=sugMonth.split('-').map(Number);
  const mNames=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
  const sugLabel=`Q${sugStart===1?1:2} ${mNames[sm-1]} ${sy}`;

  // Build initial genList from current employees
  genList={};
  Object.keys(AREA_META).forEach(k=>{
    genList[k]=(employees[k]||[]).map(e=>({...e,include:!empDB.some(x=>x.name===e.name&&!x.active)}));
  });

  document.getElementById('content').innerHTML=buildGenHTML(sugMonth,sugStart,sugEnd,sugLabel);
}

function buildGenHTML(sugMonth,sugStart,sugEnd,sugLabel){
  const areaKeys=Object.keys(AREA_META);
  const hasAny=areaKeys.some(k=>employees[k]?.length>0);

  const areaSections=areaKeys.map(k=>{
    const m=AREA_META[k];
    const list=genList[k]||[];
    const incl=list.filter(e=>e.include);
    const rows=list.map((e,i)=>`
      <div class="gen-emp-row" id="genrow-${k}-${i}">
        <span class="${rCls(e.role)}" style="flex-shrink:0">${e.role}</span>
        <span style="flex:1;font-size:11px;font-weight:600;color:${e.include?'#222':'#bbb'};text-decoration:${e.include?'none':'line-through'}">${e.name}</span>
        <span style="font-size:10px;color:#aaa;margin-right:4px">${e.bs||'—'}</span>
        ${e.include
          ?`<button class="gen-emp-x" onclick="genToggleEmp('${k}',${i},false)" title="Quitar del horario futuro" aria-label="Quitar">${atlasIcon('close',11)}</button>`
          :`<button class="gen-emp-add" onclick="genToggleEmp('${k}',${i},true)" title="Volver a incluir" aria-label="Volver a incluir">${atlasIcon('undo',13)}</button>`}
      </div>`).join('')||`<div style="padding:8px 12px;font-size:11px;color:#bbb;font-style:italic">Sin empleados</div>`;

    return`
    <div class="gen-area-block">
      <div class="gen-area-hdr">
        <span style="color:${m.color};font-weight:800;font-size:12px">${m.icon} ${m.label}</span>
        <span class="gen-count-badge" style="background:${m.color}22;color:${m.color}">${incl.length} de ${list.length}</span>
        <div style="margin-left:auto;display:flex;gap:5px;align-items:center">
          <input class="gen-srch" type="text" placeholder="Buscar en DB…" oninput="genSearchDB('${k}',this.value)"
            style="padding:3px 7px;border:1.5px solid #dde;border-radius:4px;font-size:11px;width:130px">
          <div class="gen-srch-results" id="gsr-${k}"></div>
        </div>
      </div>
      <div class="gen-emp-list" id="geml-${k}">${rows}</div>
    </div>`;
  }).join('');

  return`
  <div class="gen-panel">
    <h3>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" stroke-width="2.2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/></svg>
      Nueva Quincena — Horarios Futuros
    </h3>
    <div class="info-box">Copia profunda de los empleados — el horario actual <strong>no se modifica</strong>. Podés quitar o agregar empleados antes de generar.</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">
      <div class="mf" style="flex:1;min-width:140px"><label>Etiqueta</label>
        <input type="text" id="gen-label" value="${sugLabel}" style="width:100%;padding:6px 9px;border:1.5px solid #ccc;border-radius:6px;font-size:13px">
      </div>
      <div class="mf" style="flex:1;min-width:120px"><label>Mes</label>
        <input type="month" id="gen-month" value="${sugMonth}" style="width:100%;padding:6px 9px;border:1.5px solid #ccc;border-radius:6px;font-size:13px">
      </div>
      <div class="mf" style="min-width:70px"><label>Desde</label>
        <input type="number" id="gen-start" value="${sugStart}" min="1" max="31" style="width:100%;padding:6px 9px;border:1.5px solid #ccc;border-radius:6px;font-size:13px">
      </div>
      <div class="mf" style="min-width:70px"><label>Hasta</label>
        <input type="number" id="gen-end" value="${sugEnd}" min="1" max="31" style="width:100%;padding:7px 9px;border:1.5px solid #ccc;border-radius:6px;font-size:13px">
      </div>
    </div>

    <p style="font-size:11px;font-weight:700;color:#555;margin-bottom:8px">Empleados por área — clic ${atlasIcon('close',11)} para quitar, buscá en DB para agregar:</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px;margin-bottom:14px">
      ${areaSections}
    </div>

    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <button class="btn btn-blue" onclick="doGenerate()">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="1 4 1 10 7 10"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10"/></svg>
        Generar quincena futura
      </button>
      <span style="font-size:11px;color:#888">El horario actual no cambia.</span>
    </div>
  </div>`;
}

function genToggleEmp(area,idx,include){
  if(genList[area]&&genList[area][idx]!==undefined){
    genList[area][idx].include=include;
    // Re-render just the list rows
    const list=genList[area];
    const el=document.getElementById('geml-'+area);
    if(!el)return;
    el.innerHTML=list.map((e,i)=>`
      <div class="gen-emp-row">
        <span class="${rCls(e.role)}" style="flex-shrink:0">${e.role}</span>
        <span style="flex:1;font-size:11px;font-weight:600;color:${e.include?'#222':'#bbb'};text-decoration:${e.include?'none':'line-through'}">${e.name}</span>
        <span style="font-size:10px;color:#aaa;margin-right:4px">${e.bs||'—'}</span>
        ${e.include
          ?`<button class="gen-emp-x" onclick="genToggleEmp('${area}',${i},false)" aria-label="Quitar">${atlasIcon('close',11)}</button>`
          :`<button class="gen-emp-add" onclick="genToggleEmp('${area}',${i},true)" aria-label="Volver a incluir">${atlasIcon('undo',13)}</button>`}
      </div>`).join('')||`<div style="padding:8px 12px;font-size:11px;color:#bbb;font-style:italic">Sin empleados</div>`;
    // Update badge
    const incl=list.filter(e=>e.include).length;
    const hdr=el.previousElementSibling;
    if(hdr){const b=hdr.querySelector('.gen-count-badge');if(b)b.textContent=`${incl} de ${list.length}`;}
  }
}

function genSearchDB(area,q){
  const res=document.getElementById('gsr-'+area);
  if(!res)return;
  if(!q||q.length<2){res.innerHTML='';return;}
  const up=q.toUpperCase();
  const hits=empDB.filter(e=>e.active).filter(e=>e.name.includes(up)).slice(0,5);
  if(!hits.length){res.innerHTML='';return;}
  res.innerHTML=`<div class="gen-srch-drop">${hits.map(e=>`
    <div class="gen-srch-item" onclick="genAddFromDB('${area}','${e.name.replace(/'/g,"\\'")}','${e.role}',this.closest('.gen-area-block').querySelector('input'))">
      <span class="${rCls(e.role)}" style="font-size:9px;padding:1px 4px;border-radius:2px">${e.role}</span>
      <span style="font-size:11px;font-weight:600">${e.name}</span>
    </div>`).join('')}</div>`;
}

function genAddFromDB(area,name,role,inputEl){
  if(!genList[area])genList[area]=[];
  if(genList[area].find(e=>e.name===name)){alert('Ya está en la lista');return;}
  // Find turno default from current employees or default to first turno
  const existing=employees[area]?.find(e=>e.name===name);
  const turno=existing?.turno||TABS[area]?.turnos[0]?.id||1;
  const bs=existing?.bs||TABS[area]?.turnos.find(t=>t.id==turno)?.ds||'';
  genList[area].push({name,role,turno,bs,include:true});
  if(inputEl)inputEl.value='';
  const sr=inputEl?.parentElement?.querySelector('.gen-srch-results');
  if(sr)sr.innerHTML='';
  // Re-render the list
  genToggleEmp(area,genList[area].length-1,true);
}

function doGenerate(){
  const lbl=document.getElementById('gen-label')?.value||'Nueva quincena';
  const nm=document.getElementById('gen-month').value;
  const ns=parseInt(document.getElementById('gen-start').value);
  const ne=parseInt(document.getElementById('gen-end').value);
  if(!nm||isNaN(ns)||isNaN(ne)||ns<1||ns>ne||ne>new Date(...nm.split('-').map(Number),0).getDate()){alert('Verifica los datos de la quincena');return;}

  const areas={pst:[],tda:[],caf:[],mtto:[],adm:[]};
  let count=0;
  Object.keys(genList).forEach(k=>{
    const incl=genList[k].filter(e=>e.include);
    if(!incl.length)return;
    areas[k]=incl.map(emp=>{
      const days={};
      const ds=emp.bs||TABS[k]?.turnos.find(t=>t.id==emp.turno)?.ds||'';
      for(let i=ns;i<=ne;i++)days[i]=ds;
      count++;
      return{...emp,days:{...days}};
    });
  });

  if(!count){alert('No hay empleados incluidos');return;}

  const qid='q_'+Date.now();
  futureSchedules.push({id:qid,label:lbl,month:nm,startDay:ns,endDay:ne,createdAt:new Date().toISOString(),areas});
  futActiveQid=qid;
  futActiveArea=Object.keys(areas).find(k=>areas[k].length>0)||'pst';
  updateFutureBadge();
  switchTab('fut',document.getElementById('nav-fut'));
}
// stub — old preview not needed anymore
function updateGenPreview(){}

// ══════════════════════════════════════════════
// HORARIOS FUTUROS
// ══════════════════════════════════════════════
const AREA_META={
  pst:{label:'Pista',color:'#C8102E',icon:atlasIcon('pst')},
  tda:{label:'Tienda',color:'#F9A825',icon:atlasIcon('tda')},
  caf:{label:'Cafetería',color:'#E65100',icon:atlasIcon('caf')},
  mtto:{label:'MTTO',color:'#2E7D32',icon:atlasIcon('mtto')},
  adm:{label:'Admin',color:'#6A1B9A',icon:atlasIcon('adm')},
};

function renderFutLayerTabs(){
  const el=document.getElementById('fut-tabs-list');
  if(!el)return;
  el.innerHTML=futureSchedules.map(q=>`
    <div class="fut-layer-tab${futActiveQid===q.id?' active':''}" onclick="futSelectQ('${q.id}')">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
      ${q.label}
      <span class="fut-badge">${q.month} · ${q.startDay}–${q.endDay}</span>
      <button class="fut-close" onclick="event.stopPropagation();deleteFutQ('${q.id}')" title="Eliminar quincena">${atlasIcon('close',11)}</button>
    </div>`).join('');
}

function renderFut(){
  updateTopbar();
  document.getElementById('fut-layer-tabs').style.display='flex';
  renderFutLayerTabs();

  if(!futureSchedules.length){
    document.getElementById('fut-area-tabs').style.display='none';
    document.getElementById('fut-q-bar').style.display='none';
    document.getElementById('content').innerHTML=`
      <div class="fut-empty-state">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/></svg>
        <h3>Sin horarios futuros</h3>
        <p>Generá una nueva quincena desde el botón <strong>"Nueva quincena"</strong> arriba, o desde la sección <strong>Generar Hor. Sig.</strong> en el menú.</p>
        <button class="btn btn-blue" onclick="switchTab('gen',document.getElementById('nav-gen-fake'))">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Generar nueva quincena
        </button>
      </div>`;
    return;
  }

  // Ensure valid active quincena
  if(!futActiveQid||!futureSchedules.find(q=>q.id===futActiveQid)){
    futActiveQid=futureSchedules[0].id;
  }
  const q=futureSchedules.find(q=>q.id===futActiveQid);

  // Ensure valid area
  const availAreas=Object.keys(AREA_META).filter(k=>q.areas[k]&&q.areas[k].length>0);
  if(!availAreas.includes(futActiveArea))futActiveArea=availAreas[0]||'pst';

  // Area sub-tabs
  const areaTabsEl=document.getElementById('fut-area-tabs');
  areaTabsEl.style.display='flex';
  areaTabsEl.innerHTML=Object.entries(AREA_META).map(([k,m])=>{
    const cnt=q.areas[k]?.length||0;
    if(!cnt)return'';
    return`<button class="fut-area-tab${futActiveArea===k?' active':''}"
      style="${futActiveArea===k?`color:${m.color};border-bottom-color:${m.color}`:''}"
      onclick="futActiveArea='${k}';renderFut()">
      ${m.icon} ${m.label}
      <span style="font-size:9px;background:${m.color}22;color:${m.color};padding:1px 5px;border-radius:8px;font-weight:700;margin-left:3px">${cnt}</span>
    </button>`;
  }).join('');

  // Q bar
  const qBar=document.getElementById('fut-q-bar');
  qBar.style.display='flex';
  const[yr,mo]=q.month.split('-').map(Number);
  const monthLbl=new Date(yr,mo-1,1).toLocaleDateString('es-ES',{month:'long',year:'numeric'}).toUpperCase();
  qBar.innerHTML=`
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
    <span class="fut-q-label">${q.label}</span>
    <span class="fut-q-meta">${monthLbl} · Días ${q.startDay} al ${q.endDay}</span>
    <span class="fut-q-meta">·</span>
    <span class="fut-q-meta">Creado ${new Date(q.createdAt).toLocaleDateString('es-ES')}</span>
    <div class="fut-q-actions">
      <button class="btn btn-outline btn-sm" onclick="activateAsCurrent('${q.id}')" title="Pasar a horario actual">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="1 4 1 10 7 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
        Activar como actual
      </button>
      <button class="btn btn-outline btn-sm" onclick="deleteFutQ('${q.id}')">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#c00" stroke-width="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
        Eliminar
      </button>
    </div>`;

  // Render the schedule for active area
  renderFutSchedule(q, futActiveArea);
}

function renderFutSchedule(q, areaKey){
  const tab=TABS[areaKey];
  const emps=q.areas[areaKey]||[];
  const[yr,mo]=q.month.split('-').map(Number);
  const isHora=tab.isHora;
  const days=[];
  for(let d=q.startDay;d<=q.endDay;d++){
    const dt=new Date(yr,mo-1,d);
    days.push({num:d,dn:DAYS_ES[dt.getDay()],sun:dt.getDay()===0});
  }
  const aM=AREA_META[areaKey];

  let h=`<div class="sched-title" style="color:${aM.color}">${tab.label} — ${document.getElementById('station').value}</div>
  <div class="sched-sub">${q.label} · Días ${q.startDay} al ${q.endDay}</div>
  <div style="overflow-x:auto"><table class="sched"><thead>
  <tr class="h-main">
    <th colspan="2" style="text-align:left;padding-left:8px">NOMBRES</th>
    <th class="xc"></th>
    ${days.map(d=>`<th class="${d.sun?'is-sun':''}">${d.dn}</th>`).join('')}
  </tr>
  <tr class="h-date"><th colspan="2"></th><th class="xc"></th>
    ${days.map(d=>`<th class="${d.sun?'is-sun':''}">${d.num}</th>`).join('')}
  </tr></thead><tbody>`;

  tab.turnos.forEach(turno=>{
    const te=sortTurno(emps.filter(e=>e.turno==turno.id));
    h+=`<tr class="th-r"><td colspan="${3+days.length}">${turno.label}${turno.sub?` <span style="font-weight:400;font-style:italic;font-size:10px">${turno.sub}</span>`:''}</td></tr>`;
    te.forEach(emp=>{
      const ei=emps.indexOf(emp);
      h+=`<tr><td class="nc" style="${emp.role==='JP'?'color:#C8102E':''}">${emp.name}</td>
        ${roleCellHTML(emp,ei,q.id,areaKey,true)}
        <td style="padding:0;border:none;width:0"></td>`;
      days.forEach(d=>{
        const s=emp.days[d.num]||'';
        if(isHora&&s!=='LIBRE'&&!s.startsWith('VACA')){
          h+=`<td class="dc hm ${d.sun?'is-sun':''} s-hora" onclick="futOpenHoraPop(event,'${q.id}','${areaKey}',${ei},${d.num})">${s?fmtHora(s):'—'}</td>`;
        } else {
          h+=`<td class="dc ${sCls(s,isHora)}${d.sun?' is-sun':''}" onclick="futOpenCtx(event,'${q.id}','${areaKey}',${ei},${d.num})" oncontextmenu="futOpenCtx(event,'${q.id}','${areaKey}',${ei},${d.num})">${s}</td>`;
        }
      });
      h+=`</tr>`;
    });
    if(!te.length)h+=`<tr><td colspan="${3+days.length}" style="color:#bbb;text-align:center;padding:6px;font-size:11px;font-style:italic">Sin empleados en este turno</td></tr>`;
  });

  h+=`</tbody></table></div>
  <div style="margin-top:9px;display:flex;gap:8px;flex-wrap:wrap">
    <button class="btn btn-dark btn-sm" onclick="futAddEmp('${q.id}','${areaKey}')">+ Agregar empleado</button> ${shiftButtons()}
  </div>`;
  document.getElementById('content').innerHTML=h;
}

// Future schedule cell editing — reuse ctx-menu with future target
let futCtxTarget=null;
function futOpenCtx(e,qid,area,ei,day){
  e.preventDefault();e.stopPropagation();
  futCtxTarget={qid,area,ei,day};ctxTarget=null;
  const m=document.getElementById('ctx-menu');m.style.display='block';
  let x=e.clientX,y=e.clientY;
  if(x+185>window.innerWidth)x=window.innerWidth-195;
  if(y+310>window.innerHeight)y=window.innerHeight-320;
  m.style.left=x+'px';m.style.top=y+'px';
  document.getElementById('ctx-tda').style.display=area==='tda'?'block':'none';
  document.getElementById('ctx-caf').style.display=area==='caf'?'block':'none';
}
function futOpenHoraPop(e,qid,area,ei,day){
  const q=futureSchedules.find(q=>q.id===qid);if(!q)return;
  const emp=q.areas[area][ei];
  const cur=emp.days[day]||'';
  let f='09:00',t='17:00';
  if(cur&&cur.includes('-')&&!cur.startsWith('VACA'))[f,t]=cur.split('-');
  document.getElementById('hp-f').value=f;document.getElementById('hp-t').value=t;
  const presets=TABS[area]?.presets||[];
  document.getElementById('hp-presets').innerHTML=presets.map(p=>{
    const[pf,pt]=p.split('-');
    return`<button class="btn btn-outline btn-sm" style="font-size:9px;padding:2px 7px" onclick="setPreset('${pf}','${pt}')">${fmtT(pf)}–${fmtT(pt)}</button>`;
  }).join('');
  horaTarget=null;
  futCtxTarget={qid,area,ei,day,isHora:true};
  const pop=document.getElementById('hora-pop');pop.style.display='block';
  let x=e.clientX+4,y=e.clientY+4;
  if(x+210>window.innerWidth)x=window.innerWidth-220;
  if(y+160>window.innerHeight)y=window.innerHeight-170;
  pop.style.left=x+'px';pop.style.top=y+'px';
}

function futSelectQ(qid){futActiveQid=qid;renderFut();}
function deleteFutQ(qid){
  if(!confirm('¿Eliminar esta quincena futura?'))return;
  futureSchedules=futureSchedules.filter(q=>q.id!==qid);
  if(futActiveQid===qid)futActiveQid=futureSchedules[0]?.id||null;
  updateFutureBadge();renderFut();
}
function activateAsCurrent(qid){
  const q=futureSchedules.find(x=>x.id===qid);if(!q)return;
  if(!confirm(`¿Activar "${q.label}" como horario actual?\n\nEsto reemplazará los empleados actuales de las áreas generadas en esta quincena. Los horarios actuales de áreas no incluidas se mantienen.`))return;
  Object.keys(q.areas).forEach(k=>{if(q.areas[k].length>0)employees[k]=q.areas[k].map(e=>({...e,days:{...e.days}}));});
  document.getElementById('month-picker').value=q.month;
  document.getElementById('d-start').value=q.startDay;
  document.getElementById('d-end').value=q.endDay;
  // Remove from futures
  futureSchedules=futureSchedules.filter(x=>x.id!==qid);
  if(futActiveQid===qid)futActiveQid=futureSchedules[0]?.id||null;
  updateFutureBadge();
  alert(`"${q.label}" activado como horario actual.`);
  switchTab('pst',document.getElementById('nav-pst'));
}
function futAddEmp(qid,area){
  // Temporarily set currentTab context for modal reuse
  const prevTab=currentTab;
  currentTab=area;
  // Store fut context so addEmp knows where to save
  window._futAddTarget={qid,area};
  openAddModal();
  currentTab=prevTab;
}

function updateFutureBadge(){
  const badge=document.getElementById('future-count-badge');
  if(!badge)return;
  const n=futureSchedules.length;
  badge.style.display=n>0?'inline':'none';
  badge.textContent=n;
}

// ══════════════════════════════════════════════
function openCtx(e,ei,day){
  e.preventDefault();e.stopPropagation();
  ctxTarget={ei,day};
  const m=document.getElementById('ctx-menu');
  m.style.display='block';
  let x=e.clientX,y=e.clientY;
  if(x+185>window.innerWidth)x=window.innerWidth-195;
  if(y+310>window.innerHeight)y=window.innerHeight-320;
  m.style.left=x+'px';m.style.top=y+'px';
}
function closeCtx(){document.getElementById('ctx-menu').style.display='none';ctxTarget=null;futCtxTarget=null;}
function setS(...args){return trackShifts(()=>edit_setS(...args))}
function edit_setS(s){
  if(futCtxTarget&&!futCtxTarget.isHora){
    const q=futureSchedules.find(q=>q.id===futCtxTarget.qid);
    if(q)q.areas[futCtxTarget.area][futCtxTarget.ei].days[futCtxTarget.day]=s;
    closeCtx();renderFut();return;
  }
  if(!ctxTarget)return;
  employees[currentTab][ctxTarget.ei].days[ctxTarget.day]=s;closeCtx();rerender();
}
function clearCell(...args){return trackShifts(()=>edit_clearCell(...args))}
function edit_clearCell(){
  if(futCtxTarget&&!futCtxTarget.isHora){
    const q=futureSchedules.find(q=>q.id===futCtxTarget.qid);
    if(q)q.areas[futCtxTarget.area][futCtxTarget.ei].days[futCtxTarget.day]='';
    closeCtx();renderFut();return;
  }
  if(!ctxTarget)return;
  employees[currentTab][ctxTarget.ei].days[ctxTarget.day]='';closeCtx();rerender();
}
document.addEventListener('click',e=>{
  if(!document.getElementById('ctx-menu').contains(e.target)&&!futCtxTarget?.isHora)closeCtx();
  if(!document.getElementById('hora-pop').contains(e.target)&&!e.target.closest('td.hm'))closeHoraPop();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCtx();closeHoraPop();['add-modal','empdb-modal'].forEach(closeModal);}});

// ══════════════════════════════════════════════
// HORA POPUP
// ══════════════════════════════════════════════
function openHoraPop(e,ei,day){
  e.stopPropagation();
  horaTarget={ei,day};
  const cur=employees[currentTab][ei].days[day]||'';
  let f='09:00',t='17:00';
  if(cur&&cur.includes('-')&&!cur.startsWith('VACA'))[f,t]=cur.split('-');
  document.getElementById('hp-f').value=f;
  document.getElementById('hp-t').value=t;
  const presets=TABS[currentTab]?.presets||[];
  document.getElementById('hp-presets').innerHTML=presets.map(p=>{
    const[pf,pt]=p.split('-');
    return`<button class="btn btn-outline btn-sm" style="font-size:9px;padding:2px 7px" onclick="setPreset('${pf}','${pt}')">${fmtT(pf)}–${fmtT(pt)}</button>`;
  }).join('');
  const pop=document.getElementById('hora-pop');
  pop.style.display='block';
  let x=e.clientX+4,y=e.clientY+4;
  if(x+210>window.innerWidth)x=window.innerWidth-220;
  if(y+160>window.innerHeight)y=window.innerHeight-170;
  pop.style.left=x+'px';pop.style.top=y+'px';
}
function setPreset(f,t){document.getElementById('hp-f').value=f;document.getElementById('hp-t').value=t;}
function applyHoraPop(...args){return trackShifts(()=>edit_applyHoraPop(...args))}
function edit_applyHoraPop(){
  const f=document.getElementById('hp-f').value;
  const t=document.getElementById('hp-t').value;
  if(!f||!t)return;
  const val=f+'-'+t;
  if(futCtxTarget&&futCtxTarget.isHora){
    const q=futureSchedules.find(q=>q.id===futCtxTarget.qid);
    if(q)q.areas[futCtxTarget.area][futCtxTarget.ei].days[futCtxTarget.day]=val;
    closeHoraPop();renderFut();return;
  }
  if(!horaTarget)return;
  employees[currentTab][horaTarget.ei].days[horaTarget.day]=val;
  closeHoraPop();rerender();
}
function closeHoraPop(){document.getElementById('hora-pop').style.display='none';horaTarget=null;if(futCtxTarget&&futCtxTarget.isHora)futCtxTarget=null;}

function getQkHora(){
  return{f:document.getElementById('h-from').value,t:document.getElementById('h-to').value};}
function applyHoraAll(...args){return trackShifts(()=>edit_applyHoraAll(...args))}
function edit_applyHoraAll(){
  const{f,t}=getQkHora();if(!f||!t){alert('Define el horario');return;}
  const val=f+'-'+t;
  employees[currentTab].forEach(emp=>{
    getDays().forEach(d=>{const s=emp.days[d.num]||'';if(s!=='LIBRE'&&!s.startsWith('VACA'))emp.days[d.num]=val;});
  });rerender();
}
function applyHoraDay(...args){return trackShifts(()=>edit_applyHoraDay(...args))}
function edit_applyHoraDay(dn,tid){
  const{f,t}=getQkHora();if(!f||!t){alert('Define el horario en la barra primero');return;}
  const val=f+'-'+t;
  employees[currentTab].filter(e=>e.turno==tid).forEach(emp=>{
    const s=emp.days[dn]||'';if(s!=='LIBRE'&&!s.startsWith('VACA'))emp.days[dn]=val;
  });rerender();
}

// ══════════════════════════════════════════════
// MODALS
// ══════════════════════════════════════════════
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){if(id==='add-modal')window._futAddTarget=null;document.getElementById(id).classList.remove('open');}
document.querySelectorAll('.modal-ov').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('open');}));

function openAddModal(){
  const tab=TABS[currentTab];if(!tab)return;
  document.getElementById('new-role').innerHTML=tab.roles.map(r=>`<option value="${r}">${r}</option>`).join('');
  document.getElementById('new-turno').innerHTML=tab.turnos.map(t=>`<option value="${t.id}">${t.label}</option>`).join('');
  document.getElementById('mf-hora').style.display=tab.isHora?'block':'none';
  document.getElementById('mf-ds').style.display=tab.isHora?'none':'block';
  if(!tab.isHora){
    document.getElementById('new-ds').innerHTML=tab.statuses.map(s=>`<option value="${s}">${s}</option>`).join('');
  } else {
    const[f,t]=(tab.turnos[0].ds||'09:00-17:00').split('-');
    document.getElementById('new-hf').value=f||'09:00';
    document.getElementById('new-ht').value=t||'17:00';
  }
  document.getElementById('new-name').value='';
  document.getElementById('ac-list').style.display='none';
  openModal('add-modal');
  setTimeout(()=>document.getElementById('new-name').focus(),100);
}

function addEmp(){
  const name=document.getElementById('new-name').value.trim().toUpperCase();
  if(!validName(name)){alert('Verifica el nombre');return;}
  const dest=window._futAddTarget;
  const target=dest?futureSchedules.find(q=>q.id===dest.qid)?.areas[dest.area]:employees[currentTab];
  if(!target||target.some(e=>e.name===name))return alert('Revisa el área. El nombre debe ser único en el horario.');
  if(empDB.some(e=>e.name===name&&!e.active))return alert('Reactiva la ficha en Empleados.');
  const role=document.getElementById('new-role').value;
  const tRaw=document.getElementById('new-turno').value;
  const turno=isNaN(tRaw)?tRaw:parseInt(tRaw);
  const tab=TABS[window._futAddTarget?.area||currentTab];
  let ds;
  if(tab.isHora){const f=document.getElementById('new-hf').value||'09:00';const t=document.getElementById('new-ht').value||'17:00';ds=f+'-'+t;}
  else ds=document.getElementById('new-ds').value;
  const days={};
  // Use future quincena day range if applicable
  const fat=window._futAddTarget;
  const q=fat?futureSchedules.find(q=>q.id===fat.qid):null;
  const dStart=q?q.startDay:startDay;
  const dEnd=q?q.endDay:endDay;
  for(let i=dStart;i<=dEnd;i++)days[i]=ds;
  const emp={name,role,turno,bs:ds,days};
  if(fat&&q){
    q.areas[fat.area].push(emp);
    window._futAddTarget=null;
    if(!empDB.find(e=>e.name===name))empDB.push(person(name,role));
    closeModal('add-modal');renderFut();
  } else {
    employees[currentTab].push(emp);
    if(!empDB.find(e=>e.name===name))empDB.push(person(name,role));
    closeModal('add-modal');rerender();
  }
}

function deleteEmp(idx){
  if(confirm('¿Eliminar este empleado del horario?')){employees[currentTab].splice(idx,1);rerender();}
}

// Autocomplete
function acSearch(q){
  const list=document.getElementById('ac-list');
  if(!q||q.length<2){list.style.display='none';return;}
  const up=q.toUpperCase();
  const hits=empDB.filter(e=>e.active).filter(e=>e.name.includes(up)||e.name.split(' ').some(w=>w.startsWith(up)));
  if(!hits.length){list.style.display='none';return;}
  list.innerHTML=hits.slice(0,8).map(e=>{
    const hl=e.name.replace(new RegExp(up.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'),m=>`<mark>${m}</mark>`);
    return`<div class="aci" onclick="acSel('${e.name.replace(/'/g,"\\'")}','${e.role}')"><span class="${rCls(e.role)} ar">${e.role}</span><span class="an">${hl}</span></div>`;
  }).join('');
  list.style.display='block';
}
function acSel(name,role){
  document.getElementById('new-name').value=name;
  document.getElementById('ac-list').style.display='none';
  const rs=document.getElementById('new-role');
  for(const o of rs.options)if(o.value===role){o.selected=true;break;}
}
document.addEventListener('click',e=>{if(!e.target.closest('.acw'))document.getElementById('ac-list').style.display='none';});

// Export
function exportCSV(){
  if(!TABS[currentTab])return;
  const days=getDays();const emps=employees[currentTab];
  let csv='Nombre,Rol,Turno,'+days.map(d=>d.dn+d.num).join(',')+'\n';
  emps.forEach(e=>{csv+=`"${e.name}","${e.role}","${e.turno}",`+days.map(d=>e.days[d.num]||'').join(',')+'\n';});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download=`horario-${currentTab}-${document.getElementById('month-picker').value}.csv`;
  a.click();
}

function preparePaper(){
  document.getElementById('paper')?.remove();
  const source=document.querySelector('#content table.sched');
  if(!source)return false;
  const page=document.createElement('section');
  page.id='paper';
  page.hidden=true;
  for(const selector of ['.sched-title','.sched-sub']) {
    const item=document.querySelector('#content '+selector);
    if(item)page.append(item.cloneNode(true));
  }
  const table=source.cloneNode(true);
  table.querySelectorAll('button,.apply-row').forEach(el=>el.remove());
  const columns=table.rows[0].cells.length-2;
  for(const row of table.rows){
    if(row.cells.length===1)row.cells[0].colSpan=columns+2;
    else if(row.closest('thead'))row.querySelector('.xc')?.remove();
    else if(row.cells.length===columns+3)row.deleteCell(2);
  }
  const group=document.createElement('colgroup');
  for(const width of ['20%','6%',...Array(columns).fill('auto')]){
    const col=document.createElement('col');col.style.width=width;group.append(col);
  }
  table.prepend(group);
  page.append(table);
  document.body.append(page);
  return true;
}
window.addEventListener('beforeprint',preparePaper);
window.addEventListener('afterprint',()=>document.getElementById('paper')?.remove());
function printSchedule(){
  if(!preparePaper())return alert('Abre primero el horario de un área.');
  if(!reviewShifts(true))window.print();
}
