"use client";
import { useGameStore } from "@/store/useGameStore";
import { Section } from "./Primitives";
export default function NextLevelCard(){const {month,aimHigher,mode}=useGameStore();if(month<12)return null;return <Section title="Next level"><p className="text-sm text-muted">You survived a political year. Build a national machine and aim for a higher office after your {mode} campaign.</p><button onClick={aimHigher} className="btn mt-3 w-full bg-gold text-black font-bold">Aim higher ▶</button></Section>}
