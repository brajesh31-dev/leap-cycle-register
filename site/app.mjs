import {months,weekdays,initial,presets,valid,clampDay,monthLength,dayOfYear,
 weekday,grid,cycle,leap,yearLength,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[];
const text=(id,s)=>{$(id).textContent=s};
months.forEach((m,i)=>{
 const o=document.createElement("option");o.value=String(i+1);o.textContent=m;
 $("month").append(o);
});
const numeric=el=>el.value===""?NaN:Number(el.value);
function sync(){
 for(const k of ["year","month","day"])$(k).value=String(draft[k]);
}
function receipt(s){
 return s.day+" "+months[s.month-1]+" "+s.year+" · "+weekdays[weekday(s)]+
  " · day "+dayOfYear(s)+" / "+yearLength(s.year)+" · "+(leap(s.year)?"leap":"common");
}
function monthGrid(s){
 $("cells").replaceChildren();
 const days=grid(s);
 for(let y=0;y<6;y++){
  const tr=document.createElement("tr");
  for(let x=0;x<7;x++){
   const d=days[y*7+x],td=document.createElement("td");
   td.textContent=d===null?"":d;
   if(d===s.day){td.className="chosen";td.setAttribute("aria-current","date");}
   tr.append(td);
  }
  $("cells").append(tr);
 }
}
function cycleGrid(s){
 const c=cycle(s.year);
 $("cycle").replaceChildren();
 for(const y of c.years){
  const cell=document.createElement("span");
  cell.dataset.year=y.year;cell.dataset.leap=String(y.leap);
  if(y.leap)cell.classList.add("leap");
  if(y.year===s.year)cell.classList.add("selected");
  $("cycle").append(cell);
 }
 text("cycle-receipt",c.start+"–"+(c.start+399)+" · "+
  c.years.filter(y=>y.leap).length+" leap / 303 common · selected offset "+c.offset);
}
function refresh(message){
 text("month-title",months[applied.month-1]+" "+applied.year);
 monthGrid(applied);cycleGrid(applied);text("applied-receipt",receipt(applied));
 if(Number.isInteger(draft.year)&&draft.year>=1600&&draft.year<=2399&&
  Number.isInteger(draft.month)&&draft.month>=1&&draft.month<=12){
  const max=monthLength(draft.year,draft.month);
  $("day").max=max;text("day-limit","(1–"+max+")");
 }
 if(valid(draft)){
  text("draft-receipt",receipt(draft));text("status",message);
  $("apply").disabled=equal(applied,draft);
 }else{
  text("draft-receipt","Invalid draft");text("status","Enter a valid bounded date");
  $("apply").disabled=true;
 }
 $("undo").disabled=history.length===0;text("history",history.length);
}
for(const k of ["year","month","day"]){
 $(k).addEventListener("input",()=>{
  draft[k]=numeric($(k));
  if(k!=="day"){
   try{draft=clampDay(draft);$("day").value=draft.day;}catch{}
  }
  refresh("Draft changed");
 });
}
for(const [i,p] of presets.entries()){
 const b=document.createElement("button");b.id="preset-"+i;b.textContent="February "+p.year;
 b.addEventListener("click",()=>{draft={...p};sync();refresh("Preset drafted");});
 $("presets").append(b);
}
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
