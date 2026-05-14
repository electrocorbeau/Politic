"use client";
import { useGameStore } from "@/store/useGameStore";
import { Section } from "./Primitives";
const actions=[['speech','🎙️ Speech to nation'],['alliance','🤝 Negotiate alliance'],['interview','📺 Media interview'],['investment','🏗️ Investment plan'],['fundraising','💰 Fundraising'],['security','🛡️ Security plan'],['social','🚑 Social emergency'],['green','🌱 Green initiative']];
export default function ActionGrid(){const run=useGameStore(s=>s.runAction);return <Section title="Government Actions"><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{actions.map(a=><button key={a[0]} onClick={()=>run(a[0])} className="btn min-h-16 text-sm">{a[1]}<br/><span className="text-xs text-muted">costs funds</span></button>)}</div></Section>}
