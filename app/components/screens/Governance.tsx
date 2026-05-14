"use client";
import TopBar from "../ui/TopBar";
import MonthNav from "../ui/MonthNav";
import ApprovalBreakdown from "../ui/ApprovalBreakdown";
import IndicatorsGrid from "../ui/IndicatorsGrid";
import OpponentAttacks from "../ui/OpponentAttacks";
import EventCard from "../ui/EventCard";
import PolicyAgenda from "../ui/PolicyCard";
import ActionGrid from "../ui/ActionGrid";
import PollsPanel, { ParliamentPanel } from "../ui/PollsPanel";
import AlliancesPanel from "../ui/AlliancesPanel";
import PoliticalLog from "../ui/PoliticalLog";
import NextLevelCard from "../ui/NextLevelCard";
import ToastStack from "../ui/ToastStack";
import { useGameStore } from "@/store/useGameStore";
import { Section, Bar } from "../ui/Primitives";
export default function Governance(){const {mode,militaryLoyalty,factionControl,advisors,achievements,saveSlot,loadSlot,month,mandateMonths}=useGameStore();const extreme=mode==='coup'||mode==='revolution';return <><TopBar/><main className="mx-auto max-w-[1800px] p-4"><MonthNav/><div className="grid gap-4 xl:grid-cols-[1fr_1.35fr_1fr]"><aside className="space-y-4"><ApprovalBreakdown/><IndicatorsGrid/>{extreme&&<Section title="War / conflict mode"><p>Military loyalty</p><Bar value={militaryLoyalty} color="var(--red)"/><p className="mt-2">Faction management</p><Bar value={factionControl} color="var(--prp)"/></Section>}<OpponentAttacks/></aside><section className="space-y-4"><EventCard/><PolicyAgenda/><ActionGrid/><Section title="Advisors"> <div className="grid gap-3 md:grid-cols-3">{advisors.map(a=><div key={a.id} className="rounded-xl bg-s1 p-3"><b>{a.role}: {a.name}</b><p className="text-sm text-muted">{a.tip}</p></div>)}</div></Section><Section title="Save / Load"><div className="flex gap-2">{[1,2,3].map(n=><button className="btn" key={n} onClick={()=>saveSlot(String(n))}>Save {n}</button>)}{[1,2,3].map(n=><button className="btn" key={`l${n}`} onClick={()=>loadSlot(String(n))}>Load {n}</button>)}</div></Section></section><aside className="space-y-4"><PollsPanel/><ParliamentPanel/><Section title="Election countdown"><p className="text-2xl font-cinzel text-gold2">{Math.max(0,mandateMonths-month)} months</p><p className="text-sm text-muted">Projected result follows current approval and live poll momentum.</p></Section><AlliancesPanel/><PoliticalLog/><Section title="Achievements"><div className="grid gap-2">{achievements.map(a=><div key={a.id} className={`rounded-xl p-2 ${a.unlocked?'bg-gold/15 text-gold2':'bg-s1 text-muted'}`}>🏅 {a.label}<p className="text-xs">{a.description}</p></div>)}</div></Section><NextLevelCard/></aside></div></main><ToastStack/></>}
