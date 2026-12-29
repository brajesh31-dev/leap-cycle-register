export const minYear=1600,maxYear=2399;
export const months=["January","February","March","April","May","June","July",
 "August","September","October","November","December"];
export const weekdays=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
export const initial={year:2024,month:2,day:29};
export const presets=[{year:1900,month:2,day:28},{year:2000,month:2,day:29},
 {year:2100,month:2,day:28},initial];
export const leap=y=>y%4===0&&(y%100!==0||y%400===0);
export const yearLength=y=>leap(y)?366:365;
export function monthLength(y,m){
 if(m===2)return leap(y)?29:28;
 return [4,6,9,11].includes(m)?30:31;
}
export function valid(s){
 return Number.isInteger(s.year)&&s.year>=minYear&&s.year<=maxYear&&
  Number.isInteger(s.month)&&s.month>=1&&s.month<=12&&
  Number.isInteger(s.day)&&s.day>=1&&s.day<=monthLength(s.year,s.month);
}
export function clampDay(s){
 if(!Number.isInteger(s.year)||s.year<minYear||s.year>maxYear||
  !Number.isInteger(s.month)||s.month<1||s.month>12||!Number.isInteger(s.day))
  throw new RangeError("Use a year 1600–2399 and valid month/day");
 return {...s,day:Math.max(1,Math.min(s.day,monthLength(s.year,s.month)))};
}
export function dayOfYear(s){
 if(!valid(s))throw new RangeError("Invalid Gregorian date");
 let n=s.day;
 for(let m=1;m<s.month;m++)n+=monthLength(s.year,m);
 return n;
}
export function weekday(s){
 const a=s.year-1, prior=365*a+Math.floor(a/4)-Math.floor(a/100)+Math.floor(a/400);
 return (prior+dayOfYear(s))%7;
}
export function grid(s){
 const first=weekday({...s,day:1}),last=monthLength(s.year,s.month);
 return Array.from({length:42},(_,i)=>{
  const d=i-first+1;return d>=1&&d<=last?d:null;
 });
}
export function cycle(y){
 if(!Number.isInteger(y)||y<minYear||y>maxYear)throw new RangeError("Invalid cycle year");
 const start=Math.floor(y/400)*400;
 return {start,offset:y-start,years:Array.from({length:400},(_,i)=>({
  year:start+i,leap:leap(start+i)
 }))};
}
export const equal=(a,b)=>a.year===b.year&&a.month===b.month&&a.day===b.day;
export function commit(applied,draft,history){
 if(!valid(draft))throw new RangeError("Invalid Gregorian date");
 return equal(applied,draft)?{applied,history}:
  {applied:{...draft},history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 return history.length?{applied:history.at(-1),history:history.slice(0,-1)}:
  {applied,history};
}
