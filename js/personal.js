'use strict';
let database, revision=0;
function connect() {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('atlas-v6',1);
    req.onupgradeneeded=()=>{
      req.result.createObjectStore('employees',{keyPath:'id'});
      req.result.createObjectStore('plans');
    };
    req.onerror=req.onblocked=()=>reject(Error());
    req.onsuccess=()=>{
      database=req.result;
      database.onversionchange=()=>database.close();
      const tx=database.transaction(['employees','plans']);
      const data=tx.objectStore('plans').get('current');
      const people=tx.objectStore('employees').getAll();
      tx.onabort=()=>reject(Error());
      tx.oncomplete=()=>{
        revision=data.result?.revision||0;
        resolve(data.result?{...data.result.plan,employees:people.result}:null);
      };
    };
  });
}
function commitPlan(snapshot) {
  return new Promise((resolve,reject)=>{
    const tx=database.transaction(['employees','plans'],'readwrite');
    const plans=tx.objectStore('plans'), staff=tx.objectStore('employees');
    const current=plans.get('current');
    tx.onabort=()=>reject(Error());
    tx.oncomplete=()=>{revision++;resolve()};
    current.onsuccess=()=>{
      if((current.result?.revision||0)!==revision) return tx.abort();
      const {employees,...plan}=snapshot;
      staff.clear();
      for(const e of employees) staff.put(e);
      plans.put({revision:revision+1,plan},'current');
    };
  });
}
const byId=id=>document.getElementById(id);
const validName=n=>/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .’'()-]{0,99}$/u.test(n);
const person=(name,role)=>({id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),name,role,active:true});
let editing=null,last='',ready=false;
function resetEdit(){
  editing=null;byId('db-name').value='';byId('db-submit').textContent='+ Agregar';byId('cancel').hidden=true;
}
function openEmpDB(){
  resetEdit();byId('find').value='';
  const roles=new Set(['JP','CAJ','AUX','NORMAL',...Object.values(TABS).flatMap(t=>t.roles),...empDB.map(e=>e.role)]);
  byId('db-role').replaceChildren(...Array.from(roles,r=>new Option(r,r)));
  renderDB();openModal('empdb-modal');
}
function renderDB(){
  const list=byId('empdb-list'),query=byId('find').value.trim().toUpperCase();
  list.replaceChildren();
  for(const e of empDB.filter(e=>(e.name+' '+e.role).includes(query)).sort((a,b)=>a.name.localeCompare(b.name,'es'))){
    const row=document.createElement('div');row.className='er';
    function item(tag,cls,text){
      const el=document.createElement(tag);el.className=cls;el.textContent=text;row.append(el);return el;
    }
    item('span',rCls(e.role),e.role);
    item('span','en',e.name+(e.active?'':' · Inactivo'));
    item('button','btn btn-outline btn-sm','Editar').onclick=()=>{
      editing=e;byId('db-name').value=e.name;byId('db-role').value=e.role;
      byId('db-submit').textContent='Guardar';byId('cancel').hidden=false;byId('db-name').focus();
    };
    item('button','btn btn-outline btn-sm',e.active?'Desactivar':'Reactivar').onclick=()=>{
      e.active=!e.active;renderDB();saveState();
    };
    list.append(row);
  }
  if(!list.children.length)list.textContent='Sin empleados para mostrar.';
}
function addToDB(){
  const name=byId('db-name').value.trim().toUpperCase(),role=byId('db-role').value;
  if(!validName(name)||empDB.some(e=>e!==editing&&e.name===name))return alert('Verifica el nombre. Debe ser válido y único.');
  if(editing)Object.assign(editing,{name,role});
  else empDB.push(person(name,role));
  resetEdit();byId('find').value='';renderDB();saveState();
}
function exportStaff(){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(empDB)],{type:'application/json'}));
  a.download='Atlas-empleados.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function importRows(data){
  const result=[];
  for(const row of data){
    const name=String(row.name||'').trim().toUpperCase(),role=String(row.role||'NORMAL').trim().toUpperCase();
    if(!validName(name)||!/^[-A-ZÁÉÍÓÚÑ0-9 ._]{1,30}$/.test(role))continue;
    if(!empDB.concat(result).some(e=>e.name===name))result.push({...person(name,role),active:row.active!==false});
  }
  return result;
}
byId('import').onchange=async event=>{
  try{
    const file=event.target.files[0];if(!file)return;
    const text=await file.text();
    const data=file.name.endsWith('.json')?JSON.parse(text):
      Array.from(text.matchAll(/\{name:'([^']+)',role:'([^']+)'/g),m=>({name:m[1],role:m[2]}));
    const rows=importRows(data);
    if(!rows.length)return alert('No hay fichas nuevas válidas.');
    if(confirm('¿Agregar '+rows.length+' fichas sin reemplazar las actuales?')){
      empDB.push(...rows);saveState();openEmpDB();
    }
  }catch{alert('Verifica el archivo de empleados.');}
  finally{event.target.value='';}
};
const fields=['station','month-picker','d-start','d-end'];
function snapshot(){
  return JSON.stringify({shiftLog,employees:empDB,areas:employees,prevSchedules,futureSchedules,TABS,
    controls:fields.map(id=>byId(id).value)});
}
function warning(){
  byId('notice').hidden=false;
  byId('notice').textContent='Sin guardar. Respalda tu lista y revisa si Atlas está abierto en otra pestaña.';
}
function saveState(){
  if(!ready)return;
  const value=snapshot();
  if(last===value)return;
  last=value;
  commitPlan(JSON.parse(value)).catch(()=>{ready=false;warning()});
}
async function init(){
  if(window.innerWidth<=760)byId('sidebar').classList.add('collapsed');
  try{
    const state=await connect();
    if(state){
      shiftLog=state.shiftLog||[];empDB=state.employees;Object.assign(employees,state.areas);Object.assign(TABS,state.TABS);
      Object.assign(prevSchedules,state.prevSchedules);futureSchedules=state.futureSchedules;
      fields.forEach((id,i)=>byId(id).value=state.controls[i]);
      futActiveQid=futureSchedules[0]?.id||null;
    }else{
      const date=new Date(),y=date.getFullYear(),m=date.getMonth()+1,first=date.getDate()<16;
      byId('month-picker').value=y+'-'+String(m).padStart(2,'0');
      byId('d-start').value=first?1:16;byId('d-end').value=first?15:new Date(y,m,0).getDate();
      try{
        const old=JSON.parse(localStorage.getItem('noctis.plan.v1'));
        if(old&&!old.demo&&old.periods){
          const stamp=k=>Date.UTC(...k.split('-').map(Number));
          const rows=Object.keys(old.periods).sort((a,b)=>stamp(b)-stamp(a)).flatMap(k=>old.periods[k].flat());
          empDB=importRows(rows);
        }
      }catch{byId('info').textContent='No se pudo leer la lista anterior. Puedes importar un respaldo.'}
    }
    ready=true;
  }catch{warning()}
  document.body.inert=false;
  rerender();updateFutureBadge();saveState();
  for(const type of ['click','change','contextmenu','input'])document.addEventListener(type,()=>setTimeout(saveState,0),true);
  window.addEventListener('pagehide',saveState);
}
init();
