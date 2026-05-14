"use client";
import { useGameStore } from "@/store/useGameStore";
import { Bar } from "./Primitives";
const months=["January","February","March","April","May","June","July","August","September","October","November","December"];
export default function MonthNav(){const {month,mandateMonths,advanceMonth}=useGameStore();return <div className="card sticky top-[68px] z-30 mb-4 flex flex-wrap items-center justify-between gap-4 p-4"><div><h1 className="font-cinzel text-2xl font-bold">{months[(month-1)%12]} — Year {Math.floor((month-1)/12)+1}</h1><p className="text-sm text-muted">Mandate progress: {month} / {mandateMonths} months</p></div><div className="min-w-64 flex-1"><Bar value={(month/mandateMonths)*100} color="var(--gold2)" height="h-3"/></div><button onClick={advanceMonth} className="btn bg-gold text-black font-cinzel font-bold">Advance one month ▶</button></div>}
