"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { attacks as attackPool } from "@/data/attacks";
import { countries } from "@/data/countries";
import { events } from "@/data/events";
import { policies as policyPool } from "@/data/policies";
import { ApprovalSegments, Character, EffectSet, GameMode, GameState, LogEntry, Screen, Toast, XpLevel } from "@/types";

type Actions = {
 setScreen:(screen:Screen)=>void; selectCountry:(id:string)=>void; selectParty:(id:string)=>void; updateCharacter:(patch:Partial<Character>)=>void; selectXp:(xp:XpLevel)=>void; selectMode:(mode:GameMode)=>void; startGame:()=>void; advanceMonth:()=>void; chooseEvent:(choiceId:string)=>void; decidePolicy:(id:string,status:"adopted"|"rejected")=>void; runAction:(id:string)=>void; counterAttack:(id:string)=>void; negotiate:(partyId:string)=>void; saveSlot:(id:string)=>void; loadSlot:(id:string)=>void; dismissToast:(id:string)=>void; aimHigher:()=>void;
};
const clamp=(n:number,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(n)));
const rnd=(min:number,max:number)=>Math.floor(Math.random()*(max-min+1))+min;
const pick=<T,>(arr:T[])=>arr[Math.floor(Math.random()*arr.length)];
const xpStats: Record<XpLevel,{approval:ApprovalSegments; rep:number; network:number; funds:number}> = {
 outsider:{approval:{pop:35,worker:40,biz:40,elites:30,military:45,media:38},rep:45,network:5,funds:20000},
 local:{approval:{pop:48,worker:52,biz:45,elites:42,military:50,media:46},rep:62,network:15,funds:40000},
 national:{approval:{pop:52,worker:50,biz:52,elites:55,military:55,media:50},rep:75,network:28,funds:90000},
 celebrity:{approval:{pop:58,worker:48,biz:55,elites:40,military:38,media:62},rep:42,network:10,funds:130000}
};
export const globalApproval=(a:ApprovalSegments)=>Math.round(a.pop*.35+a.worker*.20+a.biz*.15+a.elites*.10+a.military*.10+a.media*.10);
const initialCharacter:Character={firstName:"Alex",lastName:"Moreau",age:42,region:"Capital region",education:"Public administration",career:"Civil society",xpLevel:"local"};
const log=(month:number,text:string,tone:LogEntry["tone"]="neutral"):LogEntry=>({id:`log-${Date.now()}-${Math.random()}`,month,text,tone});
const toast=(text:string,tone:Toast["tone"]="neutral"):Toast=>({id:`toast-${Date.now()}-${Math.random()}`,text,tone});
const applyEffects=(state:GameState,effects:EffectSet):Partial<GameState>=>{
 const approval={...state.approval}; Object.entries(effects.approval??{}).forEach(([k,v])=>approval[k as keyof ApprovalSegments]=clamp(approval[k as keyof ApprovalSegments]+Number(v)));
 const indicators={...state.indicators}; Object.entries(effects.indicators??{}).forEach(([k,v])=>{
  if(k==="funds") indicators.funds=Math.max(0,indicators.funds+Number(v)); else if(k==="gdpGrowth"||k==="unemployment") indicators[k]=Number((indicators[k]+Number(v)).toFixed(1)); else indicators[k as keyof typeof indicators]=clamp(Number(indicators[k as keyof typeof indicators])+Number(v));
 });
 if(effects.reputation) indicators.reputation=clamp(indicators.reputation+effects.reputation);
 if(effects.network) indicators.network=clamp(indicators.network+effects.network);
 if(effects.funds) indicators.funds=Math.max(0,indicators.funds+effects.funds);
 return {approval,indicators};
};
const base: GameState = { screen:"country", character:initialCharacter, month:1, mandateMonths:60, approval:xpStats.local.approval, indicators:{gdpGrowth:1.2,unemployment:7.4,security:62,reputation:62,funds:40000,network:15}, currentEvent:events[0], policies:policyPool.slice(0,4), attacks:attackPool.slice(0,3), log:[log(1,"Campaign headquarters opened. The first mandate begins.","good")], advisors:[{id:"eco",role:"Economic",name:"Dr. Valen",tip:"Protect cash reserves before adopting high-cost reforms."},{id:"com",role:"Communication",name:"Mira Sol",tip:"Media approval compounds quickly after visible crisis decisions."},{id:"sec",role:"Security",name:"Gen. Arden",tip:"Military loyalty matters in extreme modes."}], achievements:[{id:"year",label:"First year survived",description:"Complete 12 months in office.",unlocked:false},{id:"majority",label:"Majority gained",description:"Build a parliamentary majority.",unlocked:false},{id:"crisis",label:"Crisis handler",description:"Resolve a crisis event with positive approval.",unlocked:false}], polls:[], militaryLoyalty:55, factionControl:50, toasts:[] };

export const useGameStore = create<GameState & Actions>()(persist<GameState & Actions>((set,get)=>({
 ...base,
 setScreen:(screen)=>set({screen}),
 selectCountry:(id)=>{const c=countries.find(x=>x.id===id); if(c) set({selectedCountry:c,polls:c.parties.map(x=>({...x})),screen:"party"});},
 selectParty:(id)=>{const c=get().selectedCountry; const party=c?.parties.find(p=>p.id===id); if(party) set({selectedParty:party,screen:"character"});},
 updateCharacter:(patch)=>set(s=>({character:{...s.character,...patch}})),
 selectXp:(xp)=>{const st=xpStats[xp]; set(s=>({character:{...s.character,xpLevel:xp},approval:st.approval,indicators:{...s.indicators,reputation:st.rep,network:st.network,funds:st.funds}}));},
 selectMode:(mode)=>set({mode,screen:"governance",mandateMonths:mode==="municipal"?48:mode==="presidential"?60:mode==="coup"||mode==="revolution"?24:60}),
 startGame:()=>set({screen:"governance"}),
 chooseEvent:(choiceId)=>set(s=>{const choice=s.currentEvent.choices.find(c=>c.id===choiceId); if(!choice) return {}; const applied=applyEffects(s,choice.effects); return {...applied, log:[log(s.month,`Event decision: ${choice.label}.`,"good"),...s.log].slice(0,15), toasts:[toast(`Decision applied: ${choice.label}`,"good"),...s.toasts]};}),
 decidePolicy:(id,status)=>set(s=>{const pol=s.policies.find(p=>p.id===id); if(!pol) return {}; let applied:Partial<GameState>={}; if(status==="adopted") applied=applyEffects(s,pol.effects); else applied=applyEffects(s,{approval:{media:-2}}); const next=policyPool.filter(p=>!s.policies.some(x=>x.id===p.id)); return {...applied, policies:s.policies.map(p=>p.id===id?{...(next[0]??p),status}:p).map(p=>p.status?{...(next.shift()??p),status:undefined}:p).slice(0,4), attacks:pol.effects.triggerAttack?[pick(attackPool),...s.attacks].slice(0,3):s.attacks, log:[log(s.month,`${status==="adopted"?"Adopted":"Rejected"} policy: ${pol.name}.`,status==="adopted"?"good":"warning"),...s.log].slice(0,15), toasts:[toast(`${pol.name} ${status}.`,status==="adopted"?"good":"warning"),...s.toasts]};}),
 advanceMonth:()=>set(s=>{const difficulty=s.mode==="coup"||s.mode==="revolution"?1.5:s.mode==="presidential"?1.2:s.mode==="municipal"?.75:1; const approval={...s.approval}; (Object.keys(approval) as (keyof ApprovalSegments)[]).forEach(k=>approval[k]=clamp(approval[k]+rnd(-4*difficulty,3))); const indicators={...s.indicators,funds:s.indicators.funds+15000,gdpGrowth:Number((s.indicators.gdpGrowth+(Math.random()-.5)*.4).toFixed(1)),unemployment:Number(Math.max(2,s.indicators.unemployment+(Math.random()-.5)*.3).toFixed(1)),security:clamp(s.indicators.security+rnd(-2,2))}; let attacks=s.attacks; const entries=[log(s.month+1,"Advanced one month: budget refreshed and public opinion shifted.","neutral")]; const toasts=[toast(`Month ${s.month+1}: +€15,000, polls updated.`,"neutral"),...s.toasts]; if(Math.random()<.30*difficulty){const atk=pick(attackPool); approval[atk.segment]=clamp(approval[atk.segment]-atk.impact); attacks=[atk,...attacks].slice(0,3); entries.unshift(log(s.month+1,`${atk.attacker} launched an attack.`,"bad"));}
 if(Math.random()<.20){const key=pick(Object.keys(approval) as (keyof ApprovalSegments)[]); approval[key]=clamp(approval[key]+3); entries.unshift(log(s.month+1,"Positive mini-event improved headlines.","good"));}
 if(Math.random()<.12*difficulty){indicators.reputation=clamp(indicators.reputation-4); attacks=[attackPool[7],...attacks].slice(0,3); entries.unshift(log(s.month+1,"A minor scandal broke overnight.","bad"));}
 const currentEvent=(s.month+1)%2===0?pick(events):s.currentEvent; const policies=(s.month+1)%2===0?policyPool.sort(()=>Math.random()-.5).slice(0,4):s.policies; const achievements=s.achievements.map(a=>a.id==="year"&&s.month+1>=12?{...a,unlocked:true}:a.id==="majority"&&globalApproval(approval)>55?{...a,unlocked:true}:a);
 const polls=(s.polls.length?s.polls:(s.selectedCountry?.parties??[])).map((p,i)=>({...p,polling:clamp(p.polling+(i===0?Math.round((globalApproval(approval)-50)/8):rnd(-2,2)),1,60)}));
 return {month:s.month+1,approval,indicators,attacks,currentEvent,policies,achievements,polls,log:[...entries,...s.log].slice(0,15),toasts};}),
 runAction:(id)=>set(s=>{const effects:Record<string,EffectSet>={speech:{approval:{pop:3,media:2},indicators:{funds:-1500}},alliance:{approval:{elites:2},indicators:{network:4,funds:-3000}},interview:{approval:{media:4},indicators:{reputation:2,funds:-1000}},investment:{approval:{biz:4,worker:2},indicators:{funds:-12000,gdpGrowth:.3}},fundraising:{approval:{biz:1,media:-1},indicators:{funds:14000}},security:{approval:{military:4,pop:1},indicators:{security:4,funds:-6000}},social:{approval:{worker:5,pop:3},indicators:{funds:-8000}},green:{approval:{media:2,pop:2},indicators:{reputation:2,funds:-5000}}}; const applied=applyEffects(s,effects[id]); return {...applied,log:[log(s.month,`Government action executed: ${id}.`,"good"),...s.log].slice(0,15),toasts:[toast(`Action complete: ${id}`,"good"),...s.toasts]};}),
 counterAttack:(id)=>set(s=>({...applyEffects(s,{approval:{media:3},indicators:{reputation:2}}),attacks:s.attacks.filter(a=>a.id!==id),log:[log(s.month,"Counter-attack landed in the media cycle.","good"),...s.log].slice(0,15)})),
 negotiate:(partyId)=>set(s=>({polls:s.polls.map(p=>p.id===partyId?{...p,relationship:clamp((p.relationship??45)+8)}:p),indicators:{...s.indicators,network:clamp(s.indicators.network+1)},toasts:[toast("Negotiation improved relationship.","good"),...s.toasts]})),
 saveSlot:(id)=>{if(typeof localStorage!=="undefined") localStorage.setItem(`politisim-slot-${id}`,JSON.stringify({...get(),toasts:[]})); set(s=>({toasts:[toast(`Saved slot ${id}.`,"good"),...s.toasts]}));},
 loadSlot:(id)=>{if(typeof localStorage!=="undefined"){const raw=localStorage.getItem(`politisim-slot-${id}`); if(raw) set({...JSON.parse(raw),toasts:[toast(`Loaded slot ${id}.`,"good")]});}},
 dismissToast:(id)=>set(s=>({toasts:s.toasts.filter(t=>t.id!==id)})),
 aimHigher:()=>set(s=>({mandateMonths:s.mandateMonths+48,month:1,toasts:[toast("New career chapter launched.","good"),...s.toasts]}))
}),{name:"politisim-v3",storage:createJSONStorage(()=>localStorage),partialize:(s)=>Object.fromEntries(Object.entries(s).filter(([,v])=>typeof v!=="function")) as Partial<GameState & Actions>}));
