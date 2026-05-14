"use client";
import { useGameStore } from "@/store/useGameStore";
import { Section } from "./Primitives";
export default function PoliticalLog(){const log=useGameStore(s=>s.log);return <Section title="Political journal"><div className="scrollbar-thin max-h-72 space-y-2 overflow-auto pr-1">{log.map(l=><div key={l.id} className={`rounded-lg border p-2 text-sm ${l.tone==='good'?'border-green-500/30 bg-green-500/5':l.tone==='bad'?'border-red-500/30 bg-red-500/5':'border-bdr bg-s1'}`}><span className="text-xs text-muted">M{l.month}</span> {l.text}</div>)}</div></Section>}
