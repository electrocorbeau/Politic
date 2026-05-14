import { Policy } from "@/types";
export const policies: Policy[] = [
["wealth-tax","Economy","Targeted wealth tax","Finance public services with a tax on the richest households.",{approval:{worker:6,pop:3,biz:-7,elites:-4},indicators:{funds:10000,gdpGrowth:-.2}}],
["startup","Digital","National startup fund","Co-invest in AI, cybersecurity and digital public services.",{approval:{biz:6,elites:4,media:2},indicators:{funds:-9000,gdpGrowth:.4},delayedMonths:3}],
["police","Security","Community security plan","Hire officers and fund local prevention networks.",{approval:{military:5,pop:3,worker:1},indicators:{security:5,funds:-6000}}],
["schools","Education","Teacher salary pact","Raise teacher pay and modernize schools.",{approval:{worker:4,elites:2,pop:3},indicators:{funds:-7000,reputation:1},delayedMonths:3}],
["green-grid","Environment","Green grid acceleration","Fast-track renewable grids and home insulation.",{approval:{pop:2,media:3,biz:-1},indicators:{funds:-8000,gdpGrowth:.2,reputation:2},delayedMonths:3}],
["hospitals","Health","Hospital emergency rescue","Open beds and recruit nurses immediately.",{approval:{pop:5,worker:4,media:2},indicators:{funds:-10000}}],
["rent-cap","Housing","Emergency rent cap","Limit rent hikes in tense cities for one year.",{approval:{worker:6,pop:4,biz:-5},indicators:{security:1},triggerAttack:true}],
["defense","International","Defense readiness act","Modernize armed forces and civil resilience.",{approval:{military:7,biz:2,worker:-1},indicators:{funds:-11000,security:4,reputation:2}}],
["courts","Justice","Anti-corruption courts","Create fast courts for corruption and public procurement.",{approval:{media:4,elites:2,pop:3},indicators:{reputation:4,funds:-3000}}],
["labor","Social","Four-day-week pilot","Trial shorter work weeks in public agencies.",{approval:{worker:7,pop:2,biz:-4},indicators:{funds:-4000,gdpGrowth:-.1},delayedMonths:3}],
["taxcut","Economy","SME tax cut","Reduce taxes for small and medium businesses.",{approval:{biz:7,worker:1,elites:2},indicators:{funds:-9000,gdpGrowth:.3}}],
["media-law","Justice","Media pluralism law","Limit concentration and protect investigative reporting.",{approval:{media:6,pop:2,elites:-2},indicators:{reputation:2},triggerAttack:true}],
["rail","Environment","National rail renewal","Build regional lines and reduce car dependence.",{approval:{pop:3,worker:3,biz:1},indicators:{funds:-12000,gdpGrowth:.2},delayedMonths:3}],
["border","Security","Border technology package","Expand screening tech and asylum processing.",{approval:{military:4,pop:2,elites:-1},indicators:{security:3,funds:-5000}}],
["childcare","Social","Universal childcare credits","Lower family costs and increase workforce participation.",{approval:{pop:5,worker:4,biz:1},indicators:{funds:-8500,unemployment:-.2},delayedMonths:3}],
["privacy","Digital","Digital privacy charter","Restrict data brokers and impose algorithm audits.",{approval:{media:2,elites:3,pop:2,biz:-2},indicators:{reputation:2}}]
].map(([id,domain,name,description,effects])=>({id,domain,name,description,effects} as Policy));
