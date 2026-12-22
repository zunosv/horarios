'use strict';
const areas = ['Pista','Tienda','Cafetería','Mantenimiento','Administración'];
const defaults = ['T1','T1','T1','M','A'];
const special = {L:'Libre', V:'Vacaciones', I:'Incapacidad'};
const initial = {
  T1:'05:00–13:00', T2:'13:00–21:00', T3:'21:00–05:00',
  D:'09:00–17:00', M:'07:00–15:00', A:'08:00–17:00'
};
function period(date) {
  const year = date.getFullYear(), month = date.getMonth();
  const start = date.getDate() < 16 ? 1 : 16;
  const end = start === 1 ? 15 : new Date(year,month+1,0).getDate();
  const days = Array.from({length:end-start+1},(_,i)=>new Date(year,month,start+i));
  return {year,month,start,end,days,key:[year,month+1,start].join('-')};
}
function adjacent(p, step) {
  return period(new Date(p.year,p.month,step < 0 ? p.start-1 : p.end+1));
}
function roster(p,area,rows) {
  return rows.map(({name,role,base,off})=>({
    name,role,base,off,
    cells:p.days.map(d=>d.getDay()===off?'L':base)
  }));
}
function createPlan(demo) {
  const plan = {demo, periods:{}, shifts:{...initial}};
  if (demo) {
    const p = period(new Date());
    plan.periods[p.key] = ['Ana Ríos,José Sol,Elena Cruz,Marco Vega,Sara Luna,Luis Paz,Clara Díaz,Daniel Gil,Rosa León',
      'Julia Mar,Carlos Ruiz,Andrea Pérez','Laura Mora,Raúl Soto','Óscar Valle','Sofía Rey'].map((names,a)=>
      roster(p,a,names.split(',').map((name,i)=>({
        name,role:a>2?areas[a]:['JP','CAJ','AUX'][i%3],
        base:a===0?'T'+(1+Math.floor(i/3)):defaults[a],off:(i+1)%7
      }))));
  }
  return plan;
}
function parsePlan(data) {
  const x = JSON.parse(data);
  const time = '(?:[01]\\d|2[0-3]):[0-5]\\d';
  const range = new RegExp('^'+time+'–'+time+'$');
  if(typeof x.demo!=='boolean'||!x.periods||Array.isArray(x.periods)||typeof x.periods!=='object'
    ||!Object.keys(initial).every(k=>Object.hasOwn(x.shifts,k))) throw Error();
  for(const [k,v] of Object.entries(x.shifts)) {
    if(!/^[A-Z0-9]{1,4}$/.test(k)||Object.hasOwn(special,k)||!range.test(v)||typeof v!=='string') throw Error();
  }
  const valid = k=>typeof k==='string'&&Object.hasOwn(x.shifts,k);
  for(const [key,groups] of Object.entries(x.periods)) {
    const [y,m,d]=key.split('-').map(Number);
    const p=period(new Date(y,m-1,d));
    if(key!==p.key||!Array.isArray(groups)||groups.length!==areas.length) throw Error();
    for(const rows of groups) {
      if(!Array.isArray(rows)) throw Error();
      for(const r of rows) {
        if(typeof r.name!=='string'||typeof r.role!=='string'||!valid(r.base)
          ||!Number.isInteger(r.off)||r.off< -1||r.off>6||!Array.isArray(r.cells)
          ||r.cells.length!==p.days.length||!r.cells.every(k=>k===''||valid(k)||(typeof k==='string'&&Object.hasOwn(special,k)))) throw Error();
      }
    }
  }
  return x;
}
