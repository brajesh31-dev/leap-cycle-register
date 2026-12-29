import test from "node:test";
import assert from "node:assert/strict";
import {initial,leap,yearLength,monthLength,valid,clampDay,dayOfYear,weekday,
 grid,cycle,commit,undo} from "../site/model.mjs";
const dayMs=86400000;
test("All valid days, grids and day-of-year against UTC oracle",()=>{
 let days=0;
 for(let year=1600;year<=2399;year++){
  const first=Date.UTC(year,0,1),next=Date.UTC(year+1,0,1);
  assert.equal(yearLength(year),(next-first)/dayMs);
  assert.equal(leap(year),(next-first)/dayMs===366);
  for(let month=1;month<=12;month++){
   const last=new Date(Date.UTC(year,month,0)).getUTCDate();
   assert.equal(monthLength(year,month),last);
   const g=grid({year,month,day:1}),w=new Date(Date.UTC(year,month-1,1)).getUTCDay();
   assert.equal(g.length,42);assert.equal(g.indexOf(1),w);
   assert.equal(g.filter(d=>d!==null).length,last);
   for(let day=1;day<=last;day++){
    const s={year,month,day},d=Date.UTC(year,month-1,day);
    assert.equal(valid(s),true);assert.equal(weekday(s),new Date(d).getUTCDay());
    assert.equal(dayOfYear(s),(d-first)/dayMs+1);
    assert.equal(g[w+day-1],day);days++;
    if(year<2000)assert.equal(weekday({...s,year:year+400}),weekday(s));
   }
  }
 }
 assert.equal(days,292194);
});
test("Cycle 97 leaps, 400 repeat, bounds, clamping",()=>{
 for(const base of [1600,2000]){
  const c=cycle(base+399);
  assert.equal(c.start,base);assert.equal(c.offset,399);
  assert.equal(c.years.length,400);
  assert.equal(c.years.filter(y=>y.leap).length,97);
  assert.equal(c.years.reduce((sum,y)=>sum+yearLength(y.year),0),146097);
 }
 assert.equal(weekday({year:1600,month:1,day:1}),6);
 assert.equal(weekday({year:2399,month:12,day:31}),5);
 assert.deepEqual(clampDay({year:1900,month:2,day:29}),{year:1900,month:2,day:28});
 assert.deepEqual(clampDay({year:2000,month:4,day:31}),{year:2000,month:4,day:30});
 assert.equal(valid({year:2100,month:2,day:29}),false);
 assert.equal(valid({year:1599,month:1,day:1}),false);
 assert.throws(()=>cycle(2400),RangeError);
});
test("Distinct applied state and bounded history",()=>{
 let applied={...initial},history=[],draft={year:1900,month:2,day:28};
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,{year:1600+i,month:1,day:1},history));
 assert.equal(history.length,32);
});
