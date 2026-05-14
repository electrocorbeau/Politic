"use client";
import { useGameStore } from "@/store/useGameStore";
import { Section } from "./Primitives";
export default function OpponentAttacks(){const {attacks,character,month,counterAttack}=useGameStore();return <Section title="Opposition Attacks"><div className="space-y-3">{attacks.map(a=><div key={a.id} className="rounded-xl border border-red-500/20 bg-red-500/5 p-3"><b>{a.attacker}</b><p className="my-2 italic text-sm text-txt/90">“{a.quote.replaceAll('{lastName}',character.lastName).replaceAll('{months}',String(month))}”</p><p className="text-xs text-red-300">Impact: -{a.impact}% on {a.segment}</p><button onClick={()=>counterAttack(a.id)} className="btn mt-2 w-full text-sm">Counter-attack →</button></div>)}</div></Section>}
