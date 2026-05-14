"use client";
import { useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";
export function useGameEffects() { const toasts = useGameStore(s=>s.toasts); const dismiss = useGameStore(s=>s.dismissToast); useEffect(()=>{ if(!toasts[0]) return; const t=setTimeout(()=>dismiss(toasts[0].id),4200); return()=>clearTimeout(t); },[toasts,dismiss]); }
