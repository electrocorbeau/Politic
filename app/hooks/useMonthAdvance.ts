"use client";
import { useGameStore } from "@/store/useGameStore";
export const useMonthAdvance = () => useGameStore((s) => s.advanceMonth);
