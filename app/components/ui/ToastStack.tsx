"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/useGameStore";
import { useGameEffects } from "@/hooks/useGameEffects";
export default function ToastStack(){useGameEffects();const {toasts,dismissToast}=useGameStore();return <div className="fixed bottom-4 right-4 z-50 space-y-2"><AnimatePresence>{toasts.slice(0,4).map(t=><motion.button key={t.id} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} exit={{opacity:0,y:24}} onClick={()=>dismissToast(t.id)} className="card block max-w-sm p-3 text-left shadow-2xl"><b className="text-gold2">{t.tone.toUpperCase()}</b><p className="text-sm">{t.text}</p></motion.button>)}</AnimatePresence></div>}
