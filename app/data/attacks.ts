import { OpponentAttack } from "@/types";
const a=(id:string,attacker:string,quote:string,segment:any,impact:number):OpponentAttack=>({id,attacker,quote,segment,impact,tone:"bad"});
export const attacks: OpponentAttack[] = [
a("opp1","Opposition leader","After {months} months, {lastName} has proven politics is not theatre — it is competence.","media",4),
a("far-right","Far-right party","{lastName} abandoned ordinary citizens and surrendered the streets.","military",4),
a("far-left","Far-left movement","President {lastName} protects markets, not workers.","worker",5),
a("press","Conservative press","The {lastName} administration is addicted to spectacle and short on results.","media",3),
a("unions","Trade unions","Our members cannot eat promises from {lastName}.","worker",4),
a("lobby","Business lobbies","Investors are losing faith in the uncertainty created by {lastName}.","biz",5),
a("traitor","Former ally turned traitor","I was inside the room: {lastName} ignores every warning.","elites",4),
a("anon","Anonymous whistleblower","Documents suggest {lastName}'s office manipulated the agenda.","media",5),
a("foreign","Foreign government via press","Officials abroad privately question whether {lastName} can be trusted.","elites",3),
a("mayors","Association of mayors","The capital lectures us while {lastName} starves local budgets.","pop",3),
a("students","Student coalition","{lastName} talks about the future while tuition and rent explode.","pop",4),
a("generals","Retired generals","Security institutions need clarity, not improvisation from {lastName}.","military",5),
a("bankers","Central bankers","Confidence is fragile and {lastName} keeps testing it.","biz",4),
a("tabloid","Sunday tabloid","The human side of power reveals troubling judgment by {lastName}.","media",4),
a("governor","Regional governor","After {months} months, our region has received only slogans.","pop",3),
a("ngo","Civil liberties NGO","Emergency powers under {lastName} are drifting toward abuse.","elites",3)
];
