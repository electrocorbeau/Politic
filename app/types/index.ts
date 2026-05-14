export type Screen = "country" | "party" | "character" | "mode" | "governance";
export type Ideology = "Left" | "Centre-left" | "Centre" | "Centre-right" | "Right" | "Far-right" | "Far-left" | "Green" | "Liberal" | "Conservative" | "Nationalist" | "Big tent";
export type XpLevel = "outsider" | "local" | "national" | "celebrity";
export type GameMode = "municipal" | "regional" | "legislative" | "presidential" | "coup" | "revolution";
export type EventCategory = "crisis" | "international" | "scandal" | "political" | "opportunity";
export type PolicyStatus = "pending" | "adopted" | "rejected";

export interface ApprovalSegments { pop: number; worker: number; biz: number; elites: number; military: number; media: number; }
export interface Indicators { gdpGrowth: number; unemployment: number; security: number; reputation: number; funds: number; network: number; }
export interface EffectSet { approval?: Partial<ApprovalSegments>; indicators?: Partial<Indicators>; reputation?: number; funds?: number; network?: number; triggerAttack?: boolean; delayedMonths?: number; }
export interface Party { id: string; name: string; ideology: Ideology | string; color: string; polling: number; seats: number; leader?: string; relationship?: number; }
export interface Country { id: string; flag: string; name: string; system: string; gdp: string; population: string; stability: number; parties: Party[]; totalSeats: number; }
export interface Character { firstName: string; lastName: string; age: number; region: string; education: string; career: string; xpLevel: XpLevel; }
export interface EventChoice { id: string; label: string; description: string; effects: EffectSet; }
export interface Event { id: string; category: EventCategory; title: string; description: string; choices: EventChoice[]; }
export interface Policy { id: string; domain: string; name: string; description: string; effects: EffectSet; status?: PolicyStatus; }
export interface OpponentAttack { id: string; attacker: string; quote: string; segment: keyof ApprovalSegments; impact: number; tone: "bad" | "warning"; }
export interface LogEntry { id: string; month: number; text: string; tone: "good" | "bad" | "neutral" | "warning"; }
export interface Advisor { id: string; role: "Economic" | "Communication" | "Security"; name: string; tip: string; }
export interface Toast { id: string; text: string; tone: "good" | "bad" | "neutral" | "warning"; }
export interface Achievement { id: string; label: string; description: string; unlocked: boolean; }
export interface SaveSlot { id: string; name: string; savedAt: string; state: Partial<GameState>; }
export interface GameState {
  screen: Screen;
  selectedCountry?: Country;
  selectedParty?: Party;
  character: Character;
  mode?: GameMode;
  month: number;
  mandateMonths: number;
  approval: ApprovalSegments;
  indicators: Indicators;
  currentEvent: Event;
  policies: Policy[];
  attacks: OpponentAttack[];
  log: LogEntry[];
  advisors: Advisor[];
  achievements: Achievement[];
  polls: Party[];
  militaryLoyalty: number;
  factionControl: number;
  toasts: Toast[];
}
