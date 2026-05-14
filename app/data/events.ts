import { Event } from "@/types";
const ch=(id:string,label:string,description:string,effects:any)=>({id,label,description,effects});
export const events: Event[] = [
...[
["market-crash","crisis","Financial market crash","Banks freeze lending and household savings are under pressure."],
["flood","crisis","Major flood and earthquake","Emergency services are overwhelmed across several regions."],
["plant","crisis","Industrial plant closures","Manufacturing towns face layoffs and angry mayors demand help."],
["energy","crisis","Energy crisis","Power prices surge as reserves run low before winter."],
["housing","crisis","Housing crisis","Rents spike and young families flood the streets in protest."]].map(([id,category,title,description])=>({id,category:category as any,title,description,choices:[ch("stimulus","Emergency protection","Spend heavily to shield families and jobs.",{approval:{pop:5,worker:7,biz:-2,elites:-1},indicators:{funds:-12000,unemployment:-0.4,reputation:2}}),ch("market","Market confidence plan","Reassure investors with fiscal restraint.",{approval:{biz:6,elites:4,worker:-3,pop:-1},indicators:{gdpGrowth:.3,funds:-5000,reputation:1}}),ch("local","Delegate to regions","Let governors customize response and conserve capital.",{approval:{media:-2,pop:1,military:1},indicators:{funds:-2000,security:-2}})]})),
...[
["border-war","international","Armed conflict near borders","Troops mobilize nearby and allies expect a clear stance."],
["cyber","international","Cyberattack on national infrastructure","Hospitals and rail networks are disrupted by hostile hackers."],
["refugee","international","Regional war with refugee crisis","A wave of refugees arrives as fighting escalates."],
["trade-war","international","Trade war","Tariffs threaten exporters and supermarkets warn of price rises."],
["diplomatic","international","Diplomatic incident","A leaked recording insults a major power."]].map(([id,category,title,description])=>({id,category:category as any,title,description,choices:[ch("firm","Take a firm line","Project strength and rally security institutions.",{approval:{military:6,media:2,biz:-2},indicators:{security:3,reputation:2,funds:-5000}}),ch("mediate","Offer mediation","Host talks and seek a diplomatic win.",{approval:{elites:4,pop:2,media:3},indicators:{reputation:5,gdpGrowth:.1}}),ch("aid","Humanitarian package","Prioritize aid, shelter and civil society.",{approval:{worker:4,pop:3,military:-2},indicators:{funds:-8000,reputation:3}})]})),
...[
["financing","scandal","Illegal campaign financing revealed","Investigators uncover suspicious transfers from a shell company."],
["tabloids","scandal","Personal scandal in tabloids","Private rumors dominate front pages for a week."],
["leak","scandal","Whistleblower leak","Internal memos show aides gaming official statistics."],
["minister","scandal","Corruption accusation against minister","A key minister is accused of influence peddling."],
["donor","scandal","Tax evasion by party donor","A major donor is linked to offshore accounts."]].map(([id,category,title,description])=>({id,category:category as any,title,description,choices:[ch("transparency","Full transparency","Publish files and accept an inquiry.",{approval:{media:5,elites:2,biz:-1},indicators:{reputation:4,funds:-2000}}),ch("deny","Aggressive denial","Attack the story as partisan manipulation.",{approval:{media:-4,pop:-1,worker:1},indicators:{reputation:-4},triggerAttack:true}),ch("sacrifice","Fire a senior figure","Contain damage by removing a loyal ally.",{approval:{pop:2,elites:-3,media:2},indicators:{network:-4,reputation:1}})]})),
...[
["censure","political","Motion of censure","Opposition parties coordinate to topple your government."],
["strike","political","General strike","Unions call a national shutdown against your reforms."],
["coalition","political","Coalition partner threatens to leave","Your majority hinges on a public concession."],
["constitution","political","Constitutional crisis","Courts challenge a signature decree."],
["separatist","political","Regional separatist movement","A regional president demands a binding referendum."]].map(([id,category,title,description])=>({id,category:category as any,title,description,choices:[ch("compromise","Negotiate compromise","Trade concessions for stability.",{approval:{elites:3,pop:1,worker:2},indicators:{network:3,funds:-3000}}),ch("force","Force the vote","Dare opponents to bring you down.",{approval:{military:2,biz:2,media:-2},indicators:{reputation:2,security:-2}}),ch("people","Go directly to people","National address and rallies outside parliament.",{approval:{pop:4,media:3,elites:-2},indicators:{funds:-4000,network:1}})]})),
...[
["peace","opportunity","Historic peace deal mediation","Rivals invite you to broker a landmark agreement."],
["summit","opportunity","Major international summit to host","World leaders could gather in your capital."],
["olympics","opportunity","Olympic Games bid","A sports coalition asks you to back a bold bid."],
["nobel","opportunity","Nobel Prize nomination","Civil society nominates your reform platform."],
["statevisit","opportunity","State visit from major power","A strategic partner offers investment and ceremony."]].map(([id,category,title,description])=>({id,category:category as any,title,description,choices:[ch("invest","Go all in","Spend political capital for a generational win.",{approval:{pop:4,media:5,elites:4},indicators:{reputation:6,funds:-7000,gdpGrowth:.2}}),ch("prudent","Measured endorsement","Support it without overpromising.",{approval:{pop:2,biz:2},indicators:{reputation:2,funds:-2000}}),ch("skip","Focus domestic","Say the country has urgent local needs.",{approval:{worker:3,pop:1,media:-2},indicators:{funds:2000,reputation:-1}})]}))
];
