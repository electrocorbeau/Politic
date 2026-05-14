"use client";
import CountrySelect from "./components/screens/CountrySelect";
import PartySelect from "./components/screens/PartySelect";
import CharacterCreation from "./components/screens/CharacterCreation";
import ModeSelect from "./components/screens/ModeSelect";
import Governance from "./components/screens/Governance";
import { useGameStore } from "./store/useGameStore";

export default function Home(){const screen=useGameStore(s=>s.screen);if(screen==='country')return <CountrySelect/>;if(screen==='party')return <PartySelect/>;if(screen==='character')return <CharacterCreation/>;if(screen==='mode')return <ModeSelect/>;return <Governance/>;}
