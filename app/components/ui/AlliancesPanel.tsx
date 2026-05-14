"use client";
import { useGameStore } from "@/store/useGameStore";
import { Bar, Section } from "./Primitives";
export default function AlliancesPanel(){const {polls,negotiate}=useGameStore();return <Section title="Allies & opponents"><div className="space-y-2">{polls.map(p=><div key={p.id} className="rounded-xl bg-s1 p-2"><div className="flex items-center justify-between gap-2 text-sm"><span>{p.name}</span><button className="text-gold2" onClick={()=>negotiate(p.id)}>Negotiate</button></div><Bar value={p.relationship??45} color={p.color}/></div>)}</div></Section>}
