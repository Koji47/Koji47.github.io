// Made from the Unity project's C# by tools/web-build. Do not edit: change the C# and convert again.
class BattleSim_Sim{
 rng=null;
 events=[];
 units=[];
 scratch=[];
 tick=0;
 gold=new Array(2).fill(0);
 held=new Array(2).fill(0);
 treasure=0;
 allItems=Roster.AllItems();
 constructor(seed){
this.rng=new Rng(seed);
}
 Execute(left,right,maxTicks){
this.Build(left,0);
this.Build(right,1);
for(let i=0;(i<this.units.length);i++){this.held[this.units[i].Side]=(this.held[this.units[i].Side]+this.units[i].Items.length);
}
for(let i=0;(i<this.units.length);i++){this.Fire(this.units[i],0,null);
}
this.ResolveDeaths();
let done=this.CheckEnd();
let attackers=[];
while((done==null&&(this.tick<maxTicks))){
this.tick++;
attackers.length=0;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(!u.Alive){continue;
}
if((u.Sleep>0)){
if(--u.Sleep===0){this.Emit(20,u.Id,u.Id,0);
}
continue;
}
u.Cooldown--;
if((u.Cooldown<=0)){
u.Cooldown=Math.max(1,Math.trunc((u.Interval*((100+(u.Chill*8))))/((100+u.Quick))));
attackers.push(u);
}
}
for(let i=0;(i<attackers.length);i++){this.DoAttack(attackers[i]);
}
if((this.tick%20)===0){this.TickAilments();
}
this.FireTimers$();
this.ResolveDeaths();
this.Rekindle();
done=this.CheckEnd();
}
let outcome=((done!=null)?done:this.Tiebreak());
let result=new BattleResult();
result.Outcome=outcome;
result.Ticks=this.tick;
result.SurvivorsLeft=this.CountAlive(0);
result.SurvivorsRight=this.CountAlive(1);
result.GoldLeft=this.gold[0];
result.GoldRight=this.gold[1];
result.TreasureLeft=this.treasure;
result.Events=this.events;
return result;
}
 static Append(source,extra){
let result=new Array((source.length+1)).fill(null);
S.copy(source,result,source.length);
result[source.length]=extra;
return result;
}
 Build(team,side){
let fielded=0;
for(let slot=0;(slot<9);slot++){
let def=team.Units[slot];
if(def==null){continue;
}
if((++fielded>6)){break;
}
let u=new BattleSim_Unit();
u.Id=((side*9)+slot);
u.Side=side;
u.Slot=slot;
u.Def=def;
u.Items=def.Items;
u.Hp=u.MaxHp=def.MaxHp;
u.Attack=def.Attack;
u.Interval=Math.max(1,def.AttackIntervalTicks);
u.Cooldown=u.Interval;
u.Alive=true;
this.units.push(u);
let teacher=Team.TeacherOf(team.Units,slot);
if((teacher<0)){continue;
}
u.Learned=team.Units[teacher].Strike;
u.LearnedPct=Rules.Learned(u.Learned,team.Units[teacher].StrikePct);
this.Emit(29,u.Id,((side*9)+teacher),u.Learned);
}
}
 DoAttack(attacker){
let enemySide=(attacker.Side===0?1:0);
let target=this.PickTarget(attacker,enemySide,null,0);
if(target==null){return;
}
let pct=(((100+BattleSim_Sim.Bonus(attacker,target,attacker.Def.Strike,attacker.Def.StrikePct))+BattleSim_Sim.Bonus(attacker,target,attacker.Learned,attacker.LearnedPct))+BattleSim_Sim.Exploit(attacker,target));
let dmg=Math.trunc((Math.max(1,attacker.Attack)*pct)/100);
attacker.Swings++;
if(((target.Dodges>0)&&(target.Sleep<=0))){
target.Dodges--;
this.Emit(25,attacker.Id,target.Id,target.Dodges);
this.HitOthers$Unit_Unit_Side_Int32(attacker,target,enemySide,dmg);
this.AddCharge(attacker,true);
return;
}
if(BattleSim_Sim.Blocks(target)){
this.Emit(18,attacker.Id,target.Id,0);
this.HitOthers$Unit_Unit_Side_Int32(attacker,target,enemySide,dmg);
if((attacker.Hp>0)){this.HitExtra(target,attacker,Math.max(1,target.Attack));
}
this.AddCharge(attacker,true);
return;
}
let main=(dmg+(target.Shock*5));
target.Hp=(target.Hp-main);
target.LastHitBy=attacker;
this.Emit(0,attacker.Id,target.Id,main);
if((target.Shock>0)){
target.Shock=0;
this.Emit(9,attacker.Id,target.Id,0);
}
this.HitOthers$Unit_Unit_Side_Int32(attacker,target,enemySide,dmg);
this.Fire(attacker,1,target);
if((target.Hp>0)){this.Fire(target,2,attacker);
}
this.AddCharge(attacker,true);
this.AddCharge(target,false);
}
 static Find(u,effect){
for(let i=0;(i<u.Def.Abilities.length);i++){if(u.Def.Abilities[i].Effect===effect){return u.Def.Abilities[i];
}
}
return null;
}
 static Blocks(u){
let parry=BattleSim_Sim.Find(u,23);
if((parry==null||(u.Sleep>0))){return false;
}
return (++u.Aimed%parry.Amount)===0;
}
 static Bonus(attacker,target,strike,pct){
let now=(strike===4?attacker.Swings===0:(strike===6?(attacker.Swings%3)===2:(strike===5&&((target.Hp*2)<target.MaxHp))));
return (now?(pct-100):0);
}
 static Exploit(attacker,target){
let exploit=BattleSim_Sim.Find(attacker,37);
if(exploit==null){return 0;
}
return (exploit.Amount*(((((((target.Burn>0)?1:0))+(((target.Poison>0)?1:0)))+(((target.Chill>0)?1:0)))+(((target.Shock>0)?1:0)))));
}
 HitOthers$Unit_Unit_Side_Int32(attacker,target,enemySide,dmg){
this.HitOthers$Unit_Unit_Side_Strike_Int32(attacker,target,enemySide,attacker.Def.Strike,Math.max(1,Math.trunc((dmg*attacker.Def.StrikePct)/100)));
this.HitOthers$Unit_Unit_Side_Strike_Int32(attacker,target,enemySide,attacker.Learned,Math.max(1,Math.trunc((dmg*attacker.LearnedPct)/100)));
}
 HitOthers$Unit_Unit_Side_Strike_Int32(attacker,target,enemySide,strike,dmg){
switch(strike){
case 1:this.HitExtra(attacker,this.PickTarget(attacker,enemySide,target,0),dmg);
break;
case 2:this.HitExtra(attacker,this.PickTarget(attacker,enemySide,target,(target.Row+1)),dmg);
break;
case 3:for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((((u.Side===enemySide&&u!==target)&&u.Alive)&&(u.Hp>0))&&u.Row===target.Row)){this.HitExtra(attacker,u,dmg);
}
}
break;
}
}
 HitExtra(attacker,victim,dmg){
if(victim==null){return;
}
victim.Hp=(victim.Hp-dmg);
victim.LastHitBy=attacker;
this.Emit(3,attacker.Id,victim.Id,dmg);
}
 TickAilments(){
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if((!u.Alive||(u.Hp<=0))){continue;
}
if((u.Burn>0)){
let dmg=(u.Burn*4);
u.Hp=(u.Hp-dmg);
this.Emit(10,u.Id,u.Id,dmg);
u.Burn=Math.trunc(u.Burn/2);
this.Emit(6,u.Id,u.Id,u.Burn);
}
if(((u.Poison>0)&&(u.Hp>0))){
let dmg=(u.Poison*1);
u.Hp=(u.Hp-dmg);
this.Emit(11,u.Id,u.Id,dmg);
}
}
}
 AddCharge(u,dealtAttack){
let t=u.Def.Transform;
if((((t==null||u.Transformed)||!u.Alive)||(u.Hp<=0))){return;
}
u.Charge=(u.Charge+(dealtAttack?t.ChargePerAttack:t.ChargePerHit));
if((u.Charge>=t.ChargeNeeded)){this.Transform(u,t);
}
}
 Transform(u,t){
u.Transformed=true;
u.MaxHp=(u.MaxHp+t.HpBonus);
u.Hp=(u.Hp+t.HpBonus);
u.Attack=(u.Attack+t.AttackBonus);
if((t.AttackIntervalTicks>0)){u.Interval=Math.max(1,t.AttackIntervalTicks);
}
u.Extra=t.AddedAbilities;
this.Emit(5,u.Id,u.Id,t.HpBonus);
this.Fire(u,4,null);
}
 Taunter(attacker,side){
let best=null;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if((((!u.Taunts||u.Side!==side)||!u.Alive)||(u.Hp<=0))){continue;
}
if((best==null||(Math.abs((u.Lane-attacker.Lane))<Math.abs((best.Lane-attacker.Lane))))){best=u;
}
}
return best;
}
 PickTarget(attacker,side,skip,fromRow){
if(skip==null){
let taunter=this.Taunter(attacker,side);
if(taunter!=null){return taunter;
}
}
let backFirst=attacker.Def.Targeting===1;
for(let step=0;(step<3);step++){
let row=(backFirst?(2-step):step);
if((row<fromRow)){continue;
}
let best=2147483647;
this.scratch.length=0;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((((u===skip||u.Side!==side)||!u.Alive)||(u.Hp<=0))||u.Row!==row)){continue;
}
let distance=Math.abs((u.Lane-attacker.Lane));
if((distance>best)){continue;
}
if((distance<best)){
best=distance;
this.scratch.length=0;
}
this.scratch.push(u);
}
if(this.scratch.length===1){return this.scratch[0];
}
if((this.scratch.length>1)){return this.scratch[this.rng.Next(this.scratch.length)];
}
}
return null;
}
 CollectLine(side,rear){
this.scratch.length=0;
let line=(rear?(-1):2147483647);
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((u.Side!==side||!u.Alive)||(u.Hp<=0))){continue;
}
if((rear?(u.Row>line):(u.Row<line))){
line=u.Row;
this.scratch.length=0;
}
if(u.Row===line){this.scratch.push(u);
}
}
}
 Fire(owner,trigger,other){
this.FireList(owner,trigger,other,owner.Def.Abilities);
this.FireList(owner,trigger,other,owner.Extra);
this.FireList(owner,trigger,other,owner.Granted);
}
 FireList(owner,trigger,other,abilities){
if(abilities==null){return;
}
for(let i=0;(i<abilities.length);i++){
let ab=abilities[i];
if(ab.Trigger!==trigger){continue;
}
this.Apply(owner,other,ab);
}
}
 Apply(owner,other,ab){
switch(ab.Effect){
case 7:case 8:case 9:case 10:if((other!=null&&(other.Hp>0))){this.Afflict(owner,other,ab.Effect,ab.Amount);
}
break;
case 18:if((other!=null&&(other.Hp>0))){this.HitExtra(owner,other,ab.Amount);
}
break;
case 19:this.AddDoubles(owner,ab.Amount);
break;
case 21:this.DrainBehind(owner,ab.Amount);
break;
case 22:owner.Cooldown=1;
break;
case 24:let strongest=this.StrongestEnemy(owner);
if((strongest==null||(strongest.Sleep>=ab.Amount))){break;
}
strongest.Sleep=ab.Amount;
this.Emit(20,owner.Id,strongest.Id,ab.Amount);
break;
case 27:owner.Taunts=true;
this.Emit(22,owner.Id,owner.Id,0);
break;
case 28:this.Quicken(owner,owner,ab.Amount);
break;
case 29:for(let i=0;(i<this.units.length);i++){if(((this.units[i].Side===owner.Side&&this.units[i].Alive)&&(this.units[i].Hp>0))){this.Quicken(owner,this.units[i],ab.Amount);
}
}
break;
case 31:if((other!=null&&(other.Hp>0))){this.HitExtra(owner,other,Math.max(1,Math.trunc((owner.Attack*ab.Amount)/100)));
}
break;
case 32:if((owner.Hp>0)){this.Heal(owner,owner,Math.max(1,Math.trunc((owner.Attack*ab.Amount)/100)));
}
break;
case 33:owner.Dodges=(owner.Dodges+ab.Amount);
this.Emit(24,owner.Id,owner.Id,owner.Dodges);
break;
case 34:let powder=BattleSim_Sim.Find(owner,15);
let blast=(ab.Amount+((powder==null?0:(powder.Amount*Math.min(10,owner.Items.length)))));
for(let i=0;(i<this.units.length);i++){if(((this.units[i].Side!==owner.Side&&this.units[i].Alive)&&(this.units[i].Hp>0))){this.HitExtra(owner,this.units[i],blast);
}
}
break;
case 35:if((owner.Hp>0)){this.GainHp(owner,owner,ab.Amount);
}
break;
case 36:let behind=this.Behind(owner);
if(behind!=null){this.BuffAttack(owner,behind,ab.Amount);
}
break;
case 40:let model=this.StrongestEnemy(owner);
if(model!=null){this.Conjure(owner,model,ab.Amount,true);
}
break;
case 41:let more=BattleSim_Sim.Find(owner,14);
this.MakeWave(owner,(ab.Amount+((more==null?0:(more.Amount*Math.min(30,this.held[owner.Side]))))));
break;
case 30:this.CopySkills(owner,ab.Amount);
break;
case 26:this.CollectLine(owner.Side,false);
for(let i=0;(i<this.scratch.length);i++){this.GainHp(owner,this.scratch[i],ab.Amount);
}
break;
case 25:owner.Tails++;
this.Emit(21,owner.Id,owner.Id,owner.Tails);
if((owner.Tails<9)){break;
}
owner.Tails=0;
for(let i=0;(i<this.units.length);i++){if(((this.units[i].Side!==owner.Side&&this.units[i].Alive)&&(this.units[i].Hp>0))){this.Afflict(owner,this.units[i],7,ab.Amount);
}
}
this.Emit(21,owner.Id,owner.Id,0);
break;
case 11:this.Earn(owner,ab.Amount);
break;
case 12:this.GainHp(owner,owner,(ab.Amount*Math.min(10,owner.Items.length)));
break;
case 13:this.BuffAttack(owner,owner,(ab.Amount*Math.min(10,owner.Items.length)));
break;
case 16:this.Pilfer(owner,ab.Amount);
break;
case 17:if(other==null){break;
}
let all=this.Sorted(other.Items);
for(let i=0;(i<all.length);i++){this.TakeItem(owner,other,all[i]);
}
other.Items=new Array(0).fill(null);
break;
case 0:if((owner.Hp>0)){this.Heal(owner,owner,ab.Amount);
}
break;
case 1:for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((u.Side===owner.Side&&u.Alive)&&(u.Hp>0))){this.Heal(owner,u,ab.Amount);
}
}
break;
case 5:this.CollectLine(owner.Side,false);
for(let i=0;(i<this.scratch.length);i++){this.Heal(owner,this.scratch[i],ab.Amount);
}
break;
case 6:this.CollectLine((owner.Side===0?1:0),true);
for(let i=0;(i<this.scratch.length);i++){
this.scratch[i].Hp=(this.scratch[i].Hp-ab.Amount);
this.scratch[i].LastHitBy=owner;
this.Emit(3,owner.Id,this.scratch[i].Id,ab.Amount);
}
break;
case 2:owner.Attack=(owner.Attack+ab.Amount);
this.Emit(2,owner.Id,owner.Id,ab.Amount);
break;
case 4:for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((u.Side!==owner.Side||!u.Alive)||(u.Hp<=0))){continue;
}
u.Attack=(u.Attack+ab.Amount);
this.Emit(2,owner.Id,u.Id,ab.Amount);
}
break;
case 3:let enemySide=(owner.Side===0?1:0);
this.scratch.length=0;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((u.Side===enemySide&&u.Alive)&&(u.Hp>0))){this.scratch.push(u);
}
}
if(this.scratch.length===0){break;
}
let victim=this.scratch[this.rng.Next(this.scratch.length)];
victim.Hp=(victim.Hp-ab.Amount);
victim.LastHitBy=owner;
this.Emit(3,owner.Id,victim.Id,ab.Amount);
break;
}
}
 static Might(u){
return Math.trunc((u.Def.MaxHp*u.Def.Attack)/Math.max(1,u.Def.AttackIntervalTicks));
}
 StrongestEnemy(owner){
let best=null;
for(let i=0;(i<this.units.length);i++){if(((this.units[i].Side!==owner.Side&&this.units[i].Alive)&&((best==null||(BattleSim_Sim.Might(this.units[i])>BattleSim_Sim.Might(best)))))){best=this.units[i];
}
}
return best;
}
 Quicken(source,target,pct){
if((target.Quick>=60)){return;
}
target.Quick=Math.min(60,(target.Quick+pct));
this.Emit(26,source.Id,target.Id,target.Quick);
}
 CopySkills(owner,count){
let copied=[];
while((copied.length<count)){
let ally=null;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if((((u.Side!==owner.Side||(u.Row>=owner.Row))||u.Def.Rarity===5)||copied.includes(u))){continue;
}
if(((ally==null||(u.Row>ally.Row))||((u.Row===ally.Row&&(Math.abs((u.Lane-owner.Lane))<Math.abs((ally.Lane-owner.Lane))))))){ally=u;
}
}
if(ally==null){return;
}
copied.push(ally);
let before=owner.Granted.length;
for(let i=0;(i<ally.Def.Abilities.length);i++){
let ab=ally.Def.Abilities[i];
if((((ab.Effect!==27&&ab.Effect!==30)&&ab.Effect!==20)&&ab.Effect!==38)){owner.Granted=BattleSim_Sim.Append(owner.Granted,ab);
}
}
if((owner.Granted.length>before)){this.Emit(23,owner.Id,ally.Id,0);
}
}
}
 Pilfer(owner,count){
let loot=[];
let from=[];
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(u.Side===owner.Side){continue;
}
loot.push(...this.Sorted(u.Items));
for(let k=0;(k<u.Items.length);k++){from.push(u);
}
}
for(let i=0;(i<count);i++){
if(loot.length===0){
this.TakeItem(owner,owner,this.allItems[1]);
continue;
}
let pick=this.rng.Next(loot.length);
this.TakeItem(owner,from[pick],loot[pick]);
loot.splice(pick,1);
from.splice(pick,1);
}
}
 Sorted(items){
let list=[];
for(let n=0;(n<this.allItems.length);n++){for(let i=0;(i<items.length);i++){if(items[i].Id===this.allItems[n].Id){list.push(items[i]);
}
}
}
return list;
}
 TakeItem(thief,from,item){
let number=0;
while(((number<this.allItems.length)&&this.allItems[number].Id!==item.Id)){number++;
}
if(number===this.allItems.length){return;
}
this.Emit(15,thief.Id,from.Id,number);
thief.MaxHp=(thief.MaxHp+item.HpBonus);
thief.Hp=(thief.Hp+item.HpBonus);
thief.Attack=(thief.Attack+item.AttackBonus);
if((item.SpeedPct>0)){this.Quicken(thief,thief,item.SpeedPct);
}
if(item.AddedAbilities.length===0){return;
}
let all=[...thief.Def.Abilities];
for(let i=0;(i<item.AddedAbilities.length);i++){OwnedUnit.Combine(all,item.AddedAbilities[i]);
}
thief.Def=thief.Def.With(all.slice());
for(let i=0;(i<item.AddedAbilities.length);i++){if(item.AddedAbilities[i].Trigger===0){this.Apply(thief,null,item.AddedAbilities[i]);
}
}
}
 FireTimers$(){
let count=this.units.length;
for(let i=0;(i<count);i++){
let u=this.units[i];
if(((!u.Alive||(u.Hp<=0))||(u.Sleep>0))){continue;
}
this.FireTimers$Unit_(u,u.Def.Abilities);
this.FireTimers$Unit_(u,u.Granted);
}
}
 FireTimers$Unit_(u,abilities){
for(let i=0;(i<abilities.length);i++){if((abilities[i].Trigger===6&&(this.tick%abilities[i].Every)===0)){this.Apply(u,null,abilities[i]);
}
}
}
 Conjure(owner,model,pct,withSkills){
let first=(owner.Side*9),slot=(-1);
for(let i=0;((i<9)&&(slot<0));i++){
let s=((((model.Id%9)+i))%9);
let taken=false;
for(let j=0;((j<this.units.length)&&!taken);j++){taken=this.units[j].Id===(first+s);
}
if(!taken){slot=s;
}
}
if((slot<0)){return;
}
let d=Object.assign(new UnitDef(),{Id:model.Def.Id,Faction:model.Def.Faction,Rarity:model.Def.Rarity,Role:model.Def.Role,Level:model.Def.Level,Targeting:model.Def.Targeting});
d.MaxHp=Math.max(1,Math.trunc((model.MaxHp*pct)/100));
d.Attack=Math.max(1,Math.trunc((model.Attack*pct)/100));
d.AttackIntervalTicks=model.Def.AttackIntervalTicks;
if(withSkills){
d.Strike=model.Def.Strike;
d.StrikePct=model.Def.StrikePct;
d.Abilities=BattleSim_Sim.Without(model.Def.Abilities,40);
d.Transform=model.Def.Transform;
}
let u=Object.assign(new BattleSim_Unit(),{Id:(first+slot),Side:owner.Side,Slot:slot,Def:d,Hp:d.MaxHp,MaxHp:d.MaxHp,Attack:d.Attack,Alive:true,Master:owner,Copy:true,Items:d.Items});
if(withSkills){
u.Learned=model.Learned;
u.LearnedPct=model.LearnedPct;
}
u.Interval=u.Cooldown=Math.max(1,d.AttackIntervalTicks);
this.units.push(u);
this.Emit(27,model.Id,u.Id,u.MaxHp);
}
 static Without(list,effect){
let rest=[];
for(let i=0;(i<list.length);i++){if(list[i].Effect!==effect){rest.push(list[i]);
}
}
return rest.slice();
}
 MakeWave(owner,amount){
this.CollectLine((owner.Side===0?1:0),false);
if(this.scratch.length===0){return;
}
let row=this.scratch[0].Row;
for(let i=0;(i<this.scratch.length);i++){this.HitExtra(owner,this.scratch[i],amount);
}
if(row===2){return;
}
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((u.Side===owner.Side||!u.Alive)||((u.Row!==row&&u.Row!==(row+1))))){continue;
}
u.Slot=(u.Slot+(u.Row===row?3:(-3)));
this.Emit(28,owner.Id,u.Id,u.Slot);
}
}
 Rekindle(){
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((u.Alive||u.Returns!==this.tick)||this.Partner(u)==null)){continue;
}
u.Alive=true;
u.Returns=0;
BattleSim_Sim.Recover(u,BattleSim_Sim.Find(u,42).Amount);
u.Cooldown=u.Interval;
this.Emit(17,u.Id,u.Id,u.Hp);
}
}
 Partner(u){
if(BattleSim_Sim.Find(u,42)==null){return null;
}
for(let i=0;(i<this.units.length);i++){if(((((this.units[i]!==u&&this.units[i].Side===u.Side)&&this.units[i].Alive)&&(this.units[i].Hp>0))&&BattleSim_Sim.Find(this.units[i],42)!=null)){return this.units[i];
}
}
return null;
}
 AfterDeath(u){
if(this.Partner(u)!=null){u.Returns=(this.tick+100);
}
let count=this.units.length;
for(let i=0;(i<count);i++){
let o=this.units[i];
if(!o.Alive){continue;
}
if((((o.Side===u.Side&&(o.Hp>0))&&!u.Copy)&&!o.Copy)){this.Fire(o,7,null);
}
if(o.Master===u){
o.Hp=0;
o.LastHitBy=null;
}
else {if(((u.Master==null&&o.Side!==u.Side)&&(o.Hp>0))){
let raise=BattleSim_Sim.Find(o,39);
if(raise!=null){this.Conjure(o,u,raise.Amount,false);
}
}
}
}
}
 AddDoubles(owner,pct){
let slots=Team.PreferredSlots(owner.Def.Role);
let made=0;
for(let i=0;((i<slots.length)&&(made<2));i++){
let taken=false;
for(let j=0;((j<this.units.length)&&!taken);j++){taken=(this.units[j].Side===owner.Side&&this.units[j].Slot===slots[i]);
}
if(taken){continue;
}
made++;
let u=new BattleSim_Unit();
u.Id=((owner.Side*9)+slots[i]);
u.Side=owner.Side;
u.Slot=slots[i];
u.Def=Object.assign(new UnitDef(),{Id:owner.Def.Id,Faction:owner.Def.Faction,Rarity:owner.Def.Rarity,Role:owner.Def.Role});
u.Items=u.Def.Items;
u.Hp=u.MaxHp=Math.max(1,Math.trunc((owner.MaxHp*pct)/100));
u.Attack=Math.max(1,Math.trunc((owner.Attack*pct)/100));
u.Def.MaxHp=u.MaxHp;
u.Def.Attack=u.Attack;
u.Interval=u.Cooldown=u.Def.AttackIntervalTicks=owner.Interval;
u.Alive=true;
u.Copy=true;
u.Master=owner.Master;
this.units.push(u);
this.Emit(16,owner.Id,u.Id,u.MaxHp);
}
}
 Behind(owner){
let ally=null;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(((u.Side!==owner.Side||!u.Alive)||(u.Row<=owner.Row))){continue;
}
if(((ally==null||(u.Row<ally.Row))||((u.Row===ally.Row&&(Math.abs((u.Lane-owner.Lane))<Math.abs((ally.Lane-owner.Lane))))))){ally=u;
}
}
return ally;
}
 DrainBehind(owner,pct){
let ally=this.Behind(owner);
if(ally==null){return;
}
let hp=Math.min((ally.Hp-1),Math.trunc((ally.MaxHp*pct)/100)),attack=Math.trunc((ally.Attack*pct)/100);
ally.MaxHp=(ally.MaxHp-hp);
ally.Hp=(ally.Hp-hp);
ally.Attack=(ally.Attack-attack);
owner.MaxHp=(owner.MaxHp+hp);
owner.Hp=(owner.Hp+hp);
this.Emit(19,owner.Id,ally.Id,hp);
this.BuffAttack(owner,owner,attack);
}
 GainHp(source,target,amount){
if((amount<=0)){return;
}
target.MaxHp=(target.MaxHp+amount);
target.Hp=(target.Hp+amount);
this.Emit(13,source.Id,target.Id,amount);
}
 BuffAttack(source,target,amount){
if((amount<=0)){return;
}
target.Attack=(target.Attack+amount);
this.Emit(2,source.Id,target.Id,amount);
}
 Earn(owner,amount){
let side=owner.Side;
amount=Math.min(amount,(10-this.gold[side]));
if((amount<=0)){return;
}
this.gold[side]=(this.gold[side]+amount);
this.Emit(12,owner.Id,owner.Id,amount);
}
 Afflict(source,target,ailment,stacks){
switch(ailment){
case 7:target.Burn=(target.Burn+stacks);
this.Emit(6,source.Id,target.Id,target.Burn);
break;
case 8:target.Poison=(target.Poison+stacks);
this.Emit(7,source.Id,target.Id,target.Poison);
break;
case 10:target.Shock=(target.Shock+stacks);
this.Emit(9,source.Id,target.Id,target.Shock);
break;
case 9:if((target.Chill>=5)){break;
}
target.Chill=Math.min(5,(target.Chill+stacks));
this.Emit(8,source.Id,target.Id,target.Chill);
break;
}
}
 Heal(source,target,amount){
let healed=Math.min(amount,(target.MaxHp-target.Hp));
if((healed<=0)){return;
}
target.Hp=(target.Hp+healed);
this.Emit(1,source.Id,target.Id,healed);
}
 ResolveDeaths(){
let any=false;
do{
any=false;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if((u.Alive&&(u.Hp<=0))){
let back=(u.Revived?null:BattleSim_Sim.Find(u,20));
if(back!=null){
u.Revived=true;
BattleSim_Sim.Recover(u,back.Amount);
this.Emit(17,u.Id,u.Id,u.Hp);
continue;
}
if(this.CalledBack(u)){continue;
}
u.Alive=false;
any=true;
this.Emit(4,u.Id,u.Id,0);
let by=u.LastHitBy;
if((((by!=null&&by.Side!==u.Side)&&by.Def.Faction===7)&&!u.Copy)){
if(by.Side===0){this.treasure++;
}
this.Emit(14,by.Id,u.Id,1);
}
if((((by!=null&&by.Side!==u.Side)&&by.Alive)&&(by.Hp>0))){this.Fire(by,5,u);
}
this.Fire(u,3,null);
this.AfterDeath(u);
}
}
}
while(any);
}
 CalledBack(u){
if(u.Copy){return false;
}
for(let i=0;(i<this.units.length);i++){
let o=this.units[i];
let call=(((((o===u||o.Side!==u.Side)||o.Called)||!o.Alive)||(o.Hp<=0))?null:BattleSim_Sim.Find(o,38));
if(call==null){continue;
}
o.Called=true;
BattleSim_Sim.Recover(u,call.Amount);
this.Emit(17,o.Id,u.Id,u.Hp);
return true;
}
return false;
}
 static Recover(u,pct){
u.Hp=Math.max(1,Math.trunc((u.MaxHp*Math.min(100,pct))/100));
u.Burn=u.Poison=u.Chill=u.Shock=u.Sleep=0;
}
 CheckEnd(){
let l=this.CountAlive(0);
let r=this.CountAlive(1);
if((l===0&&r===0)){return 2;
}
if(l===0){return 1;
}
if(r===0){return 0;
}
return null;
}
 Tiebreak(){
let l=0,r=0;
for(let i=0;(i<this.units.length);i++){
let u=this.units[i];
if(!u.Alive){continue;
}
if(u.Side===0){l=(l+u.Hp);
}
else {r=(r+u.Hp);
}
}
if((l>r)){return 0;
}
if((r>l)){return 1;
}
return 2;
}
 CountAlive(side){
let n=0;
for(let i=0;(i<this.units.length);i++){
if((this.units[i].Side===side&&this.units[i].Alive)){n++;
}
}
return n;
}
 Emit(type,source,target,amount){
let e=new BattleEvent();
e.Tick=this.tick;
e.Type=type;
e.SourceId=source;
e.TargetId=target;
e.Amount=amount;
this.events.push(e.$c());
}
}
class BattleSim_Unit{
 Id=0;
 Side=0;
 Slot=0;
 Def=null;
 Hp=0;
 MaxHp=0;
 Attack=0;
 Cooldown=0;
 Interval=0;
 Charge=0;
 Transformed=false;
 Extra=null;
 Granted=new Array(0).fill(null);
 Alive=false;
 Swings=0;
 Learned=0;
 LearnedPct=0;
 LastHitBy=null;
 Items=null;
 Burn=0;
 Poison=0;
 Chill=0;
 Shock=0;
 Sleep=0;
 Tails=0;
 Aimed=0;
 Revived=false;
 Called=false;
 Copy=false;
 Taunts=false;
 Quick=0;
 Dodges=0;
 Master=null;
 Returns=0;
 get Lane(){
return Team.LaneOf(this.Slot);
}
 get Row(){
return Team.RowOf(this.Slot);
}
}
class BattleSim{
 static Run(left,right,seed,maxTicks){
if(left==null){throw new Error("new ArgumentNullException(\u0022left\u0022)");
}
if(right==null){throw new Error("new ArgumentNullException(\u0022right\u0022)");
}
return new BattleSim_Sim(seed).Execute(left,right,maxTicks);
}
}
class EventRules{
 static bossPct=[405,465,525];
 static BossPct(difficulty){
return EventRules.bossPct[difficulty];
}
 static BossGold(stage,difficulty){
return ([12,16,20][difficulty]+(stage*[4,5,6][difficulty]));
}
 static BossItems(stage,difficulty){
return (difficulty===0?0:((Math.trunc((((stage+difficulty)+1))/2)+difficulty)-1));
}
 static TanukiGold(stage){
return (3+stage);
}
 static TanukiItems(stage){
return (2+Math.trunc(stage/2));
}
 static BlessingGold(stage){
return (32+(stage*9));
}
 static SpringTeamHp(stage){
return (10+(stage*7));
}
 static SpringTeamAttack(stage){
return (1+stage);
}
 static SpringSoloHp(stage){
return (40+(stage*26));
}
 static SpringSoloAttack(stage){
return (5+(stage*3));
}
 static ghost=[0,15,25,35,45];
 static GhostPct(lantern){
return EventRules.ghost[lantern];
}
 static LanternGold(stage,lantern){
return (lantern===0?(8+(stage*3)):(12+(stage*4)));
}
 static LanternItems(stage,lantern){
return (lantern===2?(1+Math.trunc(stage/2)):4);
}
 static RelicItems(stage){
return ((stage>=2)?4:3);
}
 static RelicCost(stage){
return (24+(stage*5));
}
 static heroOdds=[[100,0,0],[85,15,0],[62,33,5],[40,45,15]];
 static HeroOdds(stage,r){
return ((r<3)?0:EventRules.heroOdds[stage][(r-3)]);
}
 static IsFight(k){
return ((k<=2)||k===7);
}
 static Plan(rng){
let calm=[...[3,4,5,6]];
let plan=new Array(4).fill(0);
for(let i=0;(i<plan.length);i=(i+2)){
let pick=rng.Next(calm.length);
plan[i]=calm[pick];
calm.splice(pick,1);
}
plan[1]=0;
plan[3]=(rng.Next(2)===0?1:2);
return plan;
}
 static A(t,e,amount){
return Object.assign(new AbilityDef(),{Trigger:t,Effect:e,Amount:amount});
}
 static B(id,title,hp,atk,interval,strike,strikePct,abilities){
return Object.assign(new BossDef(),{Id:id,Title:title,Unit:Object.assign(new UnitDef(),{Id:id,Rarity:4,Role:0,MaxHp:hp,Attack:atk,AttackIntervalTicks:interval,Strike:strike,StrikePct:strikePct,Abilities:abilities})});
}
 static Bosses(){
return [EventRules.B("Shuten","The drunken oni king",446,19,22,3,60,[EventRules.A(1,2,3)]),EventRules.B("Jorogumo","The spider empress",388,19,17,0,0,[EventRules.A(0,19,20),EventRules.A(1,8,3)]),EventRules.B("Gashadokuro","The starving skeleton",400,30,26,0,0,[EventRules.A(5,0,60),EventRules.A(3,20,30)]),EventRules.B("Raijin","The thunder god",331,14,12,1,100,[EventRules.A(1,10,1)]),EventRules.B("Yuki-onna","The snow queen",424,25,18,0,0,[EventRules.A(0,24,80),EventRules.A(2,9,1)]),EventRules.B("Orochi","The eight-headed serpent",391,15,24,3,100,[EventRules.A(1,6,9)])];
}
 static AtStrength(u,pct){
return Object.assign(new UnitDef(),{Id:u.Id,Rarity:u.Rarity,Role:u.Role,Faction:u.Faction,Targeting:u.Targeting,Strike:u.Strike,StrikePct:u.StrikePct,MaxHp:Math.trunc((u.MaxHp*pct)/100),Attack:Math.max(1,Math.trunc((u.Attack*pct)/100)),AttackIntervalTicks:u.AttackIntervalTicks,Abilities:OwnedUnit.Scaled(u.Abilities,pct)});
}
 static Tanuki(stage){
return Object.assign(new UnitDef(),{Id:"Golden Tanuki",Rarity:4,Role:0,MaxHp:10500,Attack:(6+(stage*4)),AttackIntervalTicks:24});
}
}
class RunEvent{
 Kind=0;
 Stage=0;
 Bosses=null;
 Rival=null;
 Lit=0;
 Rematch=false;
}
class BossDef{
 Id=null;
 Title=null;
 Unit=null;
}
const EventKind={0:'BossHunt',1:'TreasureTanuki',2:'Duel',3:'Blessing',4:'HotSprings',5:'Lanterns',6:'BlackMarket',7:'FinalBoss'};
class FinalBoss{
 Id=null;
 Title=null;
 Does=null;
 Tip=null;
 Units=null;
 ToTeam(){
let t=new Team();
if(this.Units.length===1){t.Units[1]=this.Units[0];
}
else {for(let i=0;(i<this.Units.length);i++){t.Units[(i*2)]=this.Units[i];
}
}
return t;
}
 static ForSeed(seed){
let all=FinalBoss.All();
return all[Number(((seed%BigInt(all.length))))];
}
 static A(t,e,amount,seconds){
return Object.assign(new AbilityDef(),{Trigger:t,Effect:e,Amount:amount,Every:(seconds*20)});
}
 static U(id,hp,attack,interval,strike,strikePct,abilities){
return Object.assign(new UnitDef(),{Id:id,Rarity:5,Role:0,MaxHp:hp,Attack:attack,AttackIntervalTicks:interval,Strike:strike,StrikePct:strikePct,Abilities:abilities});
}
 static All(){
return [Object.assign(new FinalBoss(),{Id:"Hollow Shogun",Title:"The armour that would not die",Does:"Every hero you lose stands up again on his side. They are weaker and have no skills, and they fall when he does.",Tip:"Keep everyone alive. Healing, health and one good shield at the front beat a team that trades blows.",Units:[FinalBoss.U("Hollow Shogun",7600,215,20,3,60,[FinalBoss.A(0,39,60,0)])]}),Object.assign(new FinalBoss(),{Id:"Mirror Empress",Title:"Your best hero, against you",Does:"She makes a reflection of your strongest hero, with all their skills and items. It breaks when she falls. She also turns every fourth attack back.",Tip:"Spread your items out. The more one hero carries, the more she steals.",Units:[FinalBoss.U("Mirror Empress",3750,97,18,0,0,[FinalBoss.A(0,40,70,0),FinalBoss.A(2,23,4,0)])]}),Object.assign(new FinalBoss(),{Id:"Clockwork Daimyo",Title:"Lord of the thousand gears",Does:"He starts slowly. Every three seconds another gear breaks loose, and he hits harder and faster.",Tip:"Finish him early. Slowing him buys time, and heroes who strike hard from the first second do best.",Units:[FinalBoss.U("Clockwork Daimyo",10100,170,28,2,50,[FinalBoss.A(6,28,15,3),FinalBoss.A(6,2,46,3)])]}),Object.assign(new FinalBoss(),{Id:"Ryujin",Title:"King of the tides",Does:"Every four seconds a wave hits your front line, then swaps it with the line behind. Whoever you kept safe is now at the front.",Tip:"Put someone sturdy in the middle line too, or leave it empty so nobody fragile is washed forward.",Units:[FinalBoss.U("Ryujin",9500,235,22,1,60,[FinalBoss.A(6,41,147,4)])]}),Object.assign(new FinalBoss(),{Id:"The Eclipse",Title:"Sun and moon, bound together",Does:"Two fighters. The sun burns and the moon slows. When one falls, the other brings it back five seconds later.",Tip:"Bring them down together. Attacks that hit a whole line or a second enemy are perfect.",Units:[FinalBoss.U("Taiyo",4650,136,16,0,0,[FinalBoss.A(1,7,9,0),FinalBoss.A(0,42,50,0)]),FinalBoss.U("Tsuki",5350,157,24,0,0,[FinalBoss.A(1,9,1,0),FinalBoss.A(0,42,50,0)])]})];
}
}
class Ghost{
 Day=0;
 Mode=0;
 Rating=0;
 Run=0;
 Units=new Array(9).fill(null);
 static Write(run,mode,rating,runNumber){
let heroes="";
for(let i=0;(i<9);i++){
let u=run.Units[i];
if(u==null){continue;
}
heroes+=((((((((((((heroes===""?"":";"))??'')+i)+",")+(u.Base.Id??''))+",")+u.Level)+",")+(Ghost.GiftPath(u)??''))+",")+(Ghost.ItemList(u)??''));
}
return (heroes===""?"":((((((((("2|"+run.Day)+"|")+mode)+"|")+rating)+"|")+runNumber)+"|")+(heroes??'')));
}
 static Read(line){
if(!line){return null;
}
let p=line.split("|");
if((p.length!==6||p[0]!=="2")){return null;
}
let g=Object.assign(new Ghost(),{Day:Ghost.Number(p[1]),Mode:Ghost.Number(p[2]),Rating:Ghost.Number(p[3]),Run:Ghost.Number(p[4])});
let heroes=p[5].split(";");
if((heroes.length>6)){return null;
}
for(let i=0;(i<heroes.length);i++){
let h=heroes[i].split(",");
if(h.length!==5){return null;
}
let slot=Ghost.Number(h[0]),level=Ghost.Number(h[2]);
let u=Object.assign(new OwnedUnit(),{Base:Ghost.Hero(h[1]),Level:level});
if(((((((slot<0)||(slot>=9))||g.Units[slot]!=null)||u.Base==null)||(level<1))||(level>4))){return null;
}
if((!Ghost.Learn(u,h[3])||!Ghost.Equip(u,h[4]))){return null;
}
g.Units[slot]=u;
}
return g;
}
 ToTeam(){
let t=new Team();
for(let i=0;(i<this.Units.length);i++){if(this.Units[i]!=null){t.Units[i]=this.Units[i].ToDef();
}
}
return t;
}
 static Pick(lines,mode,rating,met,rng){
let best=[];
let least=2147483647;
for(let i=0;(i<lines.length);i++){
let g=Ghost.Read(lines[i]);
if(g==null){continue;
}
let distance=(((g.Mode===mode?0:10000))+(Ghost.Band((g.Rating-rating))*1000));
for(let j=0;(j<met.length);j++){if(met[j]===g.Run){distance++;
}
}
if((distance>least)){continue;
}
if((distance<least)){
least=distance;
best.length=0;
}
best.push(lines[i]);
}
return (best.length===0?null:best[rng.Next(best.length)]);
}
 static StrengthPct(rivalPct){
return Math.min(100,Math.trunc((83*rivalPct)/100));
}
 static Band(gap){
gap=Math.abs(gap);
return ((gap<=200)?0:((gap<=500)?1:((gap<=1000)?2:3)));
}
 static Number(s){
let n=0;
return (((n=/^\d+$/.test(s)?+s:null)!=null)?n:(-1));
}
 static Hero(id){
let all=Roster.All();
for(let i=0;(i<all.length);i++){if(all[i].Id===id){return all[i];
}
}
return null;
}
 static GiftPath(u){
let path="";
let options=u.Base.Gifts;
for(let i=0;(i<u.Gifts.length);i++){
path+=((options[0].Id===u.Gifts[i].Id?"0":"1")??'');
options=u.Gifts[i].Upgrades;
}
return path;
}
 static Learn(u,path){
if((path.length>((u.Base.Gifts==null?0:2)))){return false;
}
for(let i=0;(i<path.length);i++){u.Gifts.push(u.GiftChoice((path.substr(i,1)==="0"?0:1)));
}
return true;
}
 static ItemList(u){
let all=Roster.AllItems();
let list="";
for(let i=0;(i<all.length);i++){
let n=0;
for(let j=0;(j<u.Items.length);j++){if(u.Items[j].Id===all[i].Id){n++;
}
}
if((n>0)){list+=((((((list===""?"":"/"))??'')+(all[i].Id??''))+"*")+n);
}
}
return list;
}
 static Equip(u,list){
if(list===""){return true;
}
let all=Roster.AllItems();
let parts=list.split("/");
for(let i=0;(i<parts.length);i++){
let item=parts[i].split("*");
let n=(item.length===2?Ghost.Number(item[1]):(-1));
if(((n<1)||(n>99))){return false;
}
for(let k=0;(k<all.length);k++){if(all[k].Id===item[0]){for(let j=0;(j<((all[k].Unique?1:n)));j++){u.Items.push(all[k]);
}
}
}
}
return true;
}
}
class HeroItem{
 Id=null;
 Unique=false;
 Blessing=false;
 HpBonus=0;
 AttackBonus=0;
 SpeedPct=0;
 AddedAbilities=new Array(0).fill(null);
}
class Ranked{
 static ModsFor(rating){
let pct=(100+Math.trunc(((rating-1000))/25));
return Object.assign(new RunMods(),{RivalPct:Math.max(70,Math.min(180,pct))});
}
}
class Rank{
 Name=null;
 From=0;
 static all=[Object.assign(new Rank(),{Name:"Initiate",From:0}),Object.assign(new Rank(),{Name:"Shadow",From:900}),Object.assign(new Rank(),{Name:"Blade",From:1100}),Object.assign(new Rank(),{Name:"Master",From:1300}),Object.assign(new Rank(),{Name:"Grandmaster",From:1500}),Object.assign(new Rank(),{Name:"Legend",From:1700})];
 static For(rating){
let best=Rank.all[0];
for(let i=0;(i<Rank.all.length);i++){if((rating>=Rank.all[i].From)){best=Rank.all[i];
}
}
return best;
}
 static After(rating){
for(let i=0;(i<Rank.all.length);i++){if((Rank.all[i].From>rating)){return Rank.all[i];
}
}
return null;
}
}
class Elo{
 static StageDay=[1,6,11];
 static StageWin=[1,3,5];
 static StageReached=[0,5,10];
 static StageOf(day){
let s=(Elo.StageDay.length-1);
while((day<Elo.StageDay[s])){s--;
}
return s;
}
 static WinPoints(run){
let points=0;
for(let i=0;(i<run.WinDays.length);i++){points=(points+Elo.StageWin[Elo.StageOf(run.WinDays[i])]);
}
return points;
}
 static StagePoints(run){
let points=0;
for(let i=0;(i<=Elo.StageOf(run.Day));i++){points=(points+Elo.StageReached[i]);
}
if((run.Wins>=(run.Mods.WinsToFinish-1))){points=(points+10);
}
if(run.Status===1){points=(points+(15+(5*((run.Lives-1)))));
}
return points;
}
 static Change(rating,run,runsPlayed){
let change=((Elo.WinPoints(run)+Elo.StagePoints(run))-35);
if((runsPlayed<5)){change=Math.trunc((change*150)/100);
}
return (Math.max(100,(rating+change))-rating);
}
}
class Twists{
 static All(){
return [Object.assign(new Twist(),{Name:"Fresh Faces",Text:"Four rerolls every day instead of one.",Mods:Object.assign(new RunMods(),{RerollsPerDay:4})}),Object.assign(new Twist(),{Name:"Glass Blades",Text:"Every hero on both teams has double attack.",Mods:Object.assign(new RunMods(),{AllAttackPct:200})}),Object.assign(new Twist(),{Name:"Market Day",Text:"Every item costs 2 gold less.",Mods:Object.assign(new RunMods(),{ItemDiscount:2})}),Object.assign(new Twist(),{Name:"Open Gates",Text:"One more hero to pick every day, but rivals are 25% stronger.",Mods:Object.assign(new RunMods(),{ExtraPicks:1,RivalPct:125})}),Object.assign(new Twist(),{Name:"True Colours",Text:"Most heroes on offer come from a faction you joined.",Mods:Object.assign(new RunMods(),{FactionPct:80})}),Object.assign(new Twist(),{Name:"Piggy Bank",Text:"Saved gold earns three times the interest, up to 15 a day.",Mods:Object.assign(new RunMods(),{InterestRate:3,MaxInterest:15})}),Object.assign(new Twist(),{Name:"Spoils of War",Text:"Every win earns a free item. You pick which.",Mods:Object.assign(new RunMods(),{ItemOnWin:true})}),Object.assign(new Twist(),{Name:"Last Stand",Text:"One life, 12 extra gold a day, and 12 wins to finish.",Mods:Object.assign(new RunMods(),{StartingLives:1,GoldPerDay:25,WinsToFinish:12})})];
}
 static ForDay(dayNumber){
let all=Twists.All();
return all[(((((dayNumber%all.length))+all.length))%all.length)];
}
}
class Twist{
 Name=null;
 Text=null;
 Mods=null;
}
class RunMods{
 RerollsPerDay=1;
 GoldPerDay=13;
 InterestRate=1;
 MaxInterest=5;
 ItemDiscount=0;
 ExtraPicks=0;
 FactionPct=40;
 StartingLives=3;
 WinsToFinish=15;
 ItemOnWin=false;
 AllHpPct=100;
 AllAttackPct=100;
 RivalPct=100;
}
const GameMode={0:'Casual',1:'Ranked'};
class Opponents{
 static Generate(day,rng){
let pool=Roster.All();
let size=Math.min(6,(2+day));
let level2Count=Math.min(5,Math.trunc(((day+1))/2));
let level3Count=Math.max(0,Math.trunc(((day-4))/3));
let itemCount=Opponents.ItemsOn(day);
let items=Roster.HeroItems();
let worn=[];
let tier=Opponents.TierOn(day);
let t=new Team();
for(let n=0;(n<size);n++){
let u=new OwnedUnit();
let want=((n%2)===0?0:1);
if((day===1&&n===2)){want=(rng.Next(2)===0?0:1);
}
do{
u.Base=Roster.Random(pool,(day===1?0:ShopTiers.Roll(tier,rng)),rng);
}
while((u.Base.Role!==want||((u.Base.Rarity===5&&Opponents.Has(t,u.Base.Id)))));
let slot=Opponents.FreeSlot(t,want);
for(let k=n;(k<itemCount);k=(k+size)){
let item=null;
do{
item=items[rng.Next(items.length)];
}
while((item.Unique&&worn.includes(item)));
worn.push(item);
u.Items.push(item);
}
u.Level=((1+(((n<level2Count)?1:0)))+(((n<level3Count)?1:0)));
u.Lessons=(day-1);
while(u.GiftWaiting){u.Gifts.push(u.GiftChoice(rng.Next(2)));
}
t.Units[slot]=u.ToDef();
}
return t;
}
 static ItemsOn(day){
return Math.trunc((((day-1))*((day+14)))/14);
}
 static TierOn(day){
return Math.min(16,(1+Math.trunc((((day-1))*75)/100)));
}
 static Has(t,id){
for(let i=0;(i<t.Units.length);i++){if((t.Units[i]!=null&&t.Units[i].Id===id)){return true;
}
}
return false;
}
 static FreeSlot(t,role){
let slots=Team.PreferredSlots(role);
for(let i=0;(i<slots.length);i++){if(t.Units[slots[i]]==null){return slots[i];
}
}
return 0;
}
}
class Rng{
 state=0n;
 constructor(seed){
this.state=seed;
}
 NextU32(){
{
this.state=BigInt.asUintN(64,this.state+11400714819323198485n);
let z=this.state;
z=BigInt.asUintN(64,((z^((z>>BigInt(30)))))*13787848793156543929n);
z=BigInt.asUintN(64,((z^((z>>BigInt(27)))))*10723151780598845931n);
z=(z^(z>>BigInt(31)));
return Number(BigInt.asUintN(32,((z>>BigInt(32)))));
}
}
 Next(maxExclusive){
if((maxExclusive<=0)){throw new Error("new ArgumentOutOfRangeException(\u0022maxExclusive\u0022)");
}
return ((this.NextU32()%maxExclusive));
}
}
class Roster{
 static A(trigger,effect,amount){
let a=new AbilityDef();
a.Trigger=trigger;
a.Effect=effect;
a.Amount=amount;
return a;
}
 static U(id,faction,rarity,role,hp,atk,interval,abilities){
let d=new UnitDef();
d.Id=id;
d.Faction=faction;
d.Rarity=rarity;
d.Role=role;
d.MaxHp=hp;
d.Attack=atk;
d.AttackIntervalTicks=interval;
d.Abilities=abilities;
return d;
}
 static Striking(d,strike,strikePct){
d.Strike=strike;
d.StrikePct=strikePct;
return d;
}
 static Every(seconds,effect,amount){
return Object.assign(new AbilityDef(),{Trigger:6,Effect:effect,Amount:amount,Every:(seconds*20)});
}
 static One(trigger,effect,amount){
return [Roster.A(trigger,effect,amount)];
}
 static Both(first,second){
return [first,second];
}
 static Grows(g,oneWay,another){
g.Upgrades=[oneWay,another];
return g;
}
 static Student(d,gifts){
d.Gifts=gifts;
return d;
}
 static PowersUp(d,charge,hp,atk,interval,added){
let forms=["Halofang","Halofang Radiant","Stormcub","Stormcub Tempest","Dawnling","Dawnling Zenith","Cometkit","Cometkit Nova","Galewing","Galewing Tempest","Sunhorn","Sunhorn Solstice"];
let form=d.Id;
for(let i=0;(i<forms.length);i=(i+2)){if(forms[i]===d.Id){form=forms[(i+1)];
}
}
d.Transform=Object.assign(new TransformDef(),{FormId:form,ChargeNeeded:charge,HpBonus:hp,AttackBonus:atk,AttackIntervalTicks:interval,AddedAbilities:added});
return d;
}
 static Random(pool,rarity,rng){
let n=0;
for(let i=0;(i<pool.length);i++){if(pool[i].Rarity===rarity){n++;
}
}
let pick=rng.Next(n);
for(let i=0;(i<pool.length);i++){if((pool[i].Rarity===rarity&&pick--===0)){return pool[i];
}
}
return pool[0];
}
 static All(){
let veilstep=Roster.U("Veilstep",1,3,1,135,42,16,[Roster.A(5,2,20)]);
veilstep.Targeting=1;
return [Roster.U("Nightsliver",1,0,1,75,19,19,[Roster.A(1,28,5)]),Roster.U("Ironveil",1,1,0,175,15,20,[Roster.A(2,2,2)]),Roster.U("Smokefang",1,2,1,125,31,18,[Roster.A(1,2,6)]),Roster.U("Umbraguard",1,2,0,185,23,20,[Roster.A(0,33,1),Roster.A(5,33,1)]),veilstep,Roster.U("Hushfall",1,4,0,275,29,16,[Roster.A(0,33,2),Roster.A(1,2,4),Roster.A(5,22,1)]),Roster.U("Lanternkeeper",2,0,0,140,13,20,[Roster.A(3,1,20)]),Roster.U("Boneferry",2,1,0,165,19,22,[Roster.A(3,4,8)]),Roster.U("Dirgecaller",2,2,1,135,42,20,[Roster.A(1,5,8)]),Roster.U("Stonevigil",2,2,0,240,29,22,[Roster.A(7,35,60)]),Roster.U("Gravewisp",2,3,1,170,53,20,[Roster.A(3,6,60)]),Roster.U("Mournbell",2,4,1,165,42,20,[Roster.A(0,38,50),Roster.A(1,1,6)]),Roster.PowersUp(Roster.U("Stormcub",3,0,0,115,13,20,[]),5,30,8,0,[]),Roster.PowersUp(Roster.U("Galewing",3,1,1,90,23,18,[]),4,15,5,12,[Roster.A(4,29,10)]),Roster.PowersUp(Roster.U("Cometkit",3,2,1,105,30,20,[]),4,25,14,0,[Roster.A(4,6,40)]),Roster.PowersUp(Roster.U("Sunhorn",3,2,0,165,20,20,[]),5,50,8,0,[Roster.A(4,26,30)]),Roster.PowersUp(Roster.U("Dawnling",3,3,1,125,32,18,[]),3,70,36,0,[Roster.A(1,0,12)]),Roster.PowersUp(Roster.U("Halofang",3,4,0,275,29,20,[]),5,80,14,16,[Roster.A(4,1,40)]),Roster.Student(Roster.U("Sparkpupil",4,0,1,55,17,18,[]),[Roster.Grows(Object.assign(new Gift(),{Id:"Static Palm",Abilities:Roster.One(0,4,2)}),Object.assign(new Gift(),{Id:"Full Circuit",Abilities:Roster.One(0,4,3)}),Object.assign(new Gift(),{Id:"Live Wire",Abilities:Roster.Both(Roster.A(0,4,2),Roster.A(5,4,4))})),Roster.Grows(Object.assign(new Gift(),{Id:"Double Tap",Abilities:Roster.One(1,18,7)}),Object.assign(new Gift(),{Id:"Triple Tap",Abilities:Roster.One(1,18,14)}),Object.assign(new Gift(),{Id:"Chain Spark",Strike:2,StrikePct:50,Abilities:Roster.One(1,18,7)}))]),Roster.Student(Roster.U("Prefectling",4,1,0,150,14,20,[]),[Roster.Grows(Object.assign(new Gift(),{Id:"Guard the Line",Abilities:Roster.One(0,26,12)}),Object.assign(new Gift(),{Id:"Shield Wall",Abilities:Roster.One(0,26,30)}),Object.assign(new Gift(),{Id:"Hold Together",Abilities:Roster.Both(Roster.A(0,26,12),Roster.A(2,1,2))})),Roster.Grows(Object.assign(new Gift(),{Id:"Over Here!",HpBonus:50,Abilities:Roster.One(0,27,1)}),Object.assign(new Gift(),{Id:"Stand Tall",HpBonus:120,Abilities:Roster.One(0,27,1)}),Object.assign(new Gift(),{Id:"Icy Stare",HpBonus:50,Abilities:Roster.Both(Roster.A(0,27,1),Roster.A(2,9,1))}))]),Roster.Student(Roster.U("Quillscholar",4,2,1,100,27,16,[Roster.A(1,2,1)]),[Roster.Grows(Object.assign(new Gift(),{Id:"Study Group",Abilities:Roster.One(0,29,8)}),Object.assign(new Gift(),{Id:"Cram Session",Abilities:Roster.One(0,29,15)}),Object.assign(new Gift(),{Id:"Pep Talk",Abilities:Roster.Both(Roster.A(0,29,8),Roster.A(1,29,1))})),Roster.Grows(Object.assign(new Gift(),{Id:"Copy Notes",Abilities:Roster.One(0,30,1)}),Object.assign(new Gift(),{Id:"Word for Word",Abilities:Roster.One(0,30,2)}),Object.assign(new Gift(),{Id:"Speed Reader",Abilities:Roster.Both(Roster.A(0,30,1),Roster.A(1,28,7))}))]),Roster.Student(Roster.U("Chalkward",4,2,0,205,23,22,[]),[Roster.Grows(Object.assign(new Gift(),{Id:"Boring Lecture",Abilities:Roster.One(0,24,40)}),Object.assign(new Gift(),{Id:"Double Period",Abilities:Roster.One(0,24,80)}),Object.assign(new Gift(),{Id:"Detention",Abilities:Roster.Both(Roster.A(0,24,40),Roster.A(5,24,30))})),Roster.Grows(Object.assign(new Gift(),{Id:"Chalk Line",Abilities:Roster.One(0,36,8)}),Object.assign(new Gift(),{Id:"Bold Line",Abilities:Roster.One(0,36,18)}),Object.assign(new Gift(),{Id:"Extra Credit",Abilities:Roster.Both(Roster.A(0,36,8),Roster.A(2,36,1))}))]),Roster.Student(Roster.U("Vaultling",4,3,0,255,32,30,[Roster.A(2,0,7)]),[Roster.Grows(Object.assign(new Gift(),{Id:"Deep Breath",Abilities:Roster.One(2,0,4)}),Object.assign(new Gift(),{Id:"Iron Lungs",HpBonus:40,Abilities:Roster.One(2,0,8)}),Object.assign(new Gift(),{Id:"Not Done Yet",Abilities:Roster.Both(Roster.A(2,0,4),Roster.A(3,20,25))})),Roster.Grows(Object.assign(new Gift(),{Id:"Hit Back",Abilities:Roster.One(2,18,5)}),Object.assign(new Gift(),{Id:"Hit Harder",Abilities:Roster.One(2,18,12)}),Object.assign(new Gift(),{Id:"Ground Slam",Abilities:Roster.Both(Roster.A(2,18,5),Roster.A(2,34,2))}))]),Roster.Student(Roster.U("Valedictor",4,4,1,175,43,18,[]),[Roster.Grows(Object.assign(new Gift(),{Id:"Light Double",Abilities:Roster.One(0,40,30)}),Object.assign(new Gift(),{Id:"Perfect Double",Abilities:Roster.One(0,40,45)}),Object.assign(new Gift(),{Id:"Leading Light",Abilities:Roster.Both(Roster.A(0,40,30),Roster.A(5,4,8))})),Roster.Grows(Object.assign(new Gift(),{Id:"Prism Ray",Strike:3,StrikePct:35}),Object.assign(new Gift(),{Id:"Full Spectrum",Strike:3,StrikePct:70}),Object.assign(new Gift(),{Id:"Chain Reaction",Strike:3,StrikePct:35,Abilities:Roster.One(5,22,1)}))]),Roster.Striking(Roster.U("Twinsever",5,0,1,75,17,17,[]),1,50),Roster.Striking(Roster.U("Warpiercer",5,1,0,182,20,22,[]),2,70),Roster.Striking(Roster.U("Silentdraw",5,2,1,108,30,18,[]),4,300),Roster.Striking(Roster.U("Oathcleaver",5,2,0,215,32,24,[]),6,300),Roster.Striking(Roster.U("Petalfall",5,3,1,142,38,16,[]),5,200),Roster.Striking(Roster.U("Moonreaver",5,4,0,372,47,28,[]),3,100),Roster.U("Frostshackle",6,0,0,145,13,20,[Roster.A(1,9,1)]),Roster.U("Voltneedle",6,1,1,95,24,16,[Roster.A(1,10,1)]),Roster.U("Cinderhide",6,2,0,180,17,22,[Roster.A(2,7,4)]),Roster.U("Spiralhex",6,2,1,130,39,18,[Roster.A(1,37,35)]),Roster.U("Venomcoil",6,3,1,155,42,16,[Roster.A(1,8,6)]),Roster.U("Ruinweaver",6,4,0,385,41,22,[Roster.A(1,7,5),Roster.A(1,8,5),Roster.A(1,9,1)]),Roster.U("Coinsnatch",7,0,1,60,12,14,[Roster.A(0,16,1)]),Roster.U("Anchorjaw",7,1,0,165,19,26,[Roster.A(0,12,15)]),Roster.Striking(Roster.U("Hullbreaker",7,2,1,130,34,26,[Roster.A(0,13,3)]),3,60),Roster.U("Barrelbeard",7,2,0,190,18,24,[Roster.A(3,34,25),Roster.A(0,15,6)]),Roster.U("Saltwitch",7,3,1,180,40,18,[Roster.Every(5,41,40),Roster.A(0,14,2)]),Roster.U("Dreadmast",7,4,0,370,38,22,[Roster.A(5,17,1)]),Roster.U("Sun Wukong",8,5,0,285,34,20,[Roster.A(0,19,30),Roster.A(3,20,40)]),Roster.Striking(Roster.U("Lu Bu",9,5,0,375,42,26,[Roster.A(0,21,20),Roster.A(5,2,14),Roster.A(5,22,1)]),3,100),Roster.Striking(Roster.U("Musashi",10,5,0,255,35,18,[Roster.A(2,23,3)]),1,100),Roster.U("Tamamo",11,5,1,140,24,10,[Roster.A(0,24,60),Roster.A(1,25,10)])];
}
 static HeroItems(){
return [Object.assign(new HeroItem(),{Id:"Rice Ball",HpBonus:50}),Object.assign(new HeroItem(),{Id:"Whetstone",AttackBonus:8}),Object.assign(new HeroItem(),{Id:"Swift Tea",SpeedPct:12}),Object.assign(new HeroItem(),{Id:"Power Lens",AddedAbilities:Roster.One(1,2,3)}),Object.assign(new HeroItem(),{Id:"Cleaver of Echoes",AddedAbilities:Roster.One(1,31,20)}),Object.assign(new HeroItem(),{Id:"Twin-Fang Daggers",Unique:true,AddedAbilities:Roster.One(1,32,40)}),Object.assign(new HeroItem(),{Id:"Viper Vial",AddedAbilities:Roster.One(1,8,4)}),Object.assign(new HeroItem(),{Id:"Guardian Plate",AddedAbilities:Roster.One(2,18,8)}),Object.assign(new HeroItem(),{Id:"Frost Charm",Unique:true,AddedAbilities:Roster.One(2,9,1)}),Object.assign(new HeroItem(),{Id:"Stormveil Cloak",AddedAbilities:Roster.One(0,33,1)}),Object.assign(new HeroItem(),{Id:"Phoenix Feather",AddedAbilities:Roster.One(3,20,15)}),Object.assign(new HeroItem(),{Id:"Paper Bomb",AddedAbilities:Roster.One(3,34,20)}),Object.assign(new HeroItem(),{Id:"Wanderer's Sunhat",AddedAbilities:Roster.One(1,5,3)}),Object.assign(new HeroItem(),{Id:"Lucky Coin",AddedAbilities:Roster.One(0,11,3)})];
}
 static FactionItems(){
return [Object.assign(new HeroItem(),{Id:"Eclipse Tanto",Unique:true,AddedAbilities:Roster.Both(Roster.A(5,22,1),Roster.A(5,2,18))}),Object.assign(new HeroItem(),{Id:"Soul Lantern",Unique:true,AddedAbilities:Roster.Both(Roster.A(0,38,25),Roster.A(1,1,1))}),Object.assign(new HeroItem(),{Id:"Sunburst Sash",Unique:true,AddedAbilities:Roster.Both(Roster.Every(3,2,35),Roster.Every(3,0,70))}),Object.assign(new HeroItem(),{Id:"Top Student's Notes",Unique:true,AttackBonus:8,AddedAbilities:Roster.One(0,30,1)}),Object.assign(new HeroItem(),{Id:"Empty Scabbard",Unique:true,AddedAbilities:Roster.One(2,23,5)}),Object.assign(new HeroItem(),{Id:"Three-Curse Brazier",Unique:true,AddedAbilities:[Roster.A(1,7,4),Roster.A(1,8,6),Roster.A(1,9,1)]}),Object.assign(new HeroItem(),{Id:"Tidecaller Conch",Unique:true,AddedAbilities:[Roster.Every(4,41,90)]})];
}
 static FactionItem(f){
return Roster.FactionItems()[(f-1)];
}
 static Legend(f){
let all=Roster.All();
for(let i=0;(i<all.length);i++){if((all[i].Faction===f&&all[i].Rarity===4)){return all[i];
}
}
return null;
}
 static AllItems(){
let all=[...Roster.HeroItems()];
all.push(...Roster.FactionItems());
return all.slice();
}
 static StackingItems(){
let list=[];
let all=Roster.HeroItems();
for(let i=0;(i<all.length);i++){if(!all[i].Unique){list.push(all[i]);
}
}
return list.slice();
}
 static heroItemCost=[8,8,8,10,10,11,10,9,8,10,12,8,9,10];
 static Items(){
let list=[];
let items=Roster.HeroItems();
for(let i=0;(i<items.length);i++){list.push(Object.assign(new ItemDef(),{Id:items[i].Id,Kind:0,Cost:Roster.heroItemCost[i],Gives:items[i],Weight:12}));
}
list.push(Object.assign(new ItemDef(),{Id:"Merchant's Seal",Kind:1,Cost:18,Weight:14}));
list.push(Object.assign(new ItemDef(),{Id:"Peddler's Satchel",Kind:2,Cost:20,Weight:10}));
return list.slice();
}
}
class RunState{
 rng=null;
 pool=null;
 itemPool=null;
 rewardPool=null;
 uniquesBought=[];
 Day=0;
 Gold=0;
 Lives=0;
 Wins=0;
 WinDays=[];
 Status=0;
 Units=new Array(15).fill(null);
 Shop=new Array(6).fill(null);
 PicksLeft=0;
 Factions=[];
 Offer=null;
 devoted=false;
 loyalty=new Array(12).fill(0);
 LoyaltyTo(f){
return this.loyalty[f];
}
 Calls=[];
 Waiting=[];
 Arrived=null;
 get FactionPct(){
return (this.devoted?Math.max(50,this.Mods.FactionPct):this.Mods.FactionPct);
}
 Rewards=[];
 Log=[];
 LastPlayerTeam=null;
 LastOpponentTeam=null;
 LastBattleSeed=0n;
 Mods=null;
 Rerolls=0;
 LastIncome=0;
 LastInterest=0;
 LastEarned=0;
 Treasure=0;
 TierBonus=0;
 get Tier(){
return ShopTiers.ForDay(this.Day,this.TierBonus);
}
 InterestOn(gold){
return Math.min(this.Mods.MaxInterest,(Math.trunc(gold/10)*this.Mods.InterestRate));
}
 CanSell(u){
return (u.Since<this.Day);
}
 Event=null;
 FinalBoss=null;
 FinalBossBeaten=false;
 FinalBossSeen=false;
 finalBossMet=false;
 get FinalBossKnown(){
return (this.Day>=4);
}
 EventResult="";
 LastMaxTicks=600;
 eventPlan=null;
 LastResult=null;
 static $new1(seed){return new RunState(seed,null)}
 constructor(seed,mods){
this.Mods=(mods??new RunMods());
this.rng=new Rng(seed);
this.pool=Roster.All();
this.itemPool=Roster.Items();
this.rewardPool=Roster.StackingItems();
this.Lives=this.Mods.StartingLives;
this.Status=0;
this.FinalBoss=FinalBoss.ForSeed(seed);
this.eventPlan=EventRules.Plan(this.rng);
this.StartDay();
}
 StartDay(){
this.Day++;
let first=this.Day===1;
this.LastIncome=(this.Mods.GoldPerDay-((first?3:0)));
this.LastInterest=(first?0:this.InterestOn(this.Gold));
this.Gold=(this.Gold+(this.LastIncome+this.LastInterest));
this.Rerolls=(this.Rerolls+(this.Mods.RerollsPerDay+((first?1:0))));
this.PicksLeft=(RunRules.PicksOn(this.Day)+this.Mods.ExtraPicks);
if(first){this.Offer=this.MakeOffer(0);
}
this.LetIn();
this.FillShop();
if((this.Wins===(this.Mods.WinsToFinish-1)&&!this.FinalBossBeaten)){this.Event=Object.assign(new RunEvent(),{Kind:7,Stage:3,Rematch:this.finalBossMet});
}
else {if(((this.Day>1)&&(((this.Day-1))%3)===0)){this.Event=this.MakeEvent((Math.trunc(((this.Day-1))/3)-1));
}
}
}
 FillShop(){
this.OfferHeroes();
for(let i=4;(i<6);i++){this.PlaceItem(i);
}
}
 OfferHeroes(){
for(let i=0;(i<4);i++){this.Shop[i]=new ShopSlot();
}
if((this.PicksLeft<=0)){return;
}
for(let i=0;(i<4);i++){
let u=this.RandomHero();
this.Shop[i].Kind=1;
this.Shop[i].Unit=u;
}
}
 OnOffer(u){
for(let i=0;(i<4);i++){if(this.Shop[i].Unit===u){return true;
}
}
return false;
}
 RandomHero(){
let u=(((this.Factions.length>0)&&(this.rng.Next(100)<this.FactionPct))?this.RandomOf(this.Factions[this.rng.Next(this.Factions.length)]):null);
return (u??this.RandomForSale(ShopTiers.Roll(this.Tier,this.rng)));
}
 Sends(f,u){
return ((u.Faction===f&&!this.Finished(u))&&!this.OnOffer(u));
}
 RandomOf(f){
let byRarity=new Array(6).fill(null);
for(let r=0;(r<byRarity.length);r++){byRarity[r]=[];
}
for(let i=0;(i<this.pool.length);i++){if(this.Sends(f,this.pool[i])){byRarity[this.pool[i].Rarity].push(this.pool[i]);
}
}
let total=0;
for(let r=0;(r<byRarity.length);r++){if((byRarity[r].length>0)){total=(total+ShopTiers.Odds(this.Tier,r));
}
}
if(total===0){return null;
}
let pick=this.rng.Next(total);
for(let r=0;(r<byRarity.length);r++){
if(byRarity[r].length===0){continue;
}
pick=(pick-ShopTiers.Odds(this.Tier,r));
if((pick<0)){return byRarity[r][this.rng.Next(byRarity[r].length)];
}
}
return null;
}
 RandomForSale(rarity){
let anyone=(this.rng.Next(100)<3);
let left=[];
for(let away=0;(away<=5);away++){for(let side=1;(side>=(-1));side=(side-2)){
for(let i=0;(i<this.pool.length);i++){if(((this.pool[i].Rarity===(rarity+(away*side))&&!this.OnOffer(this.pool[i]))&&((anyone||!this.Finished(this.pool[i]))))){left.push(this.pool[i]);
}
}
if((left.length>0)){return left[this.rng.Next(left.length)];
}
}
}
return this.pool[0];
}
 Finished(u){
for(let i=0;(i<this.Units.length);i++){if(((this.Units[i]!=null&&this.Units[i].Base.Id===u.Id)&&(this.Units[i].Level>=3))){return true;
}
}
return false;
}
 IsUsable(item){
if((this.Day===1&&(this.CostOf(item)>10))){return false;
}
if(item.Kind===1){return (this.Tier<16);
}
for(let i=4;(i<6);i++){if((this.Shop[i]!=null&&this.Shop[i].Item===item)){return false;
}
}
return !this.uniquesBought.includes(item.Id);
}
 PlaceItem(slot){
let usable=[];
let total=0;
for(let i=0;(i<this.itemPool.length);i++){
if(!this.IsUsable(this.itemPool[i])){continue;
}
usable.push(this.itemPool[i]);
total=(total+this.itemPool[i].Weight);
}
let s=Object.assign(new ShopSlot(),{Kind:2});
let pick=this.rng.Next(total);
for(let i=0;((i<usable.length)&&s.Item==null);i++){
pick=(pick-usable[i].Weight);
if((pick<0)){s.Item=usable[i];
}
}
this.Shop[slot]=s;
}
 MakeOffer(best){
let left=[];
for(let i=0;(i<this.pool.length);i++){if(((this.pool[i].Rarity!==5&&!this.Factions.includes(this.pool[i].Faction))&&!left.includes(this.pool[i].Faction))){left.push(this.pool[i].Faction);
}
}
let o=Object.assign(new FactionOffer(),{Choices:new Array(3).fill(0),Heroes:new Array(3).fill(null),CanStay:(this.Factions.length>0)});
for(let i=0;(i<o.Choices.length);i++){
let pick=this.rng.Next(left.length);
o.Choices[i]=left[pick];
left.splice(pick,1);
let heroes=[];
for(let k=0;(k<this.pool.length);k++){if((this.pool[k].Faction===o.Choices[i]&&(this.pool[k].Rarity<=best))){heroes.push(this.pool[k]);
}
}
o.Heroes[i]=heroes.slice();
}
return o;
}
 JoinFaction(choice,hero){
if((this.Status!==0||this.Offer==null)){return ActionResult.Fail("No faction is waiting.");
}
if(((((choice<0)||(choice>=this.Offer.Choices.length))||(hero<0))||(hero>=this.Offer.Heroes[choice].length))){return ActionResult.Fail("No such hero.");
}
let u=this.Offer.Heroes[choice][hero];
let free=this.FirstFree(u);
if((free<0)){return ActionResult.Fail("No room: your party and bench are full.");
}
this.Factions.push(this.Offer.Choices[choice]);
this.Offer=null;
this.Units[free]=this.Recruit(u);
this.Units[free].Level=2;
this.Log.push(((((("Day "+this.Day)+": joined ")+Faction[u.Faction])+" with ")+(u.Id??'')));
this.MergeAll();
this.OfferHeroes();
return ActionResult.Done();
}
 StayWithFaction(){
if(((this.Status!==0||this.Offer==null)||!this.Offer.CanStay)){return ActionResult.Fail("There is nobody to stay with.");
}
this.Offer=null;
this.devoted=true;
this.PicksLeft=(this.PicksLeft+1);
this.Log.push(((("Day "+this.Day)+": stayed with ")+Faction[this.Factions[0]]));
this.OfferHeroes();
return ActionResult.Done();
}
 GhostsMet=[];
 LastGhost=null;
 EndDay(ghost){
if(this.Status!==0){return null;
}
if((this.Event!=null&&this.Event.Kind===7)){return this.FightFinalBoss();
}
this.Event=null;
this.Offer=null;
this.LastMaxTicks=600;
let mine=this.BuildTeam();
this.LastGhost=Ghost.Read(ghost);
if(this.LastGhost!=null){this.GhostsMet.push(this.LastGhost.Run);
}
let theirs=(this.LastGhost!=null?this.LastGhost.ToTeam():Opponents.Generate(this.Day,this.rng));
let rivalPct=(this.Day===1?100:(this.LastGhost!=null?Ghost.StrengthPct(this.Mods.RivalPct):this.Mods.RivalPct));
RunState.Scale(mine,this.Mods.AllHpPct,this.Mods.AllAttackPct);
RunState.Scale(theirs,Math.trunc((this.Mods.AllHpPct*rivalPct)/100),Math.trunc((this.Mods.AllAttackPct*rivalPct)/100));
let hi=BigInt(this.rng.NextU32());
let lo=BigInt(this.rng.NextU32());
let battleSeed=((BigInt.asUintN(64,hi<<BigInt(32)))|lo);
this.LastPlayerTeam=mine;
this.LastOpponentTeam=theirs;
this.LastBattleSeed=battleSeed;
let result=BattleSim.Run(mine,theirs,battleSeed,600);
this.LastResult=result;
this.TeachParty();
this.LastEarned=result.GoldLeft;
this.Gold=(this.Gold+this.LastEarned);
this.FillChest(result.TreasureLeft);
if(result.Outcome===0){
this.Wins++;
this.WinDays.push(this.Day);
if((this.Mods.ItemOnWin&&(this.Wins<this.Mods.WinsToFinish))){this.AddReward(1,null);
}
}
else {if(result.Outcome===1){this.Lives--;
}
}
this.Log.push((((((("Day "+this.Day)+": ")+Outcome[result.Outcome])+" after ")+result.Ticks)+" ticks"));
if((this.Lives<=0)){this.Status=2;
}
else {if((this.Wins>=this.Mods.WinsToFinish)){this.Status=1;
}
else {this.StartDay();
}
}
return result;
}
 BuildTeam(){
let t=new Team();
for(let i=0;(i<9);i++){
let u=this.Units[i];
if(u==null){continue;
}
t.Units[i]=u.ToDef();
}
return t;
}
 static Scale(t,hpPct,attackPct){
if((hpPct===100&&attackPct===100)){return;
}
for(let i=0;(i<t.Units.length);i++){
let u=t.Units[i];
if(u==null){continue;
}
u.MaxHp=Math.max(1,Math.trunc((u.MaxHp*hpPct)/100));
u.Attack=Math.max(1,Math.trunc((u.Attack*attackPct)/100));
let f=u.Transform;
if(f==null){continue;
}
u.Transform=Object.assign(new TransformDef(),{FormId:f.FormId,ChargeNeeded:f.ChargeNeeded,ChargePerAttack:f.ChargePerAttack,ChargePerHit:f.ChargePerHit,HpBonus:Math.trunc((f.HpBonus*hpPct)/100),AttackBonus:Math.trunc((f.AttackBonus*attackPct)/100),AttackIntervalTicks:f.AttackIntervalTicks,AddedAbilities:f.AddedAbilities});
}
}
 MakeEvent(stage){
let e=Object.assign(new RunEvent(),{Kind:this.eventPlan[(stage%this.eventPlan.length)],Stage:Math.min(3,stage)});
if(e.Kind===0){
let all=[...EventRules.Bosses()];
e.Bosses=new Array(3).fill(null);
for(let i=0;(i<3);i++){
let pick=this.rng.Next(all.length);
e.Bosses[i]=all[pick];
all.splice(pick,1);
}
}
else {if(e.Kind===2){
e.Rival=Object.assign(new OwnedUnit(),{Level:3});
do{
e.Rival.Base=Roster.Random(this.pool,ShopTiers.Roll(ShopTiers.ForDay(this.Day,1),this.rng),this.rng);
}
while(e.Rival.Base.Rarity===5);
let carries=this.rewardPool[this.rng.Next(this.rewardPool.length)];
for(let i=0;(i<12);i++){e.Rival.Items.push(carries);
}
}
}
return e;
}
 static EventNeedsTarget(kind,option){
return (((kind===2||((kind===3&&option===0)))||((kind===4&&option===1)))||((kind===6&&option===2)));
}
 EventCanTarget(option,u){
if((this.Event==null||u==null)){return false;
}
if(this.Event.Kind===3){return (u.Level<4);
}
if(this.Event.Kind===6){return (u.Base.Rarity<4);
}
return true;
}
 ChooseEvent(option,targetIndex){
if((this.Status!==0||this.Event==null)){return ActionResult.Fail("There is no event.");
}
let e=this.Event;
let s=e.Stage;
let target=null;
if(RunState.EventNeedsTarget(e.Kind,option)){
target=this.UnitAt(targetIndex);
if(!this.EventCanTarget(option,target)){return ActionResult.Fail("Choose a hero this can work on.");
}
}
switch(e.Kind){
case 0:if(((option<0)||(option>2))){return ActionResult.Fail("No such boss.");
}
if(this.FieldedCount===0){return ActionResult.Fail("Put a hero on the field first.");
}
this.Event=null;
this.FightBoss(e.Bosses[option],s,option);
break;
case 7:if(this.FieldedCount===0){return ActionResult.Fail("Put a hero on the field first.");
}
this.FightFinalBoss();
return ActionResult.Done();
case 1:if(this.FieldedCount===0){return ActionResult.Fail("Put a hero on the field first.");
}
this.Event=null;
this.FightTanuki(s);
break;
case 2:this.Event=null;
this.FightDuel(e,target);
break;
case 3:if(((option<0)||(option>2))){return ActionResult.Fail("No such blessing.");
}
this.Event=null;
if(option===0){this.EventResult=this.Raise(target);
}
else {if(option===1){this.EventResult=this.GiveHero(this.EventHero(s));
}
else {this.EventResult=this.GiveGold(EventRules.BlessingGold(s));
}
}
break;
case 4:if(((option<0)||(option>2))){return ActionResult.Fail("No such spring.");
}
this.Event=null;
if(option===0){
let soak=Object.assign(new HeroItem(),{Id:"Hot Spring",Blessing:true,HpBonus:EventRules.SpringTeamHp(s),AttackBonus:EventRules.SpringTeamAttack(s)});
for(let i=0;(i<this.Units.length);i++){if(this.Units[i]!=null){this.Units[i].Items.push(soak);
}
}
this.EventResult=(((("Every hero gains "+soak.HpBonus)+" health and ")+soak.AttackBonus)+" attack.");
}
else {if(option===1){
target.Items.push(Object.assign(new HeroItem(),{Id:"Deep Soak",Blessing:true,HpBonus:EventRules.SpringSoloHp(s),AttackBonus:EventRules.SpringSoloAttack(s)}));
this.EventResult=((((((target.Base.Id??'')+" gains ")+EventRules.SpringSoloHp(s))+" health and ")+EventRules.SpringSoloAttack(s))+" attack.");
}
else {if((this.Lives<this.Mods.StartingLives)){
this.Lives++;
this.EventResult="You feel whole again. One life is back.";
}
else {this.EventResult=this.GiveGold(30);
}
}
}
break;
case 5:if(option===0){
if((e.Lit>=5)){return ActionResult.Fail("Every lantern is lit.");
}
if((this.rng.Next(100)<EventRules.GhostPct(e.Lit))){
this.Event=null;
this.EventResult="A ghost! It blows out the lanterns and takes everything inside.";
break;
}
e.Lit++;
if((e.Lit<5)){
this.EventResult="";
return ActionResult.Done();
}
}
this.Event=null;
this.EventResult=this.OpenLanterns(s,e.Lit);
break;
case 6:if(option===0){
if((this.Lives<2)){return ActionResult.Fail("You cannot trade your last life.");
}
this.Event=null;
this.Lives--;
this.EventResult=("One life is gone. "+(this.GiveHero(this.RandomForSale(((s>=2)?5:4)))??''));
}
else {if(option===1){
if((this.Gold<EventRules.RelicCost(s))){return ActionResult.Fail("Not enough gold.");
}
this.Event=null;
this.Gold=(this.Gold-EventRules.RelicCost(s));
this.EventResult=this.GiveItems(EventRules.RelicItems(s));
}
else {if(option===2){
this.Event=null;
let before=target.Base.Id;
do{
target.Base=Roster.Random(this.pool,((target.Base.Rarity+1)),this.rng);
}
while(target.Base.Id===before);
target.Gifts.length=0;
this.EventResult=((((before??'')+" puts on the mask and becomes ")+(target.Base.Id??''))+"!");
this.MergeAll();
}
else {
this.Event=null;
this.EventResult=this.GiveGold(10);
}
}
}
break;
}
this.Log.push(((((("Day "+this.Day)+": ")+EventKind[e.Kind])+". ")+(this.EventResult??'')));
return ActionResult.Done();
}
 EventFight(mine,theirs,maxTicks){
RunState.Scale(mine,this.Mods.AllHpPct,this.Mods.AllAttackPct);
RunState.Scale(theirs,Math.trunc((this.Mods.AllHpPct*this.Mods.RivalPct)/100),Math.trunc((this.Mods.AllAttackPct*this.Mods.RivalPct)/100));
let hi=BigInt(this.rng.NextU32());
let lo=BigInt(this.rng.NextU32());
this.LastPlayerTeam=mine;
this.LastOpponentTeam=theirs;
this.LastBattleSeed=((BigInt.asUintN(64,hi<<BigInt(32)))|lo);
this.LastMaxTicks=maxTicks;
this.LastResult=BattleSim.Run(mine,theirs,this.LastBattleSeed,maxTicks);
this.Gold=(this.Gold+this.LastResult.GoldLeft);
this.FillChest(this.LastResult.TreasureLeft);
return this.LastResult;
}
 FillChest(treasure){
this.Treasure=(this.Treasure+treasure);
while((this.Treasure>=15)){
this.Treasure=(this.Treasure-15);
if(this.AddReward(1,null)){this.Rewards[(this.Rewards.length-1)].Chest=true;
}
}
}
 FightBoss(boss,stage,difficulty){
let t=new Team();
t.Units[1]=EventRules.AtStrength(boss.Unit,EventRules.BossPct(difficulty));
let r=this.EventFight(this.BuildTeam(),t,600);
this.TeachParty();
if(r.Outcome!==0){
this.EventResult=(((boss.Id??'')+" wins this time. No life lost. ")+(this.GiveGold(5)??''));
return;
}
this.EventResult=(((boss.Id??'')+" is beaten! ")+(this.GiveGold(EventRules.BossGold(stage,difficulty))??''));
if((difficulty>=1)){this.EventResult+=(" "+(this.GiveItems(EventRules.BossItems(stage,difficulty))??''));
}
if((difficulty>=2)){this.EventResult+=(" "+(this.GiveHero(this.EventHero(stage))??''));
}
if(stage===1){
this.Offer=this.MakeOffer(2);
this.EventResult+=" The factions have heard of you!";
}
}
 SeeFinalBoss(){
this.FinalBossSeen=true;
return ActionResult.Done();
}
 FightFinalBoss(){
this.Event=null;
this.finalBossMet=true;
let day=this.Day;
let r=this.EventFight(this.BuildTeam(),this.FinalBoss.ToTeam(),600);
this.TeachParty();
let words=null;
if(r.Outcome===0){
this.FinalBossBeaten=true;
words=(((((this.FinalBoss.Id??'')+" is beaten! One fight is left. ")+(this.GiveGold(40)??''))+" ")+(this.GiveItems(4)??''));
}
else {
if(r.Outcome===1){this.Lives--;
}
words=(r.Outcome===2?((this.FinalBoss.Id??'')+" withdraws, and will be back tomorrow."):((this.FinalBoss.Id??'')+" wins. You lose a life, and the boss will be back tomorrow."));
if((this.Lives<=0)){this.Status=2;
}
else {this.StartDay();
}
}
this.EventResult=words;
this.Log.push(((("Day "+day)+": final boss. ")+(words??'')));
return r;
}
 FightTanuki(stage){
let t=new Team();
t.Units[1]=EventRules.Tanuki(stage);
let r=this.EventFight(this.BuildTeam(),t,240);
this.TeachParty();
let max=this.LastOpponentTeam.Units[1].MaxHp,dealt=0;
for(let i=0;(i<r.Events.length);i++){
let e=r.Events[i].$c();
if(e.TargetId!==10){continue;
}
if((((e.Type===0||e.Type===3)||e.Type===10)||e.Type===11)){dealt=(dealt+e.Amount);
}
}
let tenths=Math.min(10,Math.trunc((dealt*10)/max));
this.EventResult=(((((tenths>=10)?"The tanuki drops the whole sack! ":(("You shook loose "+(tenths*10))+"% of the hoard. ")))??'')+(this.GiveGold((Math.max(1,tenths)*EventRules.TanukiGold(stage)))??''));
if((tenths>=10)){this.EventResult+=(" "+(this.GiveItems(EventRules.TanukiItems(stage))??''));
}
}
 FightDuel(e,hero){
let slot=Team.PreferredSlots(hero.Base.Role)[0];
let mine=new Team();
mine.Units[slot]=hero.ToDef();
let t=new Team();
t.Units[Team.PreferredSlots(e.Rival.Base.Role)[0]]=e.Rival.ToDef();
let r=this.EventFight(mine,t,600);
hero.Lessons++;
if(r.Outcome===0){this.EventResult=(((hero.Base.Id??'')+" wins the duel! ")+(this.Raise(hero)??''));
}
else {this.EventResult=(((e.Rival.Base.Id??'')+" wins the duel. No life lost. ")+(this.GiveGold(10)??''));
}
}
 Raise(u){
let id=u.Base.Id;
if((u.Level>=4)){
u.Items.push(Object.assign(new HeroItem(),{Id:"Mastery",Blessing:true,HpBonus:60,AttackBonus:12}));
return ((id??'')+" gains 60 health and 12 attack.");
}
u.Level++;
let words=((((id??'')+" rises to ")+u.Level)+" stars!");
this.MergeAll();
return words;
}
 EventHero(stage){
let n=this.rng.Next(100);
for(let r=3;(r<5);r++){
n=(n-EventRules.HeroOdds(stage,r));
if((n<0)){return this.RandomForSale(r);
}
}
return this.RandomForSale(5);
}
 OpenLanterns(stage,lit){
if(lit===0){return ("You leave the lanterns dark. "+(this.GiveGold(5)??''));
}
let gold=(EventRules.LanternGold(stage,0)+(((lit>=2)?EventRules.LanternGold(stage,1):0)));
let words=this.GiveGold(gold);
if((lit>=3)){words+=(" "+(this.GiveItems(EventRules.LanternItems(stage,2))??''));
}
if((lit>=4)){words+=(" "+(this.GiveHero(this.EventHero(stage))??''));
}
if((lit>=5)){words+=(" "+(this.GiveItems(EventRules.LanternItems(stage,4))??''));
}
return words;
}
 GiveGold(amount){
this.Gold=(this.Gold+amount);
return (("+"+amount)+" gold.");
}
 GiveItems(copies){
if(!this.AddReward(copies,null)){return this.GiveGold((copies*8));
}
return (copies===1?"You get an item to pick.":(("You get "+copies)+" of an item you pick."));
}
 GiveHero(u){
let words=(((Rarity[u.Rarity]+" ")+(u.Id??''))+" joins you!");
let free=this.FirstFree(u);
if((free>=0)){this.Units[free]=this.Recruit(u);
}
else {if((this.CountCopies(u.Id,1)>0)){this.FoldIn(u);
}
else {return ((((Rarity[u.Rarity]+" ")+(u.Id??''))+" finds no room in your party and bench. ")+(this.GiveGold(12)??''));
}
}
this.MergeAll();
return words;
}
 PickHero(slot,to){
if(this.Status!==0){return ActionResult.Fail("The run is over.");
}
if(((slot<0)||(slot>=4))){return ActionResult.Fail("No such shop slot.");
}
if((this.PicksLeft<=0)){return ActionResult.Fail("No picks left today.");
}
let u=this.Shop[slot].Unit;
let free=(this.CanJoinAt(u,to)?to:this.FirstFree(u));
if((free>=0)){this.Units[free]=this.Recruit(u);
}
else {if((this.CountCopies(u.Id,1)>0)){this.FoldIn(u);
}
else {return ActionResult.Fail("No room: your party and bench are full.");
}
}
this.PicksLeft--;
this.MergeAll();
if(this.Factions.includes(u.Faction)){this.EarnLoyalty(u.Faction);
}
this.OfferHeroes();
return ActionResult.Done();
}
 EarnLoyalty(f){
let now=++this.loyalty[f];
if(now===3){this.Calls.push(f);
}
else {if(now===6){this.Rewards.push(Object.assign(new ItemReward(),{Choices:[Roster.FactionItem(f)],Loyalty:true}));
}
else {if(now===10){
for(let i=0;(i<this.pool.length);i++){if((this.pool[i].Faction===f&&this.pool[i].Rarity===4)){this.Waiting.push(this.pool[i]);
}
}
this.LetIn();
}
}
}
}
 LetIn(){
while((this.Waiting.length>0)){
let u=this.Waiting[0];
let free=this.FirstFree(u);
if(((free<0)&&this.CountCopies(u.Id,1)===0)){return;
}
this.Waiting.splice(0,1);
this.GiveHero(u);
this.Arrived=u;
this.Log.push((((("Day "+this.Day)+": ")+(u.Id??''))+" joined for loyalty"));
}
}
 CallFaction(which){
if(((this.Status!==0||(which<0))||(which>=this.Factions.length))){return ActionResult.Fail("There is nobody to call.");
}
let f=this.Factions[which];
if(!this.Calls.includes(f)){return ActionResult.Fail("They have answered your call already.");
}
if((this.PicksLeft<=0)){return ActionResult.Fail("No picks left today. Call them tomorrow!");
}
let best=4;
while(ShopTiers.Odds(this.Tier,best)===0){best--;
}
let come=[];
for(let i=(this.pool.length-1);(i>=0);i--){if(((this.pool[i].Faction===f&&(this.pool[i].Rarity<=(best+1)))&&!this.Finished(this.pool[i]))){come.push(this.pool[i]);
}
}
if(come.length===0){return ActionResult.Fail("They have nobody left to send. You have them all at three stars!");
}
for(let i=0;(i<this.Calls.length);i++){if(this.Calls[i]===f){
this.Calls.splice(i,1);
break;
}
}
this.OfferHeroes();
for(let i=0;(i<4);i++){this.Shop[i].Unit=null;
}
for(let i=0;(i<4);i++){this.Shop[i].Unit=((i<come.length)?come[i]:this.RandomHero());
}
this.Log.push(((("Day "+this.Day)+": called on ")+Faction[f]));
return ActionResult.Done();
}
 FoldIn(u){
for(let i=0;(i<this.Units.length);i++){
if(((this.Units[i]==null||this.Units[i].Base.Id!==u.Id)||this.Units[i].Level!==1)){continue;
}
this.Absorb(this.Units[i],this.Recruit(u));
this.LevelledUp(this.Units[i]);
return;
}
}
 AddPick(){
this.PicksLeft++;
if(this.PicksLeft===1){this.OfferHeroes();
}
}
 SellUnit(index){
if(this.Status!==0){return ActionResult.Fail("The run is over.");
}
let u=this.UnitAt(index);
if(u==null){return ActionResult.Fail("Nothing to sell there.");
}
if(!this.CanSell(u)){return ActionResult.Fail(((u.Base.Id??'')+" only joined today. Tomorrow you can sell them for a pick."));
}
this.Units[index]=null;
this.AddPick();
this.LetIn();
return ActionResult.Done();
}
 Swap(a,b){
if(((((a<0)||(a>=this.Units.length))||(b<0))||(b>=this.Units.length))){return ActionResult.Fail("No such slot.");
}
if(((this.FieldedCount>=6)&&((this.EntersBoard(a,b)||this.EntersBoard(b,a))))){return ActionResult.Fail((("Only "+6)+" heroes can fight. Swap one out instead."));
}
if((this.DoublesMythical(a,b)||this.DoublesMythical(b,a))){return ActionResult.Fail((("There is only one "+(((this.DoublesMythical(a,b)?this.Units[a]:this.Units[b])).Base.Id??''))+". You already have one in your party."));
}
let tmp=this.Units[a];
this.Units[a]=this.Units[b];
this.Units[b]=tmp;
return ActionResult.Done();
}
 CostOf(item){
return Math.max(1,(item.Cost-this.Mods.ItemDiscount));
}
 Reroll(){
if(this.Status!==0){return ActionResult.Fail("The run is over.");
}
if((this.Rerolls<=0)){return ActionResult.Fail("No rerolls left. You get more tomorrow.");
}
this.Rerolls--;
this.FillShop();
return ActionResult.Done();
}
 static NeedsTarget(item){
return item.Kind===0;
}
 BuyItem(slot,targetIndex){
if(this.Status!==0){return ActionResult.Fail("The run is over.");
}
if(((slot<4)||(slot>=6))){return ActionResult.Fail("There is no item there.");
}
let item=this.Shop[slot].Item;
if((this.Gold<this.CostOf(item))){return ActionResult.Fail("Not enough gold.");
}
let target=null;
if(RunState.NeedsTarget(item)){
target=this.UnitAt(targetIndex);
if(target==null){return ActionResult.Fail("This item needs a creature to use it on.");
}
}
this.Gold=(this.Gold-this.CostOf(item));
this.Log.push(((("Day "+this.Day)+": used ")+(item.Id??'')));
switch(item.Kind){
case 0:target.Items.push(item.Gives);
if(item.Gives.Unique){this.uniquesBought.push(item.Id);
}
break;
case 1:this.TierBonus++;
break;
case 2:this.AddPick();
break;
}
this.PlaceItem(slot);
return ActionResult.Done();
}
 TakeReward(choice,heroIndex){
if(this.Rewards.length===0){return ActionResult.Fail("No prize is waiting.");
}
let w=this.Rewards[0];
if(((choice<0)||(choice>=w.Choices.length))){return ActionResult.Fail("No such item.");
}
let hero=(this.RewardHero()??this.UnitAt(heroIndex));
if(hero==null){return ActionResult.Fail("Choose a hero to give it to.");
}
for(let i=0;(i<w.Copies);i++){hero.Items.push(w.Choices[choice]);
}
this.Rewards.splice(0,1);
this.Log.push((((((("Day "+this.Day)+": ")+(hero.Base.Id??''))+" won ")+(w.Choices[choice].Id??''))+((((w.Copies>1)?(" x"+w.Copies):""))??'')));
return ActionResult.Done();
}
 RewardHero(){
let hero=((this.Rewards.length>0)?this.Rewards[0].For:null);
return ((hero!=null&&(this.Units.indexOf(hero)>=0))?hero:null);
}
 MergeAll(){
while(this.MergeOnce()){
}
}
 MergeOnce(){
for(let i=0;(i<this.Units.length);i++){
let a=this.Units[i];
if((a==null||(a.Level>=3))){continue;
}
for(let k=(i+1);(k<this.Units.length);k++){
let b=this.Units[k];
if(((b==null||b.Base.Id!==a.Base.Id)||b.Level!==a.Level)){continue;
}
this.Absorb(a,b);
this.Units[k]=null;
this.LevelledUp(a);
return true;
}
}
return false;
}
 Absorb(keep,other){
keep.Level++;
keep.Since=Math.min(keep.Since,other.Since);
keep.Items.push(...other.Items);
RunState.TakeLessons(keep,other);
for(let i=0;(i<this.Rewards.length);i++){if(this.Rewards[i].For===other){this.Rewards[i].For=keep;
}
}
}
 static TakeLessons(keep,from){
if((from.Gifts.length>keep.Gifts.length)){
keep.Gifts.length=0;
keep.Gifts.push(...from.Gifts);
}
keep.Lessons=Math.max(keep.Lessons,from.Lessons);
}
 Recruit(u){
return Object.assign(new OwnedUnit(),{Base:u,Since:this.Day,Lessons:(u.Gifts!=null?LessonRules.AtTier(this.Tier):0)});
}
 TeachParty(){
for(let i=0;(i<9);i++){if(this.Units[i]!=null){this.Units[i].Lessons++;
}
}
}
 NextStudent(){
for(let i=0;(i<this.Units.length);i++){if((this.Units[i]!=null&&this.Units[i].GiftWaiting)){return i;
}
}
return (-1);
}
 LearnGift(index,option){
if(this.Status!==0){return ActionResult.Fail("The run is over.");
}
let u=this.UnitAt(index);
if((u==null||!u.GiftWaiting)){return ActionResult.Fail("Nobody here has a gift to learn.");
}
if(((option<0)||(option>1))){return ActionResult.Fail("No such gift.");
}
let g=u.GiftChoice(option);
u.Gifts.push(g);
this.Log.push(((((("Day "+this.Day)+": ")+(u.Base.Id??''))+" learned ")+(g.Id??'')));
return ActionResult.Done();
}
 AddReward(copies,hero){
let anyone=false;
for(let i=0;(i<this.Units.length);i++){anyone=(anyone|this.Units[i]!=null);
}
if(!anyone){return false;
}
let left=[...this.rewardPool];
let w=Object.assign(new ItemReward(),{Choices:new Array(3).fill(null),Copies:copies,For:hero,Stars:(hero!=null?hero.Level:0)});
for(let i=0;(i<w.Choices.length);i++){
let pick=this.rng.Next(left.length);
w.Choices[i]=left[pick];
left.splice(pick,1);
}
this.Rewards.push(w);
return true;
}
 LevelledUp(hero){
this.Log.push((((((("Day "+this.Day)+": ")+(hero.Base.Id??''))+" reached ")+hero.Level)+" stars"));
if((hero.Level>=3)){this.AddReward(1,hero);
}
}
 StarsWithOneMore(u){
let level=1;
while(((level<3)&&((this.CountCopies(u.Id,level)+1)>=2))){level++;
}
return ((level>1)?level:0);
}
 UnitAt(index){
if(((index<0)||(index>=this.Units.length))){return null;
}
return this.Units[index];
}
 get FieldedCount(){
let n=0;
for(let i=0;(i<9);i++){if(this.Units[i]!=null){n++;
}
}
return n;
}
 EntersBoard(from,to){
return ((((from>=9)&&(to<9))&&this.Units[from]!=null)&&this.Units[to]==null);
}
 OnBoard(u,except){
if(u.Rarity!==5){return false;
}
for(let i=0;(i<9);i++){if(((i!==except&&this.Units[i]!=null)&&this.Units[i].Base.Id===u.Id)){return true;
}
}
return false;
}
 DoublesMythical(from,to){
return ((((from>=9)&&(to<9))&&this.Units[from]!=null)&&this.OnBoard(this.Units[from].Base,to));
}
 CanJoinAt(u,slot){
if((((slot<0)||(slot>=this.Units.length))||this.Units[slot]!=null)){return false;
}
return ((slot>=9)||(((this.FieldedCount<6)&&!this.OnBoard(u,slot))));
}
 FirstFree(u){
let role=u.Role;
if(((this.FieldedCount<6)&&!this.OnBoard(u,(-1)))){
let slots=Team.PreferredSlots(role);
for(let i=0;(i<slots.length);i++){if(this.Units[slots[i]]==null){return slots[i];
}
}
}
for(let i=9;(i<this.Units.length);i++){
if(this.Units[i]==null){return i;
}
}
return (-1);
}
 CountCopies(id,level){
let n=0;
for(let i=0;(i<this.Units.length);i++){
if(((this.Units[i]!=null&&this.Units[i].Base.Id===id)&&this.Units[i].Level===level)){n++;
}
}
return n;
}
}
class OwnedUnit{
 Base=null;
 Level=1;
 Lessons=0;
 Since=0;
 Gifts=[];
 get GiftWaiting(){
return ((this.Base.Gifts!=null&&(this.Gifts.length<2))&&(this.Lessons>=LessonRules.For(this.Gifts.length)));
}
 GiftChoice(option){
return (this.Gifts.length===0?this.Base.Gifts[option]:this.Gifts[(this.Gifts.length-1)].Upgrades[option]);
}
 Items=[];
 static Combine(list,a){
for(let i=0;(i<list.length);i++){
if((list[i].Trigger!==a.Trigger||list[i].Effect!==a.Effect)){continue;
}
let block=a.Effect===23;
list[i]=Object.assign(new AbilityDef(),{Trigger:a.Trigger,Effect:a.Effect,Amount:(block?Math.min(list[i].Amount,a.Amount):(list[i].Amount+a.Amount)),Every:Math.min(list[i].Every,a.Every)});
return;
}
list.push(a);
}
 get StatPct(){
return (100+(80*((this.Level-1))));
}
 static Grows(e){
return ((((((((((((((e!==19&&e!==20)&&e!==21)&&e!==22)&&e!==23)&&e!==24)&&e!==27)&&e!==28)&&e!==29)&&e!==30)&&e!==37)&&e!==38)&&e!==39)&&e!==40)&&e!==42);
}
 static Scaled(list,pct){
if((list==null||pct===100)){return list;
}
let r=new Array(list.length).fill(null);
for(let i=0;(i<r.length);i++){r[i]=Object.assign(new AbilityDef(),{Trigger:list[i].Trigger,Effect:list[i].Effect,Amount:(OwnedUnit.Grows(list[i].Effect)?Math.trunc((((list[i].Amount*pct)+50))/100):list[i].Amount),Every:list[i].Every});
}
return r;
}
 Levelled(g){
return Object.assign(new Gift(),{Id:g.Id,HpBonus:Math.trunc((g.HpBonus*this.StatPct)/100),Strike:g.Strike,StrikePct:g.StrikePct,Abilities:OwnedUnit.Scaled(g.Abilities,this.StatPct)});
}
 static Learn(d,g){
d.MaxHp=(d.MaxHp+g.HpBonus);
if(g.Strike!==0){
d.Strike=g.Strike;
d.StrikePct=g.StrikePct;
}
let all=[...d.Abilities];
for(let i=0;(i<g.Abilities.length);i++){OwnedUnit.Combine(all,g.Abilities[i]);
}
d.Abilities=all.slice();
}
 Bare(){
return Object.assign(new OwnedUnit(),{Base:this.Base,Level:this.Level}).ToDef();
}
 ToDef(){
let pct=this.StatPct;
let hp=Math.trunc((this.Base.MaxHp*pct)/100);
let atk=Math.trunc((this.Base.Attack*pct)/100);
let speed=0;
let extra=null;
for(let i=0;(i<this.Items.length);i++){
let b=this.Items[i];
hp=(hp+b.HpBonus);
atk=(atk+b.AttackBonus);
speed=(speed+b.SpeedPct);
for(let j=0;(j<b.AddedAbilities.length);j++){
if(extra==null){extra=[];
}
OwnedUnit.Combine(extra,b.AddedAbilities[j]);
}
}
let d=new UnitDef();
d.Id=this.Base.Id;
d.Level=this.Level;
d.Faction=this.Base.Faction;
d.MaxHp=hp;
d.Attack=atk;
d.AttackIntervalTicks=Math.max(Math.min(3,this.Base.AttackIntervalTicks),Math.trunc((this.Base.AttackIntervalTicks*100)/((100+speed))));
d.Rarity=this.Base.Rarity;
d.Abilities=OwnedUnit.Scaled(this.Base.Abilities,pct);
if(extra!=null){
let all=[...d.Abilities];
for(let i=0;(i<extra.length);i++){OwnedUnit.Combine(all,extra[i]);
}
d.Abilities=all.slice();
}
let carried=[];
for(let i=0;(i<this.Items.length);i++){if(!this.Items[i].Blessing){carried.push(this.Items[i]);
}
}
d.Items=carried.slice();
d.Role=this.Base.Role;
d.Targeting=this.Base.Targeting;
d.Strike=this.Base.Strike;
d.StrikePct=this.Base.StrikePct;
d.Gifts=this.Base.Gifts;
if((this.Gifts.length>0)){OwnedUnit.Learn(d,this.Levelled(this.Gifts[(this.Gifts.length-1)]));
}
let f=this.Base.Transform;
if(f!=null){
d.Transform=Object.assign(new TransformDef(),{FormId:f.FormId,ChargeNeeded:f.ChargeNeeded,ChargePerAttack:f.ChargePerAttack,ChargePerHit:f.ChargePerHit,HpBonus:Math.trunc((f.HpBonus*pct)/100),AttackBonus:Math.trunc((f.AttackBonus*pct)/100),AttackIntervalTicks:f.AttackIntervalTicks,AddedAbilities:OwnedUnit.Scaled(f.AddedAbilities,pct)});
}
return d;
}
}
class ActionResult{
 Ok=false;
 Reason=null;
 static Done(){
let r=new ActionResult();
r.Ok=true;
return r.$c();
}
 static Fail(reason){
let r=new ActionResult();
r.Ok=false;
r.Reason=reason;
return r.$c();
}
 $c(){const r=new ActionResult();r.Ok=this.Ok;r.Reason=this.Reason;return r}
}
const RunStatus={0:'InProgress',1:'Won',2:'Lost'};
class ShopSlot{
 Kind=0;
 Unit=null;
 Item=null;
}
const ShopSlotKind={0:'Empty',1:'Creature',2:'Item'};
class FactionOffer{
 Choices=null;
 Heroes=null;
 CanStay=false;
}
class ItemReward{
 Choices=null;
 Copies=1;
 For=null;
 Chest=false;
 Loyalty=false;
 Stars=0;
}
class ItemDef{
 Id=null;
 Kind=0;
 Cost=0;
 Weight=10;
 Gives=null;
}
const ItemKind={0:'ForHero',1:'ShopUp',2:'MorePicks'};
class ShopTiers{
 static odds=[[100,0,0,0,0,0],[86,14,0,0,0,0],[72,28,0,0,0,0],[60,34,6,0,0,0],[48,36,16,0,0,0],[38,35,23,4,0,0],[29,34,29,8,0,0],[22,30,33,13,2,0],[15,25,34,18,6,2],[11,20,33,23,9,4],[7,16,30,27,14,6],[4,11,26,32,19,8],[2,7,22,34,25,10],[1,4,16,35,31,13],[0,2,12,33,36,17],[0,1,8,30,40,21]];
 static ForDay(day,bonus){
return Math.max(1,Math.min(16,((1+Math.trunc((((day-1))*75)/100))+bonus)));
}
 static Odds(tier,r){
return ShopTiers.odds[(tier-1)][r];
}
 static Roll(tier,rng){
let n=rng.Next(100);
for(let r=0;(r<6);r++){
n=(n-ShopTiers.odds[(tier-1)][r]);
if((n<0)){return r;
}
}
return 0;
}
}
class LessonRules{
 static needed=[2,5];
 static For(gift){
return LessonRules.needed[gift];
}
 static AtTier(tier){
return Math.min((LessonRules.needed[1]-1),Math.trunc(((tier-1))/3));
}
}
class LoyaltyRules{
}
class RunRules{
 static firstPicks=[2,2,2];
 static PicksOn(day){
return ((day<=RunRules.firstPicks.length)?RunRules.firstPicks[(day-1)]:1);
}
}
class BattleResult{
 Outcome=0;
 Ticks=0;
 SurvivorsLeft=0;
 SurvivorsRight=0;
 GoldLeft=0;
 GoldRight=0;
 TreasureLeft=0;
 Events=null;
}
class BattleEvent{
 Tick=0;
 Type=0;
 SourceId=0;
 TargetId=0;
 Amount=0;
 $c(){const r=new BattleEvent();r.Tick=this.Tick;r.Type=this.Type;r.SourceId=this.SourceId;r.TargetId=this.TargetId;r.Amount=this.Amount;return r}
}
class Team{
 static RowOf(slot){
return Math.trunc(slot/3);
}
 static LaneOf(slot){
return (slot%3);
}
 static PreferredSlots(role){
return (role===0?[1,0,2,4,3,5,7,6,8]:[7,6,8,4,3,5,1,0,2]);
}
 static TeacherOf(board,slot){
if((board[slot]==null||board[slot].Faction!==5)){return (-1);
}
for(let i=(slot+3);(i<9);i=(i+3)){if((board[i]!=null&&board[i].Faction===5)){return i;
}
}
return (-1);
}
 Units=new Array(9).fill(null);
}
class UnitDef{
 Id=null;
 MaxHp=0;
 Attack=0;
 AttackIntervalTicks=0;
 Faction=0;
 Rarity=0;
 Role=0;
 Targeting=0;
 Strike=0;
 StrikePct=0;
 Level=1;
 Abilities=new Array(0).fill(null);
 Items=new Array(0).fill(null);
 Transform=null;
 Gifts=null;
 With(abilities){
return Object.assign(new UnitDef(),{Id:this.Id,MaxHp:this.MaxHp,Attack:this.Attack,AttackIntervalTicks:this.AttackIntervalTicks,Faction:this.Faction,Rarity:this.Rarity,Role:this.Role,Targeting:this.Targeting,Strike:this.Strike,StrikePct:this.StrikePct,Level:this.Level,Abilities:abilities,Items:this.Items,Transform:this.Transform,Gifts:this.Gifts});
}
}
class TransformDef{
 FormId=null;
 ChargeNeeded=5;
 ChargePerAttack=1;
 ChargePerHit=1;
 HpBonus=0;
 AttackBonus=0;
 AttackIntervalTicks=0;
 AddedAbilities=new Array(0).fill(null);
}
class Gift{
 Id=null;
 HpBonus=0;
 Strike=0;
 StrikePct=0;
 Abilities=new Array(0).fill(null);
 Upgrades=null;
}
class AbilityDef{
 Trigger=0;
 Effect=0;
 Amount=0;
 Every=0;
}
class Rules{
 static Learned(strike,pct){
return (((strike===4||strike===5)||strike===6)?(100+Math.trunc((((pct-100))*60)/100)):Math.trunc((pct*60)/100));
}
}
const Outcome={0:'LeftWins',1:'RightWins',2:'Draw'};
const EventType={0:'Attack',1:'Heal',2:'Buff',3:'AbilityDamage',4:'Death',5:'Transform',6:'SetBurn',7:'SetPoison',8:'SetChill',9:'SetShock',10:'BurnDamage',11:'PoisonDamage',12:'Gold',13:'GainHp',14:'Treasure',15:'TakeItem',16:'Double',17:'Revive',18:'Block',19:'Drain',20:'SetSleep',21:'SetTails',22:'Taunt',23:'Copy',24:'SetDodge',25:'Dodge',26:'Quicken',27:'Conjure',28:'Shove',29:'Learn'};
const Effect={0:'HealSelf',1:'HealAllies',2:'BuffSelfAttack',3:'DamageRandomEnemy',4:'BuffAlliesAttack',5:'HealFrontline',6:'DamageBackline',7:'Burn',8:'Poison',9:'Chill',10:'Shock',11:'EarnGold',12:'ItemHp',13:'ItemAttack',14:'ItemWave',15:'ItemBlast',16:'Pilfer',17:'Loot',18:'ExtraDamage',19:'Doubles',20:'Revive',21:'DrainAlly',22:'AttackAgain',23:'Parry',24:'Slumber',25:'Foxfire',26:'FrontlineHp',27:'Taunt',28:'Quicken',29:'QuickenAllies',30:'Copy',31:'Echo',32:'Lifesteal',33:'Dodge',34:'Explode',35:'GrowHp',36:'BuffBehind',37:'Exploit',38:'CallBack',39:'RaiseFallen',40:'Mirror',41:'Wave',42:'Rekindle'};
const Trigger={0:'BattleStart',1:'OnAttack',2:'OnHit',3:'OnDeath',4:'OnTransform',5:'OnKill',6:'Timer',7:'OnAllyDeath'};
const Strike={0:'Single',1:'Twin',2:'Pierce',3:'Sweep',4:'QuickDraw',5:'Finisher',6:'Heavy'};
const Targeting={0:'Nearest',1:'BackFirst'};
const Role={0:'Frontline',1:'Backline'};
const Rarity={0:'Common',1:'Uncommon',2:'Rare',3:'Epic',4:'Legendary',5:'Mythical'};
const Faction={0:'None',1:'Duskblade',2:'Gravewarden',3:'Ascendant',4:'Gifted',5:'Swordkin',6:'Sealbound',7:'Blacktide',8:'HeavensEqual',9:'Peerless',10:'TwoHeavens',11:'NineTails'};
const Side={0:'Left',1:'Right'};
class ArtLibrary{
 static cache=new Map();
 static missing=new Set();
 static Slug(id){
return id.toLowerCase().replaceAll("'","").replaceAll(" ","_").replaceAll("-","_");
}
 static Load(path){
if(ArtLibrary.missing.has(path)){return null;
}
let tex=null;
if((((tex=ArtLibrary.cache.get(path)??null)!=null)&&tex!=null)){return tex;
}
tex=U.Resources.Load(U.Texture2D,path);
if(tex==null){ArtLibrary.missing.add(path);
}
else {ArtLibrary.cache.set(path,tex);
}
return tex;
}
 static Unit(id){
return ArtLibrary.Load(("Art/Units/unit_"+(ArtLibrary.Slug(id)??'')));
}
 static Item(id){
if((id==="Hot Spring"||id==="Deep Soak")){id="Event Onsen";
}
if(id==="Mastery"){id="Event Star";
}
return ArtLibrary.Load(("Art/Items/item_"+(ArtLibrary.Slug(id)??'')));
}
 static Card(id){
return ArtLibrary.Load(("UI/Cards/card_"+(ArtLibrary.Slug(id)??'')));
}
 static Slot(id){
return ArtLibrary.Load(("UI/Slots/slot_"+(ArtLibrary.Slug(id)??'')));
}
 static Portrait(id){
return ArtLibrary.Load(("UI/Portraits/portrait_"+(ArtLibrary.Slug(id)??'')));
}
 static Banner(formId){
return ArtLibrary.Load(("UI/Banners/banner_"+(ArtLibrary.Slug(formId)??'')));
}
 static Ui(name){
return ArtLibrary.Load(("UI/"+(name??'')));
}
 static Ink(name){
return ArtLibrary.Load(("UI/Ink/"+(name??'')));
}
 static Fx(name){
return ArtLibrary.Load(("UI/Fx/"+(name??'')));
}
 static Part(name){
return ArtLibrary.Load(("UI/Parts/"+(name??'')));
}
}
class Backdrop{
 static Draw(uiPicture){
let tex=ArtLibrary.Ui(uiPicture);
if(tex==null){
let old=U.GUI.color.$c();
U.GUI.color=InkUi.Ink.$c();
U.GUI.DrawTexture(new U.Rect(0,0,U.Screen.width,U.Screen.height),U.Texture2D.whiteTexture);
U.GUI.color=old.$c();
return;
}
let scale=U.Mathf.Max((U.Screen.width/tex.width),(U.Screen.height/tex.height));
let w=(tex.width*scale),h=(tex.height*scale);
U.GUI.DrawTexture(new U.Rect((((U.Screen.width-w))*0.5),(((U.Screen.height-h))*0.5),w,h),tex,0,false);
}
}
class BattleLog_Line{
 Tick=0;
 Source=0;
 Target=0;
 Text=null;
 Color=new U.Color();
 $c(){const r=new BattleLog_Line();r.Tick=this.Tick;r.Source=this.Source;r.Target=this.Target;r.Text=this.Text;r.Color=this.Color.$c();return r}
}
class BattleLog_Row{
 Def=null;
 Id=0;
 Kind="";
 Fallen=false;
 Dealt=0;
 Taken=0;
 Healed=0;
 Hits=0;
 Best=0;
 Kills=0;
 Blocks=0;
 Gold=0;
 FellAt=0;
 Attack=0;
 Hp=0;
 MaxHp=0;
 LastHitBy=(-1);
 BurnBy=new Array(18).fill(0);
 PoisonBy=new Array(18).fill(0);
}
class BattleLog{
 rows=new Array(18).fill(null);
 lines=[];
 showLines=false;
 page=(-1);
 only=(-1);
 get Any(){
return (this.lines.length>0);
}
 Clear(){
for(let i=0;(i<18);i++){this.rows[i]=null;
}
this.lines.length=0;
this.page=this.only=(-1);
this.showLines=false;
}
 Add(id,def,kind){
this.rows[id]=Object.assign(new BattleLog_Row(),{Id:id,Def:def,Kind:kind});
}
 Stats(id,attack,hp,maxHp){
if(this.rows[id]==null){return;
}
this.rows[id].Attack=attack;
this.rows[id].Hp=hp;
this.rows[id].MaxHp=maxHp;
}
 Note(e,hp,burn,poison){
let s=this.rows[e.SourceId],t=this.rows[e.TargetId];
if((s==null||t==null)){return;
}
let real=U.Mathf.Max(0,U.Mathf.Min(e.Amount,hp));
let who=BattleLog.Name(s),whom=BattleLog.Name(t);
switch(e.Type){
case 0:case 3:s.Dealt=(s.Dealt+real);
s.Best=U.Mathf.Max(s.Best,e.Amount);
if(e.Type===0){s.Hits++;
}
t.Taken=(t.Taken+real);
t.LastHitBy=s.Id;
this.Say(e,(((((who??'')+(((e.Type===0?" hits ":" also hits "))??''))+(whom??''))+" for ")+e.Amount),InkUi.Paper);
break;
case 10:case 11:t.Taken=(t.Taken+real);
let by=this.Share((e.Type===10?t.BurnBy:t.PoisonBy),real);
if((by>=0)){t.LastHitBy=by;
}
this.Say(e,((((whom??'')+(((e.Type===10?" burns for ":" loses "))??''))+e.Amount)+(((e.Type===10?"":" to poison"))??'')),(e.Type===10?InkUi.Hex(16753756):InkUi.Hex(11984986)));
break;
case 6:BattleLog.Credit(t.BurnBy,s.Id,burn,e.Amount);
break;
case 7:BattleLog.Credit(t.PoisonBy,s.Id,poison,e.Amount);
break;
case 1:s.Healed=(s.Healed+e.Amount);
this.Say(e,((((s===t?((who??'')+" heals for "):((((who??'')+" heals ")+(whom??''))+" for ")))??'')+e.Amount),InkUi.Hex(8381344));
break;
case 13:this.Say(e,((((whom??'')+" gains ")+e.Amount)+" health"),InkUi.Hex(8381344));
break;
case 2:this.Say(e,((((whom??'')+" gains ")+e.Amount)+" attack"),InkUi.Hex(16766826));
break;
case 12:s.Gold=(s.Gold+e.Amount);
this.Say(e,((((who??'')+" finds ")+e.Amount)+" gold"),InkUi.Hex(16766826));
break;
case 14:this.Say(e,((who??'')+" puts treasure in the chest"),InkUi.Hex(16766826));
break;
case 29:this.Say(e,(((((who??'')+" learns ")+(GameText.StrikeName(e.Amount)??''))+" from ")+(whom??'')),InkUi.Hex(16751247));
break;
case 15:this.Say(e,((((who??'')+(((s===t?" brings ":" takes "))??''))+(Roster.AllItems()[e.Amount].Id??''))+(((s===t?"":(" from "+(whom??''))))??'')),InkUi.Hex(8382170));
break;
case 5:this.Say(e,((((who??'')+" powers up into ")+(s.Def.Transform.FormId??''))+"!"),InkUi.Hex(16763197));
break;
case 27:this.Say(e,((whom??'')+" joins the other side"),InkUi.Hex(14269695));
break;
case 28:this.Say(e,((((whom??'')+" is swept to the ")+(InkUi.LineNames[Team.RowOf(e.Amount)].toLowerCase()??''))+" line"),InkUi.Hex(8382170));
break;
case 16:this.Say(e,((who??'')+" calls a double"),InkUi.Hex(16763197));
break;
case 17:t.Fallen=false;
this.Say(e,(s===t?((((who??'')+" comes back with ")+e.Amount)+" health!"):((((((who??'')+" calls ")+(whom??''))+" back with ")+e.Amount)+" health!")),InkUi.Hex(16763197));
break;
case 18:t.Blocks++;
this.Say(e,(((whom??'')+" blocks ")+(who??'')),InkUi.Hex(11128319));
break;
case 25:this.Say(e,(((whom??'')+" dodges the attack of ")+(who??'')),InkUi.Hex(10481884));
break;
case 26:this.Say(e,((((whom??'')+" attacks ")+e.Amount)+"% faster now"),InkUi.Hex(11128319));
break;
case 22:this.Say(e,((who??'')+" dares everyone to attack"),InkUi.Hex(11128319));
break;
case 23:this.Say(e,(((who??'')+" copies the skills of ")+(whom??'')),InkUi.Hex(11128319));
break;
case 19:this.Say(e,(((((who??'')+" takes ")+e.Amount)+" health from ")+(whom??'')),InkUi.Hex(16748422));
break;
case 20:if((e.Amount>0)){this.Say(e,((((who??'')+" puts ")+(whom??''))+" to sleep"),InkUi.Hex(14269695));
}
break;
case 21:if(e.Amount===9){this.Say(e,((who??'')+" unleashes foxfire!"),InkUi.Hex(14269695));
}
break;
case 4:s.Fallen=true;
s.FellAt=e.Tick;
let k=((s.LastHitBy>=0)?this.rows[s.LastHitBy]:null);
if(k!=null){k.Kills++;
}
this.Say(e,(k!=null?(((BattleLog.Name(k)??'')+" defeats ")+(who??'')):((who??'')+" falls")),InkUi.Hex(16740196));
break;
}
}
 static Name(r){
return ((r.Def.Id??'')+(r.Kind??''));
}
 Say(e,text,c){
this.lines.push(Object.assign(new BattleLog_Line(),{Tick:e.Tick,Source:e.SourceId,Target:e.TargetId,Text:text,Color:c.$c()}));
}
 static Credit(parts,source,before,now){
if((now>before)){
parts[source]=(parts[source]+(now-before));
return;
}
for(let i=0;(i<18);i++){parts[i]=((before>0)?((parts[i]*now)/before):0);
}
}
 Share(parts,damage){
let total=0;
let most=(-1);
for(let i=0;(i<18);i++){
total=(total+parts[i]);
if(((parts[i]>0)&&(((most<0)||(parts[i]>parts[most]))))){most=i;
}
}
if((most<0)){return (-1);
}
let left=damage;
for(let i=0;(i<18);i++){
if(((i===most||(parts[i]<=0))||this.rows[i]==null)){continue;
}
let part=Math.trunc((((damage*parts[i])/total)));
this.rows[i].Dealt=(this.rows[i].Dealt+part);
left=(left-part);
}
if(this.rows[most]!=null){this.rows[most].Dealt=(this.rows[most].Dealt+left);
}
return most;
}
 static get DealtColor(){
return InkUi.Hex(16747068);
}
 static get TakenColor(){
return InkUi.Hex(8031728);
}
 Draw(rivalName){
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Fade(InkUi.Ink,0.94));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(40,16,420,84),"Battle log",0,58,InkUi.Paper,3);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(560,20,260,78),"Damage",36,!this.showLines,2)){this.showLines=false;
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(840,20,320,78),"Play by play",36,this.showLines,3)){
this.showLines=true;
this.page=(-1);
}
let open=!InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1640,18,240,82),"Close",38,true,1);
if(this.showLines){this.DrawLines();
}
else {this.DrawDamage(rivalName);
}
return open;
}
 DrawDamage(rivalName){
let most=1;
let hitter=null,wall=null;
for(let i=0;(i<18);i++){
let r=this.rows[i];
if(r==null){continue;
}
most=U.Mathf.Max(most,U.Mathf.Max(r.Dealt,r.Taken));
if((hitter==null||(r.Dealt>hitter.Dealt))){hitter=r;
}
if((wall==null||(r.Taken>wall.Taken))){wall=r;
}
}
if(hitter==null){return;
}
InkUi.Fill(new U.Rect(40,112,1840,50),InkUi.Hex(2235694));
InkUi.Fill(new U.Rect(60,126,22,22),BattleLog.DealtColor);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(94,112,800,50),((("Most damage dealt:  "+(BattleLog.Name(hitter)??''))+", ")+hitter.Dealt),3,25,InkUi.Paper,3);
InkUi.Fill(new U.Rect(1000,126,22,22),BattleLog.TakenColor);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1034,112,820,50),((("Most damage taken:  "+(BattleLog.Name(wall)??''))+", ")+wall.Taken),3,25,InkUi.Paper,3);
this.DrawTeam(0,40,"Your party",InkUi.Green,most);
this.DrawTeam(9,980,rivalName,InkUi.Red,most);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,1032,1920,38),"Tap a hero to read only their part of the fight.",2,21,InkUi.Soft);
}
 DrawTeam(offset,x,title,side,most){
let list=[];
let dealt=0;
for(let i=offset;(i<(offset+9));i++){if(this.rows[i]!=null){
list.push(this.rows[i]);
dealt=(dealt+this.rows[i].Dealt);
}
}
list.sort(((a,b)=>(a.Dealt!==b.Dealt?(b.Dealt-a.Dealt):(a.Id-b.Id))));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,170,560,44),title,0,32,side,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((x+500),170,400,44),(dealt+" damage in all"),3,22,InkUi.Soft,5);
let step=((list.length>6)?101:134),tall=(step-9);
for(let i=0;(i<list.length);i++){
let r=list[i];
let box=new U.Rect(x,(218+(i*step)),900,tall);
InkUi.Fill(box,(InkUi.Hover(box)?InkUi.Hex(3484999):InkUi.Hex(2038314)));
let pic=(tall-8);
let face=new U.Rect((x+8),(box.y+4),pic,pic);
let tex=ArtLibrary.Slot(r.Def.Id);
let look=(r.Fallen?new U.Color(0.45,0.45,0.5,1):U.Color.white).$c();
if(tex!=null){InkUi.Picture$Rect_Texture2D_Color_Boolean(face,tex,look,false);
}
else {InkUi.Fit(face,ArtLibrary.Unit(r.Def.Id));
}
let tx=(face.xMax+16),wide=((box.xMax-tx)-96),gap=((list.length>6)?2:18);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(tx,(box.y+1),330,32),BattleLog.Name(r),3,23,(r.Fallen?InkUi.Soft:InkUi.Paper),3);
let state=(r.Fallen?(("Defeated at "+((((r.FellAt/20))).toFixed(1)??''))+"s"):(((((r.Hp+" of ")+r.MaxHp)+" health,  ")+r.Attack)+" attack"));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((tx+300),(box.y+1),((box.xMax-tx)-312),32),state,3,19,(r.Fallen?InkUi.Hex(16748422):InkUi.Soft),5);
BattleLog.Bar(tx,((box.y+33)+(gap*0.4)),wide,r.Dealt,most,BattleLog.DealtColor,((list.length>6)?(-3):0));
BattleLog.Bar(tx,((box.y+49)+(gap*1.1)),wide,r.Taken,most,BattleLog.TakenColor,((list.length>6)?3:0));
let more=((((((r.Hits+(((r.Hits===1?" attack":" attacks"))??''))+((((r.Best>0)?(",  best hit "+r.Best):""))??''))+((((r.Kills>0)?(",  defeated "+r.Kills):""))??''))+((((r.Healed>0)?(",  healed "+r.Healed):""))??''))+((((r.Blocks>0)?(",  blocked "+r.Blocks):""))??''))+((((r.Gold>0)?((",  "+r.Gold)+" gold"):""))??''));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(tx,((box.yMax-27)-(gap*0.2)),((box.xMax-tx)-10),27),more,2,19,InkUi.Soft,3);
if(InkUi.Hit(box)){
this.only=r.Id;
this.showLines=true;
this.page=0;
}
}
}
 static Bar(x,y,wide,amount,most,c,shift){
InkUi.Fill(new U.Rect(x,y,wide,13),InkUi.Hex(3814219));
InkUi.Fill(new U.Rect(x,y,((wide*amount)/most),13),c);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(((x+wide)+10),((y-10)+shift),84,33),String(amount),1,24,c,3);
}
 DrawLines(){
let shown=[];
for(let i=0;(i<this.lines.length);i++){if((((this.only<0)||this.lines[i].Source===this.only)||this.lines[i].Target===this.only)){shown.push(this.lines[i].$c());
}
}
let pages=U.Mathf.Max(1,Math.trunc((((shown.length+17)-1))/17));
let at=((this.page<0)?(pages-1):U.Mathf.Min(this.page,(pages-1)));
if((((this.only>=0)&&this.rows[this.only]!=null)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1200,22,400,74),"Show everyone",32,false,4))){
this.only=(-1);
this.page=(-1);
return;
}
let head=(((((((((this.only>=0)&&this.rows[this.only]!=null)?(("Only "+(BattleLog.Name(this.rows[this.only])??''))+".   "):""))??'')+"Page ")+((at+1)))+" of ")+pages);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(360,112,1200,44),head,3,24,InkUi.Soft);
for(let i=0;((i<17)&&(((at*17)+i)<shown.length));i++){
let l=shown[((at*17)+i)].$c();
let y=(166+(i*46));
InkUi.Fill(new U.Rect(360,y,1200,43),((i%2)===0?InkUi.Hex(2038314):InkUi.Hex(2564405)));
InkUi.Fill(new U.Rect(360,y,8,43),((l.Source<9)?InkUi.Green:InkUi.Red));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(388,y,110,43),(((((l.Tick/20))).toFixed(1)??'')+"s"),1,23,InkUi.Soft,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(500,y,1050,43),l.Text,3,24,l.Color,3);
}
if(((at>0)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(560,964,300,88),"Earlier",38,false,2))){this.page=(at-1);
}
if(((at<(pages-1))&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1060,964,300,88),"Later",38,false,3))){this.page=(at+1);
}
}
}
class BattleViewer_Hit{
 From=new U.Vector2();
 At=new U.Vector2();
 Element=null;
 FromLeft=false;
 Shot=false;
 Age=0;
 Tilt=0;
 Size=0;
 $c(){const r=new BattleViewer_Hit();r.From=this.From.$c();r.At=this.At.$c();r.Element=this.Element;r.FromLeft=this.FromLeft;r.Shot=this.Shot;r.Age=this.Age;r.Tilt=this.Tilt;r.Size=this.Size;return r}
}
class BattleViewer_Popup{
 At=new U.Vector2();
 Text=null;
 Age=0;
 Color=new U.Color();
 Size=0;
 Icon=null;
 Slow=false;
 $c(){const r=new BattleViewer_Popup();r.At=this.At.$c();r.Text=this.Text;r.Age=this.Age;r.Color=this.Color.$c();r.Size=this.Size;r.Icon=this.Icon;r.Slow=this.Slow;return r}
}
class BattleViewer_Actor{
 Def=null;
 Look=null;
 Hp=0;
 MaxHp=0;
 Charge=0;
 Attack=0;
 BaseAttack=0;
 Burn=0;
 Poison=0;
 Chill=0;
 Shock=0;
 Sleep=0;
 Tails=0;
 Dodges=0;
 Power=0;
 Quick=0;
 Copy=false;
 Shade=false;
 Alive=false;
 Transformed=false;
 Wind=0;
 Droop=0;
 ShownHp=0;
 Home=new U.Vector2();
 Goal=new U.Vector2();
 Aim=new U.Vector2();
 Lunge=9;
 Hurt=9;
 Death=9;
 Glow=9;
 Flash=9;
 Shift=9;
 GlowColor=new U.Color();
 Loot=0;
 LootTick=(-1);
 Popups=0;
}
class BattleViewer extends U.MonoBehaviour{
 speed=1;
 day=0;
 rivalName="Rivals";
 endTitle="";
 OnContinue=null;
 actors=new Array(18).fill(null);
 order=[];
 popups=[];
 hits=[];
 banners=[];
 log=new BattleLog();
 logOpen=false;
 get HasLog(){
return this.log.Any;
}
 DrawLastFight(){
return this.log.Draw(this.rivalName);
}
 result=null;
 left=null;
 right=null;
 loadedSeed=0n;
 loadedTicks=0;
 tick=0;
 bannerAge=0;
 endAge=0;
 nextEvent=0;
 paused=false;
 finished=false;
 static LineAt(row,y){
return ((758-(row*240))+(((880-y))*0.59));
}
 static Spot(slot){
let y=(748+(Team.LaneOf(slot)*132));
return new U.Vector2(BattleViewer.LineAt(Team.RowOf(slot),y),y);
}
 static HomeOf(id){
let spot=BattleViewer.Spot((id%9));
return ((id<9)?spot:new U.Vector2((1920-spot.x),spot.y)).$c();
}
 static HeightOf(look){
switch(look){
case "Cometkit Nova":return 330;
case "Cometkit":return 292;
case "Vaultling":return 304;
case "Shuten":return 640;
case "Gashadokuro":return 650;
case "Jorogumo":return 570;
case "Raijin":return 580;
case "Yuki-onna":return 580;
case "Orochi":return 540;
case "Golden Tanuki":return 550;
case "Hollow Shogun":return 640;
case "Mirror Empress":return 610;
case "Clockwork Daimyo":return 630;
case "Ryujin":return 610;
case "Taiyo":return 530;
case "Tsuki":return 520;
case "Sun Wukong":return 372;
case "Lu Bu":return 396;
case "Musashi":return 356;
case "Tamamo":return 352;
case "Twinsever":return 300;
case "Warpiercer":return 304;
case "Moonreaver":return 338;
case "Cinderhide":return 292;
case "Frostshackle":return 288;
case "Voltneedle":return 294;
case "Venomcoil":return 270;
case "Silentdraw":return 288;
case "Coinsnatch":return 270;
case "Anchorjaw":return 316;
case "Hullbreaker":return 290;
case "Dreadmast":return 326;
case "Saltwitch":return 312;
case "Hushfall":return 336;
case "Umbraguard":return 318;
case "Stonevigil":return 318;
case "Sunhorn":return 292;
case "Sunhorn Solstice":return 322;
case "Chalkward":return 286;
case "Oathcleaver":return 314;
case "Spiralhex":return 292;
case "Barrelbeard":return 306;
case "Mournbell":return 330;
case "Valedictor":return 300;
case "Petalfall":return 284;
case "Ruinweaver":return 324;
case "Galewing":return 288;
case "Galewing Tempest":return 340;
case "Halofang Radiant":return 312;
case "Dawnling Zenith":return 304;
case "Stormcub Tempest":return 290;
case "Prefectling":return 294;
case "Veilstep":return 284;
case "Boneferry":return 288;
case "Nightsliver":return 278;
case "Dawnling":return 252;
case "Gravewisp":return 258;
default:return 274;
}
}
 static IsBoss(id){
return (BattleViewer.HeightOf(id)>500);
}
 static BarHeight(look){
return (look==="Moonreaver"?300:(look==="Sun Wukong"?326:(look==="Lu Bu"?346:(look==="Musashi"?316:(look==="Dreadmast"?296:(look==="Galewing Tempest"?300:BattleViewer.HeightOf(look)))))));
}
 Load(leftTeam,rightTeam,battleSeed,maxTicks){
this.left=leftTeam;
this.right=rightTeam;
this.loadedSeed=battleSeed;
this.loadedTicks=maxTicks;
this.result=BattleSim.Run(this.left,this.right,battleSeed,maxTicks);
this.order.length=0;
this.log.Clear();
this.logOpen=false;
for(let id=0;(id<this.actors.length);id++){
let d=(((id<9)?this.left:this.right)).Units[(id%9)];
this.actors[id]=null;
if(d==null){continue;
}
let a=new BattleViewer_Actor();
a.Def=d;
a.Look=d.Id;
a.Hp=a.MaxHp=d.MaxHp;
a.Attack=d.Attack;
this.log.Add(id,d,"");
a.Alive=true;
a.Home=BattleViewer.HomeOf(id);
if(BattleViewer.IsBoss(d.Id)){a.Home=(d.Id==="Taiyo"?new U.Vector2(1250,950):(d.Id==="Tsuki"?new U.Vector2(1640,1014):new U.Vector2(1400,1006))).$c();
}
a.Goal=a.Home.$c();
this.actors[id]=a;
this.order.push(id);
}
this.order.sort(((x,y)=>(this.actors[x].Home.y-this.actors[y].Home.y)));
for(let i=0;(i<this.actors.length);i++){if(this.actors[i]!=null){
this.actors[i].ShownHp=this.actors[i].Hp;
this.actors[i].BaseAttack=this.actors[i].Attack;
this.log.Stats(i,this.actors[i].Attack,this.actors[i].Hp,this.actors[i].MaxHp);
}
}
this.popups.length=0;
this.hits.length=0;
this.banners.length=0;
this.tick=0;
this.nextEvent=0;
this.bannerAge=this.endAge=0;
this.paused=this.finished=false;
}
 Update(){
if(((this.result==null||this.paused)||this.logOpen)){return;
}
this.Advance((U.Time.deltaTime*this.speed));
}
 Advance(dt){
if((this.banners.length>0)){
this.bannerAge=(this.bannerAge+dt);
if((this.bannerAge>=1.35)){
this.banners.shift();
this.bannerAge=0;
}
}
else {if(!this.finished){
this.tick=(this.tick+((dt*20)*0.55));
while(((this.banners.length===0&&(this.nextEvent<this.result.Events.length))&&(this.result.Events[this.nextEvent].Tick<=this.tick))){
this.Apply(this.result.Events[this.nextEvent],true);
this.nextEvent++;
}
if((((this.nextEvent>=this.result.Events.length)&&this.banners.length===0)&&(this.tick>(this.result.Ticks+10)))){this.finished=true;
}
}
else {this.endAge=(this.endAge+dt);
}
}
this.WindUp();
for(let i=0;(i<this.actors.length);i++){
let a=this.actors[i];
if(a==null){continue;
}
a.Home=new U.Vector2(U.Mathf.MoveTowards(a.Home.x,a.Goal.x,(dt*620)),U.Mathf.MoveTowards(a.Home.y,a.Goal.y,(dt*620)));
a.Droop=U.Mathf.MoveTowards(a.Droop,((a.Sleep>0)?1:0),(dt*3));
a.Lunge=(a.Lunge+dt);
a.Hurt=(a.Hurt+dt);
a.Death=(a.Death+dt);
a.Glow=(a.Glow+dt);
a.Flash=(a.Flash+dt);
a.Shift=(a.Shift+dt);
if((a.ShownHp<a.Hp)){a.ShownHp=a.Hp;
}
else {if((a.Hurt>0.12)){a.ShownHp=U.Mathf.MoveTowards(a.ShownHp,a.Hp,((a.MaxHp*1.6)*dt));
}
}
}
for(let i=(this.popups.length-1);(i>=0);i--){
let p=this.popups[i].$c();
p.Age=(p.Age+dt);
if((p.Age>BattleViewer.LifeOf(p))){this.popups.splice(i,1);
}
else {this.popups[i]=p.$c();
}
}
for(let i=(this.hits.length-1);(i>=0);i--){
let h=this.hits[i].$c();
h.Age=(h.Age+dt);
if((h.Age>0.39)){this.hits.splice(i,1);
}
else {this.hits[i]=h.$c();
}
}
}
 WindUp(){
let ahead=2.42;
for(let i=0;(i<this.actors.length);i++){if(this.actors[i]!=null){this.actors[i].Wind=0;
}
}
if(this.finished){return;
}
for(let i=this.nextEvent;((i<this.result.Events.length)&&(this.result.Events[i].Tick<=(this.tick+ahead)));i++){
let e=this.result.Events[i].$c();
if(((e.Type!==0&&e.Type!==18)&&e.Type!==25)){continue;
}
let a=this.actors[e.SourceId];
if(((a==null||!a.Alive)||(a.Wind>0))){continue;
}
a.Wind=U.Mathf.Clamp01((1-(((e.Tick-this.tick))/ahead)));
a.Aim=(this.actors[e.TargetId]!=null?this.actors[e.TargetId].Home:a.Home).$c();
}
}
 static Swing(a){
if((a.Lunge<0.1)){
let t=(1-(a.Lunge/0.1));
return (1-((2*t)*t));
}
let back=0;
if((a.Lunge<0.46)){
let t=(((a.Lunge-0.1))/0.36);
back=((1-((t*t)*((3-(2*t)))))-(0.14*U.Mathf.Sin((t*3.141593))));
}
return ((back*((1-a.Wind)))-(a.Wind*((2-a.Wind))));
}
 Skip(){
while((this.nextEvent<this.result.Events.length)){this.Apply(this.result.Events[this.nextEvent++],false);
}
this.popups.length=0;
this.hits.length=0;
this.banners.length=0;
for(let i=0;(i<this.actors.length);i++){
let a=this.actors[i];
if(a==null){continue;
}
a.Lunge=a.Hurt=a.Death=a.Glow=a.Flash=a.Shift=9;
a.ShownHp=a.Hp;
a.Home=a.Goal.$c();
}
this.tick=this.result.Ticks;
this.paused=false;
this.finished=true;
}
 Apply(e,show){
let source=this.actors[e.SourceId],target=this.actors[e.TargetId];
if(e.Type===16){this.log.Add(e.TargetId,source.Def," double");
}
if(e.Type===27){this.log.Add(e.TargetId,source.Def,(this.MasterOf(e.TargetId,40)!=null?" reflection":" shade"));
}
this.log.Note(e,(target!=null?target.Hp:0),(target!=null?target.Burn:0),(target!=null?target.Poison:0));
this.Change(e,show,source,target);
if(source!=null){this.log.Stats(e.SourceId,source.Attack,source.Hp,source.MaxHp);
}
if(target!=null){this.log.Stats(e.TargetId,target.Attack,target.Hp,target.MaxHp);
}
}
 static AmountOf(d,effect){
for(let i=0;(i<d.Abilities.length);i++){if(d.Abilities[i].Effect===effect){return d.Abilities[i].Amount;
}
}
return 0;
}
 Change(e,show,source,target){
switch(e.Type){
case 0:target.Hp=U.Mathf.Max(0,(target.Hp-e.Amount));
BattleViewer.AddCharge(source,true);
BattleViewer.AddCharge(target,false);
if(!show){break;
}
source.Lunge=0;
source.Aim=target.Home.$c();
this.Strike(e,source,target);
break;
case 3:target.Hp=U.Mathf.Max(0,(target.Hp-e.Amount));
if(show){this.Strike(e,source,target);
}
break;
case 10:case 11:target.Hp=U.Mathf.Max(0,(target.Hp-e.Amount));
if(!show){break;
}
let c=(e.Type===10?InkUi.Hex(16747051):InkUi.Hex(10215983)).$c();
this.Pop(target,String(e.Amount),c,40,0,null);
BattleViewer.Shine(target,c);
break;
case 12:if(!show){break;
}
this.Pop(source,(("+"+e.Amount)+" gold"),InkUi.Gold,34,0,null);
BattleViewer.Shine(source,InkUi.Gold);
break;
case 29:if(show){this.Pop(source,((GameText.StrikeName(e.Amount)??'')+"!"),InkUi.Hex(16751247),34,0,null);
}
break;
case 14:if(!show){break;
}
this.Pop(target,"Treasure!",InkUi.Gold,36,0,null);
break;
case 15:let item=Roster.AllItems()[e.Amount];
source.MaxHp=(source.MaxHp+item.HpBonus);
source.Hp=(source.Hp+item.HpBonus);
source.Attack=(source.Attack+item.AttackBonus);
if(!show){break;
}
source.Loot=(e.Tick===source.LootTick?(source.Loot+1):0);
source.LootTick=e.Tick;
if((source.Loot<4)){this.PopLoot(source,item.Id,ArtLibrary.Item(item.Id));
}
else {if(source.Loot===4){this.PopLoot(source,"and more!",null);
}
}
BattleViewer.Shine(source,InkUi.Hex(8382170));
break;
case 13:target.MaxHp=(target.MaxHp+e.Amount);
target.Hp=(target.Hp+e.Amount);
if(!show){break;
}
this.Pop(target,(("+"+e.Amount)+" health"),InkUi.Green,28,0,null);
BattleViewer.Shine(target,InkUi.Green);
break;
case 6:target.Burn=e.Amount;
break;
case 7:target.Poison=e.Amount;
break;
case 8:target.Chill=e.Amount;
break;
case 9:target.Shock=e.Amount;
break;
case 16:let d=Object.assign(new BattleViewer_Actor(),{Def:source.Def,Look:source.Look,Hp:e.Amount,MaxHp:e.Amount,Attack:U.Mathf.Max(1,Math.trunc((source.Attack*BattleViewer.AmountOf(source.Def,19))/100)),ShownHp:e.Amount,Alive:true,Copy:true});
this.Join(e.TargetId,d);
if(show){
d.Flash=0;
this.Pop(source,"Doubles!",InkUi.Gold,44,0,null);
}
break;
case 27:let mirror=this.MasterOf(e.TargetId,40),raiser=this.MasterOf(e.TargetId,39);
let shape=source.Def;
if(mirror==null){shape=Object.assign(new UnitDef(),{Id:source.Def.Id,Faction:source.Def.Faction,Rarity:source.Def.Rarity,Role:source.Def.Role,Level:source.Def.Level,AttackIntervalTicks:source.Def.AttackIntervalTicks});
}
let pct=(mirror!=null?BattleViewer.AmountOf(mirror.Def,40):BattleViewer.AmountOf(raiser.Def,39));
let shade=Object.assign(new BattleViewer_Actor(),{Def:shape,Look:source.Look,Hp:e.Amount,MaxHp:e.Amount,Attack:U.Mathf.Max(1,Math.trunc((source.Attack*pct)/100)),ShownHp:e.Amount,Alive:true,Shade:true});
this.Join(e.TargetId,shade);
if(!show){break;
}
shade.Flash=0;
this.Pop(shade,(mirror!=null?"Reflected!":"Rises again!"),InkUi.Hex(13215487),40,0,null);
break;
case 28:let to=BattleViewer.Spot(e.Amount);
if((e.TargetId>=9)){to.x=(1920-to.x);
}
let forward=(U.Mathf.Abs((to.x-960))<U.Mathf.Abs((target.Goal.x-960)));
target.Goal=to.$c();
if(show){this.Pop(target,(forward?"Washed forward!":"Swept back!"),InkUi.Hex(8382170),30,0,null);
}
break;
case 17:target.Alive=true;
target.Death=9;
target.Hp=e.Amount;
target.Burn=target.Poison=target.Chill=target.Shock=target.Sleep=0;
if(!show){break;
}
target.Flash=0;
this.Pop(target,(source===target?"Reborn!":"Called back!"),InkUi.Gold,58,0,null);
if(source!==target){BattleViewer.Shine(source,InkUi.Gold);
}
break;
case 18:BattleViewer.AddCharge(source,true);
if(!show){break;
}
source.Lunge=0;
source.Aim=target.Home.$c();
this.Pop(target,"Blocked!",InkUi.Hex(11128319),44,0,null);
BattleViewer.Shine(target,InkUi.Hex(11128319));
break;
case 19:target.Attack=(target.Attack-Math.trunc((target.Attack*BattleViewer.AmountOf(source.Def,21))/100));
target.MaxHp=(target.MaxHp-e.Amount);
target.Hp=(target.Hp-e.Amount);
source.MaxHp=(source.MaxHp+e.Amount);
source.Hp=(source.Hp+e.Amount);
if(!show){break;
}
this.Pop(target,(("-"+e.Amount)+" health"),InkUi.Red,28,0,null);
this.Pop(source,(("+"+e.Amount)+" health"),InkUi.Green,28,0,null);
BattleViewer.Shine(source,InkUi.Red);
break;
case 20:target.Sleep=e.Amount;
if((show&&(e.Amount>0))){
this.Pop(target,"Asleep",InkUi.Hex(14861567),40,0,null);
BattleViewer.Shine(target,InkUi.Hex(12160255));
}
break;
case 22:if(show){
this.Pop(source,"Over here!",InkUi.Hex(9421055),40,0,null);
BattleViewer.Shine(source,InkUi.Hex(5213695));
}
break;
case 23:if(show){
this.Pop(source,(("Copied "+(target.Def.Id??''))+"!"),InkUi.Hex(9421055),32,0,null);
BattleViewer.Shine(source,InkUi.Hex(5213695));
}
break;
case 24:target.Dodges=e.Amount;
break;
case 25:target.Dodges=e.Amount;
BattleViewer.AddCharge(source,true);
if(!show){break;
}
source.Lunge=0;
source.Aim=target.Home.$c();
this.Pop(target,"Dodged!",InkUi.Hex(10481884),44,0,null);
BattleViewer.Shine(target,InkUi.Hex(10481884));
break;
case 26:if((show&&((e.Tick===0||BattleViewer.IsBoss(target.Def.Id))))){
this.Pop(target,"Faster!",InkUi.Hex(9421055),30,0,null);
BattleViewer.Shine(target,InkUi.Hex(5213695));
}
target.Quick=e.Amount;
break;
case 21:source.Tails=e.Amount;
if((show&&e.Amount===9)){
this.Pop(source,"Foxfire!",InkUi.Hex(14861567),58,0,null);
source.Flash=0;
}
break;
case 1:target.Hp=U.Mathf.Min(target.MaxHp,(target.Hp+e.Amount));
if(!show){break;
}
this.Pop(target,("+"+e.Amount),InkUi.Green,38,0,null);
BattleViewer.Shine(target,InkUi.Green);
break;
case 2:target.Attack=(target.Attack+e.Amount);
target.Shift=0;
if(((source===target&&(e.Tick>0))&&(BattleViewer.AmountOf(source.Def,2)>0))){source.Power++;
}
if(!show){break;
}
this.Pop(target,(("+"+e.Amount)+" attack"),InkUi.Gold,28,0,null);
BattleViewer.Shine(target,InkUi.Gold);
break;
case 5:source.Transformed=true;
source.Attack=(source.Attack+source.Def.Transform.AttackBonus);
source.Shift=0;
source.MaxHp=(source.MaxHp+e.Amount);
source.Hp=(source.Hp+e.Amount);
source.Charge=source.Def.Transform.ChargeNeeded;
if(ArtLibrary.Unit(source.Def.Transform.FormId)!=null){source.Look=source.Def.Transform.FormId;
}
if(!show){break;
}
source.Flash=0;
this.banners.push(e.SourceId);
break;
case 4:source.Alive=false;
source.Hp=0;
source.Death=(show?U.Mathf.Min(0,source.Hurt):9);
if(((show&&(BattleViewer.AmountOf(source.Def,42)>0))&&this.OtherHalf(e.SourceId))){this.Pop(source,(("Back in "+5)+" seconds!"),InkUi.Gold,44,0,null);
}
break;
}
}
 Join(id,a){
a.Home=a.Goal=BattleViewer.HomeOf(id);
a.BaseAttack=a.Attack;
this.actors[id]=a;
this.log.Stats(id,a.Attack,a.Hp,a.MaxHp);
this.order.push(id);
this.order.sort(((x,y)=>(this.actors[x].Home.y-this.actors[y].Home.y)));
}
 MasterOf(id,power){
let first=((id<9)?0:9);
for(let i=first;(i<(first+9));i++){if(((this.actors[i]!=null&&!this.actors[i].Shade)&&(BattleViewer.AmountOf(this.actors[i].Def,power)>0))){return this.actors[i];
}
}
return null;
}
 OtherHalf(id){
let first=((id<9)?0:9);
for(let i=first;(i<(first+9));i++){if((((i!==id&&this.actors[i]!=null)&&(this.actors[i].Hp>0))&&(BattleViewer.AmountOf(this.actors[i].Def,42)>0))){return true;
}
}
return false;
}
 static AddCharge(a,attacked){
let t=a.Def.Transform;
if(((t==null||a.Transformed)||(a.Hp<=0))){return;
}
a.Charge=U.Mathf.Min(t.ChargeNeeded,(a.Charge+((attacked?t.ChargePerAttack:t.ChargePerHit))));
}
 Strike(e,source,target){
let shot=source.Def.Role===1;
let wait=(shot?0.2:0.1);
target.Hurt=-wait;
let h=new BattleViewer_Hit();
h.Shot=shot;
h.Age=-wait;
h.Element=BattleViewer.ElementOf(source.Def);
h.Size=((((BattleViewer.IsBoss(source.Def.Id)&&!source.Copy)?1.7:(source.Copy?0.8:1)))*(((e.Amount>=60)?1.3:((e.Amount>=30)?1.15:1))));
h.From=new U.Vector2((source.Home.x+(((e.SourceId<9)?60:(-60)))),(source.Home.y-(BattleViewer.BarHeight(source.Look)*0.45)));
h.At=new U.Vector2(target.Home.x,(target.Home.y-(BattleViewer.BarHeight(target.Look)*0.48)));
h.FromLeft=(e.SourceId<9);
h.Tilt=(((((((e.Tick*7)+(e.SourceId*13)))%5)-2))*11);
this.hits.push(h.$c());
this.Pop(target,String(e.Amount),InkUi.Paper,((e.Amount>=30)?68:52),wait,null);
}
 static ElementOf(d){
switch(d.Id){
case "Cinderhide":return "fire";
case "Frostshackle":return "ice";
case "Venomcoil":return "poison";
case "Voltneedle":case "Spiralhex":return "lightning";
case "Ruinweaver":case "Taiyo":return "fire";
case "Tsuki":case "Ryujin":case "Mirror Empress":return "ice";
}
if(BattleViewer.IsBoss(d.Id)){return "demon";
}
return (d.Faction===0?"plain":InkUi.FactionKey(d.Faction));
}
 static Shine(a,c){
a.Glow=0;
a.GlowColor=c.$c();
}
 Pop(a,text,c,size,wait,icon){
let p=new BattleViewer_Popup();
p.Age=-wait;
let side=BattleViewer.PopupSpots[(a.Popups++%BattleViewer.PopupSpots.length)].$c();
p.At=new U.Vector2((a.Home.x+side.x),((a.Home.y-(BattleViewer.BarHeight(a.Look)*0.6))+side.y));
p.Text=text;
p.Color=c.$c();
p.Size=size;
p.Icon=icon;
this.popups.push(p.$c());
}
 PopLoot(a,text,icon){
let p=new BattleViewer_Popup();
p.Age=(-a.Loot*0.14);
let step=(Math.trunc(((a.Loot+1))/2)*(((a.Loot%2)===0?(-1):1)));
p.At=new U.Vector2((a.Home.x+(step*165)),((a.Home.y-BattleViewer.BarHeight(a.Look))-70));
p.Text=text;
p.Color=InkUi.Hex(8382170);
p.Size=26;
p.Icon=icon;
p.Slow=true;
this.popups.push(p.$c());
}
 static PopupSpots=[new U.Vector2(8,0),new U.Vector2((-70),(-34)),new U.Vector2(74,(-44)),new U.Vector2((-52),44),new U.Vector2(66,38)];
 OnGUI(){
if(this.result==null){return;
}
InkUi.Interactive=!this.logOpen;
Backdrop.Draw("bg_battle");
let saved=GuiScale.Begin(1920,1080);
this.DrawMoon();
for(let i=0;(i<this.order.length);i++){this.DrawActor(this.order[i]);
}
for(let i=0;(i<this.hits.length);i++){this.DrawHit(this.hits[i]);
}
for(let i=0;(i<this.order.length);i++){this.DrawBar(this.order[i]);
}
for(let i=0;(i<this.popups.length);i++){this.DrawPopup(this.popups[i]);
}
this.DrawTop();
if((this.banners.length>0)){this.DrawBanner(this.actors[this.banners[0]]);
}
if(this.finished){this.DrawEnd();
}
if(this.logOpen){
InkUi.Interactive=true;
this.logOpen=this.DrawLastFight();
}
GuiScale.End(saved);
}
 DrawActor(id){
let a=this.actors[id];
if((!a.Alive&&(a.Death>0.55))){return;
}
let isLeft=(id<9);
let forward=(isLeft?1:(-1));
let feet=a.Home.$c();
let turn=0,alpha=1;
let h=(BattleViewer.HeightOf(a.Look)*((a.Copy?((BattleViewer.IsBoss(a.Look)?0.36:0.74)):1)));
let size=(h/280),stretch=1,swing=(a.Alive?BattleViewer.Swing(a):0);
let shooter=a.Def.Role===1;
let pose=new Pose();
pose.Phase=((U.Time.time*((BattleViewer.IsBoss(a.Look)?1.7:2.4)))+(id*1.7));
pose.Rise=(6.5*size);
pose.Sway=(8*size);
pose.Flutter=(7.5*size);
if(swing!==0){
let dir=(U.Vector2.op_Subtraction(a.Aim,a.Home)).normalized.$c();
let hop=U.Mathf.Max(0,swing);
feet=U.Vector2.op_Addition(feet,U.Vector2.op_Multiply(U.Vector2.op_Multiply(dir,(((swing>0)?((shooter?26:78)):16))),swing));
feet.y=(feet.y-(hop*((shooter?6:18))));
turn=((forward*(((swing>0)?((shooter?3:7)):4)))*swing);
pose.Lean=(((forward*size)*(((swing>0)?((shooter?14:30)):24)))*swing);
stretch=((swing>0)?(1+(0.04*swing)):(1+(0.06*swing)));
}
if((a.Droop>0)){
pose.Lean=(pose.Lean+(((forward*16)*size)*a.Droop));
pose.Flutter=(pose.Flutter*(1-(0.8*a.Droop)));
stretch=(stretch-(0.03*a.Droop));
}
if((a.Flash<0.5)){stretch=(stretch+(0.09*U.Mathf.Sin(((a.Flash/0.5)*3.141593))));
}
let tint=U.Color.white.$c();
if(((a.Hurt>=0)&&(a.Hurt<0.3))){
let k=(1-(a.Hurt/0.3));
feet.x=(feet.x+(((U.Mathf.Sin((a.Hurt*70))*5)*k)-((forward*10)*k)));
pose.Lean=(pose.Lean-(((forward*24)*size)*k));
stretch=(stretch-(0.04*k));
tint=U.Color.Lerp(U.Color.white,new U.Color(1,0.42,0.42),k);
}
if(!a.Alive){
let k=U.Mathf.Max(0,(a.Death/0.55));
turn=((-forward*55)*k);
feet.x=(feet.x-((forward*46)*k));
alpha=(1-(k*k));
}
let sw=((BattleViewer.IsBoss(a.Look)&&!a.Copy)?560:210);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((feet.x-(sw*0.5)),(a.Home.y-(sw*0.114)),sw,(sw*0.21)),ArtLibrary.Part("ground_shadow"),new U.Color(1,1,1,alpha),false);
if(((a.Def.Rarity===5&&!a.Copy)&&a.Alive)){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((a.Home.x-150),(a.Home.y-60),300,96),ArtLibrary.Part("glow"),InkUi.Fade(InkUi.FactionColor(a.Def.Faction),0.9),false);
}
if((a.Transformed&&a.Alive)){
let pulse=(0.85+(U.Mathf.Sin(((U.Time.time*5)+id))*0.15));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((a.Home.x-150),(a.Home.y-66),300,104),ArtLibrary.Ink("ink_ring"),InkUi.Fade(InkUi.Gold,0.95),false);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((feet.x-190),(feet.y-(h*1.12)),380,(h*1.3)),ArtLibrary.Part("glow"),new U.Color(1,0.71,0.18,(0.5*pulse)),false);
}
if(((a.Glow<0.6)&&a.Alive)){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((feet.x-160),(feet.y-(h*1.05)),320,(h*1.2)),ArtLibrary.Part("glow"),InkUi.Fade(a.GlowColor,(0.65*((1-(a.Glow/0.6))))),false);
}
let tex=ArtLibrary.Unit(a.Look);
let w=((h*tex.width)/tex.height);
if((a.Copy&&!BattleViewer.IsBoss(a.Look))){
tint=U.Color.Lerp(tint,InkUi.Hex(16765514),0.45);
alpha=(alpha*0.82);
}
if(a.Shade){
tint=U.Color.Lerp(tint,InkUi.Hex(6965448),0.6);
alpha=(alpha*0.86);
}
if((a.Sleep>0)){tint=U.Color.Lerp(tint,InkUi.Hex(8022696),0.55);
}
tint.a=alpha;
let saved=InkUi.Turn(turn,feet,1);
let wide=(w*((2-stretch)));
HeroMotion.Draw(new U.Rect((feet.x-(wide*0.5)),(feet.y-(h*stretch)),wide,(h*stretch)),tex,tint,!isLeft,pose);
U.GUI.matrix=saved.$c();
if((a.Flash<0.7)){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((feet.x-260),((feet.y-(h*0.5))-260),520,520),ArtLibrary.Part("glow"),new U.Color(1,0.95,0.75,(1-(a.Flash/0.7))),false);
}
}
 DrawHit(h){
let swing=ArtLibrary.Fx(((((h.Shot?"shot_":"slash_"))??'')+(h.Element??''))),burst=ArtLibrary.Fx(("hit_"+(h.Element??'')));
let old=U.GUI.matrix.$c();
let way=(h.FromLeft?1:(-1));
if(h.Shot){
if((h.Age<0)){
let t=(1+(h.Age/0.2));
let path=U.Vector2.op_Subtraction(h.At,h.From);
let angle=(U.Mathf.Atan2((path.y*way),(path.x*way))*57.29578);
let at=U.Vector2.op_Addition(h.From,U.Vector2.op_Multiply(path,((t*((0.55+(0.45*t)))))));
let w=((250*h.Size)*((0.7+(0.3*t))));
InkUi.Turn(angle,at,1);
BattleViewer.FxPicture((at.x-((way*w)*0.28)),at.y,w,swing,U.Mathf.Clamp01((t*6)),!h.FromLeft);
U.GUI.matrix=old.$c();
}
}
else {
let t=(((h.Age+0.06))/0.3);
if(((t>=0)&&(t<1))){
let open=(1-((((1-t))*((1-t)))*((1-t))));
let at=U.Vector2.op_Addition(h.At,new U.Vector2((way*(((-46)+(62*open)))),0));
InkUi.Turn((way*(((h.Tilt-34)+(40*open)))),at,(0.62+(0.42*open)));
BattleViewer.FxPicture(at.x,at.y,(360*h.Size),swing,((t<0.55)?1:(1-(((t-0.55))/0.45))),!h.FromLeft);
U.GUI.matrix=old.$c();
}
}
if(((h.Age>=0)&&(h.Age<0.34))){
let t=(h.Age/0.34),open=(1-((((1-t))*((1-t)))*((1-t))));
InkUi.Turn((h.Tilt*1.5),h.At,(0.45+(0.65*open)));
BattleViewer.FxPicture(h.At.x,h.At.y,(((h.Shot?300:250))*h.Size),burst,((t<0.4)?1:(1-(((t-0.4))/0.6))),!h.FromLeft);
U.GUI.matrix=old.$c();
}
}
 static FxPicture(x,y,width,tex,alpha,flip){
let height=((width*tex.height)/tex.width);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((x-(width*0.5)),(y-(height*0.5)),width,height),tex,new U.Color(1,1,1,alpha),flip);
}
 DrawBar(id){
let a=this.actors[id];
if(!a.Alive){return;
}
let isLeft=(id<9);
let t=a.Def.Transform;
let charge=(t!=null&&!a.Transformed);
let boss=BattleViewer.IsBoss(a.Def.Id),ranked=(!boss&&!a.Copy);
let w=((boss&&!a.Copy)?380:(a.Copy?96:126)),tall=26;
let x=((a.Home.x-(w*0.5))+((ranked?14:0)));
let y=((a.Home.y-(BattleViewer.BarHeight(a.Look)*((a.Copy?((BattleViewer.IsBoss(a.Look)?0.36:0.74)):1))))-58);
let share=((a.MaxHp>0)?U.Mathf.Clamp01((a.Hp/a.MaxHp)):0);
let shown=((a.MaxHp>0)?U.Mathf.Clamp01((a.ShownHp/a.MaxHp)):0);
InkUi.Slant(new U.Rect((x-4),(y-4),(w+8),(tall+8)),InkUi.Ink,false);
InkUi.Slant(new U.Rect(x,y,w,tall),InkUi.Grey,false);
if((shown>share)){InkUi.Slant(new U.Rect(x,y,(w*shown),tall),InkUi.Hex(16771496),false);
}
InkUi.Slant(new U.Rect(x,y,(w*share),tall),(isLeft?InkUi.Green:InkUi.Red),false);
InkUi.Outlined(new U.Rect((x+((ranked?14:0))),(y-7),(w-((ranked?14:0))),(tall+12)),String(a.Hp),1,29,InkUi.Paper,InkUi.Ink,3);
if(ranked){
InkUi.Icon$Single_Single_Single_String_Color((x-7),((y+(tall*0.5))-2),62,"star_on",InkUi.StarColor(a.Def.Level));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((x-37),((y+(tall*0.5))-30),60,60),String(a.Def.Level),1,29,InkUi.Ink);
}
if(charge){for(let i=0;(i<t.ChargeNeeded);i++){InkUi.Icon$Single_Single_Single_String(((x+106)+(i*17)),(y+44),21,((i<a.Charge)?"charge_on":"charge_off"));
}
}
let ay=((y+tall)+3),jump=((a.Shift<0.45)?U.Mathf.Sin(((a.Shift/0.45)*3.141593)):0);
let up=(a.Attack>a.BaseAttack),down=(a.Attack<a.BaseAttack);
let power=(up?InkUi.Hex(16765503):(down?InkUi.Hex(16748422):InkUi.Paper)).$c();
InkUi.Slant(new U.Rect((x-6),ay,((up||down)?98:78),30),InkUi.Ink,false);
InkUi.Icon$Single_Single_Single_String_Color((x+10),(ay+15),(28+(jump*10)),"icon_attack",InkUi.Hex(16763226));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((x+20),(ay-5),52,40),String(a.Attack),1,(26+Math.trunc(((jump*14)))),power);
if((up||down)){InkUi.Icon$Single_Single_Single_String((x+78),(ay+15),19,(up?"arrow_up":"arrow_down"));
}
let at=(x+34);
at=BattleViewer.DrawAilment(at,(y-22),"power",a.Power);
at=BattleViewer.DrawAilment(at,(y-22),"haste",a.Quick);
at=BattleViewer.DrawAilment(at,(y-22),"dodge",a.Dodges);
at=BattleViewer.DrawAilment(at,(y-22),"burn",a.Burn);
at=BattleViewer.DrawAilment(at,(y-22),"poison",a.Poison);
at=BattleViewer.DrawAilment(at,(y-22),"chill",a.Chill);
at=BattleViewer.DrawAilment(at,(y-22),"shock",a.Shock);
at=BattleViewer.DrawAilment(at,(y-22),"foxfire",a.Tails);
if((a.Sleep>0)){InkUi.Icon$Single_Single_Single_String(at,(y-22),(38+(U.Mathf.Sin((U.Time.time*4))*4)),"status_sleep");
}
}
 static DrawAilment(x,y,key,stacks){
if((stacks<=0)){return x;
}
InkUi.Icon$Single_Single_Single_String(x,y,34,("status_"+(key??'')));
InkUi.Outlined(new U.Rect((x+2),(y-6),30,28),String(stacks),3,19,InkUi.Paper,InkUi.Ink,2.5);
return (x+38);
}
 static LifeOf(p){
return (p.Slow?1.5:0.8);
}
 DrawPopup(p){
if((p.Age<0)){return;
}
let t=(p.Age/BattleViewer.LifeOf(p));
let grow=((p.Age<0.12)?(0.6+((p.Age/0.12)*0.55)):U.Mathf.Max(1,(1.15-(((p.Age-0.12))*1.6))));
if((t>0.75)){grow=(grow*U.Mathf.Max(0.05,(1-(((t-0.75))/0.25))));
}
let at=new U.Vector2(p.At.x,(p.At.y-(t*46)));
let saved=InkUi.Turn((-7),at,grow);
if(p.Icon!=null){InkUi.Fit(new U.Rect((at.x-38),(at.y-92),76,76),p.Icon);
}
InkUi.Outlined(new U.Rect((at.x-200),(at.y-60),400,120),p.Text,0,p.Size,p.Color,InkUi.Ink,(p.Size*0.085));
U.GUI.matrix=saved.$c();
}
 TeamShare(offset){
let hp=0,max=0;
for(let i=offset;(i<(offset+9));i++){
if(this.actors[i]==null){continue;
}
hp=(hp+this.actors[i].Hp);
max=(max+this.actors[i].MaxHp);
}
return ((max>0)?U.Mathf.Clamp01((hp/max)):0);
}
 DrawMoon(){
let fit=U.Mathf.Min((U.Screen.width/1920),(U.Screen.height/1080)),fill=U.Mathf.Max((U.Screen.width/1920),(U.Screen.height/1080));
let grow=(fill/fit),x=960,y=(540+((-366)*grow));
let top=(540-((U.Screen.height/fit)*0.5));
let shift=U.Mathf.Max(0,((top+96)-y));
let ink=InkUi.Fade(InkUi.Hex(2824781),0.9);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((x-150),((y+shift)-100),300,56),"Day",0,42,ink);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((x-152),((y+shift)-64),300,150),String(this.day),0,124,ink);
let size=(264*grow);
InkUi.Picture$Rect_Texture2D(new U.Rect((x-(size*0.5)),(y-(size*0.5)),size,size),ArtLibrary.Part("moon_clouds"));
}
 DrawTop(){
BattleViewer.DrawSide(20,"Your party",this.TeamShare(0),false);
BattleViewer.DrawSide(1216,this.rivalName,this.TeamShare(9),true);
if(this.finished){return;
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1366,122,130,72),"Log",32,false,1)){this.logOpen=true;
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1500,122,118,72),((this.speed>=4)?"4x":((this.speed>=2)?"2x":"1x")),32,false,2)){this.speed=((this.speed>=4)?1:((this.speed>=2)?4:2));
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1622,122,142,72),(this.paused?"Go":"Pause"),32,this.paused,3)){this.paused=!this.paused;
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1768,122,136,72),"Skip",32,false,4)){this.Skip();
}
}
 static DrawSide(x,name,share,foe){
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((x-26),2,760,122),ArtLibrary.Ink(("name_band_"+((foe?2:1)))),InkUi.Ink,foe);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((x+24),14,640,52),name,0,38,InkUi.Paper,(foe?5:3));
InkUi.Slant(new U.Rect((x+19),65,650,34),InkUi.Paper,foe);
InkUi.Slant(new U.Rect((x+24),70,640,24),InkUi.Grey,foe);
let fill=(640*share);
InkUi.Slant(new U.Rect((foe?(((x+24)+640)-fill):(x+24)),70,fill,24),(foe?InkUi.Red:InkUi.Green),foe);
}
 DrawBanner(a){
let isLeft=(a.Home.x<960);
let enter=U.Mathf.Clamp01((this.bannerAge/0.18)),leave=U.Mathf.Clamp01(((((this.bannerAge-1.35)+0.2))/0.2));
let slide=(((1-(((1-enter))*((1-enter)))))-(leave*leave));
let x=(isLeft?((-60)-(((1-slide))*1050)):(980+(((1-slide))*1050)));
let r=new U.Rect(x,214,1000,190);
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Fade(InkUi.Ink,(0.35*slide)));
let saved=InkUi.Turn((-2),r.center,1);
let form=a.Def.Transform.FormId;
let banner=ArtLibrary.Banner(form);
if(banner!=null){InkUi.Picture$Rect_Texture2D(r,banner);
}
else {
InkUi.Picture$Rect_Texture2D(r,ArtLibrary.Banner("blank"));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(r.x,(r.y+14),r.width,100),"Power up!",0,78,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(r.x,(r.y+110),r.width,60),form,0,38,InkUi.Hex(16763226));
}
U.GUI.matrix=saved.$c();
}
 DrawEnd(){
let t=U.Mathf.Clamp01((this.endAge/0.25));
let won=this.result.Outcome===0,drew=this.result.Outcome===2;
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Fade(InkUi.Ink,(0.45*t)));
let saved=InkUi.Turn((-3),new U.Vector2(960,400),(1.5-(0.5*t)));
let old=U.GUI.color.$c();
U.GUI.color=new U.Color(1,1,1,t);
InkUi.Brush(new U.Rect(400,270,1180,260),"large_stroke",InkUi.Ink);
InkUi.Brush(new U.Rect(420,290,1120,220),"large_stroke",(won?InkUi.Red:InkUi.Grey));
InkUi.Outlined(new U.Rect(360,300,1160,200),(this.endTitle!==""?this.endTitle:(won?"Victory!":(drew?"Draw!":"Defeat"))),0,150,InkUi.Paper,InkUi.Ink,11);
U.GUI.color=old.$c();
U.GUI.matrix=saved.$c();
let extra=((this.result.TreasureLeft>0)?("Treasure +"+this.result.TreasureLeft):"");
if((this.result.GoldLeft>0)){extra+=(((((extra===""?"":"     "))??'')+"Gold +")+this.result.GoldLeft);
}
if(extra!==""){InkUi.Outlined(new U.Rect(360,508,1200,70),extra,0,44,InkUi.Hex(16763226),InkUi.Ink,5);
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(745,590,430,118),"Continue",56,true,1)){
this.OnContinue();
return;
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(600,726,350,88),"Watch again",36,false,3)){
this.Load(this.left,this.right,this.loadedSeed,this.loadedTicks);
return;
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(970,726,350,88),"Battle log",36,false,2)){this.logOpen=true;
}
}
}
class EventScreen{
 Option=0;
 Target=0;
 Hidden=false;
 asking=(-1);
 picked=(-1);
 last=null;
 static difficulty=["Easy","Hard","Deadly"];
 static difficultyColor=[2071116,14841868,12849695];
 static Name(k){
switch(k){
case 0:return "Boss hunt";
case 1:return "The golden tanuki";
case 2:return "Duel of honour";
case 3:return "Shrine blessing";
case 4:return "Hot springs";
case 5:return "Ghost lanterns";
case 7:return "The final boss";
default:return "Black market";
}
}
 static Intro(e){
switch(e.Kind){
case 0:return "Three monsters are loose. Beat one and a new faction will want you. The deadlier it is, the better it pays. Losing costs no life.";
case 1:return "He is rich, slow and very hard to hurt. Hit him as hard as you can before he waddles off.";
case 2:return "A lone fighter bars the road and asks for your best. One against one. Losing costs no life.";
case 3:return "The shrine spirit is in a good mood. You may ask for one thing.";
case 4:return "Steam, silence and no enemies for miles. How will you spend the evening?";
case 5:return "The first lantern is safe. Behind any other, a ghost may be waiting, and it takes everything.";
case 7:return "One more win ends the run, and this is who stands in the way. Losing costs a life.";
default:return "No names, no questions, no refunds.";
}
}
 static Tint(k){
switch(k){
case 0:return InkUi.Hex(10686236);
case 1:return InkUi.Hex(12089344);
case 2:return InkUi.Hex(3099292);
case 3:return InkUi.Hex(12862830);
case 4:return InkUi.Hex(1869475);
case 5:return InkUi.Hex(12734988);
case 7:return InkUi.Hex(6960585);
default:return InkUi.Hex(5909152);
}
}
 Follow(e){
if(e===this.last){return;
}
this.last=e;
this.asking=this.picked=(-1);
this.Hidden=(e!=null&&e.Rematch);
}
 Draw(run){
let e=run.Event;
this.Option=this.Target=(-1);
let tint=(e.Kind===7?EventScreen.BossColor(run.FinalBoss):EventScreen.Tint(e.Kind)).$c();
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Ink);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(160,(-260),1600,1400),ArtLibrary.Part("glow"),InkUi.Fade(tint,0.55),false);
InkUi.Brush(new U.Rect(420,12,1080,150),"large_stroke",tint);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(410,18,1080,120),EventScreen.Name(e.Kind),0,78,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(260,156,1400,44),EventScreen.Intro(e),3,25,InkUi.Soft);
if((this.asking>=0)){
this.DrawPicker(run,e);
return;
}
switch(e.Kind){
case 0:this.DrawBosses(e);
break;
case 1:this.DrawTanuki(e);
break;
case 2:this.DrawDuel(run,e);
break;
case 5:this.DrawLanterns(run,e);
break;
case 7:EventScreen.BossPage(run.FinalBoss);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(990,806,860,44),(((("Prize: "+40)+" gold and ")+(EventScreen.Items(4)??''))+", in time for the last fight."),3,26,InkUi.Hex(16763226),3);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1010,890,620,130),"Fight!",66,true,1)){this.Choose(0);
}
break;
default:this.DrawCards(run,e,tint);
break;
}
let shopFirst=(e.Kind===7?e.Rematch:(!EventRules.IsFight(e.Kind)&&e.Lit===0));
if((shopFirst&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(40,956,380,90),"Visit the shop first",32,false,3))){this.Hidden=true;
}
}
 Choose(option){
if(RunState.EventNeedsTarget(this.last.Kind,option)){
this.asking=option;
this.picked=(-1);
}
else {this.Option=option;
}
}
 static BossColor(b){
switch(b.Id){
case "Hollow Shogun":return InkUi.Hex(6960585);
case "Mirror Empress":return InkUi.Hex(3114680);
case "Clockwork Daimyo":return InkUi.Hex(12087823);
case "Ryujin":return InkUi.Hex(1215618);
default:return InkUi.Hex(12734988);
}
}
 static BossPage(b){
let c=EventScreen.BossColor(b);
let two=(b.Units.length>1);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(40,170,960,860),ArtLibrary.Part("glow"),c,false);
for(let i=0;(i<b.Units.length);i++){InkUi.Fit((two?new U.Rect((60+(i*440)),250,460,620):new U.Rect(90,214,840,700)),ArtLibrary.Unit(b.Units[i].Id));
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(990,208,880,90),b.Id,0,74,InkUi.Paper,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(990,294,860,42),b.Title,3,27,InkUi.Soft,3);
for(let i=0;(i<b.Units.length);i++){
let u=b.Units[i];
let x=(two?1150:1010),y=(370+(i*52));
if(two){InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(990,(y-24),160,48),u.Id,0,32,InkUi.Paper,3);
}
InkUi.Stat(x,y,"health",String(u.MaxHp),40,InkUi.Red,InkUi.Paper);
InkUi.Stat((x+190),y,"attack",String(u.Attack),40,InkUi.Gold,InkUi.Paper);
InkUi.Stat((x+350),y,"speed",GameText.Seconds(u.AttackIntervalTicks),40,InkUi.Blue,InkUi.Paper);
}
let top=(two?456:414);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(990,top,860,46),"What it does",0,36,InkUi.Hex(16763226),3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(990,(top+48),860,140),b.Does,3,30,InkUi.Paper,0,true);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(990,(top+192),860,46),"How to win",0,36,InkUi.Hex(16763226),3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(990,(top+240),860,120),b.Tip,3,28,InkUi.Paper,0,true);
}
 static DrawFinalBoss(run){
let tint=EventScreen.BossColor(run.FinalBoss);
let wins=(run.Mods.WinsToFinish-1);
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Ink);
InkUi.Brush(new U.Rect(420,12,1080,150),"large_stroke",tint);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(410,18,1080,120),"The final boss",0,78,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(260,156,1400,44),(run.FinalBossBeaten?"Beaten! Only the last fight is left.":(("At "+wins)+" wins you must beat this boss to reach the last fight. Build a team that can.")),3,25,InkUi.Soft);
EventScreen.BossPage(run.FinalBoss);
return InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1010,890,620,130),(run.FinalBossSeen?"Close":"I'll be ready"),60,true,1);
}
 DrawBosses(e){
for(let i=0;(i<3);i++){
let b=e.Bosses[i];
let u=EventRules.AtStrength(b.Unit,EventRules.BossPct(i));
let c=InkUi.Hex(EventScreen.difficultyColor[i]);
let r=new U.Rect((110+(i*580)),216,540,710);
let hover=InkUi.Hover(r);
InkUi.Fill(new U.Rect((r.x-5),(r.y-5),(r.width+10),(r.height+10)),(hover?InkUi.Gold:c));
InkUi.Fill(r,InkUi.Hex(1906728));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+10),(r.y-30),(r.width-20),460),ArtLibrary.Part("glow"),InkUi.Fade(c,0.8),false);
InkUi.Fit(new U.Rect((r.x+40),(r.y+6),(r.width-80),356),ArtLibrary.Unit(b.Id));
InkUi.Band(new U.Rect((r.x-22),(r.y+14),200,66),EventScreen.difficulty[i],36,c,(i+1));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(r.x,(r.y+366),r.width,62),b.Id,0,50,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(r.x,(r.y+422),r.width,34),b.Title,3,22,InkUi.Soft);
InkUi.Stat((r.x+96),(r.y+480),"health",String(u.MaxHp),32,InkUi.Red,InkUi.Paper);
InkUi.Stat((r.x+236),(r.y+480),"attack",String(u.Attack),32,InkUi.Gold,InkUi.Paper);
InkUi.Stat((r.x+366),(r.y+480),"speed",GameText.Seconds(u.AttackIntervalTicks),32,InkUi.Blue,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+26),(r.y+504),(r.width-52),78),GameText.Hero(u,null),2,21,InkUi.Paper,4,true);
InkUi.Fill(new U.Rect(r.x,(r.y+590),r.width,120),InkUi.Fade(c,0.55));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((r.x+20),(r.y+592),(r.width-40),34),"Prize",0,26,InkUi.Hex(16763226));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+20),(r.y+624),(r.width-40),78),EventScreen.Prize(e.Stage,i),3,24,InkUi.Paper,4,true);
if(InkUi.Hit(r)){this.Choose(i);
}
}
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(440,956,1040,80),"Tap a boss to fight it with your current party.",3,26,InkUi.Soft);
}
 static Prize(stage,d){
let s=(EventRules.BossGold(stage,d)+" gold");
if((d>=1)){s+=(", "+(EventScreen.Items(EventRules.BossItems(stage,d))??''));
}
if((d>=2)){s+=" and an Epic or better hero";
}
return s;
}
 static Items(copies){
return (copies===1?"an item you pick":(copies+" of an item you pick"));
}
 DrawTanuki(e){
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(120,190,860,780),ArtLibrary.Part("glow"),InkUi.Fade(InkUi.Gold,0.9),false);
InkUi.Fit(new U.Rect(210,226,680,660),ArtLibrary.Unit("Golden Tanuki"));
let each=EventRules.TanukiGold(e.Stage);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1010,270,800,70),"Shake out his gold",0,54,InkUi.Paper,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1010,350,790,190),(((((("You have "+12)+" seconds. Every tenth of his health you knock off pays ")+each)+" gold, up to ")+(each*10))+"."),3,31,InkUi.Paper,0,true);
InkUi.Stat(1036,560,"health",String(10500),48,InkUi.Red,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1010,610,790,110),(("Empty him completely and he drops "+(EventScreen.Items(EventRules.TanukiItems(e.Stage))??''))+" too."),3,28,InkUi.Hex(16763226),0,true);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1010,760,620,130),"Get him!",66,true,1)){this.Choose(0);
}
}
 DrawDuel(run,e){
let d=e.Rival.ToDef();
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(1080,190,800,700),ArtLibrary.Part("glow"),InkUi.Fade(InkUi.FactionColor(d.Faction),0.95),false);
let tex=ArtLibrary.Unit(d.Id);
if(tex!=null){
let w=((560*tex.width)/tex.height);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((1480-(w*0.5)),220,w,560),tex,U.Color.white,true);
}
InkUi.Band(new U.Rect(1270,758,420,84),d.Id,50,InkUi.RarityColor(d.Rarity),2);
InkUi.Stars(1480,858,38,e.Rival.Level);
InkUi.Stat(1300,908,"health",String(d.MaxHp),34,InkUi.Red,InkUi.Paper);
InkUi.Stat(1450,908,"attack",String(d.Attack),34,InkUi.Gold,InkUi.Paper);
InkUi.Stat(1580,908,"speed",GameText.Seconds(d.AttackIntervalTicks),34,InkUi.Blue,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1160,938,640,90),((GameText.Hero(d,null)??'')+"."),2,22,InkUi.Paper,1,true);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(110,216,940,60),"Choose your fighter",0,46,InkUi.Paper,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(110,270,940,40),(("The winner rises one star level, even past three. If you lose: "+10)+" gold for the effort."),3,25,InkUi.Hex(16763226),3);
this.picked=EventScreen.Heroes(run,0,this.picked,110,322,364);
EventScreen.Details(run,this.picked,110,700,null,1);
if(((this.picked>=0)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(560,930,480,116),"Duel!",62,true,1))){
this.Option=0;
this.Target=this.picked;
}
}
 static Heroes(run,option,picked,x,y,height){
let step=(((height-34))/3),h=(step-8),w=(h*1.08),column=(w+36);
for(let row=0;(row<3);row++){
let c=InkUi.LineColor(row);
let lane=new U.Rect(((x+(((2-row))*column))+5),y,(column-10),(height+4));
InkUi.Fill(lane,InkUi.Fade(c,0.2));
InkUi.Fill(new U.Rect(lane.x,lane.y,lane.width,34),U.Color.Lerp(c,InkUi.Ink,0.25));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(lane.x,lane.y,lane.width,34),InkUi.LineNames[row],3,23,InkUi.Paper);
}
let bench=((x+(3*column))+50);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(bench,(y-6),300,46),"Bench",0,34,InkUi.Paper,3);
for(let i=0;(i<run.Units.length);i++){
let b=(i-9);
let r=((b<0)?new U.Rect(((x+(((2-Team.RowOf(i)))*column))+18),(((y+34)+6)+(Team.LaneOf(i)*step)),w,h):new U.Rect((bench+((b%3)*((w+14)))),(((y+34)+6)+(Math.trunc(b/3)*step)),w,h)).$c();
let u=run.Units[i];
if(u==null){
InkUi.Picture$Rect_Texture2D(r,ArtLibrary.Ui("Slots/slot_empty"));
continue;
}
let can=((option<0)||run.EventCanTarget(option,u));
if(i===picked){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-9),(r.y-9),(r.width+18),(r.height+18)),ArtLibrary.Ui("Slots/slot_frame"),InkUi.Red,false);
}
let face=ArtLibrary.Slot(u.Base.Id);
if(face!=null){InkUi.Picture$Rect_Texture2D_Color_Boolean(r,face,(can?U.Color.white:new U.Color(0.35,0.35,0.4,1)),false);
}
else {InkUi.Fit(r,ArtLibrary.Unit(u.Base.Id));
}
InkUi.Stars((r.x+(r.width*0.46)),(r.yMax-18),(r.width*0.17),u.Level);
if((can&&InkUi.Hit(r))){picked=i;
}
}
return picked;
}
 static Details(run,picked,x,y,adds,copies){
let u=((picked>=0)?run.UnitAt(picked):null);
if(u==null){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,y,900,50),"Tap a hero.",3,28,InkUi.Soft,3);
return;
}
let d=u.ToDef();
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,(y-8),420,60),d.Id,0,44,InkUi.Paper,3);
InkUi.Stat((x+450),(y+22),"health",String(d.MaxHp),36,InkUi.Red,InkUi.Paper);
InkUi.Stat((x+610),(y+22),"attack",String(d.Attack),36,InkUi.Gold,InkUi.Paper);
InkUi.Stat((x+750),(y+22),"speed",GameText.Seconds(d.AttackIntervalTicks),36,InkUi.Blue,InkUi.Paper);
let words=((GameText.Hero(d,u.Bare())??'')+".");
let top=(y+58);
if(adds!=null){
let change=("With it:  "+(GameText.Change(u,adds,copies)??''));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,(top-4),900,42),change,3,InkUi.FitSize(change,3,30,900),InkUi.Better,3);
top=(top+44);
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(x,top,900,((y+188)-top)),words,2,((GameText.Letters(words)>((adds!=null?190:280)))?20:25),InkUi.Paper,0,true);
}
 DrawPicker(run,e){
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(410,226,1100,60),((EventScreen.Title(run,e.Kind,this.asking)??'')+": who is it for?"),0,46,InkUi.Paper);
this.picked=EventScreen.Heroes(run,this.asking,this.picked,480,296,404);
EventScreen.Details(run,this.picked,510,720,null,1);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(480,926,340,96),"Go back",40,false,2)){
this.asking=(-1);
return;
}
if(((this.picked>=0)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1000,914,460,116),"This one!",54,true,1))){
this.Option=this.asking;
this.Target=this.picked;
this.asking=(-1);
}
}
 static Icon(run,k,i){
if(k===3){return (i===0?"Event Star":(i===1?"Event Hero":"Event Gold"));
}
if(k===4){return (i===0?"Event Onsen":(i===1?"Event Star":((run.Lives<run.Mods.StartingLives)?"Phoenix Feather":"Event Gold")));
}
return (i===0?"Event Pact":(i===1?"Event Relic":"Event Mask"));
}
 static Title(run,k,i){
if(k===3){return (i===0?"Rise":(i===1?"A new ally":"Fortune"));
}
if(k===4){return (i===0?"Soak together":(i===1?"Deep soak":((run.Lives<run.Mods.StartingLives)?"Healing water":"Bottle the water")));
}
return (i===0?"Blood pact":(i===1?"Stolen relic":"Face changer"));
}
 static Words(run,e,i){
let s=e.Stage;
if(e.Kind===3){return (i===0?"Choose a hero. They go up one star level, even past three stars.":(i===1?(("A random hero joins you: "+(EventScreen.HeroOdds(s)??''))+"."):(("Take "+EventRules.BlessingGold(s))+" gold.")));
}
if(e.Kind===4){return (i===0?(((("Every hero you own gains "+EventRules.SpringTeamHp(s))+" health and ")+EventRules.SpringTeamAttack(s))+" attack for good."):(i===1?(((("One hero gains "+EventRules.SpringSoloHp(s))+" health and ")+EventRules.SpringSoloAttack(s))+" attack for good."):((run.Lives<run.Mods.StartingLives)?"Get back one lost life.":(("You have all your lives, so sell it for "+30)+" gold."))));
}
let best=((s>=2)?"Mythical":"Legendary");
return (i===0?(("Give up one life. A random "+(best??''))+" hero joins you."):(i===1?(((("Pay "+EventRules.RelicCost(s))+" gold for ")+(EventScreen.Items(EventRules.RelicItems(s))??''))+"."):"Turn a hero into a random one of the next rarity. Stars and items stay."));
}
 static HeroOdds(stage){
let s="";
for(let r=3;(r<=5);r++){
let odds=EventRules.HeroOdds(stage,r);
if((odds>0)){s+=(((((s===""?"":", "))??'')+(((odds===100?"always ":(odds+"% ")))??''))+Rarity[r]);
}
}
return s;
}
 DrawCards(run,e,tint){
let market=e.Kind===6;
for(let i=0;(i<3);i++){
let no="";
if(((market&&i===0)&&(run.Lives<2))){no="Not with your last life";
}
if(((market&&i===1)&&(run.Gold<EventRules.RelicCost(e.Stage)))){no="Not enough gold";
}
if(RunState.EventNeedsTarget(e.Kind,i)){
let any=false;
for(let k=0;((k<run.Units.length)&&!any);k++){any=run.EventCanTarget(i,run.Units[k]);
}
if(!any){no="No hero can use this";
}
}
let r=new U.Rect((180+(i*530)),250,500,640);
let hover=(no===""&&InkUi.Hover(r));
let saved=InkUi.Turn((hover?0:(((i-1))*1.6)),r.center,(hover?1.03:1));
InkUi.Fill(new U.Rect((r.x+12),(r.y+14),r.width,r.height),new U.Color(0,0,0,0.5));
InkUi.Fill(r,(hover?InkUi.Gold:(market?InkUi.Hex(3877468):InkUi.Paper)));
InkUi.Fill(new U.Rect((r.x+9),(r.y+9),(r.width-18),(r.height-18)),(market?InkUi.Hex(1774886):InkUi.Hex(16052196)));
InkUi.Fill(new U.Rect((r.x+9),(r.y+9),(r.width-18),330),tint);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+40),(r.y+10),420,330),ArtLibrary.Part("glow"),new U.Color(1,1,1,0.55),false);
InkUi.Fit(new U.Rect((r.x+120),(r.y+44),260,260),ArtLibrary.Item(EventScreen.Icon(run,e.Kind,i)));
InkUi.Band(new U.Rect((r.x-16),(r.y+306),(r.width+40),88),EventScreen.Title(run,e.Kind,i),50,InkUi.Ink,(i+1));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+28),(r.y+398),(r.width-56),(no===""?220:140)),EventScreen.Words(run,e,i),3,(no===""?35:30),(market?InkUi.Paper:InkUi.Ink),4,true);
if(no!==""){
InkUi.Fill(r,new U.Color(0.08,0.07,0.11,0.62));
InkUi.Band(new U.Rect((r.x+50),(r.y+540),400,70),no,30,InkUi.Red,1);
}
U.GUI.matrix=saved.$c();
if((no===""&&InkUi.Hit(r))){this.Choose(i);
}
}
if((market&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1440,956,440,90),(("Walk away  +"+10)+" gold"),32,false,4))){this.Choose(3);
}
}
 DrawLanterns(run,e){
for(let i=0;(i<5);i++){
let x=(330+(i*315)),y=((470+(U.Mathf.Sin(((U.Time.time*1.6)+(i*1.3)))*10))+(((i%2))*34));
let lit=(i<e.Lit),next=i===e.Lit;
if(lit){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((x-210),(y-230),420,440),ArtLibrary.Part("glow"),InkUi.Fade(InkUi.Hex(16754219),0.9),false);
}
if(next){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((x-170),(y-190),340,360),ArtLibrary.Part("glow"),InkUi.Fade(InkUi.Hex(9433312),(0.45+(U.Mathf.Sin((U.Time.time*4))*0.15))),false);
}
InkUi.Fit(new U.Rect((x-125),(y-145),250,270),ArtLibrary.Item((lit?"Event Lantern On":"Event Lantern Off")));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((x-150),654,300,74),EventScreen.LanternPrize(e.Stage,i),3,25,(lit?InkUi.Hex(16763226):InkUi.Soft),4,true);
if(!lit){InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((x-150),728,300,34),(i===0?"Safe":(EventRules.GhostPct(i)+"% ghost")),3,22,(i===0?InkUi.Green:InkUi.Hex(9433312)));
}
}
let risk=((e.Lit<5)?EventRules.GhostPct(e.Lit):0);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(470,800,520,124),(risk===0?"Light the first":"Light the next"),50,true,1)){this.Choose(0);
}
if(((e.Lit>0)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1030,800,480,124),"Take the prizes",46,false,2))){this.Choose(1);
}
}
 static LanternPrize(stage,i){
if((i<2)){return (EventRules.LanternGold(stage,i)+" gold");
}
return (i===3?"Epic or better hero":EventScreen.Items(EventRules.LanternItems(stage,i)));
}
 DrawArrival(u){
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Ink);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(260,(-60),1400,900),ArtLibrary.Part("glow"),InkUi.FactionColor(u.Faction),false);
InkUi.Fit(new U.Rect(660,30,600,560),ArtLibrary.Unit(u.Id));
InkUi.Band(new U.Rect(560,560,800,120),((u.Id??'')+" joins you!"),66,InkUi.FactionColor(u.Faction),2);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(360,690,1200,50),(("Your loyalty to "+(GameText.FactionName(u.Faction)??''))+" pays off."),3,32,InkUi.Paper);
return InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(745,780,430,118),"Welcome!",54,true,1);
}
 DrawResult(text){
let ghost=text.startsWith("A ghost");
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Ink);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(360,40,1200,900),ArtLibrary.Part("glow"),InkUi.Fade((ghost?InkUi.Hex(9433312):InkUi.Gold),0.5),false);
if(ghost){InkUi.Fit(new U.Rect(780,150,360,360),ArtLibrary.Item("Event Ghost"));
}
else {InkUi.Fit(new U.Rect(820,200,280,280),ArtLibrary.Item((text.includes("joins you")?"Event Hero":((text.includes("you pick")||text.includes("to pick"))?"Event Relic":(text.includes("stars!")?"Event Star":(text.includes("life is back")?"Phoenix Feather":(text.includes("lose a life")?"Event Pact":(text.includes("mask")?"Event Mask":(text.includes("attack.")?"Event Onsen":"Event Gold")))))))));
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(360,530,1200,200),text,3,38,InkUi.Paper,4,true);
return InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(745,780,430,118),"Continue",54,true,1);
}
}
class FactionScreen{
 Hidden=false;
 last=null;
 choice=(-1);
 hero=0;
 Draw(run){
let o=run.Offer;
if(o!==this.last){
this.last=o;
this.choice=(-1);
}
return ((this.choice<0)?this.DrawFactions(run,o):this.DrawHeroes(run,o));
}
 DrawFactions(run,o){
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Ink);
InkUi.Brush(new U.Rect(420,12,1080,150),"large_stroke",InkUi.Red);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(410,18,1080,120),(o.CanStay?"A new faction?":"Join a faction"),0,78,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(260,156,1400,44),(o.CanStay?"They heard you beat the boss. Join another faction, or stay true to the one you have.":"They send you a two-star hero and turn up more often. Keep picking them, and loyalty pays."),3,27,InkUi.Soft);
for(let i=0;(i<o.Choices.length);i++){
let r=new U.Rect((110+(i*580)),216,540,(o.CanStay?640:760));
FactionScreen.DrawFaction(o.Choices[i],o.Heroes[i],r,(o.CanStay?0:60));
if(!InkUi.Hit(r)){continue;
}
this.choice=i;
this.hero=(o.Heroes[i].length-1);
}
if(!o.CanStay){return null;
}
let mine=GameText.FactionName(run.Factions[0]);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(40,926,380,90),"Visit the shop first",32,false,3)){this.Hidden=true;
}
let stay=new U.Rect(480,878,760,116);
let stays=InkUi.Button$Rect_String_Int32_Boolean_Int32(stay,("Stay with "+(mine??'')),50,true,1);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1270,878,600,116),(((((1+" more pick today, and ")+50)+"% of heroes on offer come from them, not ")+run.FactionPct)+"%."),3,27,InkUi.Paper,3,true);
return ((stays&&run.StayWithFaction().Ok)?(("True to the end! "+(mine??''))+" won't forget it."):null);
}
 static DrawFaction(f,sends,r,extra){
let c=InkUi.FactionColor(f);
InkUi.Fill(new U.Rect((r.x-5),(r.y-5),(r.width+10),(r.height+10)),(InkUi.Hover(r)?InkUi.Gold:c));
InkUi.Fill(r,InkUi.Hex(1906728));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+10),(r.y-20),(r.width-20),(380+extra)),ArtLibrary.Part("glow"),InkUi.Fade(c,0.85),false);
InkUi.Fit(new U.Rect((r.x+60),(r.y+8),(r.width-120),(290+extra)),ArtLibrary.Unit(sends[(sends.length-1)].Id));
InkUi.Crest((r.x+58),(r.y+58),92,f);
let y=((r.y+290)+extra);
InkUi.Band(new U.Rect((r.x+30),y,(r.width-60),84),GameText.FactionName(f),46,c,2);
let rule=GameText.FactionRule(f);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+24),(y+88),(r.width-48),(122+(extra*0.4))),rule,3,((rule.length>150)?20:((rule.length>95)?23:27)),InkUi.Paper,4,true);
FactionScreen.DrawFaces(f,(r.x+24),(r.yMax-108),(r.width-48),98);
}
 static DrawFaces(f,x,y,width,largest){
let shown=[];
for(const u of Roster.All()){if(u.Faction===f){shown.push(u);
}
}
let size=U.Mathf.Min(largest,((((width+6))/shown.length)-6));
y=(y+(((largest-size))*0.5));
for(let i=0;(i<shown.length);i++){
let r=new U.Rect(x,y,(size-10),(size-14));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-5),(r.y-5),(r.width+10),(r.height+10)),ArtLibrary.Ui("Slots/slot_frame"),InkUi.RarityColor(shown[i].Rarity),false);
InkUi.Picture$Rect_Texture2D(r,ArtLibrary.Slot(shown[i].Id));
x=(x+(size+6));
}
}
 DrawHeroes(run,o){
let f=o.Choices[this.choice];
let heroes=o.Heroes[this.choice];
ShopScreen.DrawHeroPanel(Object.assign(new OwnedUnit(),{Base:heroes[this.hero],Level:2}));
let name=GameText.FactionName(f);
InkUi.Crest(920,108,110,f);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(996,56,860,100),name,0,72,InkUi.Paper,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(870,184,980,110),GameText.FactionRule(f),3,27,InkUi.Soft,0,true);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(870,312,980,56),((heroes.length>1)?"Who joins you?":((heroes[0].Id??'')+" joins you")),0,44,InkUi.Hex(16763226),3);
for(let i=0;(i<heroes.length);i++){
let r=new U.Rect((882+(i*240)),388,190,184);
let on=i===this.hero;
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-10),(r.y-10),(r.width+20),(r.height+20)),ArtLibrary.Ui("Slots/slot_frame"),(on?InkUi.Red:(InkUi.Hover(r)?InkUi.Gold:InkUi.RarityColor(heroes[i].Rarity))),false);
InkUi.Picture$Rect_Texture2D(r,ArtLibrary.Slot(heroes[i].Id));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((r.x-24),(r.yMax+14),(r.width+48),36),heroes[i].Id,3,InkUi.FitSize(heroes[i].Id,3,27,230),InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((r.x-24),(r.yMax+46),(r.width+48),32),Rarity[heroes[i].Rarity],3,23,U.Color.Lerp(InkUi.RarityColor(heroes[i].Rarity),InkUi.Paper,0.45));
if(InkUi.Hit(r)){this.hero=i;
}
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(870,678,980,46),"These turn up more often in your shop",3,28,InkUi.Soft,3);
FactionScreen.DrawFaces(f,878,738,690,130);
let gift=Roster.FactionItem(f);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1600,678,270,46),"Loyalty gift",3,28,InkUi.Soft,3);
InkUi.Fit(new U.Rect(1596,734,110,120),ArtLibrary.Item(gift.Id));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1716,734,190,120),gift.Id,3,27,InkUi.Paper,3,true);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(860,914,320,106),"Go back",42,false,2)){
this.choice=(-1);
return null;
}
if(!InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1220,900,560,130),"Join them!",62,true,1)){return null;
}
let r2=run.JoinFaction(this.choice,this.hero);
if(!r2.Ok){
this.Hidden=true;
return ((r2.Reason??'')+" Sell someone first.");
}
return (((("Welcome to "+(name??''))+"! ")+(heroes[this.hero].Id??''))+" is with you.");
}
}
const GameFlow_Page={0:'Menu',1:'Modes',2:'Wiki',3:'Settings',4:'Playing'};
class GameFlow extends U.MonoBehaviour{
 page=0;
 shop=null;
 wiki=null;
 volume=1;
 fullscreen=false;
 shownAt=0;
 Awake(){
this.shop=this.GetComponent(ShopScreen);
if(this.shop==null){this.shop=this.gameObject.AddComponent(ShopScreen);
}
this.shop.OnExit=this.ShowMenu.bind(this);
this.shop.enabled=false;
if(U.Application.isMobilePlatform){
U.Application.targetFrameRate=60;
U.Screen.sleepTimeout=(-1);
}
this.volume=U.PlayerPrefs.GetFloat("dd_volume",1);
this.fullscreen=U.PlayerPrefs.GetInt("dd_fullscreen",(U.Screen.fullScreen?1:0))===1;
this.ApplySettings();
}
 ShowMenu(){
this.shop.enabled=false;
this.Go(0);
}
 Go(next){
this.page=next;
this.shownAt=U.Time.time;
}
 Play(){
this.shop.enabled=true;
this.Go(4);
}
 ApplySettings(){
U.AudioListener.volume=this.volume;
if(U.Screen.fullScreen!==this.fullscreen){U.Screen.fullScreen=this.fullscreen;
}
}
 SaveSettings(){
U.PlayerPrefs.SetFloat("dd_volume",this.volume);
U.PlayerPrefs.SetInt("dd_fullscreen",(this.fullscreen?1:0));
U.PlayerPrefs.Save();
}
 Quit(){
U.Application.Quit();
}
 OnGUI(){
if(this.page===4){return;
}
InkUi.Interactive=true;
if(this.page!==2){Backdrop.Draw("bg_menu");
}
let saved=GuiScale.Begin(1920,1080);
if(this.page===1){
this.DrawModes();
GuiScale.End(saved);
return;
}
if(this.page===2){
if(this.wiki.Draw()){this.Go(0);
}
GuiScale.End(saved);
return;
}
this.DrawLogo();
if(this.page===0){this.DrawMenu();
}
else {this.DrawSettings();
}
GuiScale.End(saved);
}
 DrawLogo(){
let logo=ArtLibrary.Ui("logo");
let r=new U.Rect(10,36,740,379);
if(logo==null){
InkUi.Outlined(new U.Rect(60,120,640,160),"Shinobi Showdown",0,72,InkUi.Paper,InkUi.Ink,6);
return;
}
let saved=InkUi.Turn((U.Mathf.Sin((U.Time.time*0.9))*0.7),r.center,1);
InkUi.Picture$Rect_Texture2D(r,logo);
U.GUI.matrix=saved.$c();
}
 Sweep(x,y,w,h,index){
let t=U.Mathf.Clamp01(((((U.Time.time-this.shownAt)-(index*0.06)))/0.28));
let ease=(1-((((1-t))*((1-t)))*((1-t))));
return new U.Rect((x-(((1-ease))*700)),y,w,h);
}
 DrawMenu(){
let resume=this.shop.HasActiveRun;
let y=(resume?446:500);
let i=0;
if(resume){
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(this.Sweep(96,y,470,122,i++),"Continue",60,true,1)){
this.Play();
return;
}
y=(y+136);
}
let play=(resume?this.Sweep(96,y,390,92,i++):this.Sweep(96,y,470,122,i++)).$c();
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(play,(resume?"New run":"Play"),(resume?42:64),!resume,(resume?4:1))){
this.Go(1);
return;
}
y=(y+(resume?106:140));
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(this.Sweep(96,y,390,92,i++),"Wiki",42,false,3)){
if(this.wiki==null){this.wiki=new Wiki();
}
this.Go(2);
return;
}
y=(y+106);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(this.Sweep(96,y,390,92,i++),"Settings",42,false,2)){
this.Go(3);
return;
}
y=(y+106);
if((!U.Application.isMobilePlatform&&InkUi.Button$Rect_String_Int32_Boolean_Int32(this.Sweep(96,y,390,92,i),"Quit",42,false,3))){this.Quit();
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1460,1024,420,40),"Prototype",3,20,InkUi.Fade(InkUi.Paper,0.75),5);
}
 Begin(mode){
this.shop.Begin(mode);
this.Play();
}
 static Paper(r){
let paper=ArtLibrary.Part("card_paper");
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+12),(r.y+14),r.width,r.height),paper,new U.Color(0,0,0,0.55),false);
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,paper,InkUi.Paper,false);
}
 DrawModes(){
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Fade(InkUi.Ink,0.72));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,46,1920,100),"Choose your fight",0,72,InkUi.Paper);
let red=InkUi.Hex(11739421),grey=InkUi.Hex(4867415);
let c=new U.Rect(300,190,620,640);
GameFlow.Paper(c);
InkUi.Band(new U.Rect((c.x-24),(c.y+26),420,96),"Casual",56,InkUi.Ink,1);
let today=Twists.ForDay(Profile.DayNumber),next=Twists.ForDay((Profile.DayNumber+1));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(c.x,(c.y+150),c.width,40),"Today's twist",3,26,grey);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(c.x,(c.y+194),c.width,90),today.Name,0,66,red);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((c.x+60),(c.y+292),(c.width-120),90),today.Text,3,28,InkUi.Ink,1,true);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((c.x+50),(c.y+420),(c.width-100),40),("Tomorrow: "+(next.Name??'')),3,22,grey);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect((c.x+95),(c.y+492),430,112),"Play casual",50,true,1)){
this.Begin(0);
return;
}
let k=new U.Rect(1000,190,620,640);
GameFlow.Paper(k);
InkUi.Band(new U.Rect((k.x-24),(k.y+26),420,96),"Ranked",56,InkUi.Ink,2);
let rating=Profile.Rating;
let rank=Rank.For(rating),up=Rank.After(rating);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(k.x,(k.y+134),k.width,80),rank.Name,0,58,red);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(k.x,(k.y+208),k.width,90),String(rating),1,72,InkUi.Ink);
let bar=new U.Rect((k.x+90),(k.y+304),(k.width-180),22);
let share=(up==null?1:U.Mathf.Clamp01((((rating-rank.From))/((up.From-rank.From)))));
InkUi.Slant(bar,InkUi.Hex(13617626),false);
InkUi.Slant(new U.Rect(bar.x,bar.y,(bar.width*share),bar.height),InkUi.Red,false);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(k.x,(k.y+332),k.width,36),(up==null?"Top rank":((((up.From-rating))+" to ")+(up.Name??''))),3,22,grey);
let record=(Profile.Runs===0?"No ranked runs yet":(((((("Best "+Profile.Peak)+"     ")+Profile.Finished)+" of ")+Profile.Runs)+" runs finished"));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(k.x,(k.y+374),k.width,36),record,3,22,InkUi.Ink);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((k.x+50),(k.y+418),(k.width-100),66),"Your rating moves when a run ends: go far, and win in few rounds. Your ghosts get tougher as you climb.",3,20,grey,1,true);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect((k.x+95),(k.y+492),430,112),"Play ranked",50,true,1)){
this.Begin(1);
return;
}
if(this.shop.HasActiveRun){InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,850,1920,40),("Starting a new run ends the one you have in progress"+(((this.shop.WouldScore?", and scores your ranked run as it stands.":"."))??'')),3,24,InkUi.Hex(16763226));
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(785,910,350,92),"Back",42,false,3)){this.Go(0);
}
}
 DrawSettings(){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(110,470,500,80),"Settings",0,56,InkUi.Paper,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(112,570,300,50),"Volume",3,28,InkUi.Paper,3);
let v=InkUi.Slider(new U.Rect(300,583,300,24),this.volume);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(640,570,120,50),(U.Mathf.RoundToInt((v*100))+"%"),1,30,InkUi.Paper,3);
let f=this.fullscreen;
if(!U.Application.isMobilePlatform){InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(112,660,300,50),"Fullscreen",3,28,InkUi.Paper,3);
}
if((!U.Application.isMobilePlatform&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(290,646,180,78),(this.fullscreen?"On":"Off"),34,this.fullscreen,4))){f=!f;
}
if((v!==this.volume||f!==this.fullscreen)){
this.volume=v;
this.fullscreen=f;
this.ApplySettings();
this.SaveSettings();
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(96,800,390,92),"Back",42,false,2)){this.Go(0);
}
}
}
class GameText{
 static Seconds(ticks){
return (((((ticks/20))).toFixed(1)??'')+"s");
}
 static When$Trigger(t){
switch(t){
case 0:return "Battle start: ";
case 1:return "Every attack: ";
case 2:return "Each hit taken: ";
case 3:return "On defeat: ";
case 5:return "Each kill: ";
case 7:return "When an ally falls: ";
default:return "On power-up: ";
}
}
 static When$AbilityDef(a){
return (a.Trigger===6?(("Every "+Math.trunc(a.Every/20))+" seconds: "):GameText.When$Trigger(a.Trigger));
}
 static Ability(a){
switch(a.Effect){
case 19:return (((("Fills up to "+2)+" empty spaces with copies at ")+a.Amount)+"% strength");
case 20:return (("Returns once from defeat with "+a.Amount)+"% health");
case 21:return (("Takes "+a.Amount)+"% health and attack from the ally behind");
case 22:return "Each kill: attacks again at once";
case 23:return (("Blocks every "+(((a.Amount===3?"third":(a.Amount===2?"second":(a.Amount+"th"))))??''))+" attack and strikes back");
case 24:return (((((a.Trigger===5?"Each kill puts":"Puts"))??'')+" the strongest enemy to sleep for ")+(GameText.Seconds(a.Amount)??''));
case 39:return (("Every hero you lose fights on for the boss at "+a.Amount)+"% strength");
case 40:return (("Battle start: a copy of the strongest enemy fights for you at "+a.Amount)+"% strength");
case 38:return (("The first ally to fall stands up again with "+a.Amount)+"% health");
case 42:return (((("Returns "+5)+" seconds after falling with ")+a.Amount)+"% health, if the other half still stands");
case 27:return "Enemies attack this hero first";
case 33:return (a.Trigger===5?("Each kill: dodges "+(((a.Amount===1?"one more attack":(a.Amount+" more attacks")))??'')):(a.Amount===1?"Dodges the first attack in each fight":(("Dodges the first "+a.Amount)+" attacks in each fight")));
case 30:return (("Battle start: copies the skills of the "+(((a.Amount===1?"hero":(a.Amount+" heroes")))??''))+" in front (not Mythical)");
case 25:return (("Each attack lights a tail. At nine, foxfire burns every enemy ("+(a.Amount*4))+" a second, fades)");
}
let s=GameText.When$AbilityDef(a);
let again=(((a.Trigger===1||a.Trigger===2)||a.Trigger===5)||a.Trigger===6);
switch(a.Effect){
case 0:return ((((s??'')+"heals ")+a.Amount)+" health");
case 1:return (((s??'')+"heals allies for ")+a.Amount);
case 5:return (((s??'')+"heals your front line for ")+a.Amount);
case 6:return (((s??'')+"hits the whole enemy back line for ")+a.Amount);
case 2:return (((((s??'')+"+")+a.Amount)+" attack")+(((again?" (stacks all fight)":""))??''));
case 7:return ((((((s??'')+"burns ")+(GameText.Whom(a.Trigger)??''))+" for ")+(a.Amount*4))+" a second (stacks, but halves each second)");
case 8:return ((((((s??'')+"poisons ")+(GameText.Whom(a.Trigger)??''))+" for ")+(a.Amount*1))+" a second (stacks all fight)");
case 9:return ((((((((s??'')+"slows ")+(GameText.Whom(a.Trigger)??''))+" by ")+(a.Amount*8))+"% (stacks up to ")+40)+"%)");
case 10:return ((((((s??'')+"the next attack on ")+(GameText.Whom(a.Trigger)??''))+" deals ")+(a.Amount*5))+" more, which uses it up");
case 31:return ((((s??'')+"hits again for ")+a.Amount)+"% damage");
case 32:return ((((s??'')+"heals ")+a.Amount)+"% of the attack's damage");
case 34:return ((((s??'')+(((a.Trigger===3?"explodes, hitting":"hits"))??''))+" every enemy for ")+a.Amount);
case 11:return ((s??'')+(((a.Amount===1?"earns 1 gold":(("earns "+a.Amount)+" gold")))??''));
case 18:return ((s??'')+(((a.Trigger===2?("hits back for "+a.Amount):(("deals "+a.Amount)+" extra damage")))??''));
case 26:return ((((s??'')+"your front line gains ")+a.Amount)+" health");
case 28:return ((((((s??'')+"+")+a.Amount)+"% attack speed (stacks up to ")+60)+"%)");
case 29:return (((((s??'')+"+")+a.Amount)+"% attack speed for every ally")+(((again?((" (stacks up to "+60)+"%)"):""))??''));
case 12:return (((("+"+a.Amount)+" health for each item this hero carries (up to ")+10)+")");
case 13:return (((("+"+a.Amount)+" attack for each item this hero carries (up to ")+10)+")");
case 14:return (((("The wave deals "+a.Amount)+" more for each item your team carries (up to ")+30)+")");
case 15:return (((("The explosion deals "+a.Amount)+" more for each item this hero carries (up to ")+10)+")");
case 35:return ((((s??'')+"gains ")+a.Amount)+" health");
case 36:return (((((s??'')+"+")+a.Amount)+" attack for the ally behind")+(((again?" (stacks all fight)":""))??''));
case 37:return (("Attacks deal "+a.Amount)+"% more for each different ailment on the target (burn, poison, chill, shock)");
case 16:return (("Starts each fight with a copy of "+(((a.Amount===1?"a random enemy item":(a.Amount+" random enemy items")))??''))+", or a Whetstone if they have none");
case 17:return "Takes every item of each enemy he defeats, and uses them until the fight ends";
case 4:return (((((s??'')+"+")+a.Amount)+" attack for every ally")+(((again?" (stacks all fight)":""))??''));
case 41:return ((((s??'')+"a wave hits the enemy front line for ")+a.Amount)+" and swaps it with the line behind");
default:return (((s??'')+"hits a random enemy for ")+a.Amount);
}
}
 static Whom(t){
return (t===2?"the attacker":"the target");
}
 static FactionName(f){
return (f===7?"Blacktide Crew":(f===8?"Heaven's Equal":(f===10?"Two Heavens":(f===11?"Nine Tails":Faction[f]))));
}
 static Style(strike,pct){
switch(strike){
case 1:return (("Also cuts a second enemy for "+pct)+"% damage");
case 2:return (("Also hits the enemy behind the target for "+pct)+"% damage");
case 3:return (("Also hits everyone in the target's line (front, middle or back) for "+pct)+"% damage");
case 4:return (("The first strike deals "+(((pct===200?"double":(pct===300?"triple":(pct+"%"))))??''))+" damage");
case 6:return (("Every third strike deals "+(((pct===300?"triple":(pct+"%")))??''))+" damage");
case 5:return (("Deals "+(((pct===200?"double":(pct+"%")))??''))+" damage to anyone below half health");
default:return "";
}
}
 static get Techniques(){
return (("Shared Techniques: they also use the strike of the next Swordkin behind them, at "+60)+"% power");
}
 static Learned(teacher){
return GameText.Green(((("From "+(teacher.Id??''))+": ")+(GameText.Style(teacher.Strike,Rules.Learned(teacher.Strike,teacher.StrikePct))??'')));
}
 static StrikeName(strike){
switch(strike){
case 1:return "Twin Cut";
case 2:return "Pierce";
case 3:return "Sweep";
case 4:return "Quick Draw";
case 5:return "Finisher";
case 6:return "Heavy Blow";
default:return "";
}
}
 static get Treasure(){
return (("Treasure: every "+15)+" enemies your pirates defeat, you pick an item");
}
 static FactionRule(f){
switch(f){
case 1:return "Fast fighters who build up their own power the longer a fight lasts.";
case 2:return "Healers, and heroes who help the team even when they fall. They support any faction.";
case 3:return "They build charge by attacking and being hit, then transform into a stronger form.";
case 4:return (((("Students who learn by fighting. After "+LessonRules.For(0))+" fights on the field you pick one of two gifts for them, and after ")+LessonRules.For(1))+" you pick how it grows. Put them in early and they finish strong.");
case 5:return (("Wandering swords with no master but each other. "+(GameText.Techniques??''))+". Who stands behind whom decides everything.");
case 6:return "Ninjas with an element sealed inside each. Burn stacks but fades fast. Poison stacks and stays. Chill stacks into a slow. Shock does not stack for long: the next attack uses it all up.";
case 7:return (("Pirates who hunt for items, steal them, and grow with the ones you hold. "+(GameText.Treasure??''))+".");
case 8:return "The Monkey King, who fought all of heaven and won. A legend with no allies but himself.";
case 9:return "The greatest warrior of the Three Kingdoms, and the least loyal. Keep someone behind him that you can spare.";
case 10:return "The undefeated swordsman. One blade for the sun, one for the moon.";
case 11:return "The fox who ruled an emperor's court. Protect her until all nine tails are lit.";
default:return "";
}
}
 static Green(s){
return (("<color=#62e08c>"+(s??''))+"</color>");
}
 static Letters(s){
return s.replaceAll("<color=#62e08c>","").replaceAll("</color>","").length;
}
 static AmountOf(list,like){
for(let i=0;(i<list.length);i++){if((list[i].Trigger===like.Trigger&&list[i].Effect===like.Effect)){return list[i].Amount;
}
}
return 0;
}
 static Skills(u,bare){
let parts=[];
let moments=[];
for(let i=0;(i<u.Abilities.length);i++){
let a=u.Abilities[i];
let words=GameText.Ability(a),moment=GameText.When$AbilityDef(a);
if(words.startsWith(moment)){words=words.slice(moment.length);
}
else {moment="";
}
if((bare!=null&&GameText.AmountOf(bare.Abilities,a)!==a.Amount)){words=GameText.Green(words);
}
let same=(moment===""?(-1):moments.indexOf(moment));
if((same>=0)){
parts[same]+=(", "+(words??''));
continue;
}
parts.push(((moment??'')+(words??'')));
moments.push(moment);
}
return parts;
}
 static Breakdown(u){
let rows=[];
let now=u.ToDef(),bare=u.Bare();
let gift=(u.Gifts.length===0?null:u.Levelled(u.Gifts[(u.Gifts.length-1)]));
let kinds=[];
let counts=[];
GameText.CountItems(u,kinds,counts);
let health="",attack="",speed="";
if((gift!=null&&gift.HpBonus!==0)){health+=(GameText.Source(gift.Id,1,("+"+gift.HpBonus))??'');
}
for(let i=0;(i<kinds.length);i++){
if(kinds[i].HpBonus!==0){health+=(GameText.Source(kinds[i].Id,counts[i],("+"+(kinds[i].HpBonus*counts[i])))??'');
}
if(kinds[i].AttackBonus!==0){attack+=(GameText.Source(kinds[i].Id,counts[i],("+"+(kinds[i].AttackBonus*counts[i])))??'');
}
if(kinds[i].SpeedPct!==0){speed+=(GameText.Source(kinds[i].Id,counts[i],(("+"+(kinds[i].SpeedPct*counts[i]))+"% speed"))??'');
}
}
if(health!==""){
rows.push((now.MaxHp+" health"));
rows.push(((((u.Base.Id??'')+" ")+bare.MaxHp)+(health??'')));
}
if(attack!==""){
rows.push((now.Attack+" attack"));
rows.push(((((u.Base.Id??'')+" ")+bare.Attack)+(attack??'')));
}
if(speed!==""){
rows.push(("Attacks every "+(GameText.Seconds(now.AttackIntervalTicks)??'')));
rows.push(((((u.Base.Id??'')+" ")+(GameText.Seconds(bare.AttackIntervalTicks)??''))+(speed??'')));
}
for(let i=0;(i<now.Abilities.length);i++){
let a=now.Abilities[i];
let own=GameText.AmountOf(bare.Abilities,a);
if(own===a.Amount){continue;
}
let from=((own>0)?GameText.Source(u.Base.Id,1,GameText.Shown(a.Effect,own)):"");
let more=(gift==null?0:GameText.AmountOf(gift.Abilities,a));
if((more>0)){from+=(GameText.Source(gift.Id,1,GameText.Shown(a.Effect,more))??'');
}
for(let k=0;(k<kinds.length);k++){
more=(GameText.AmountOf(kinds[k].AddedAbilities,a)*counts[k]);
if((more>0)){from+=(GameText.Source(kinds[k].Id,counts[k],GameText.Shown(a.Effect,more))??'');
}
}
rows.push(GameText.Ability(a));
rows.push(from.slice("   +   ".length));
}
if(now.Strike!==bare.Strike){
rows.push(GameText.Style(now.Strike,now.StrikePct));
rows.push(gift.Id);
}
return rows;
}
 static Source(name,copies,gives){
return ((("   +   "+(name??''))+((((copies>1)?(" x"+copies):""))??''))+(((gives===""?"":("  "+(gives??''))))??''));
}
 static Shown(e,amount){
switch(e){
case 27:case 30:case 33:return "";
case 7:return String(((amount*4)));
case 8:return String(((amount*1)));
case 10:return String(((amount*5)));
case 9:return ((amount*8)+"%");
case 28:case 29:case 31:case 32:case 40:case 38:case 20:return (amount+"%");
default:return String(amount);
}
}
 static CountItems(u,kinds,counts){
for(let i=0;(i<u.Items.length);i++){
let at=(-1);
for(let k=0;(k<kinds.length);k++){if(kinds[k].Id===u.Items[i].Id){at=k;
}
}
if((at<0)){
kinds.push(u.Items[i]);
counts.push(1);
}
else {counts[at]++;
}
}
}
 static Change(u,item,copies){
let after=Object.assign(new OwnedUnit(),{Base:u.Base,Level:u.Level});
after.Gifts.push(...u.Gifts);
after.Items.push(...u.Items);
for(let i=0;(i<copies);i++){after.Items.push(item);
}
let now=u.ToDef(),then=after.ToDef();
let parts=[];
if(then.MaxHp!==now.MaxHp){parts.push((((then.MaxHp+" health (now ")+now.MaxHp)+")"));
}
if(then.Attack!==now.Attack){parts.push((((then.Attack+" attack (now ")+now.Attack)+")"));
}
if(then.AttackIntervalTicks!==now.AttackIntervalTicks){parts.push((((("Attacks every "+(GameText.Seconds(then.AttackIntervalTicks)??''))+" (now ")+(GameText.Seconds(now.AttackIntervalTicks)??''))+")"));
}
for(let i=0;(i<then.Abilities.length);i++){
let a=then.Abilities[i];
let had=GameText.AmountOf(now.Abilities,a);
if(had===a.Amount){continue;
}
let words=GameText.Ability(a);
let note=words.indexOf(" (stacks");
if((note>=0)){words=words.substr(0,note);
}
if((had>0)){parts.push(((((words??'')+" (now ")+(GameText.Shown(a.Effect,had)??''))+")"));
}
else {parts.push(((copies>1)?("New skill. "+(words??'')):("A new skill for "+(u.Base.Id??''))));
}
}
return (parts.length===0?("No change for "+(u.Base.Id??'')):GameText.Join(parts));
}
 static Join(parts){
return parts.slice().join(". ");
}
 static Hero(u,bare){
let parts=GameText.Skills(u,bare);
if(u.Strike!==0){parts.push(((bare!=null&&bare.Strike!==u.Strike)?GameText.Green(GameText.Style(u.Strike,u.StrikePct)):GameText.Style(u.Strike,u.StrikePct)));
}
if(u.Transform!=null){parts.push((("Powers up at "+u.Transform.ChargeNeeded)+" charge"));
}
if(u.Targeting===1){parts.push("Attacks the enemy back line first");
}
if(parts.length===0){parts.push((u.Gifts!=null?"Learns a gift by fighting, which later grows":"A straightforward fighter"));
}
return GameText.Join(parts);
}
 static OwnSkills(u,bare){
let own=[];
for(let i=0;(i<u.Abilities.length);i++){if((GameText.AmountOf(bare.Abilities,u.Abilities[i])>0)){own.push(u.Abilities[i]);
}
}
let d=Object.assign(new UnitDef(),{Abilities:own.slice(),Strike:u.Strike,StrikePct:u.StrikePct,Targeting:u.Targeting,Faction:u.Faction,Rarity:u.Rarity,Transform:u.Transform});
return ((((GameText.Hero(d,bare)??'')+". ")+(GameText.Green((("Plus "+((u.Abilities.length-own.length)))+" more skills, see Breakdown"))??''))+".");
}
 static Card(u){
switch(u.Id){
case "Sun Wukong":return "Fights beside two copies of himself, and returns once from defeat";
case "Lu Bu":return "Hits a whole line. Each kill makes him stronger, and he strikes again";
case "Musashi":return "Cuts two enemies at once. Blocks every third attack and hits back";
case "Hushfall":return "Dodges two attacks. Every hit makes him stronger, and each kill lets him strike again";
case "Ruinweaver":return "Every attack burns, poisons and slows the target";
case "Saltwitch":return "Every 5 seconds, a wave hits the enemy front line and swaps it. More items, bigger wave";
case "Coinsnatch":return "Starts each fight with a copy of a random enemy item";
case "Spiralhex":return (("Hits "+u.Abilities[0].Amount)+"% harder for each different ailment on the target");
case "Barrelbeard":return "Explodes when he falls. Each item he carries makes it bigger";
case "Hullbreaker":return "Hits a whole line. Stronger with every item he carries";
case "Dreadmast":return "Takes every item of each enemy he defeats, and uses them in the fight";
case "Tamamo":return "The strongest enemy sleeps. At nine tails, every enemy burns";
default:return ((GameText.Hero(u,null)??'')+((((u.Gifts!=null&&(u.Abilities.length>0))?". Learns a gift, which later grows":""))??''));
}
}
 static Gift(g,hero){
let parts=[];
if(g.HpBonus!==0){parts.push((("+"+g.HpBonus)+" health"));
}
for(let i=0;(i<g.Abilities.length);i++){
let a=g.Abilities[i];
let already=false;
for(let j=0;(j<hero.Abilities.length);j++){already=(already|(hero.Abilities[j].Trigger===a.Trigger&&hero.Abilities[j].Effect===a.Effect));
}
parts.push(((GameText.Ability(a)??'')+(((already?" more":""))??'')));
}
if(g.Strike!==0){parts.push(GameText.Style(g.Strike,g.StrikePct));
}
return GameText.Join(parts);
}
 static Growth(first,upgrade,hero){
let news=[];
for(let i=0;(i<upgrade.Abilities.length);i++){if(GameText.AmountOf(first.Abilities,upgrade.Abilities[i])!==upgrade.Abilities[i].Amount){news.push(upgrade.Abilities[i]);
}
}
let g=Object.assign(new Gift(),{HpBonus:(upgrade.HpBonus-first.HpBonus),Strike:upgrade.Strike,StrikePct:upgrade.StrikePct,Abilities:news.slice()});
let keeps=((news.length<upgrade.Abilities.length)||first.HpBonus!==0);
return ((((keeps?"the same. ":""))??'')+(GameText.Gift(g,hero)??''));
}
 static Gold(s){
return (("<color=#ffc95a>"+(s??''))+"</color>");
}
 static Line(r){
return (r===0?"Front line":"Back line");
}
 static Form(t,normalInterval){
let s=((((((t.FormId??'')+": ")+t.HpBonus)+" more health, ")+t.AttackBonus)+" more attack");
if(((t.AttackIntervalTicks>0)&&(t.AttackIntervalTicks<normalInterval))){s+=" and faster strikes";
}
for(let i=0;(i<t.AddedAbilities.length);i++){s+=(". "+(GameText.Ability(t.AddedAbilities[i])??''));
}
return ((s??'')+".");
}
 static Item(e){
let parts=[];
if(e.HpBonus!==0){parts.push((("+"+e.HpBonus)+" health"));
}
if(e.AttackBonus!==0){parts.push((("+"+e.AttackBonus)+" attack"));
}
if(e.SpeedPct!==0){parts.push((("+"+e.SpeedPct)+"% attack speed"));
}
for(let i=0;(i<e.AddedAbilities.length);i++){parts.push(GameText.Ability(e.AddedAbilities[i]));
}
return GameText.Join(parts);
}
}
class GhostBook{
 static get RunNumber(){
return U.PlayerPrefs.GetInt("ss_run_number",0);
}
 static SeedForNextBoss(random){
let count=FinalBoss.All().length;
return BigInt.asUintN(64,BigInt.asUintN(64,random*BigInt(count))+BigInt(((U.PlayerPrefs.GetInt("ss_boss_turn",0)%count))));
}
 static Next(run,mode,rating,seed){
if(run.Day===1){U.PlayerPrefs.SetInt("ss_run_number",(GhostBook.RunNumber+1));
}
if(run.Day===3){U.PlayerPrefs.SetInt("ss_boss_turn",(Number(((seed%BigInt(FinalBoss.All().length))))+1));
}
let lines=[];
let saved=U.PlayerPrefs.GetString(("ss_ghosts_"+run.Day),"").split("\n");
for(let i=0;(i<saved.length);i++){if(saved[i]!==""){lines.push(saved[i]);
}
}
let rival=Ghost.Pick(lines,mode,rating,run.GhostsMet,new Rng(BigInt.asUintN(64,seed+BigInt(run.Day))));
let mine=Ghost.Write(run,mode,rating,GhostBook.RunNumber);
if(mine!==""){lines.push(mine);
}
while((lines.length>12)){lines.splice(0,1);
}
U.PlayerPrefs.SetString(("ss_ghosts_"+run.Day),lines.slice().join("\n"));
U.PlayerPrefs.Save();
return rival;
}
}
class GuiScale{
 static Begin(designWidth,designHeight){
let saved=U.GUI.matrix.$c();
let scale=U.Mathf.Min((U.Screen.width/designWidth),(U.Screen.height/designHeight));
let offsetX=(((U.Screen.width-(designWidth*scale)))*0.5);
let offsetY=(((U.Screen.height-(designHeight*scale)))*0.5);
InkUi.CanvasScale=scale;
U.GUI.matrix=U.Matrix4x4.TRS(new U.Vector3(offsetX,offsetY,0),U.Quaternion.identity,new U.Vector3(scale,scale,1));
return saved.$c();
}
 static End(saved){
InkUi.CanvasScale=1;
U.GUI.matrix=saved.$c();
}
}
class HeroMotion{
 static Across(p,u){
return (((((p.Lean+(p.Sway*U.Mathf.Sin((p.Phase*0.5)))))*u)*u)+((((p.Flutter*0.7)*U.Mathf.Sin(((p.Phase*1.3)-(u*5))))*u)*((1-u))));
}
 static Up(p,u,v){
let t=U.Mathf.Clamp01((((u-0.2))/0.5));
return (((((p.Rise*U.Mathf.Sin(p.Phase))*t)*t)*((3-(2*t))))+((((p.Flutter*v)*v)*u)*U.Mathf.Sin((((p.Phase*1.1)-1.2)+(v*1.6)))));
}
 static Draw(r,tex,tint,flip,p){
if((tex==null||U.Event.current.type!==7)){return;
}
let old=U.GUI.color.$c();
U.GUI.color=U.Color.op_Multiply(old,tint);
let m=U.GUI.matrix.$c();
let straight=((U.Mathf.Abs(m.m01)<0.00010)&&(U.Mathf.Abs(m.m10)<0.00010));
let overlap=((straight||(U.GUI.color.a<0.99))?0:(0.6/U.Mathf.Sqrt(((m.m00*m.m00)+(m.m10*m.m10)))));
let pad=((U.Mathf.Abs(p.Lean)+U.Mathf.Abs(p.Sway))+p.Flutter),wide=(((r.width+(pad*2)))/14);
for(let j=0;(j<14);j++){
let from=((r.x-pad)+(wide*j)),to=(from+wide),v=U.Mathf.Clamp((((((from+to)-(r.x*2)))/r.width)-1),(-1.2),1.2);
let bottom=(r.y+r.height);
for(let i=0;(i<22);i++){
let u0=(i/22),u1=(((i+1))/22),x=(r.x+HeroMotion.Across(p,(((u0+u1))*0.5)));
let top=((r.y+(r.height*((1-u1))))-HeroMotion.Up(p,u1,v));
let x0=U.Mathf.Max(from,x),x1=U.Mathf.Min((to+overlap),(x+r.width)),y0=top,y1=(bottom+overlap);
if(straight){
x0=HeroMotion.OnPixel(x0,m.m00,m.m03);
x1=HeroMotion.OnPixel(x1,m.m00,m.m03);
y0=HeroMotion.OnPixel(y0,m.m11,m.m13);
y1=HeroMotion.OnPixel(y1,m.m11,m.m13);
}
if(((x1>x0)&&(y1>y0))){
let left=(((x0-x))/r.width),right=(((x1-x))/r.width),rise=(((u1-u0))/((bottom-top)));
let low=(u0+(((bottom-y1))*rise)),high=(u0+(((bottom-y0))*rise));
let uv=(flip?new U.Rect((1-left),low,(left-right),(high-low)):new U.Rect(left,low,(right-left),(high-low))).$c();
U.GUI.DrawTextureWithTexCoords(new U.Rect(x0,y0,(x1-x0),(y1-y0)),tex,uv,true);
}
bottom=top;
}
}
U.GUI.color=old.$c();
}
 static OnPixel(at,scale,offset){
return (((U.Mathf.Round(((at*scale)+offset))-offset))/scale);
}
}
class Pose{
 Lean=0;
 Sway=0;
 Rise=0;
 Flutter=0;
 Phase=0;
 $c(){const r=new Pose();r.Lean=this.Lean;r.Sway=this.Sway;r.Rise=this.Rise;r.Flutter=this.Flutter;r.Phase=this.Phase;return r}
}
const InkUi_Face={0:'Brush',1:'Numbers',2:'Body',3:'BodyBold'};
class InkUi{
 static Ink=InkUi.Hex(1315100);
 static Paper=InkUi.Hex(16513783);
 static Red=InkUi.Hex(15020589);
 static Gold=InkUi.Hex(16762161);
 static Better=InkUi.Hex(6480012);
 static Green=InkUi.Hex(3789946);
 static Grey=InkUi.Hex(5985896);
 static Soft=InkUi.Hex(14209764);
 static Blue=InkUi.Hex(6279423);
 static Interactive=true;
 static CanvasScale=1;
 static brush=null;
 static numbers=null;
 static body=null;
 static bodyBold=null;
 static styles=new Map();
 static content=new U.GUIContent();
 static Hex(rgb){
return new U.Color((((((rgb>>16))&255))/255),(((((rgb>>8))&255))/255),(((rgb&255))/255),1);
}
 static Fade(c,alpha){
return new U.Color(c.r,c.g,c.b,(c.a*alpha));
}
 static Picture$Rect_Texture2D(r,tex){
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,tex,U.Color.white,false);
}
 static Picture$Rect_Texture2D_Color_Boolean(r,tex,tint,flip){
if(tex==null){return;
}
let old=U.GUI.color.$c();
U.GUI.color=U.Color.op_Multiply(old,tint);
U.GUI.DrawTextureWithTexCoords(r,tex,(flip?new U.Rect(1,0,(-1),1):new U.Rect(0,0,1,1)),true);
U.GUI.color=old.$c();
}
 static Fit(r,tex){
if(tex==null){return;
}
let k=U.Mathf.Min((r.width/tex.width),(r.height/tex.height));
let w=(tex.width*k),h=(tex.height*k);
InkUi.Picture$Rect_Texture2D(new U.Rect((r.center.x-(w*0.5)),(r.center.y-(h*0.5)),w,h),tex);
}
 static Fill(r,c){
let old=U.GUI.color.$c();
U.GUI.color=U.Color.op_Multiply(old,c);
U.GUI.DrawTexture(r,U.Texture2D.whiteTexture);
U.GUI.color=old.$c();
}
 static Brush(r,shape,c){
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,ArtLibrary.Ink(shape),c,false);
}
 static Icon$Single_Single_Single_String(x,y,size,part){
InkUi.Icon$Single_Single_Single_String_Color(x,y,size,part,U.Color.white);
}
 static Icon$Single_Single_Single_String_Color(x,y,size,part,c){
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((x-(size*0.5)),(y-(size*0.5)),size,size),ArtLibrary.Part(part),c,false);
}
 static Slant(r,c,mirror){
let cap=(r.height*0.4);
if((r.width<=(cap*2))){return;
}
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(r.x,r.y,cap,r.height),ArtLibrary.Part((mirror?"slant_right":"slant_left")),c,mirror);
InkUi.Fill(new U.Rect(((r.x+cap)-0.5),r.y,((r.width-(cap*2))+1),r.height),c);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.xMax-cap),r.y,cap,r.height),ArtLibrary.Part((mirror?"slant_left":"slant_right")),c,mirror);
}
 static Turn(degrees,pivot,scale){
let saved=U.GUI.matrix.$c();
let p=new U.Vector3(pivot.x,pivot.y,0);
U.GUI.matrix=U.Matrix4x4.op_Multiply(U.Matrix4x4.op_Multiply(saved,U.Matrix4x4.TRS(p,U.Quaternion.Euler(0,0,degrees),new U.Vector3(scale,scale,1))),U.Matrix4x4.TRS(U.Vector3.op_UnaryNegation(p),U.Quaternion.identity,U.Vector3.one));
return saved.$c();
}
 static FontFor(f){
if(InkUi.brush==null){InkUi.brush=U.Resources.Load(U.Font,"Fonts/ShowdownBrush");
}
if(InkUi.numbers==null){InkUi.numbers=U.Resources.Load(U.Font,"Fonts/ShowdownNumbers");
}
if(InkUi.body==null){InkUi.body=U.Resources.Load(U.Font,"Fonts/ShowdownText");
}
if(InkUi.bodyBold==null){InkUi.bodyBold=U.Resources.Load(U.Font,"Fonts/ShowdownTextBold");
}
switch(f){
case 0:return InkUi.brush;
case 1:return InkUi.numbers;
case 2:return InkUi.body;
default:return InkUi.bodyBold;
}
}
 static Style(face,size,anchor,wrap){
let key=(((face|((size<<4)))|((anchor<<16)))|((wrap?16777216:0)));
let s=null;
if(!((s=InkUi.styles.get(key)??null)!=null)){
s=new U.GUIStyle();
s.fontSize=size;
s.alignment=anchor;
s.wordWrap=wrap;
s.richText=true;
s.clipping=0;
InkUi.styles.set(key,s);
}
if(s.font==null){s.font=InkUi.FontFor(face);
}
return s;
}
 static Text$Rect_String_Face_Int32_Color(r,text,face,size,c){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(r,text,face,size,c,4,false);
}
 static Text$Rect_String_Face_Int32_Color_TextAnchor(r,text,face,size,c,anchor){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(r,text,face,size,c,anchor,false);
}
 static Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(r,text,face,size,c,anchor,wrap){
let real=U.Mathf.Max(1,U.Mathf.RoundToInt((size*InkUi.CanvasScale)));
let k=(real/size);
let s=InkUi.Style(face,real,anchor,wrap);
s.normal.textColor=c.$c();
let saved=U.GUI.matrix.$c();
U.GUI.matrix=U.Matrix4x4.op_Multiply(saved,U.Matrix4x4.TRS(U.Vector3.zero,U.Quaternion.identity,new U.Vector3((1/k),(1/k),1)));
U.GUI.Label(new U.Rect((r.x*k),(r.y*k),(r.width*k),(r.height*k)),text,s);
U.GUI.matrix=saved.$c();
}
 static Outlined(r,text,face,size,fill,line,width){
for(let i=0;(i<12);i++){
let a=(((i*3.141593)*2)/12);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((r.x+(U.Mathf.Cos(a)*width)),(r.y+(U.Mathf.Sin(a)*width)),r.width,r.height),text,face,size,line);
}
InkUi.Text$Rect_String_Face_Int32_Color(r,text,face,size,fill);
}
 static FitSize(text,face,size,width){
while((size>12)){
InkUi.content.text=text;
if((InkUi.Style(face,size,4,false).CalcSize(InkUi.content).x<=width)){break;
}
size--;
}
return size;
}
 static Hover(r){
return (InkUi.Interactive&&r.Contains(U.Event.current.mousePosition));
}
 static Hit(r){
return (InkUi.Interactive&&U.GUI.Button(r,U.GUIContent.none,U.GUIStyle.none));
}
 static Touch=U.Application.isMobilePlatform;
 static Button$Rect_String_Int32_Boolean_Int32(r,text,size,primary,variant){
return InkUi.Button$Rect_String_Int32_Boolean_Int32_Boolean_Single(r,text,size,primary,variant,true,0);
}
 static Button$Rect_String_Int32_Boolean_Int32_Boolean_Single(r,text,size,primary,variant,enabled,textShift){
let hover=((enabled&&InkUi.Hover(r))&&((!InkUi.Touch||U.GUIUtility.hotControl!==0)));
let held=(hover&&U.GUIUtility.hotControl!==0);
let saved=InkUi.Turn((hover?(-1):0),r.center,(held?0.97:(hover?1.05:1)));
let paint=(!enabled?InkUi.Grey:(primary?InkUi.Red:(hover?InkUi.Gold:InkUi.Paper))).$c();
let shape=("button_"+variant);
InkUi.Brush(new U.Rect((r.x+6),(r.y+7),r.width,r.height),shape,new U.Color(0,0,0,0.5));
InkUi.Brush(r,shape,paint);
let label=new U.Rect(((r.x-(r.width*0.02))+textShift),r.y,r.width,r.height);
InkUi.Text$Rect_String_Face_Int32_Color(label,text,0,size,((primary||!enabled)?InkUi.Paper:InkUi.Ink));
U.GUI.matrix=saved.$c();
return (InkUi.Hit(r)&&enabled);
}
 static Band(r,text,size,paint,variant){
InkUi.Brush(r,("name_band_"+variant),paint);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((r.x-4),r.y,r.width,r.height),text,0,InkUi.FitSize(text,0,size,(r.width*0.76)),InkUi.Paper);
}
 static Slider(r,value){
let id=U.GUIUtility.GetControlID(2);
let e=U.Event.current;
let grab=new U.Rect((r.x-10),(r.y-14),(r.width+20),(r.height+28));
let type=e.GetTypeForControl(id);
if(((type===0&&InkUi.Interactive)&&grab.Contains(e.mousePosition))){
U.GUIUtility.hotControl=id;
value=U.Mathf.Clamp01((((e.mousePosition.x-r.x))/r.width));
e.Use();
}
else {if((type===3&&U.GUIUtility.hotControl===id)){
value=U.Mathf.Clamp01((((e.mousePosition.x-r.x))/r.width));
e.Use();
}
else {if((type===1&&U.GUIUtility.hotControl===id)){
U.GUIUtility.hotControl=0;
e.Use();
}
}
}
InkUi.Slant(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),InkUi.Paper,false);
InkUi.Slant(r,InkUi.Grey,false);
InkUi.Slant(new U.Rect(r.x,r.y,(r.width*value),r.height),InkUi.Red,false);
InkUi.Icon$Single_Single_Single_String((r.x+(r.width*value)),r.center.y,56,"win_on");
return value;
}
 static FactionKey(f){
switch(f){
case 1:return "duskblade";
case 2:return "gravewarden";
case 4:return "gifted";
case 5:return "swordkin";
case 6:return "sealbound";
case 7:return "blacktide";
case 8:return "heavens_equal";
case 9:return "peerless";
case 10:return "two_heavens";
case 11:return "nine_tails";
default:return "ascendant";
}
}
 static FactionColor(f){
switch(f){
case 1:return InkUi.Hex(8211440);
case 2:return InkUi.Hex(1025423);
case 3:return InkUi.Hex(14841868);
case 4:return InkUi.Hex(3110120);
case 5:return InkUi.Hex(11019055);
case 6:return InkUi.Hex(12724870);
case 7:return InkUi.Hex(10716186);
case 8:return InkUi.Hex(12614144);
case 9:return InkUi.Hex(10686236);
case 10:return InkUi.Hex(2243212);
case 11:return InkUi.Hex(6238144);
default:return InkUi.Hex(3814727);
}
}
 static LineColor(row){
return (row===0?InkUi.Hex(14172218):(row===1?InkUi.Hex(14260764):InkUi.Hex(4161504))).$c();
}
 static LineNames=["Front","Middle","Back"];
 static RarityColor(r){
switch(r){
case 0:return InkUi.Hex(7827850);
case 1:return InkUi.Hex(2071116);
case 2:return InkUi.Hex(2061536);
case 3:return InkUi.Hex(9451744);
case 4:return InkUi.Hex(14715392);
default:return InkUi.Hex(14689374);
}
}
 static Crest(x,y,size,f){
if(f!==0){InkUi.Icon$Single_Single_Single_String(x,y,size,("crest_"+(InkUi.FactionKey(f)??'')));
}
}
 static Stars(x,y,size,level){
let shown=U.Mathf.Max(3,level);
for(let i=0;(i<shown);i++){InkUi.Icon$Single_Single_Single_String_Color((x+((((i-(((shown-1))*0.5)))*size)*0.92)),y,size,((i<level)?"star_on":"star_off"),InkUi.StarColor(level));
}
}
 static StarColor(level){
return ((level>=4)?InkUi.Hex(16738908):U.Color.white).$c();
}
 static Coin(x,y,size,amount){
InkUi.Icon$Single_Single_Single_String(x,y,size,"coin");
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((x-size),(y-size),(size*2),(size*2)),String(amount),1,U.Mathf.RoundToInt((size*(((amount>=100)?0.42:((amount>=10)?0.52:0.6))))),InkUi.Ink);
}
 static Stat(x,y,kind,value,size,icon,text){
InkUi.Icon$Single_Single_Single_String_Color(x,y,(size*1.15),("icon_"+(kind??'')),icon);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((x+(size*0.68)),(y-size),300,(size*2)),value,1,size,text,3);
}
 static RoundSlot(x,y,size,icon){
let r=new U.Rect(x,y,size,size);
if(icon==null){
InkUi.Brush(r,"ink_ring",InkUi.Fade(InkUi.Hex(9275292),0.7));
return;
}
InkUi.Brush(r,"ink_circle",(InkUi.Hover(r)?InkUi.Gold:InkUi.Paper));
InkUi.Fit(new U.Rect((x+(size*0.17)),(y+(size*0.17)),(size*0.66),(size*0.66)),icon);
}
}
class Profile{
 static get Rating(){
return U.PlayerPrefs.GetInt("ss_rating",1000);
}
 static get Peak(){
return U.PlayerPrefs.GetInt("ss_peak",1000);
}
 static get Runs(){
return U.PlayerPrefs.GetInt("ss_ranked_runs",0);
}
 static get Finished(){
return U.PlayerPrefs.GetInt("ss_ranked_finished",0);
}
 static ChangeFor(run){
return Elo.Change(Profile.Rating,run,Profile.Runs);
}
 static Record(run){
let change=Profile.ChangeFor(run),now=(Profile.Rating+change);
U.PlayerPrefs.SetInt("ss_peak",Math.max(Profile.Peak,now));
U.PlayerPrefs.SetInt("ss_rating",now);
U.PlayerPrefs.SetInt("ss_ranked_runs",(Profile.Runs+1));
if(run.Status===1){U.PlayerPrefs.SetInt("ss_ranked_finished",(Profile.Finished+1));
}
U.PlayerPrefs.Save();
return change;
}
 static get DayNumber(){
return Math.trunc((S.DateTime.op_Subtraction(S.DateTime.UtcNow.Date,new S.DateTime(2026,1,1))).TotalDays);
}
}
class ScrollGrid{
 Area=new U.Rect();
 count=0;
 scroll=0;
 speed=0;
 dragId=0;
 dragY=0;
 dragStartY=0;
 dragTime=0;
 dragMoved=false;
 constructor(area){
this.Area=area.$c();
}
 Reset(tiles){
this.count=tiles;
this.scroll=this.speed=0;
}
 get MaxScroll(){
return U.Mathf.Max(0,(((Math.trunc((((this.count+5)-1))/5)*262)+16)-this.Area.height));
}
 Cell(i){
return new U.Rect((this.Area.x+((i%5)*222)),(((this.Area.y+8)+(Math.trunc(i/5)*262))-this.scroll),206,248);
}
 Visible(i){
let r=this.Cell(i);
return ((r.yMax>=this.Area.y)&&(r.y<=this.Area.yMax));
}
 Update(){
let tapped=(-1);
let e=U.Event.current;
let id=U.GUIUtility.GetControlID(2);
let type=e.GetTypeForControl(id);
let at=e.mousePosition.$c();
let bar=((((at.x>(this.Area.xMax-4))&&(at.x<(this.Area.xMax+50)))&&(at.y>=this.Area.y))&&(at.y<this.Area.yMax));
if((type===0&&((this.Area.Contains(at)||bar)))){
U.GUIUtility.hotControl=id;
this.dragId=id;
this.dragY=this.dragStartY=at.y;
this.dragTime=U.Time.time;
this.dragMoved=bar;
this.speed=0;
if(bar){this.scroll=((((at.y-this.Area.y))/this.Area.height)*this.MaxScroll);
}
e.Use();
}
else {if(((type===3&&this.dragId!==0)&&U.GUIUtility.hotControl===this.dragId)){
let step=(at.y-this.dragY);
if((U.Mathf.Abs((at.y-this.dragStartY))>14)){this.dragMoved=true;
}
if(bar){this.scroll=((((at.y-this.Area.y))/this.Area.height)*this.MaxScroll);
}
else {if(this.dragMoved){
this.scroll=(this.scroll-step);
let seconds=U.Mathf.Max(0.008,(U.Time.time-this.dragTime));
this.speed=((this.speed*0.6)-((step/seconds)*0.4));
}
}
this.dragY=at.y;
this.dragTime=U.Time.time;
e.Use();
}
else {if(((type===1&&this.dragId!==0)&&U.GUIUtility.hotControl===this.dragId)){
U.GUIUtility.hotControl=0;
this.dragId=0;
if(((U.Time.time-this.dragTime)>0.12)){this.speed=0;
}
if(!this.dragMoved){
this.speed=0;
for(let i=0;(i<this.count);i++){if(this.Cell(i).Contains(at)){tapped=i;
}
}
}
e.Use();
}
else {if(type===6){
this.scroll=(this.scroll+(e.delta.y*34));
this.speed=0;
e.Use();
}
else {if(((type===7&&this.dragId===0)&&this.speed!==0)){
this.scroll=(this.scroll+(this.speed*U.Time.deltaTime));
this.speed=(this.speed*U.Mathf.Max(0,(1-(U.Time.deltaTime*3.2))));
if((U.Mathf.Abs(this.speed)<12)){this.speed=0;
}
}
}
}
}
}
if(((this.scroll<0)||(this.scroll>this.MaxScroll))){
this.scroll=U.Mathf.Max(0,U.Mathf.Min(this.MaxScroll,this.scroll));
this.speed=0;
}
return tapped;
}
 Cover(){
InkUi.Fill(new U.Rect((-700),(-900),(this.Area.xMax+720),(900+this.Area.y)),InkUi.Ink);
InkUi.Fill(new U.Rect((-700),this.Area.yMax,(this.Area.xMax+720),900),InkUi.Ink);
if((this.MaxScroll<=0)){return;
}
let track=new U.Rect((this.Area.xMax+10),(this.Area.y+8),12,(this.Area.height-16));
InkUi.Fill(track,InkUi.Hex(2762038));
let size=U.Mathf.Max(90,((track.height*this.Area.height)/((this.Area.height+this.MaxScroll))));
InkUi.Fill(new U.Rect(track.x,(track.y+((((track.height-size))*this.scroll)/this.MaxScroll)),track.width,size),InkUi.Red);
}
}
class ShopScreen extends U.MonoBehaviour{
 seed=1n;
 run=null;
 mode=0;
 twist=null;
 startRating=0;
 ratingChange=0;
 selected=(-1);
 looking=(-1);
 holding=(-1);
 dragId=0;
 dragFrom=(-1);
 dragging=false;
 dragDown=new U.Vector2();
 dragAt=new U.Vector2();
 message="";
 hint="";
 hovered=null;
 showFight=false;
 showLog=false;
 explained=null;
 showOdds=false;
 showBoss=false;
 events=new EventScreen();
 factions=new FactionScreen();
 warnedDay=0;
 showResult=false;
 logPage=0;
 viewer=null;
 OnExit=null;
 get HasActiveRun(){
return (this.run!=null&&this.run.Status===0);
}
 get WouldScore(){
return ((this.HasActiveRun&&this.mode===1)&&(this.run.Day>1));
}
 Start(){
this.viewer=this.gameObject.AddComponent(BattleViewer);
this.viewer.enabled=false;
this.viewer.OnContinue=(()=>{
this.viewer.enabled=false;
}
);
if(this.run==null){this.NewRun();
}
}
 Begin(newMode){
let left=this.WouldScore;
if(left){this.ratingChange=Profile.Record(this.run);
}
this.mode=newMode;
this.seed=GhostBook.SeedForNextBoss(BigInt(U.Random.Range(1,200000)));
this.NewRun();
if(left){this.message=(("The ranked run you left counted: "+(ShopScreen.Signed(this.ratingChange)??''))+" rating.");
}
if(this.viewer!=null){this.viewer.enabled=false;
}
}
 NewRun(){
let ranked=this.mode===1;
this.twist=(ranked?null:Twists.ForDay(Profile.DayNumber));
this.startRating=Profile.Rating;
this.run=new RunState(this.seed,(ranked?Ranked.ModsFor(this.startRating):this.twist.Mods));
this.selected=this.looking=this.holding=this.calling=this.rewardItem=this.rewardFor=(-1);
this.showLog=this.showFight=this.showOdds=this.showBoss=this.showResult=this.factions.Hidden=false;
this.warnedDay=0;
this.message=(ranked?"Ranked, is it? Every fight counts. Choose well!":(((this.twist.Name??'')+"! ")+(this.twist.Text??'')));
}
 static Signed(n){
return (((((n>0)?"+":""))??'')+n);
}
 Report(r,ok){
this.message=(r.Ok?ok:r.Reason);
}
 OnGUI(){
if(this.run==null){return;
}
if((this.viewer!=null&&this.viewer.enabled)){return;
}
Backdrop.Draw("bg_shop");
let saved=GuiScale.Begin(1920,1080);
this.Draw();
GuiScale.End(saved);
InkUi.Interactive=true;
}
 Draw(){
this.events.Follow(this.run.Event);
let over=this.run.Status!==0;
let choosing=(!over&&(this.run.Rewards.length>0));
let student=(over?(-1):this.run.NextStudent());
let bossNews=((!over&&this.run.FinalBossKnown)&&!this.run.FinalBossSeen);
let joining=((!over&&this.run.Offer!=null)&&!this.factions.Hidden);
let eventOpen=((!over&&this.run.Event!=null)&&!this.events.Hidden);
InkUi.Interactive=(((((((((((!over&&!choosing)&&(student<0))&&!joining)&&!this.showLog)&&!this.showFight)&&!this.showOdds)&&!this.showBoss)&&!bossNews)&&!this.showResult)&&this.run.Arrived==null)&&!eventOpen);
this.hint="";
this.hovered=this.explained=null;
InkUi.Picture$Rect_Texture2D(new U.Rect((-4),142,354,470),ArtLibrary.Unit("Merchant"));
this.DrawTopBar();
this.DrawModeTag();
this.Drag();
InkUi.Fill(new U.Rect(1383,156,3,380),InkUi.Fade(InkUi.Paper,0.35));
for(let i=0;(i<6);i++){this.DrawCard(i);
}
InkUi.Brush(new U.Rect((-700),604,3320,520),"panel_wide",InkUi.Ink);
InkUi.Fill(new U.Rect((-700),1080,3320,900),InkUi.Ink);
this.DrawShopButtons();
this.DrawParty();
this.DrawBench();
this.DrawInfo();
if(this.run.Event!=null){
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1556,944,350,128),(this.run.Event.Kind===7?"Boss!":"Event!"),72,true,1)){this.events.Hidden=false;
}
}
else {if(this.run.Offer!=null){
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1556,944,350,128),"Faction!",62,true,1)){this.factions.Hidden=false;
}
}
else {if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1556,944,350,128),"Fight!",72,true,1)){
if((this.run.PicksLeft===0||this.warnedDay===this.run.Day)){
this.Fight();
return;
}
this.warnedDay=this.run.Day;
this.message=(("You can still pick "+(((this.run.PicksLeft===1?"a hero":(this.run.PicksLeft+" heroes")))??''))+" today! Press Fight again to go without.");
}
}
}
this.DrawMerchantNote();
if(this.explained!=null){this.DrawBreakdown(this.explained);
}
this.DrawDragged();
InkUi.Interactive=true;
if(over){this.DrawRunOver();
}
else {if(this.showResult){
if(this.events.DrawResult(this.run.EventResult)){this.showResult=false;
}
}
else {if(this.run.Arrived!=null){
if(this.events.DrawArrival(this.run.Arrived)){this.run.Arrived=null;
}
}
else {if(choosing){this.DrawReward();
}
else {if((student>=0)){this.DrawGiftChoice(student);
}
else {if(joining){
this.message=(this.factions.Draw(this.run)??this.message);
}
else {if(bossNews){
if(EventScreen.DrawFinalBoss(this.run)){this.run.SeeFinalBoss();
}
}
else {if(this.showBoss){this.showBoss=!EventScreen.DrawFinalBoss(this.run);
}
else {if(this.showOdds){this.DrawOdds();
}
else {if(this.showFight){this.showFight=(this.viewer!=null&&this.viewer.DrawLastFight());
}
else {if(this.showLog){this.DrawLog();
}
else {if(eventOpen){this.DrawEvent();
}
}
}
}
}
}
}
}
}
}
}
}
}
 DrawTopBar(){
InkUi.Fill(new U.Rect((-700),(-900),3320,920),InkUi.Ink);
InkUi.Brush(new U.Rect((-700),(-34),3320,136),"top_strip",InkUi.Ink);
InkUi.Brush(new U.Rect(28,4,250,88),"button_2",InkUi.Red);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(24,4,250,88),("Day "+this.run.Day),0,44,InkUi.Paper);
ShopScreen.Label(318,"Wins");
let gap=(420/this.run.Mods.WinsToFinish);
for(let i=0;(i<this.run.Mods.WinsToFinish);i++){InkUi.Icon$Single_Single_Single_String((400+(i*gap)),46,U.Mathf.Min(34,(gap+3)),((i<this.run.Wins)?"win_on":"win_off"));
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(822,16,120,60),((this.run.Wins+"/")+this.run.Mods.WinsToFinish),1,30,InkUi.Paper,3);
ShopScreen.Label(948,"Lives");
for(let i=0;(i<this.run.Mods.StartingLives);i++){InkUi.Icon$Single_Single_Single_String((1036+(i*44)),46,44,((i<this.run.Lives)?"heart_on":"heart_off"));
}
ShopScreen.Label(1230,"Gold");
InkUi.Coin(1318,46,58,this.run.Gold);
let more=new U.Rect(1352,16,146,60);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(more,(("+"+this.run.InterestOn(this.run.Gold))+" interest"),3,20,InkUi.Hex(16763226),3);
if(InkUi.Hover(new U.Rect(1230,8,260,74))){this.hint=(((((("Unspent gold is kept. Every "+10)+" gold you save earns ")+this.run.Mods.InterestRate)+" tomorrow, up to ")+this.run.Mods.MaxInterest)+".");
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1500,8,180,74),"Log",32,false,2)){
this.showLog=true;
this.logPage=0;
}
if((this.OnExit!=null&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1700,8,190,74),"Menu",32,false,4))){this.OnExit();
}
}
 static Label(x,text){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,16,120,60),text,3,24,InkUi.Paper,3);
}
 DrawModeTag(){
let r=new U.Rect(14,98,330,58);
let ranked=this.mode===1;
InkUi.Band(r,(ranked?("Ranked  "+Profile.Rating):this.twist.Name),32,InkUi.Red,3);
if(!InkUi.Hover(r)){return;
}
this.hint=(ranked?(((Rank.For(Profile.Rating).Name??'')+" rank. Late wins count most, and so does getting there.")+((((this.run.Day>1)?((" Rating if you stop now: "+(ShopScreen.Signed(Profile.ChangeFor(this.run))??''))+"."):""))??'')):("Today's twist: "+(this.twist.Text??'')));
}
 DrawOwned(card,u){
let best=0;
let party=false;
for(let k=0;(k<this.run.Units.length);k++){
let o=this.run.Units[k];
if((o==null||o.Base.Id!==u.Id)){continue;
}
best=U.Mathf.Max(best,o.Level);
if((k<9)){party=true;
}
}
if(best===0){return;
}
let ones=this.run.CountCopies(u.Id,1),stars=this.run.StarsWithOneMore(u);
let merges=(stars>0);
let text=(merges?(("Makes "+(((stars===2?"two":"three"))??''))+" stars!"):((((party?"In party":"On bench"))??'')+((((ones>0)?((("  "+ones)+"/")+2):((best>1)?(("  "+best)+" stars"):"")))??'')));
let r=new U.Rect((card.x+46),(card.y+176),(card.width-56),40);
let paint=(merges?InkUi.Gold:(party?InkUi.Hex(2071125):InkUi.Hex(3105464))).$c();
if(merges){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-40),(r.y-34),(r.width+80),108),ArtLibrary.Part("glow"),InkUi.Fade(InkUi.Gold,(0.7+(U.Mathf.Sin((U.Time.time*4))*0.3))),false);
}
InkUi.Slant(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),InkUi.Ink,false);
InkUi.Slant(r,paint,false);
InkUi.Text$Rect_String_Face_Int32_Color(r,text,3,InkUi.FitSize(text,3,23,(r.width-34)),(merges?InkUi.Ink:InkUi.Paper));
}
 InShop(id){
for(let i=0;(i<4);i++){if((this.run.Shop[i].Kind===1&&this.run.Shop[i].Unit.Id===id)){return true;
}
}
return false;
}
 DrawCard(i){
let s=this.run.Shop[i];
let r=ShopScreen.CardRect(i);
let paper=ArtLibrary.Part("card_paper");
if(s.Kind===0){
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,paper,new U.Color(0,0,0,0.45),false);
InkUi.Text$Rect_String_Face_Int32_Color(r,"Tomorrow",0,40,InkUi.Fade(InkUi.Paper,0.6));
return;
}
let item=s.Kind===2;
let id=(item?s.Item.Id:s.Unit.Id);
let cost=(item?this.run.CostOf(s.Item):0);
let edge=(item?InkUi.Paper:InkUi.RarityColor(s.Unit.Rarity)).$c();
let hover=((InkUi.Hover(r)||this.looking===i)||this.holding===i);
if(((InkUi.Hover(r)&&!item)&&!this.dragging)){this.hovered=this.run.Recruit(s.Unit);
}
let legend=(!item&&s.Unit.Rarity===5);
if(legend){
let beat=(0.75+(U.Mathf.Sin((U.Time.time*3.2))*0.25));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-110),(r.y-130),(r.width+220),(r.height+250)),ArtLibrary.Part("glow"),InkUi.Fade(InkUi.Hex(16763197),beat),false);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-60),(r.y-80),(r.width+120),(r.height+150)),ArtLibrary.Part("glow"),InkUi.Fade(edge,beat),false);
}
let saved=InkUi.Turn(0,r.center,(hover?1.03:1));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+9),(r.y+11),r.width,r.height),paper,new U.Color(0,0,0,0.55),false);
if((this.looking===i||this.holding===i)){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-8),(r.y-8),(r.width+16),(r.height+16)),paper,(this.holding===i?InkUi.Gold:InkUi.Red),false);
}
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,paper,edge,false);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+8),(r.y+8),(r.width-16),(r.height-16)),paper,InkUi.Paper,false);
let art=new U.Rect((r.x+8),(r.y-24),234,265);
if(item){
InkUi.Picture$Rect_Texture2D(art,ArtLibrary.Card("item"));
InkUi.Fit(new U.Rect((r.x+35),(r.y+16),180,184),ArtLibrary.Item(id));
}
else {if(ArtLibrary.Card(id)!=null){InkUi.Picture$Rect_Texture2D(art,ArtLibrary.Card(id));
}
else {
InkUi.Fill(new U.Rect((r.x+8),(r.y+8),234,230),InkUi.FactionColor(s.Unit.Faction));
InkUi.Fit(new U.Rect((r.x+8),(r.y+8),234,200),ArtLibrary.Unit(id));
}
}
InkUi.Band(new U.Rect((r.x-10),(r.y+206),(r.width+24),60),id,33,(item?InkUi.Ink:edge),((i%3)+1));
let words=new U.Rect((r.x+12),(r.y+266),(r.width-24),76);
let sy=((r.y+404)-34);
if(item){
let does=ShopScreen.ItemEffect(s.Item);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(words,does,3,((does.length>60)?17:((does.length>34)?19:23)),InkUi.Hex(11739421),4,true);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+12),(sy-24),(r.width-24),50),ShopScreen.ItemUse(s.Item),3,17,InkUi.Ink,4,true);
}
else {
let text=GameText.Card(s.Unit);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(words,text,3,((text.length>84)?16:((text.length>58)?17:19)),InkUi.Ink,4,true);
InkUi.Stat((r.x+24),sy,"health",String(s.Unit.MaxHp),27,InkUi.Red,InkUi.Ink);
InkUi.Stat((r.x+99),sy,"attack",String(s.Unit.Attack),27,InkUi.Ink,InkUi.Ink);
InkUi.Stat((r.x+164),sy,"speed",GameText.Seconds(s.Unit.AttackIntervalTicks),27,InkUi.Hex(824265),InkUi.Ink);
InkUi.Crest((r.x+30),(r.y+30),68,s.Unit.Faction);
ShopScreen.DrawRole((r.x+30),(r.y+90),50,s.Unit.Role);
this.DrawOwned(r,s.Unit);
}
if(item){InkUi.Coin((r.xMax-28),(r.y+30),58,cost);
}
if((this.run.Gold<cost)){InkUi.Picture$Rect_Texture2D_Color_Boolean(r,paper,new U.Color(0.08,0.07,0.11,0.45),false);
}
if((this.looking===i&&InkUi.Touch)){ShopScreen.DrawConfirm(r,(item?(this.NeedsHero(i)?"Tap again, then a hero":"Tap again to buy"):"Tap again to pick"));
}
else {if(this.holding===i){ShopScreen.DrawConfirm(r,(InkUi.Touch?"Now tap a hero":"Now click a hero"));
}
}
U.GUI.matrix=saved.$c();
}
 static DrawConfirm(card,text){
let r=new U.Rect((card.x+2),(card.y-30),(card.width-56),46);
InkUi.Slant(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),InkUi.Ink,false);
InkUi.Slant(r,InkUi.Gold,false);
InkUi.Text$Rect_String_Face_Int32_Color(r,text,3,InkUi.FitSize(text,3,23,(r.width-34)),InkUi.Ink);
}
 NeedsHero(slot){
return RunState.NeedsTarget(this.run.Shop[slot].Item);
}
 static ItemUse(item){
switch(item.Kind){
case 0:return (item.Gives.Unique?"For one hero. Only one a run":"For one hero, for good. Copies add up");
default:return "Works at once";
}
}
 static ItemEffect(item){
switch(item.Kind){
case 0:return GameText.Item(item.Gives);
case 1:return "Shop goes up 1 tier for this run";
default:return "Pick one more hero today";
}
}
 DrawShopButtons(){
let reroll=new U.Rect(352,556,300,82);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32_Boolean_Single(reroll,"Reroll",38,false,1,(this.run.Rerolls>0),(-38))){
this.Report(this.run.Reroll(),"Fresh faces! Take a look.");
this.looking=this.holding=(-1);
}
InkUi.Slant(new U.Rect(552,575,76,44),((this.run.Rerolls>0)?InkUi.Gold:InkUi.Grey),false);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(552,575,76,44),("x"+this.run.Rerolls),1,30,((this.run.Rerolls>0)?InkUi.Ink:InkUi.Paper));
if(InkUi.Hover(reroll)){this.hint=(("Swaps every hero and item on offer. You get "+this.run.Mods.RerollsPerDay)+" more each day, and what you do not use is kept.");
}
let any=(this.run.PicksLeft>0);
let picks=new U.Rect(676,562,266,66);
InkUi.Slant(new U.Rect((picks.x-4),(picks.y-4),(picks.width+8),(picks.height+8)),InkUi.Ink,false);
InkUi.Slant(picks,(any?InkUi.Gold:InkUi.Grey),false);
InkUi.Text$Rect_String_Face_Int32_Color(picks,(any?(("Pick "+this.run.PicksLeft)+(((this.run.PicksLeft===1?" hero":" heroes"))??'')):"Picks used"),0,34,(any?InkUi.Ink:InkUi.Paper));
if(InkUi.Hover(picks)){this.hint=(any?"Heroes are free. Each pick brings four new ones. Unused picks are gone tomorrow.":(("You get "+((RunRules.PicksOn((this.run.Day+1))+this.run.Mods.ExtraPicks)))+" more tomorrow."));
}
let u=((this.dragging&&(this.dragFrom<100))?this.run.Units[this.dragFrom]:((this.selected>=0)?this.run.Units[this.selected]:null));
if(u!=null){
if(this.dragging){InkUi.Slant(new U.Rect((ShopScreen.sellSpot.x-12),(ShopScreen.sellSpot.y-6),(ShopScreen.sellSpot.width+24),(ShopScreen.sellSpot.height+12)),(ShopScreen.sellSpot.Contains(this.dragAt)?InkUi.Gold:InkUi.Fade(InkUi.Gold,0.35)),false);
}
let can=this.run.CanSell(u);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32_Boolean_Single(ShopScreen.sellSpot,"Sell",38,false,4,can,(-38))){
this.Sell(this.selected);
this.selected=(-1);
}
InkUi.Slant(new U.Rect(1444,575,84,44),(can?InkUi.Gold:InkUi.Grey),false);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(1444,575,84,44),"+1 pick",3,19,(can?InkUi.Ink:InkUi.Paper));
if((this.hint===""&&((!can||InkUi.Hover(ShopScreen.sellSpot))))){this.hint=(can?(("Lets "+(u.Base.Id??''))+" go for one more pick today, whatever their stars. Their items go with them."):((u.Base.Id??'')+" joined today. From tomorrow you can sell them for a pick."));
}
}
if(u==null){this.DrawChest();
}
this.DrawTier();
for(let i=0;(i<this.run.Factions.length);i++){this.DrawLoyalty(i,(this.run.Factions.length===1?new U.Rect(1572,556,336,78):new U.Rect((1572+(i*172)),556,164,78)));
}
}
 Sell(index){
let id=this.run.Units[index].Base.Id;
this.Report(this.run.SellUnit(index),(("Safe travels, "+(id??''))+"! Pick someone new."));
}
 DrawChest(){
let pirates=((this.run.Treasure>0)||this.run.Factions.includes(7));
for(let i=0;(i<this.run.Units.length);i++){pirates=(pirates|(this.run.Units[i]!=null&&this.run.Units[i].Base.Faction===7));
}
if(!pirates){return;
}
let r=new U.Rect(1276,556,276,78);
InkUi.Fill(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),(InkUi.Hover(r)?InkUi.Paper:InkUi.FactionColor(7)));
InkUi.Fill(r,InkUi.Ink);
InkUi.Fit(new U.Rect((r.x+4),(r.y-12),92,92),ArtLibrary.Item("Treasure Chest"));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((r.x+102),(r.y+4),170,46),"Treasure",0,32,InkUi.Paper,3);
let step=11.06667;
for(let i=0;(i<15);i++){InkUi.Fill(new U.Rect(((r.x+102)+(i*step)),(r.y+54),(step-4),14),((i<this.run.Treasure)?InkUi.Gold:InkUi.Hex(3814224)));
}
if(InkUi.Hover(r)){this.hint=(((("Your pirates have beaten "+this.run.Treasure)+" of ")+15)+" enemies. When the chest is full, you pick 1 of 3 items.");
}
}
 calling=(-1);
 DrawLoyalty(which,r){
let f=this.run.Factions[which];
let now=this.run.LoyaltyTo(f);
let wide=(r.width>200),ready=this.run.Calls.includes(f),over=InkUi.Hover(r);
let c=InkUi.FactionColor(f);
InkUi.Fill(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),((over||this.calling===which)?InkUi.Paper:(ready?InkUi.Gold:c)));
InkUi.Fill(r,(ready?InkUi.Gold:InkUi.Ink));
InkUi.Crest((r.x+32),(r.y+28),50,f);
let title=(ready?((wide?(("Call "+(GameText.FactionName(f)??''))+"!"):"Call!")):((((wide?"Loyalty ":""))??'')+now));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((r.x+62),(r.y+4),(r.width-68),48),title,0,InkUi.FitSize(title,0,32,(r.width-74)),(ready?InkUi.Ink:InkUi.Paper),3);
let step=(((r.width-16))/10);
for(let i=1;(i<=10);i++){
let mark=((i===3||i===6)||i===10);
let pip=new U.Rect(((r.x+8)+(((i-1))*step)),(r.y+((mark?52:58))),(step-3),(mark?20:10));
InkUi.Fill(pip,((i<=now)?((ready?InkUi.Ink:c)):(ready?InkUi.Fade(InkUi.Ink,0.3):(mark?InkUi.Hex(7037828):InkUi.Hex(3814224)))));
}
if(over){this.hint=((((this.calling===which?"Tap again to call. ":""))??'')+(this.LoyaltyText(f)??''));
}
if(!InkUi.Hit(r)){return;
}
if((!ready||((InkUi.Touch&&this.calling!==which)))){
this.calling=(ready?which:(-1));
return;
}
this.calling=this.looking=this.holding=(-1);
this.Report(this.run.CallFaction(which),((GameText.FactionName(f)??'')+" is here! Who will it be?"));
}
 LoyaltyText(f){
let now=this.run.LoyaltyTo(f);
let name=GameText.FactionName(f);
if(this.run.Calls.includes(f)){return ((name??'')+" fills the shop with its own heroes, once.");
}
if((now>=10)){return ((name??'')+" has given you all it has. A true friend!");
}
let next=((now<3)?3:((now<6)?6:10));
let prize=(next===3?"call on them for more":(next===6?("get the "+(Roster.FactionItem(f).Id??'')):("be joined by "+(Roster.Legend(f).Id??''))));
return ((((((("Pick "+((next-now)))+" more ")+(name??''))+((((next-now)===1?" hero":" heroes"))??''))+" to ")+(prize??''))+".");
}
 static rarityNames=["Common","Uncommon","Rare","Epic","Legendary","Mythical"];
 DrawTier(){
let r=new U.Rect(960,558,296,72);
let over=InkUi.Hover(r);
InkUi.Fill(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),(over?InkUi.Gold:InkUi.Fade(InkUi.Paper,0.35)));
InkUi.Fill(r,InkUi.Ink);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(r.x,(r.y+1),r.width,34),("Shop tier "+this.run.Tier),0,25,InkUi.Paper);
let w=(r.width/6);
for(let i=0;(i<6);i++){
let odds=ShopTiers.Odds(this.run.Tier,i);
let c=new U.Rect((r.x+(i*w)),(r.y+38),w,34);
InkUi.Fill(c,((odds>0)?InkUi.RarityColor(i):InkUi.Hex(2762038)));
InkUi.Text$Rect_String_Face_Int32_Color(c,(odds+"%"),1,18,((odds>0)?InkUi.Paper:InkUi.Grey));
}
if(over){
let words="";
for(let i=0;(i<6);i++){
let odds=ShopTiers.Odds(this.run.Tier,i);
if((odds>0)){words+=(((((((words===""?"":", "))??'')+(ShopScreen.rarityNames[i]??''))+" ")+odds)+"%");
}
}
this.hint=((words??'')+". Tap to see every tier.");
}
if(InkUi.Hit(r)){this.showOdds=true;
}
}
 DrawOdds(){
ShopScreen.Solid();
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,40,1920,84),"Shop odds",0,60,InkUi.Paper);
for(let c=0;(c<6);c++){
let h=new U.Rect((638+(c*144)),128,140,56);
InkUi.Fill(h,InkUi.RarityColor(c));
InkUi.Text$Rect_String_Face_Int32_Color(h,ShopScreen.rarityNames[c],3,22,InkUi.Paper);
}
for(let tier=1;(tier<=16);tier++){
let y=(188+(((tier-1))*40));
let today=tier===this.run.Tier;
if(today){InkUi.Fill(new U.Rect(404,(y-2),1108,40),InkUi.Red);
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(418,y,200,36),((("Tier "+tier)+(((tier===16?"+":""))??''))+(((today?"   Today":""))??'')),3,24,InkUi.Paper,3);
for(let c=0;(c<6);c++){
let odds=ShopTiers.Odds(tier,c);
let cell=new U.Rect((638+(c*144)),y,140,36);
InkUi.Fill(cell,InkUi.Hex(2235694));
if((odds>0)){InkUi.Fill(cell,InkUi.Fade(InkUi.RarityColor(c),U.Mathf.Min(1,(0.35+(odds/60)))));
}
InkUi.Text$Rect_String_Face_Int32_Color(cell,((odds>0)?(odds+"%"):"-"),1,23,((odds>0)?InkUi.Paper:InkUi.Grey));
}
}
let more=((this.run.TierBonus>0)?(("Your Merchant's Seals add "+this.run.TierBonus)+". "):"");
let names="";
for(let i=0;(i<this.run.Factions.length);i++){names+=(((((i>0)?" or ":""))??'')+(GameText.FactionName(this.run.Factions[i])??''));
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(260,826,1400,70),(((((("The shop goes up three tiers every four days. "+(more??''))+"Each hero on offer has a ")+this.run.FactionPct)+"% chance to come from ")+(names??''))+". Heroes you have at three stars almost never turn up again."),2,21,InkUi.Soft,4,true);
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(785,918,350,96),"Close",42,true,1)){this.showOdds=false;
}
}
 static Heading(x,y,text){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,y,400,48),text,0,34,InkUi.Paper,3);
}
 DrawParty(){
ShopScreen.Heading(48,632,"Your party");
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(250,634,120,48),((this.run.FieldedCount+"/")+6),1,28,InkUi.Hex(16763226),3);
for(let i=0;(i<this.run.Factions.length);i++){
let r=new U.Rect((414+(i*62)),628,56,50);
InkUi.Crest(r.center.x,r.center.y,52,this.run.Factions[i]);
if(InkUi.Hover(r)){this.hint=((((("You joined "+(GameText.FactionName(this.run.Factions[i])??''))+". ")+this.run.FactionPct)+"% of heroes on offer come from ")+((((this.run.Factions.length>1)?"your two factions.":"them."))??''));
}
}
for(let row=0;(row<3);row++){
let c=InkUi.LineColor(row);
let lane=new U.Rect((ShopScreen.LineX(row)-22),680,162,386);
InkUi.Fill(lane,InkUi.Fade(c,0.2));
InkUi.Fill(new U.Rect(lane.x,lane.y,lane.width,34),U.Color.Lerp(c,InkUi.Ink,0.25));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(lane.x,lane.y,lane.width,34),InkUi.LineNames[row],3,23,InkUi.Paper);
}
for(let i=0;(i<9);i++){this.DrawSlot(i,ShopScreen.SlotRect(i));
}
this.DrawTechniques();
}
 static LineX(row){
return (430-(row*176));
}
 static DrawRole(x,y,size,role){
InkUi.Icon$Single_Single_Single_String(x,y,size,(role===0?"role_front":"role_back"));
}
 DrawBench(){
ShopScreen.Heading(620,642,"Bench");
let wait=(((3-(this.run.Day%3)))%3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(622,964,366,44),(this.run.Event!=null?((this.run.Event.Kind===7?"The final boss is here!":"Event waiting!")):(wait===0?"Event after this fight":(("Event in "+((wait+1)))+" fights"))),3,24,InkUi.Hex(16763226),3);
this.DrawBossTag();
for(let i=0;(i<6);i++){this.DrawSlot((9+i),ShopScreen.SlotRect((9+i)));
}
}
 DrawBossTag(){
let r=new U.Rect(616,1008,372,58);
if(!this.run.FinalBossKnown){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((r.x+6),r.y,r.width,r.height),("Final boss revealed on day "+4),3,22,InkUi.Soft,3);
return;
}
let over=InkUi.Hover(r);
InkUi.Slant(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),(over?InkUi.Gold:InkUi.Fade(InkUi.Paper,0.5)),false);
InkUi.Slant(r,EventScreen.BossColor(this.run.FinalBoss),false);
let words=((((this.run.FinalBossBeaten?"Beaten: ":"Final boss: "))??'')+(this.run.FinalBoss.Id??''));
InkUi.Text$Rect_String_Face_Int32_Color(r,words,0,InkUi.FitSize(words,0,28,(r.width-50)),InkUi.Paper);
if(InkUi.Hit(r)){this.showBoss=true;
}
}
 DrawSlot(index,r){
let u=this.run.Units[index];
let frame=ArtLibrary.Ui("Slots/slot_frame");
if(((u!=null&&!this.dragging)&&InkUi.Hover(r))){this.hovered=u;
}
if((this.dragging&&index===this.dragFrom)){u=null;
}
let grown=new U.Rect((r.x-7),(r.y-7),(r.width+14),(r.height+14));
if((this.dragging&&index===this.DropSlot())){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-11),(r.y-11),(r.width+22),(r.height+22)),frame,InkUi.Gold,false);
}
else {if((index===this.selected&&!this.dragging)){InkUi.Picture$Rect_Texture2D_Color_Boolean(grown,frame,InkUi.Red,false);
}
else {if(((this.holding>=0)&&u!=null)){InkUi.Picture$Rect_Texture2D_Color_Boolean(grown,frame,InkUi.Fade(InkUi.Gold,(0.65+(U.Mathf.Sin((U.Time.time*5))*0.35))),false);
}
else {if(((!this.dragging&&u!=null)&&InkUi.Hover(r))){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x-4),(r.y-4),(r.width+8),(r.height+8)),frame,InkUi.Gold,false);
}
}
}
}
if(u==null){InkUi.Picture$Rect_Texture2D(r,ArtLibrary.Ui("Slots/slot_empty"));
}
else {
let face=ArtLibrary.Slot(u.Base.Id);
if(face!=null){InkUi.Picture$Rect_Texture2D(r,face);
}
else {
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,frame,InkUi.FactionColor(u.Base.Faction),false);
InkUi.Fit(r,ArtLibrary.Unit(u.Base.Id));
}
InkUi.Stars((r.x+(r.width*0.46)),(r.yMax-17),(r.width*0.17),u.Level);
ShopScreen.DrawRole((r.x+(r.width*0.17)),(r.y+15),32,u.Base.Role);
if(this.InShop(u.Base.Id)){InkUi.Icon$Single_Single_Single_String((r.x+(r.width*0.13)),(r.y+(r.height*0.52)),36,"coin");
}
if(this.InShop(u.Base.Id)){InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(((r.x+(r.width*0.13))-20),((r.y+(r.height*0.52))-21),40,40),"+",1,30,InkUi.Ink);
}
if((u.Items.length>0)){
let at=new U.Vector2((r.xMax-18),(r.y+17));
InkUi.Icon$Single_Single_Single_String_Color(at.x,at.y,36,"coin",InkUi.Hex(12160255));
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect((at.x-24),(at.y-19),48,38),String(u.Items.length),1,((u.Items.length>9)?19:22),InkUi.Ink);
}
}
}
 static sellSpot=new U.Rect(1262,556,290,82);
 static teamArea=new U.Rect(20,640,976,440);
 static CardRect(i){
return new U.Rect(((i<4)?(348+(i*258)):(1400+(((i-4))*258))),136,250,404);
}
 static OnItem(from){
return (from>=104);
}
 static SlotRect(i){
if((i<9)){return new U.Rect(ShopScreen.LineX(Team.RowOf(i)),(722+(Team.LaneOf(i)*114)),118,108);
}
let b=(i-9);
return new U.Rect((620+((b%3)*122)),(696+(Math.trunc(b/3)*132)),118,124);
}
 DropSlot(){
let best=(-1);
let item=ShopScreen.OnItem(this.dragFrom),buying=((this.dragFrom>=100)&&!item);
if((buying&&!ShopScreen.teamArea.Contains(this.dragAt))){return (-1);
}
let reach=(buying?1920:105);
for(let i=0;(i<this.run.Units.length);i++){
if((i===this.dragFrom||((item&&this.run.Units[i]==null)))){continue;
}
if((buying&&!this.run.CanJoinAt(this.run.Shop[(this.dragFrom-100)].Unit,i))){continue;
}
let d=(U.Vector2.op_Subtraction(ShopScreen.SlotRect(i).center,this.dragAt)).magnitude;
if((d<reach)){
reach=d;
best=i;
}
}
if((((this.dragFrom<100)&&(best>=0))&&((U.Vector2.op_Subtraction(ShopScreen.SlotRect(this.dragFrom).center,this.dragAt)).magnitude<reach))){return (-1);
}
return best;
}
 Drag(){
let e=U.Event.current;
let id=U.GUIUtility.GetControlID(2);
let type=e.GetTypeForControl((this.dragId!==0?this.dragId:id));
if(((this.dragId!==0&&U.GUIUtility.hotControl!==this.dragId)&&type===7)){
this.dragId=0;
this.dragging=false;
this.dragFrom=(-1);
}
if(((type===0&&InkUi.Interactive)&&e.button===0)){
let from=(-1);
for(let i=0;(i<this.run.Units.length);i++){if((this.run.Units[i]!=null&&ShopScreen.SlotRect(i).Contains(e.mousePosition))){from=i;
}
}
for(let i=0;(i<6);i++){if((this.run.Shop[i].Kind!==0&&ShopScreen.CardRect(i).Contains(e.mousePosition))){from=(100+i);
}
}
if((from<0)){return;
}
this.dragId=id;
U.GUIUtility.hotControl=id;
this.dragFrom=from;
this.dragging=false;
this.dragDown=this.dragAt=e.mousePosition.$c();
e.Use();
}
else {if(((type===3&&this.dragId!==0)&&U.GUIUtility.hotControl===this.dragId)){
this.dragAt=e.mousePosition.$c();
if(((U.Vector2.op_Subtraction(this.dragAt,this.dragDown)).magnitude>14)){this.dragging=true;
}
e.Use();
}
else {if(((type===1&&this.dragId!==0)&&U.GUIUtility.hotControl===this.dragId)){
this.dragAt=e.mousePosition.$c();
if(this.dragging){this.Drop();
}
else {this.Press();
}
U.GUIUtility.hotControl=0;
this.dragId=0;
this.dragFrom=(-1);
this.dragging=false;
e.Use();
}
}
}
}
 Press(){
if((this.dragFrom<100)){
if((this.holding>=0)){
this.selected=this.dragFrom;
this.UseItem(this.holding);
return;
}
this.selected=(this.selected===this.dragFrom?(-1):this.dragFrom);
this.looking=(-1);
return;
}
let slot=(this.dragFrom-100);
let item=ShopScreen.OnItem(this.dragFrom),sure=(!InkUi.Touch||this.looking===slot);
if(this.holding===slot){
this.holding=(-1);
this.message="Changed your mind? No harm done.";
return;
}
this.holding=(-1);
if(!sure){
this.looking=slot;
this.selected=(-1);
this.message=(item?"Tap it again if you want it.":"Tap them again to pick them. It's free!");
return;
}
this.looking=(-1);
if(!item){this.Pick(slot,(-1));
}
else {if(!this.NeedsHero(slot)){this.UseItem(slot);
}
else {if((this.run.Gold<this.run.CostOf(this.run.Shop[slot].Item))){this.message="Not enough gold.";
}
else {
this.holding=slot;
this.message=(("Who is it for? "+(((InkUi.Touch?"Tap":"Click"))??''))+" a hero.");
}
}
}
}
 Pick(slot,to){
let u=this.run.Shop[slot].Unit;
let calls=this.run.Calls.length;
let r=this.run.PickHero(slot,to);
let loyal=this.run.Factions.includes(u.Faction);
this.Report(r,(((u.Id??'')+" joins your team!")+((((this.run.Calls.length>calls)?((" You can call on "+(GameText.FactionName(u.Faction)??''))+" now."):(loyal?((" Loyalty "+this.run.LoyaltyTo(u.Faction))+"."):"")))??'')));
this.looking=this.calling=(-1);
if((this.run.Waiting.length>0)){this.message=((this.run.Waiting[0].Id??'')+" wants to join you, but there is no room. Sell someone!");
}
}
 Drop(){
let to=this.DropSlot();
this.looking=this.holding=(-1);
if(ShopScreen.OnItem(this.dragFrom)){
let slot=(this.dragFrom-100);
let aimed=this.NeedsHero(slot);
if((aimed&&(to<0))){return;
}
if((!aimed&&ShopScreen.CardRect(slot).Contains(this.dragAt))){return;
}
if(aimed){this.selected=to;
}
this.UseItem(slot);
return;
}
if((this.dragFrom>=100)){
if(ShopScreen.teamArea.Contains(this.dragAt)){this.Pick((this.dragFrom-100),to);
}
else {this.message="Drop them on your party or bench to pick them.";
}
return;
}
let u=this.run.Units[this.dragFrom];
if(ShopScreen.sellSpot.Contains(this.dragAt)){this.Sell(this.dragFrom);
}
else {if((to>=0)){this.Report(this.run.Swap(this.dragFrom,to),"Good formation!");
}
}
this.selected=(-1);
}
 DrawDragged(){
if(!this.dragging){return;
}
let at=new U.Vector2(this.dragAt.x,(this.dragAt.y-((InkUi.Touch?46:0))));
let saved=InkUi.Turn((-5),at,1.12);
let r=new U.Rect((at.x-59),(at.y-58),118,116);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+9),(r.y+13),r.width,r.height),ArtLibrary.Ui("Slots/slot_frame"),new U.Color(0,0,0,0.5),false);
if(ShopScreen.OnItem(this.dragFrom)){
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,ArtLibrary.Ui("Slots/slot_frame"),InkUi.Paper,false);
InkUi.Fit(new U.Rect((r.x+18),(r.y+14),82,88),ArtLibrary.Item(this.run.Shop[(this.dragFrom-100)].Item.Id));
}
else {if((this.dragFrom>=100)){InkUi.Picture$Rect_Texture2D(r,ArtLibrary.Slot(this.run.Shop[(this.dragFrom-100)].Unit.Id));
}
else {if(this.run.Units[this.dragFrom]!=null){
InkUi.Picture$Rect_Texture2D(r,ArtLibrary.Slot(this.run.Units[this.dragFrom].Base.Id));
InkUi.Stars((r.x+(r.width*0.46)),(r.yMax-17),(r.width*0.17),this.run.Units[this.dragFrom].Level);
}
}
}
U.GUI.matrix=saved.$c();
}
 Shown(){
if((this.dragging&&(this.dragFrom<100))){return this.run.Units[this.dragFrom];
}
if((this.dragging&&!ShopScreen.OnItem(this.dragFrom))){return this.run.Recruit(this.run.Shop[(this.dragFrom-100)].Unit);
}
if(this.hovered!=null){return this.hovered;
}
if(((this.looking>=0)&&this.run.Shop[this.looking].Kind===1)){return this.run.Recruit(this.run.Shop[this.looking].Unit);
}
return ((this.selected>=0)?this.run.Units[this.selected]:null);
}
 DrawInfo(){
let p=new U.Rect(1022,664,322,390);
let u=this.Shown();
if(u==null){
InkUi.Picture$Rect_Texture2D(p,ArtLibrary.Ui("Portraits/portrait_none"));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((p.x+36),p.y,(p.width-72),p.height),(InkUi.Touch?"Tap a hero to see their skills. Tap one in the shop twice to pick them.":"Point at a hero to see their skills. Click one in the shop to pick them."),3,24,InkUi.Soft,4,true);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1374,684,520,236),"Enemies hit your front line first, so put shields there and bows behind.\n\nTwo copies of a hero make two stars. Two of those make three stars. The fourth star comes only from events.",2,25,InkUi.Soft,0,true);
return;
}
let d=u.ToDef();
let portrait=ArtLibrary.Portrait(u.Base.Id);
if(portrait!=null){InkUi.Picture$Rect_Texture2D(p,portrait);
}
else {
InkUi.Fill(p,InkUi.FactionColor(d.Faction));
InkUi.Fit(p,ArtLibrary.Unit(u.Base.Id));
}
InkUi.Band(new U.Rect(986,972,330,74),u.Base.Id,44,InkUi.Red,2);
InkUi.Stars(1282,694,32,u.Level);
InkUi.Crest(1082,700,72,d.Faction);
let bare=u.Bare();
InkUi.Stat(1392,696,"health",String(d.MaxHp),40,InkUi.Red,((d.MaxHp>bare.MaxHp)?InkUi.Better:InkUi.Paper));
InkUi.Stat(1552,696,"attack",String(d.Attack),40,InkUi.Gold,((d.Attack>bare.Attack)?InkUi.Better:InkUi.Paper));
InkUi.Stat(1700,696,"speed",GameText.Seconds(d.AttackIntervalTicks),40,InkUi.Blue,((d.AttackIntervalTicks<bare.AttackIntervalTicks)?InkUi.Better:InkUi.Paper));
let title=null,words=null;
if(d.Transform!=null){
title=(("Powers up at "+d.Transform.ChargeNeeded)+" charge");
let skills=GameText.Skills(d,bare);
words=(((((skills.length>0)?((skills.slice().join(". ")??'')+". "):""))??'')+(GameText.Form(d.Transform,d.AttackIntervalTicks)??''));
}
else {if(d.Gifts!=null){
title=(u.Gifts.length===0?"No gift yet":u.Gifts[(u.Gifts.length-1)].Id);
words=((GameText.Hero(d,bare)??'')+".");
if((u.Gifts.length<2)){
let left=(LessonRules.For(u.Gifts.length)-u.Lessons);
words+=(((left<=0)?" Ready to learn!":(((((u.Gifts.length===0?" First gift after ":" It grows after "))??'')+left)+(((left===1?" more fight.":" more fights."))??'')))??'');
}
}
else {
title=GameText.FactionName(d.Faction);
words=((GameText.Hero(d,bare)??'')+".");
if(d.Faction===7){words+=((" "+(GameText.Treasure??''))+".");
}
if(d.Faction===5){
let slot=this.run.Units.indexOf(u),teacher=(((slot<0)||(slot>=9))?(-1):Team.TeacherOf(this.Board(),slot));
if((teacher>=0)){
let from=this.run.Units[teacher].Base;
title=("Learned "+(GameText.StrikeName(from.Strike)??''));
words+=((" "+(GameText.Learned(from)??''))+".");
if(this.hint===""){this.hint=((((((d.Id??'')+" learned ")+(GameText.StrikeName(from.Strike)??''))+" from ")+(from.Id??''))+"! Swap who stands behind, and they learn something else.");
}
}
else {
words+=((" "+(GameText.Techniques??''))+".");
if(this.hint===""){this.hint=(("Swordkin learn from each other. Put another Swordkin behind "+(d.Id??''))+" in the same lane!");
}
}
}
}
}
title=((((Rarity[d.Rarity]+" ")+(GameText.Line(d.Role).toLowerCase()??''))+"  /  ")+(title??''));
let owned=(this.run.Units.indexOf(u)>=0);
let better=(owned&&(GameText.Breakdown(u).length>0));
let titleW=(better?390:526);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1372,730,titleW,40),title,3,InkUi.FitSize(title,3,27,titleW),U.Color.Lerp(InkUi.RarityColor(d.Rarity),InkUi.Paper,0.45),3);
if(better){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1762,730,140,40),"Breakdown",3,23,InkUi.Better,5);
InkUi.Fill(new U.Rect(1786,764,116,2),InkUi.Better);
if(InkUi.Hover(new U.Rect(1366,660,540,212))){this.explained=u;
}
}
let letters=GameText.Letters(words);
if((better&&(letters>330))){
words=GameText.OwnSkills(d,bare);
letters=GameText.Letters(words);
}
let size=(owned?(((letters>280)?17:((letters>200)?19:((letters>110)?22:26)))):(((letters>180)?25:28)));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1372,770,530,(owned?104:172)),words,2,size,InkUi.Paper,0,true);
if(owned){this.DrawItems(u);
}
}
 DrawBreakdown(u){
let rows=GameText.Breakdown(u);
let count=Math.trunc(rows.length/2),columns=((count>6)?2:1),lines=Math.trunc((((count+columns)-1))/columns);
let r=new U.Rect((1906-(880*columns)),(566-(lines*72)),(880*columns),(84+(lines*72)));
InkUi.Fill(new U.Rect((r.x-5),(r.y-5),(r.width+10),(r.height+10)),InkUi.Better);
InkUi.Fill(r,InkUi.Ink);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect((r.x+26),(r.y+8),(r.width-52),60),(("What makes "+(u.Base.Id??''))+" stronger"),0,40,InkUi.Paper,3);
for(let i=0;(i<count);i++){
let x=((r.x+26)+(Math.trunc(i/lines)*880)),y=((r.y+72)+((i%lines)*72));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,y,834,36),rows[(i*2)],3,InkUi.FitSize(rows[(i*2)],3,27,834),InkUi.Better,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(x,(y+33),834,32),rows[((i*2)+1)],2,InkUi.FitSize(rows[((i*2)+1)],2,24,834),InkUi.Paper,3);
}
}
 DrawItems(u){
let kinds=[];
let counts=[];
GameText.CountItems(u,kinds,counts);
let many=(kinds.length>7);
let columns=(many?11:8);
let size=(many?34:58),step=(many?46:65);
for(let i=0;((i<=kinds.length)&&(i<(columns*2)));i++){
let r=new U.Rect((1372+((i%columns)*step)),(876+(Math.trunc(i/columns)*((size+1)))),size,size);
InkUi.RoundSlot(r.x,r.y,size,((i<kinds.length)?ArtLibrary.Item(kinds[i].Id):null));
if(i===kinds.length){
InkUi.Text$Rect_String_Face_Int32_Color(r,"+",1,(many?22:30),InkUi.Grey);
continue;
}
if((counts[i]>1)){InkUi.Outlined(new U.Rect((r.x+(size*0.42)),(r.y+(size*0.5)),(size*0.75),(size*0.6)),("x"+counts[i]),1,(many?18:22),InkUi.Paper,InkUi.Ink,2.5);
}
if(InkUi.Hover(r)){this.hint=(((((kinds[i].Id??'')+((((counts[i]>1)?(" x"+counts[i]):""))??''))+": ")+(GameText.Item(kinds[i])??''))+((((counts[i]>1)?" each.":"."))??''));
}
}
}
 Board(){
let board=new Array(9).fill(null);
for(let i=0;(i<board.length);i++){if(this.run.Units[i]!=null){board[i]=this.run.Units[i].Base;
}
}
return board;
}
 DrawTechniques(){
let board=this.Board();
for(let i=0;(i<board.length);i++){for(let at=Team.TeacherOf(board,i);(at>i);at=(at-3)){
let back=ShopScreen.SlotRect(at),front=ShopScreen.SlotRect((at-3));
let x=(((back.xMax+front.x))/2),y=back.center.y;
InkUi.Fill(new U.Rect((back.xMax-4),(y-4),((front.x-back.xMax)+8),8),InkUi.FactionColor(5));
InkUi.Outlined(new U.Rect((x-30),(y-34),60,64),">",1,52,InkUi.Hex(16751247),InkUi.Ink,4);
}
}
}
 MythicalHere(){
for(let i=0;(i<4);i++){if((this.run.Shop[i].Kind===1&&this.run.Shop[i].Unit.Rarity===5)){return true;
}
}
return false;
}
 DrawMerchantNote(){
let text=(this.hint!==""?this.hint:(this.MythicalHere()?"By the gods... a living legend, in MY shop! Quick, before they change their mind!":this.message));
if(!text){return;
}
let r=new U.Rect(16,506,320,120);
let paper=ArtLibrary.Part("note_paper");
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+6),(r.y+7),r.width,r.height),paper,new U.Color(0,0,0,0.5),false);
InkUi.Picture$Rect_Texture2D_Color_Boolean(r,paper,InkUi.Paper,false);
let size=((text.length>95)?15:((text.length>60)?17:21));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+16),(r.y+6),(r.width-32),(r.height-12)),text,3,size,InkUi.Ink,4,true);
}
 UseItem(slot){
let item=this.run.Shop[slot].Item;
let who=(((this.selected>=0)&&this.run.Units[this.selected]!=null)?this.run.Units[this.selected].Base.Id:"");
this.looking=this.holding=(-1);
this.Report(this.run.BuyItem(slot,this.selected),(item.Kind===1?"I'll bring out the better stock!":(item.Kind===2?"Go on, pick one more!":((who??'')+" is stronger already!"))));
}
 Fight(){
let day=this.run.Day;
let r=this.run.EndDay(GhostBook.Next(this.run,this.mode,this.startRating,this.seed));
this.selected=this.looking=this.holding=(-1);
if(r!=null){
if(this.run.LastGhost!=null){this.message=((((((r.Outcome===0?"You beat your own ghost":(r.Outcome===1?"Your own ghost got you! It was":"A draw with your own ghost")))??'')+" from run ")+this.run.LastGhost.Run)+".");
}
else {this.message=(r.Outcome===0?"You won! The town is talking.":(r.Outcome===1?"Tough one. Let's patch up that team.":"A draw! So close."));
}
this.message+=(((((" +"+this.run.LastIncome)+" gold")+((((this.run.LastInterest>0)?((", +"+this.run.LastInterest)+" interest"):""))??''))+((((this.run.LastEarned>0)?((", +"+this.run.LastEarned)+" from coins"):""))??''))+".");
}
if(r!=null){
this.viewer.Load(this.run.LastPlayerTeam,this.run.LastOpponentTeam,this.run.LastBattleSeed,600);
this.viewer.day=day;
this.viewer.endTitle="";
this.factions.Hidden=false;
this.viewer.rivalName=(this.run.LastGhost==null?"Rivals":("Your ghost, run "+this.run.LastGhost.Run));
if((this.mode===1&&this.run.Status!==0)){this.ratingChange=Profile.Record(this.run);
}
this.viewer.enabled=true;
}
}
 static Dim(){
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Fade(InkUi.Ink,0.93));
}
 static Solid(){
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Ink);
}
 rewardItem=(-1);
 rewardFor=(-1);
 static DrawHeroPanel(u){
ShopScreen.Solid();
let d=u.ToDef(),bare=u.Bare();
let c=InkUi.FactionColor(d.Faction);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(60,10,700,560),ArtLibrary.Part("glow"),InkUi.Fade(c,0.8),false);
InkUi.Fit(new U.Rect(110,40,600,450),ArtLibrary.Unit(u.Base.Id));
InkUi.Band(new U.Rect(170,480,480,96),u.Base.Id,InkUi.FitSize(u.Base.Id,0,56,380),c,2);
InkUi.Stars(410,604,40,u.Level);
InkUi.Stat(110,672,"health",String(d.MaxHp),50,InkUi.Red,((d.MaxHp>bare.MaxHp)?InkUi.Better:InkUi.Paper));
InkUi.Stat(350,672,"attack",String(d.Attack),50,InkUi.Gold,((d.Attack>bare.Attack)?InkUi.Better:InkUi.Paper));
InkUi.Stat(570,672,"speed",GameText.Seconds(d.AttackIntervalTicks),50,InkUi.Blue,((d.AttackIntervalTicks<bare.AttackIntervalTicks)?InkUi.Better:InkUi.Paper));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(80,712,700,42),((Rarity[d.Rarity]+" ")+(GameText.Line(d.Role).toLowerCase()??'')),3,30,U.Color.Lerp(InkUi.RarityColor(d.Rarity),InkUi.Paper,0.45),3);
let words=((GameText.Hero(d,bare)??'')+".");
let letters=GameText.Letters(words);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(80,758,700,176),words,2,((letters>300)?22:((letters>200)?26:32)),InkUi.Paper,0,true);
let kinds=[];
let counts=[];
GameText.CountItems(u,kinds,counts);
if(kinds.length===0){InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(80,954,700,60),"No items yet",3,28,InkUi.Soft,3);
}
let step=U.Mathf.Min(88,(700/U.Mathf.Max(1,kinds.length))),size=(step-8);
for(let i=0;(i<kinds.length);i++){
let r=new U.Rect((80+(i*step)),(984-(size*0.5)),size,size);
InkUi.RoundSlot(r.x,r.y,size,ArtLibrary.Item(kinds[i].Id));
if((counts[i]>1)){InkUi.Outlined(new U.Rect((r.x+(size*0.42)),(r.y+(size*0.5)),(size*0.75),(size*0.6)),("x"+counts[i]),1,U.Mathf.RoundToInt((size*0.36)),InkUi.Paper,InkUi.Ink,2.5);
}
}
}
 DrawLevelUp(w,hero){
ShopScreen.DrawHeroPanel(hero);
let title=((((hero.Base.Id??'')+" reached ")+w.Stars)+" stars!");
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(850,50,1000,90),title,0,InkUi.FitSize(title,0,68,1000),InkUi.Paper,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(854,138,1000,50),"Pick an item for them. It is free, and it stays for good.",3,30,InkUi.Soft,3);
for(let i=0;(i<w.Choices.length);i++){
let it=w.Choices[i];
let r=new U.Rect(850,(214+(i*280)),1000,254);
InkUi.Fill(new U.Rect((r.x+12),(r.y+14),r.width,r.height),new U.Color(0,0,0,0.5));
InkUi.Fill(r,(InkUi.Hover(r)?InkUi.Gold:InkUi.Paper));
InkUi.Fill(new U.Rect((r.x+9),(r.y+9),226,(r.height-18)),InkUi.Hex(3814224));
InkUi.Fit(new U.Rect((r.x+32),(r.y+32),180,(r.height-64)),ArtLibrary.Item(it.Id));
if((w.Copies>1)){InkUi.Outlined(new U.Rect((r.x+128),(r.y+160),110,80),("x"+w.Copies),1,58,InkUi.Hex(16763226),InkUi.Ink,5);
}
InkUi.Band(new U.Rect((r.x+214),(r.y+10),560,84),it.Id,InkUi.FitSize(it.Id,0,46,440),InkUi.Ink,(i+1));
let gives=((GameText.Item(it)??'')+((((w.Copies>1)?" (each)":""))??'')),change=GameText.Change(hero,it,w.Copies);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+260),(r.y+94),716,72),gives,3,((gives.length>48)?28:34),InkUi.Ink,3,true);
InkUi.Fill(new U.Rect((r.x+260),(r.y+168),716,2),InkUi.Fade(InkUi.Ink,0.25));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+260),(r.y+172),716,74),change,3,((change.length>48)?28:32),InkUi.Hex(1800771),3,true);
if(!InkUi.Hit(r)){continue;
}
this.rewardItem=i;
this.Claim((-1));
return;
}
}
 DrawReward(){
ShopScreen.Dim();
let w=this.run.Rewards[0];
let hero=this.run.RewardHero();
if(hero!=null){
this.DrawLevelUp(w,hero);
return;
}
let many=((w.Copies>1)?(" x"+w.Copies):"");
let only=w.Choices.length===1;
if(only){this.rewardItem=0;
}
if((this.rewardItem>=0)){
ShopScreen.Solid();
let gives=w.Choices[this.rewardItem];
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,70,1920,90),(w.Loyalty?"Loyalty pays! Who gets it?":"Who gets it?"),0,72,InkUi.Paper);
InkUi.RoundSlot(540,176,92,ArtLibrary.Item(gives.Id));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(652,176,900,92),(((((gives.Id??'')+(many??''))+":  ")+(GameText.Item(gives)??''))+((((w.Copies>1)?" (each)":""))??'')),3,30,InkUi.Hex(16763226),3,true);
this.rewardFor=EventScreen.Heroes(this.run,(-1),this.rewardFor,480,296,404);
EventScreen.Details(this.run,this.rewardFor,510,720,gives,w.Copies);
if((!only&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(480,926,340,96),"Go back",40,false,2))){this.rewardItem=this.rewardFor=(-1);
}
else {if(((this.rewardFor>=0)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1000,914,460,116),"This one!",54,true,1))){this.Claim(this.rewardFor);
}
}
return;
}
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,60,1920,90),(w.Chest?"The treasure chest is full!":"Pick your prize!"),0,72,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,152,1920,50),"Pick one, then choose who gets it.",3,30,InkUi.Soft);
for(let i=0;(i<w.Choices.length);i++){
let it=w.Choices[i];
let r=new U.Rect((180+(i*530)),240,500,640);
let over=InkUi.Hover(r);
let saved=InkUi.Turn((over?0:(((i-1))*1.6)),r.center,(over?1.03:1));
InkUi.Fill(new U.Rect((r.x+12),(r.y+14),r.width,r.height),new U.Color(0,0,0,0.5));
InkUi.Fill(r,(over?InkUi.Gold:InkUi.Paper));
InkUi.Fill(new U.Rect((r.x+9),(r.y+9),(r.width-18),330),InkUi.Hex(3814224));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((r.x+40),(r.y+10),420,330),ArtLibrary.Part("glow"),new U.Color(1,1,1,0.5),false);
InkUi.Fit(new U.Rect((r.x+110),(r.y+34),280,270),ArtLibrary.Item(it.Id));
if(many!==""){InkUi.Outlined(new U.Rect((r.x+330),(r.y+20),150,90),("x"+w.Copies),1,68,InkUi.Hex(16763226),InkUi.Ink,6);
}
InkUi.Band(new U.Rect((r.x-16),(r.y+306),(r.width+40),88),it.Id,InkUi.FitSize(it.Id,0,50,400),InkUi.Ink,(i+1));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+28),(r.y+398),(r.width-56),220),(((((w.Copies>1)?(("You get "+w.Copies)+". Each: "):""))??'')+(GameText.Item(it)??'')),3,36,InkUi.Ink,4,true);
U.GUI.matrix=saved.$c();
if(!InkUi.Hit(r)){continue;
}
this.rewardItem=i;
this.rewardFor=(-1);
return;
}
}
 Claim(index){
let hero=(this.run.RewardHero()??this.run.UnitAt(index));
this.Report(this.run.TakeReward(this.rewardItem,index),((hero.Base.Id??'')+" is stronger already!"));
this.rewardItem=this.rewardFor=(-1);
}
 DrawGiftChoice(index){
let u=this.run.Units[index];
let first=(u.Gifts.length===0?null:u.Gifts[0]);
let blue=InkUi.FactionColor(4);
ShopScreen.DrawHeroPanel(u);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(870,116,960,90),(first==null?"A gift awakens!":((first.Id??'')+" grows!")),0,70,InkUi.Paper,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(874,200,960,66),(first==null?(("Pick what "+(u.Base.Id??''))+" learns. It grows stronger later."):(("Now:  "+(GameText.Gift(u.Levelled(first),u.Base)??''))+".")),3,26,InkUi.Soft,3,true);
for(let i=0;(i<2);i++){
let g=u.Levelled(u.GiftChoice(i));
let r=new U.Rect(870,(282+(i*344)),940,310);
let over=InkUi.Hover(r);
InkUi.Fill(new U.Rect((r.x+12),(r.y+14),r.width,r.height),new U.Color(0,0,0,0.5));
InkUi.Fill(new U.Rect((r.x-6),(r.y-6),(r.width+12),(r.height+12)),(over?InkUi.Gold:blue));
InkUi.Fill(r,InkUi.Paper);
InkUi.Band(new U.Rect((r.x-26),(r.y+20),640,100),g.Id,56,InkUi.Ink,(i+1));
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect((r.x+40),(r.y+132),(r.width-80),160),((GameText.Gift(g,u.Base)??'')+"."),3,38,InkUi.Ink,3,true);
if(InkUi.Hit(r)){
this.Report(this.run.LearnGift(index,i),(first==null?((((u.Base.Id??'')+" learned ")+(g.Id??''))+"!"):((((first.Id??'')+" became ")+(g.Id??''))+"!")));
return;
}
}
}
 DrawEvent(){
let e=this.run.Event;
this.events.Draw(this.run);
if((this.events.Option<0)){return;
}
let before=this.run.LastResult;
let day=this.run.Day;
let last=e.Kind===7;
let r=this.run.ChooseEvent(this.events.Option,this.events.Target);
if(!r.Ok){
this.message=r.Reason;
this.events.Hidden=true;
return;
}
this.selected=(-1);
this.message="That was quite a day. Back to business!";
this.showResult=(this.run.Event==null||last);
if((!EventRules.IsFight(e.Kind)||this.run.LastResult===before)){return;
}
this.viewer.Load(this.run.LastPlayerTeam,this.run.LastOpponentTeam,this.run.LastBattleSeed,this.run.LastMaxTicks);
this.viewer.day=day;
if(((last&&this.mode===1)&&this.run.Status!==0)){this.ratingChange=Profile.Record(this.run);
}
let boss=e.Kind===0;
this.viewer.rivalName=(last?this.run.FinalBoss.Id:(boss?e.Bosses[this.events.Option].Id:(e.Kind===2?e.Rival.Base.Id:"Golden Tanuki")));
this.viewer.endTitle=((e.Kind===1&&this.run.LastResult.Outcome!==0)?"Time!":"");
this.viewer.enabled=true;
}
 DrawLog(){
ShopScreen.Dim();
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,80,1920,90),"Run log",0,64,InkUi.Paper);
let pages=U.Mathf.Max(1,Math.trunc((((this.run.Log.length+14)-1))/14));
this.logPage=U.Mathf.Clamp(this.logPage,0,(pages-1));
if(this.run.Log.length===0){InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,400,1920,60),"Nothing has happened yet. Go and make some history!",3,26,InkUi.Soft);
}
for(let row=0;(row<14);row++){
let i=(((this.run.Log.length-1)-(this.logPage*14))-row);
if((i<0)){break;
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(560,(190+(row*48)),900,46),ShopScreen.LogLine(this.run.Log[i]),3,24,((row%2)===0?InkUi.Paper:InkUi.Soft),3);
}
if(((this.logPage<(pages-1))&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(500,900,260,84),"Older",36,false,2))){this.logPage++;
}
if(((this.logPage>0)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1160,900,260,84),"Newer",36,false,3))){this.logPage--;
}
if(((this.viewer!=null&&this.viewer.HasLog)&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1450,84,400,88),"Last battle",40,false,4))){
this.showLog=false;
this.showFight=true;
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(810,896,300,92),"Close",42,true,1)){this.showLog=false;
}
}
 static LogLine(s){
let ticksAt=s.indexOf(" after ");
if(((ticksAt>0)&&s.endsWith(" ticks"))){
let ticks=0;
let number=s.substr((ticksAt+7),((s.length-ticksAt)-13));
if(((ticks=/^\d+$/.test(number)?+number:null)!=null)){s=((((s.substr(0,ticksAt)??'')+" in ")+(Math.trunc(ticks/20)))+" seconds");
}
}
return s.replaceAll("LeftWins","won").replaceAll("RightWins","lost").replaceAll(": Draw",": draw");
}
 DrawRunOver(){
ShopScreen.Dim();
let won=this.run.Status===1;
InkUi.Brush(new U.Rect(330,190,1300,250),"large_stroke",(won?InkUi.Gold:InkUi.Red));
InkUi.Outlined(new U.Rect(310,210,1300,200),(won?"Champion!":"The run is over"),0,(won?130:104),InkUi.Paper,InkUi.Ink,9);
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,470,1920,60),(won?(((("All "+this.run.Wins)+" wins in ")+this.run.Day)+" rounds."):(((("Out in round "+this.run.Day)+" with ")+this.run.Wins)+(((this.run.Wins===1?" win.":" wins."))??''))),3,32,InkUi.Paper);
let ranked=this.mode===1;
if(ranked){
let rank=Rank.For(Profile.Rating).Name;
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,522,1920,50),((((("Rating "+Profile.Rating)+"  (")+(ShopScreen.Signed(this.ratingChange)??''))+")   ")+(((rank!==Rank.For(this.startRating).Name?(("Now "+(rank??''))+"!"):rank))??'')),0,38,InkUi.Hex(16763226));
let why=((((("Wins +"+Elo.WinPoints(this.run))+"     How far you got +")+Elo.StagePoints(this.run))+"     Entry -")+35);
if((Profile.Runs<=5)){why+="     Placement run x1.5";
}
InkUi.Text$Rect_String_Face_Int32_Color(new U.Rect(0,568,1920,40),why,3,26,InkUi.Soft);
}
if(InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(745,622,430,118),"New run",58,true,1)){
this.Begin(this.mode);
return;
}
if((!ranked&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(765,752,390,92),"Same run again",36,false,2))){
this.NewRun();
return;
}
if((this.OnExit!=null&&InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(765,(ranked?752:856),390,92),"Main menu",38,false,4))){this.OnExit();
}
}
}
class Wiki{
 static sections=["Heroes","Items","Upgrades","Bosses","Events","Rules"];
 heroes=new WikiHeroes();
 grid=new ScrollGrid(new U.Rect(50,120,1120,940));
 section=0;
 entries=[];
 chosen=0;
 Open(i){
this.section=i;
this.chosen=0;
this.entries=(i===1?WikiPages.Items():(i===2?WikiPages.Upgrades():(i===3?WikiPages.Bosses():(i===4?WikiPages.Events():(i===5?WikiPages.TheRules():[])))));
this.grid.Reset(this.entries.length);
}
 Draw(){
InkUi.Fill(new U.Rect((-700),(-900),3320,2900),InkUi.Ink);
if(this.section===0){this.heroes.DrawList();
}
else {this.DrawList();
}
this.DrawTabs();
if(this.section===0){this.heroes.DrawDetails();
}
else {if((this.entries.length>0)){Wiki.DrawDetails(this.entries[this.chosen]);
}
}
return InkUi.Button$Rect_String_Int32_Boolean_Int32(new U.Rect(1500,966,330,90),"Back",42,true,2);
}
 DrawTabs(){
for(let i=0;(i<Wiki.sections.length);i++){
let r=new U.Rect((56+(i*188)),14,182,76);
let on=i===this.section;
InkUi.Slant(r,(on?InkUi.Red:((InkUi.Hover(r)&&!InkUi.Touch)?InkUi.Hex(4867415):InkUi.Hex(2762038))),false);
InkUi.Text$Rect_String_Face_Int32_Color(r,Wiki.sections[i],0,33,(on?InkUi.Paper:InkUi.Soft));
if((!on&&InkUi.Hit(r))){this.Open(i);
}
}
}
 DrawList(){
let tapped=this.grid.Update();
if((tapped>=0)){this.chosen=tapped;
}
for(let i=0;(i<this.entries.length);i++){
if(!this.grid.Visible(i)){continue;
}
let w=this.entries[i];
let r=this.grid.Cell(i),pic=new U.Rect((r.x+10),(r.y+4),186,197);
let frame=ArtLibrary.Ui("Slots/slot_frame");
if(i===this.chosen){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((pic.x-11),(pic.y-10),(pic.width+22),(pic.height+20)),frame,InkUi.Red,false);
}
InkUi.Picture$Rect_Texture2D_Color_Boolean(pic,frame,U.Color.Lerp(w.Paint,InkUi.Ink,0.45),false);
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((pic.x+8),(pic.y+14),(pic.width-16),(pic.height-28)),ArtLibrary.Part("glow"),InkUi.Fade(w.Paint,0.9),false);
InkUi.Fit(new U.Rect((pic.x+24),(pic.y+14),(pic.width-48),(pic.height-28)),w.Picture);
if((w.Cost>0)){InkUi.Coin((pic.xMax-18),(pic.y+24),46,w.Cost);
}
if(w.Tag!==""){
let t=new U.Rect((pic.x-8),(pic.y-2),92,34);
InkUi.Slant(t,InkUi.Ink,false);
InkUi.Text$Rect_String_Face_Int32_Color(t,w.Tag,3,19,InkUi.Hex(16763226));
}
let name=new U.Rect(r.x,(r.y+196),r.width,46);
InkUi.Slant(name,w.Paint,false);
InkUi.Text$Rect_String_Face_Int32_Color(name,w.Title,0,InkUi.FitSize(w.Title,0,30,(name.width-30)),InkUi.Paper);
}
this.grid.Cover();
}
 static DrawDetails(w){
let two=(w.Fighters!=null&&(w.Fighters.length>1));
InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect(1190,10,740,470),ArtLibrary.Part("glow"),InkUi.Fade(w.Paint,0.9),false);
if(two){for(let i=0;(i<2);i++){InkUi.Fit(new U.Rect((1236+(i*330)),30,310,350),ArtLibrary.Unit(w.Fighters[i].Id));
}
}
else {InkUi.Fit(new U.Rect(1300,30,520,350),w.Picture);
}
InkUi.Band(new U.Rect(1220,366,560,88),w.Title,InkUi.FitSize(w.Title,0,52,470),w.Paint,2);
if((w.Cost>0)){InkUi.Coin(1822,410,74,w.Cost);
}
let y=462;
if(w.Note!==""){
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1246,y,634,40),w.Note,3,InkUi.FitSize(w.Note,3,28,634),U.Color.Lerp(w.Paint,InkUi.Paper,0.55),3);
y=(y+46);
}
if(w.Fighters!=null){for(let i=0;(i<w.Fighters.length);i++){
let u=w.Fighters[i];
let left=(two?1396:1260);
if(two){InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1246,y,140,44),u.Id,0,30,InkUi.Paper,3);
}
InkUi.Stat(left,(y+22),"health",String(u.MaxHp),34,InkUi.Red,InkUi.Paper);
InkUi.Stat((left+170),(y+22),"attack",String(u.Attack),34,InkUi.Gold,InkUi.Paper);
InkUi.Stat((left+310),(y+22),"speed",GameText.Seconds(u.AttackIntervalTicks),34,InkUi.Blue,InkUi.Paper);
y=(y+50);
}
}
let letters=GameText.Letters(w.Words);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1246,(y+4),634,(950-y)),w.Words,2,((letters>620)?21:((letters>460)?24:((letters>280)?27:31))),InkUi.Paper,0,true);
}
}
class WikiEntry{
 Title=null;
 Tag="";
 Note="";
 Words="";
 Picture=null;
 Paint=InkUi.Grey.$c();
 Fighters=null;
 Cost=0;
}
class WikiHeroes{
 static factions=[0,1,2,3,4,5,6,7,8];
 shown=[];
 filter=0;
 rarity=(-1);
 chosen=null;
 level=1;
 grid=new ScrollGrid(new U.Rect(50,258,1120,802));
 constructor(){
this.SetFilter(0,(-1));
}
 static GroupOf(u){
return (u.Rarity===5?8:u.Faction);
}
 static GroupName(f){
return (f===8?"Mythical":GameText.FactionName(f));
}
 static GroupCrest(x,y,size,f){
if(f===8){InkUi.Icon$Single_Single_Single_String(x,y,size,"crest_mythical");
}
else {InkUi.Crest(x,y,size,f);
}
}
 SetFilter(f,onlyRarity){
this.filter=f;
this.rarity=onlyRarity;
this.shown.length=0;
let all=Roster.All();
for(let r=0;(r<=5);r++){for(let i=0;(i<all.length);i++){if(((all[i].Rarity===r&&((onlyRarity===(-1)||onlyRarity===r)))&&((f===0||WikiHeroes.GroupOf(all[i])===f)))){this.shown.push(all[i]);
}
}
}
this.grid.Reset(this.shown.length);
if(((this.shown.length>0)&&!this.shown.includes(this.chosen))){this.chosen=this.shown[0];
}
}
 DrawList(){
let tapped=this.grid.Update();
if((tapped>=0)){this.chosen=this.shown[tapped];
}
this.DrawTiles();
this.grid.Cover();
this.DrawFilters();
}
 Counted(){
let s=((this.shown.length+(((this.rarity===(-1)?"":(" "+Rarity[this.rarity])))??''))+(((this.shown.length===1?" hero":" heroes"))??''));
return (this.filter===0?s:(((s??'')+" in ")+(WikiHeroes.GroupName(this.filter)??'')));
}
 static FactionButton(i){
return new U.Rect((56+((i===0?0:(34+(i*119))))),104,(i===0?144:113),76);
}
 static DrawName(crest,name,c){
let tag=new U.Rect((crest.center.x-120),(crest.yMax-2),240,54);
InkUi.Slant(new U.Rect((tag.x-5),(tag.y-5),(tag.width+10),(tag.height+10)),InkUi.Paper,false);
InkUi.Slant(tag,U.Color.Lerp(c,InkUi.Ink,0.35),false);
InkUi.Text$Rect_String_Face_Int32_Color(tag,name,3,InkUi.FitSize(name,3,28,(tag.width-40)),InkUi.Paper);
}
 DrawFilters(){
for(let i=0;(i<=5);i++){
let r=new U.Rect((56+(i*184)),192,178,52);
let on=this.rarity===i;
let c=InkUi.RarityColor(i);
if(on){InkUi.Slant(new U.Rect((r.x-6),(r.y-5),(r.width+12),(r.height+10)),InkUi.Paper,false);
}
InkUi.Slant(r,((on||this.rarity===(-1))?c:U.Color.Lerp(c,InkUi.Ink,0.62)),false);
InkUi.Text$Rect_String_Face_Int32_Color(r,Rarity[(i)],3,24,((on||this.rarity===(-1))?InkUi.Paper:InkUi.Soft));
if(InkUi.Hit(r)){this.SetFilter(this.filter,(on?(-1):i));
}
}
for(let i=0;(i<WikiHeroes.factions.length);i++){
let f=WikiHeroes.factions[i];
let r=WikiHeroes.FactionButton(i);
let on=(f===this.filter&&(((i>0)||this.rarity===(-1))));
InkUi.Slant(r,(on?InkUi.Red:((InkUi.Hover(r)&&!InkUi.Touch)?InkUi.Hex(4867415):InkUi.Hex(2762038))),false);
if(i===0){InkUi.Text$Rect_String_Face_Int32_Color(r,"All",0,38,InkUi.Paper);
}
else {WikiHeroes.GroupCrest(r.center.x,r.center.y,62,f);
}
if((InkUi.Hit(r)&&((!on||i===0)))){this.SetFilter(f,(i===0?(-1):this.rarity));
}
}
for(let i=1;((i<WikiHeroes.factions.length)&&!InkUi.Touch);i++){
let r=WikiHeroes.FactionButton(i);
if(InkUi.Hover(r)){WikiHeroes.DrawName(r,WikiHeroes.GroupName(WikiHeroes.factions[i]),(WikiHeroes.factions[i]===8?InkUi.RarityColor(5):InkUi.FactionColor(WikiHeroes.factions[i])));
}
}
}
 DrawTiles(){
if(this.shown.length===0){InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(this.grid.Area.x,(this.grid.Area.y+180),this.grid.Area.width,120),((((WikiHeroes.GroupName(this.filter)??'')+" has no ")+Rarity[this.rarity])+" heroes.\nTap the rarity again to see everyone."),3,28,InkUi.Soft,4,true);
}
for(let i=0;(i<this.shown.length);i++){
let d=this.shown[i];
if(!this.grid.Visible(i)){continue;
}
let r=this.grid.Cell(i);
let paint=InkUi.RarityColor(d.Rarity);
let pic=new U.Rect((r.x+10),(r.y+4),186,197);
if(d===this.chosen){InkUi.Picture$Rect_Texture2D_Color_Boolean(new U.Rect((pic.x-11),(pic.y-10),(pic.width+22),(pic.height+20)),ArtLibrary.Ui("Slots/slot_frame"),InkUi.Red,false);
}
let slot=ArtLibrary.Slot(d.Id);
if(slot!=null){InkUi.Picture$Rect_Texture2D(pic,slot);
}
else {InkUi.Fit(pic,ArtLibrary.Unit(d.Id));
}
WikiHeroes.GroupCrest((pic.x+26),(pic.y+24),46,WikiHeroes.GroupOf(d));
let name=new U.Rect(r.x,(r.y+196),r.width,46);
InkUi.Slant(name,paint,false);
InkUi.Text$Rect_String_Face_Int32_Color(name,d.Id,0,InkUi.FitSize(d.Id,0,30,(name.width-30)),InkUi.Paper);
}
}
 DrawDetails(){
let d=Object.assign(new OwnedUnit(),{Base:this.chosen,Level:this.level}).ToDef();
let paint=InkUi.RarityColor(d.Rarity),soft=U.Color.Lerp(paint,InkUi.Paper,0.45);
let p=new U.Rect(1240,40,372,450);
let portrait=ArtLibrary.Portrait(d.Id);
if(portrait!=null){InkUi.Picture$Rect_Texture2D(p,portrait);
}
else {InkUi.Fit(p,ArtLibrary.Unit(d.Id));
}
WikiHeroes.GroupCrest(1306,88,84,WikiHeroes.GroupOf(d));
InkUi.Band(new U.Rect(1210,420,390,88),d.Id,52,paint,2);
InkUi.Stat(1672,74,"health",String(d.MaxHp),42,InkUi.Red,InkUi.Paper);
InkUi.Stat(1672,138,"attack",String(d.Attack),42,InkUi.Gold,InkUi.Paper);
InkUi.Stat(1672,202,"speed",GameText.Seconds(d.AttackIntervalTicks),42,InkUi.Blue,InkUi.Paper);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1648,246,240,34),"Tap to compare",3,20,InkUi.Soft,3);
for(let i=0;(i<4);i++){
InkUi.Icon$Single_Single_Single_String_Color((1676+(i*59)),312,58,((i<this.level)?"star_on":"star_off"),InkUi.StarColor(this.level));
if(InkUi.Hit(new U.Rect((1647+(i*59)),276,59,74))){this.level=(i+1);
}
}
if(d.Transform!=null){InkUi.Fit(new U.Rect(1632,352,220,160),ArtLibrary.Unit(d.Transform.FormId));
}
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1246,516,640,44),((Rarity[d.Rarity]+" ")+(GameText.Line(d.Role).toLowerCase()??'')),3,29,soft,3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1246,564,630,130),((GameText.Hero(d,null)??'')+"."),2,((GameText.Hero(d,null).length>125)?24:29),InkUi.Paper,0,true);
let about=(d.Transform!=null?GameText.Form(d.Transform,d.AttackIntervalTicks):(d.Gifts!=null?this.Gifts(this.chosen):GameText.FactionRule(d.Faction)));
let top=(d.Gifts!=null?610:700);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor(new U.Rect(1246,top,640,36),(d.Transform!=null?"Powered up":(d.Gifts!=null?((("Pick a gift after "+LessonRules.For(0))+" fights, and how it grows after ")+LessonRules.For(1)):(d.Rarity===5?("Mythical:  "+(GameText.FactionName(d.Faction)??'')):GameText.FactionName(d.Faction)))),3,28,InkUi.Hex(16763226),3);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1246,(top+38),630,((868-top)-38)),about,2,((GameText.Letters(about)>480)?21:((about.length>240)?22:((about.length>150)?24:27))),InkUi.Paper,0,true);
InkUi.Text$Rect_String_Face_Int32_Color_TextAnchor_Boolean(new U.Rect(1246,(d.Gifts!=null?906:880),630,40),((("In the shop from tier "+WikiHeroes.FirstTier(d.Rarity))+". ")+(this.LevelHint()??'')),2,23,InkUi.Soft,0,true);
}
 Gifts(u){
let student=Object.assign(new OwnedUnit(),{Base:u,Level:this.level});
let s="";
for(let i=0;(i<u.Gifts.length);i++){
let g=student.Levelled(u.Gifts[i]);
s+=((((((i===0?"":"\n"))??'')+(GameText.Gold(((g.Id??'')+":"))??''))+" ")+(GameText.Gift(g,u)??''));
for(let k=0;(k<2);k++){
let up=student.Levelled(u.Gifts[i].Upgrades[k]);
s+=(((("\n"+(((k===0?"then ":"or "))??''))+(GameText.Gold(((up.Id??'')+":"))??''))+" ")+(GameText.Growth(g,up,u)??''));
}
}
return s;
}
 LevelHint(){
if(this.level===4){return "Four stars come only from an event that raises a three-star hero.";
}
if(this.chosen.Rarity===5){return ("One per team. "+((((this.level<3)?"Two copies make the next star.":"An event reward can add a fourth star."))??''));
}
return (this.level===1?"Two copies make two stars.":(this.level===2?"Two of these make three stars.":"An event reward can add a fourth star."));
}
 static FirstTier(r){
for(let t=1;(t<16);t++){if((ShopTiers.Odds(t,r)>0)){return t;
}
}
return 16;
}
}
class WikiPages{
 static Head(title,words){
return (((GameText.Gold(title)??'')+"\n")+(words??''));
}
 static Percent(n){
return (n+"%");
}
 static Items(){
let list=[];
let all=Roster.Items();
for(let i=0;(i<all.length);i++){
let d=all[i];
let w=Object.assign(new WikiEntry(),{Title:d.Id,Picture:ArtLibrary.Item(d.Id),Cost:d.Cost,Paint:InkUi.Hex(6968760)});
if(d.Kind===0){
w.Note="For one hero, for good";
if(d.Gives.Unique){w.Tag="Unique";
}
w.Words=(((((WikiPages.Head((d.Gives.Unique?"What it does":"Each one"),((GameText.Item(d.Gives)??'')+"."))??'')+"\n")+(((d.Gives.Unique?WikiPages.Head("Only one","Once you buy it, it never comes back to the shop in that run, and it is never a prize. Choose its owner well."):WikiPages.Head("They add up",(((("Two: "+(GameText.Item(WikiPages.Copies(d.Gives,2))??''))+".\nFive: ")+(GameText.Item(WikiPages.Copies(d.Gives,5))??''))+"."))))??''))+"\n")+(WikiPages.Head("Best on",WikiPages.BestOn(d.Id))??''));
}
else {
w.Paint=InkUi.Hex(12089631);
w.Tag="Shop";
w.Note=(d.Kind===1?"For the whole run":"For today");
w.Words=(d.Kind===1?(((WikiPages.Head("What it does","Your shop goes up one tier for the rest of the run, so rarer heroes turn up sooner.")??'')+"\n")+(WikiPages.Head("Good to know",(("Tier "+16)+" is the highest. After that it stops appearing."))??'')):(((WikiPages.Head("What it does","You pick one more hero today, for free.")??'')+"\n")+(WikiPages.Head("Good to know","Best on a day when the shop shows heroes you need.")??'')));
}
list.push(w);
}
for(let f=1;(f<=7);f++){
let gift=Roster.FactionItem(f);
list.push(Object.assign(new WikiEntry(),{Title:gift.Id,Tag:"Loyalty",Picture:ArtLibrary.Item(gift.Id),Paint:InkUi.FactionColor(f),Note:("From "+(GameText.FactionName(f)??'')),Words:(((((WikiPages.Head("What it does",((GameText.Item(gift)??'')+"."))??'')+"\n")+(WikiPages.Head("How to get it",(("Pick "+6)+" heroes of this faction after joining it. Any hero can carry it."))??''))+"\n")+(WikiPages.Head("Best on",WikiPages.BestOn(gift.Id))??''))}));
}
list.push(Object.assign(new WikiEntry(),{Title:"Hot Spring",Tag:"Event",Picture:ArtLibrary.Item("Hot Spring"),Paint:InkUi.Hex(1869475),Note:"From the hot springs",Words:((((WikiPages.Head("Everyone soaks",(((((((("Each hero you own gains "+EventRules.SpringTeamHp(0))+" to ")+EventRules.SpringTeamHp(3))+" health and ")+EventRules.SpringTeamAttack(0))+" to ")+EventRules.SpringTeamAttack(3))+" attack."))??'')+"\n")+(WikiPages.Head("One hero soaks",(((((((("They gain "+EventRules.SpringSoloHp(0))+" to ")+EventRules.SpringSoloHp(3))+" health and ")+EventRules.SpringSoloAttack(0))+" to ")+EventRules.SpringSoloAttack(3))+" attack."))??''))+"\nLater events give more.")}));
return list;
}
 static Copies(one,n){
let many=Object.assign(new HeroItem(),{Id:one.Id,HpBonus:(one.HpBonus*n),AttackBonus:(one.AttackBonus*n),SpeedPct:(one.SpeedPct*n),AddedAbilities:new Array(one.AddedAbilities.length).fill(null)});
for(let i=0;(i<many.AddedAbilities.length);i++){many.AddedAbilities[i]=Object.assign(new AbilityDef(),{Trigger:one.AddedAbilities[i].Trigger,Effect:one.AddedAbilities[i].Effect,Amount:(one.AddedAbilities[i].Amount*n)});
}
return many;
}
 static BestOn(id){
switch(id){
case "Eclipse Tanto":return "A back line hero who hits hard enough to finish enemies off.";
case "Soul Lantern":return "Whoever stands safest, because they have to be alive when the first ally falls.";
case "Sunburst Sash":return "Anyone who lasts long, and heroes who attack fast.";
case "Top Student's Notes":return "A back line hero behind your best fighter.";
case "Empty Scabbard":return "The front line hero who gets hit the most.";
case "Three-Curse Brazier":return "Fast attackers, and heroes who hit several enemies at once.";
case "Tidecaller Conch":return "Whoever stands safest. The waves come as long as they stand.";
case "Rice Ball":return "Anyone at the front, and heroes with little health.";
case "Whetstone":return "Fast attackers, and heroes who hit several enemies at once.";
case "Swift Tea":return "Anyone with an \"Every attack\" skill. They use it more often.";
case "Power Lens":return "Fast heroes who stay alive. It keeps growing all fight.";
case "Cleaver of Echoes":return "Your strongest attacker. The second hit is a share of their attack.";
case "Twin-Fang Daggers":return "Strong attackers in the front line. They heal for what they deal.";
case "Viper Vial":return "Fast attackers, against enemies with a lot of health.";
case "Guardian Plate":return "The hero who gets hit the most.";
case "Frost Charm":return "The hero who gets hit the most. Every attacker slows down.";
case "Stormveil Cloak":return "Fragile heroes that enemies jump on first.";
case "Phoenix Feather":return "Your most important hero. More copies bring them back with more health.";
case "Paper Bomb":return "Someone who falls early. Put them in the front line on purpose.";
case "Wanderer's Sunhat":return "Fast heroes in the back line, behind a sturdy front.";
case "Lucky Coin":return "Anyone, as early as you can. It pays every single fight.";
default:return "Anyone.";
}
}
 static Upgrades(){
let list=[];
for(let stars=2;(stars<=4);stars++){
let more=(("Health, attack and most skills are "+(WikiPages.Percent((80*((stars-1))))??''))+" above one star.");
list.push(Object.assign(new WikiEntry(),{Title:((((stars===2?"Two":(stars===3?"Three":"Four")))??'')+" stars"),Tag:"Stars",Picture:ArtLibrary.Part("star_on"),Paint:(stars===4?InkUi.Hex(12862830):InkUi.Hex(12089631)).$c(),Note:"Any hero",Words:(((WikiPages.Head("How",(stars===2?"Bring two copies of the same hero together.":(stars===3?"Bring two of them together at two stars.":"Only an event can do it: win a duel, or ask the shrine to raise a three-star hero.")))??'')+"\n")+(WikiPages.Head("What it does",((more??'')+((((stars<4)?(" The new hero keeps every item the copies had."+(((stars===3?" You also pick a free item for them.":""))??'')):" Nothing is stronger."))??'')))??''))}));
}
let all=Roster.All();
for(let i=0;(i<all.length);i++){
let t=all[i].Transform;
if(t==null){continue;
}
list.push(Object.assign(new WikiEntry(),{Title:t.FormId,Tag:"Power-up",Picture:ArtLibrary.Unit(t.FormId),Paint:InkUi.FactionColor(all[i].Faction),Note:("The power-up of "+(all[i].Id??'')),Words:(((WikiPages.Head("How",(((((((("In every fight, "+(all[i].Id??''))+" builds ")+t.ChargePerAttack)+" charge with each attack and ")+t.ChargePerHit)+" with each hit taken. At ")+t.ChargeNeeded)+" charge the power-up begins, and it lasts until the fight ends."))??'')+"\n")+(WikiPages.Head("What it does",((GameText.Form(t,all[i].AttackIntervalTicks)??'')+" These numbers are for one star."))??''))}));
}
for(let i=0;(i<all.length);i++){
if(all[i].Gifts==null){continue;
}
for(let g=0;(g<all[i].Gifts.length);g++){
let first=all[i].Gifts[g];
list.push(Object.assign(new WikiEntry(),{Title:first.Id,Tag:"Gift",Picture:ArtLibrary.Unit(all[i].Id),Paint:InkUi.FactionColor(all[i].Faction),Note:("A gift for "+(all[i].Id??'')),Words:((((WikiPages.Head((("After "+LessonRules.For(0))+" fights"),((GameText.Gift(first,all[i])??'')+"."))??'')+"\n")+(WikiPages.Head((("After "+LessonRules.For(1))+" it grows, one way or the other"),((((((((GameText.Gold(((first.Upgrades[0].Id??'')+":"))??'')+" ")+(GameText.Growth(first,first.Upgrades[0],all[i])??''))+".\n")+(GameText.Gold(((first.Upgrades[1].Id??'')+":"))??''))+" ")+(GameText.Growth(first,first.Upgrades[1],all[i])??''))+"."))??''))+"\nThese numbers are for one star.")}));
}
}
return list;
}
 static Bosses(){
let list=[];
let last=FinalBoss.All();
for(let i=0;(i<last.length);i++){
let b=last[i];
list.push(Object.assign(new WikiEntry(),{Title:b.Id,Tag:"Final",Picture:ArtLibrary.Unit(b.Units[0].Id),Paint:EventScreen.BossColor(b),Note:b.Title,Fighters:b.Units,Words:(((((WikiPages.Head("What it does",b.Does)??'')+"\n")+(WikiPages.Head("How to win",b.Tip)??''))+"\n")+(WikiPages.Head("Prize",(((40+" gold, and ")+4)+" of an item you pick."))??''))}));
}
let hunt=EventRules.Bosses();
for(let i=0;(i<hunt.length);i++){
let u=EventRules.AtStrength(hunt[i].Unit,EventRules.BossPct(0)),worst=EventRules.AtStrength(hunt[i].Unit,EventRules.BossPct(2));
list.push(Object.assign(new WikiEntry(),{Title:hunt[i].Id,Tag:"Hunt",Picture:ArtLibrary.Unit(hunt[i].Id),Paint:InkUi.Hex(10686236),Note:hunt[i].Title,Fighters:[u],Words:(((((WikiPages.Head("Skills",((GameText.Hero(u,null)??'')+"."))??'')+"\n")+(WikiPages.Head("How strong",(((("Above is the weakest it can be. The deadliest has "+worst.MaxHp)+" health and ")+worst.Attack)+" attack."))??''))+"\n")+(WikiPages.Head("Where","One of the three in a boss hunt. Losing costs no life.")??''))}));
}
let tanuki=EventRules.Tanuki(3);
list.push(Object.assign(new WikiEntry(),{Title:"Golden Tanuki",Tag:"Hunt",Picture:ArtLibrary.Unit("Golden Tanuki"),Paint:InkUi.Hex(12089344),Note:"Rich, slow and very hard to hurt",Fighters:[tanuki],Words:(((WikiPages.Head("What he does",(("Very little. He leaves after "+12)+" seconds, and pays for every tenth of his health you knock off."))??'')+"\n")+(WikiPages.Head("How strong",(10500+" health."))??''))}));
return list;
}
 static Events(){
let every=(("It always comes on day "+7)+".");
return [...[WikiPages.Page(0,ArtLibrary.Unit("Shuten"),(((((WikiPages.Head("The choice","Three bosses: easy, hard and deadly. You fight one with your party. Losing costs no life.")??'')+"\n")+(WikiPages.Head("Prizes",(((((((((("Whichever you beat, you may join a second faction, or stay with yours for more of its heroes.\nEasy: "+EventRules.BossGold(1,0))+" gold.\nHard: ")+EventRules.BossGold(1,1))+" gold and ")+EventRules.BossItems(1,1))+" of an item.\nDeadly: ")+EventRules.BossGold(1,2))+" gold, ")+EventRules.BossItems(1,2))+" of an item and an Epic or better hero."))??''))+"\n")+(every??''))),WikiPages.Page(1,ArtLibrary.Unit("Golden Tanuki"),(((WikiPages.Head("The fight",(("You have "+12)+" seconds to hit him as hard as you can."))??'')+"\n")+(WikiPages.Head("Prizes",(EventRules.TanukiGold(3)+" gold for every tenth of his health. Empty him and he drops items too."))??''))),WikiPages.Page(2,ArtLibrary.Unit("Musashi"),(((WikiPages.Head("The fight","One of your heroes against a challenger, alone. Losing costs no life.")??'')+"\n")+(WikiPages.Head("Prize",(("Your hero gains a star, even a fourth. If you lose you still get "+10)+" gold."))??''))),WikiPages.Page(3,ArtLibrary.Item("Event Star"),WikiPages.Head("Pick one",(((("A star for one of your heroes.\nAn Epic or better hero.\n"+EventRules.BlessingGold(0))+" to ")+EventRules.BlessingGold(3))+" gold."))),WikiPages.Page(4,ArtLibrary.Item("Event Onsen"),WikiPages.Head("Pick one",(("A little health and attack for everyone.\nA lot of both for one hero.\nA life back, or "+30)+" gold if you have not lost one."))),WikiPages.Page(5,ArtLibrary.Item("Event Lantern On"),(((WikiPages.Head("The gamble",(("Light up to "+5)+" lanterns, each with a better prize. A ghost may be waiting, and it takes everything. You can stop at any time."))??'')+"\n")+(WikiPages.Head("Risk",(((((((("The first is safe. Then "+EventRules.GhostPct(1))+"%, ")+EventRules.GhostPct(2))+"%, ")+EventRules.GhostPct(3))+"% and ")+EventRules.GhostPct(4))+"%."))??''))),WikiPages.Page(6,ArtLibrary.Item("Event Mask"),WikiPages.Head("Pick one",(("A life for a Legendary hero, or a Mythical one later on.\nGold for several of an item you pick.\nA mask that turns a hero into another, one rarity higher.\nOr walk away with "+10)+" gold."))),WikiPages.Page(7,ArtLibrary.Unit("Hollow Shogun"),(((((WikiPages.Head("When",(("Once you need a single win more. You learn who it is on day "+4)+". The five take turns, one for each run."))??'')+"\n")+(WikiPages.Head("The stakes","Beat it to reach the last fight, on the same day. Losing costs a life, and it is back the next day.")??''))+"\n")+(WikiPages.Head("Prize",(((40+" gold, and ")+4)+" of an item you pick."))??'')))]];
}
 static Page(k,picture,words){
return Object.assign(new WikiEntry(),{Title:EventScreen.Name(k),Tag:(EventRules.IsFight(k)?"Fight":"Choice"),Picture:picture,Paint:EventScreen.Tint(k),Words:words});
}
 static Rule(title,tag,picture,paint,words){
return Object.assign(new WikiEntry(),{Title:title,Tag:tag,Picture:ArtLibrary.Part(picture),Paint:InkUi.Hex(paint),Words:words});
}
 static TheRules(){
let list=[...[WikiPages.Rule("A run","Basics","win_on",3105464,(((((WikiPages.Head("The goal",(((("Win "+15)+" fights before you lose ")+3)+". A draw costs nothing."))??'')+"\n")+(WikiPages.Head("A day",(("Pick heroes, buy items, place up to "+6)+" of them, then press Fight. The battle plays by itself."))??''))+"\n")+(WikiPages.Head("On the way","An event after every third day, and a final boss before the last fight. Event fights come before the shop opens.")??''))),WikiPages.Rule("Gold","Basics","coin",3105464,(((((WikiPages.Head("Income",(((10+" on day 1, and ")+13)+" every day after that. It all goes on items: heroes are free."))??'')+"\n")+(WikiPages.Head("Interest",(((("Unspent gold is kept. Every "+10)+" you save earns 1 the next day, up to ")+5)+"."))??''))+"\n")+(WikiPages.Head("Selling","A hero who joined before today sells for one more pick, whatever their stars. Their items go with them.")??''))),WikiPages.Rule("The shop","Basics","coin",3105464,(((((WikiPages.Head("Picking heroes",(((((("Heroes are free. You get "+RunRules.PicksOn(1))+" picks a day at first, and ")+1)+" a day from day 4. Each pick is one of ")+4)+". Click a hero to pick them (on a touch screen, tap twice), or drag them to your team."))??'')+"\n")+(WikiPages.Head("Tiers","The shop goes up three tiers every four days. Higher tiers bring rarer heroes. Tap the tier for all the odds.")??''))+"\n")+(WikiPages.Head("Items and rerolls",(((("An item you buy is replaced straight away. Rerolls change every hero and item on offer. You start with "+2)+" and get ")+1)+" more each day. Gold cannot buy them, and unused ones are kept."))??''))),WikiPages.Rule("Joining a faction","Basics","star_on",3105464,(((WikiPages.Head("On day 1",(((("Choose one of three factions. They send you a hero with "+2)+" stars, and ")+40)+"% of the heroes on offer come from them."))??'')+"\n")+(WikiPages.Head("After the boss hunt",(((("Beat a boss on day 7 to join a second faction. Or stay with yours: "+1)+" more pick that day, and ")+50)+"% of heroes on offer come from them."))??''))),WikiPages.Rule("Loyalty","Basics","star_on",3105464,(((((((WikiPages.Head("How to earn it","Every hero you pick from a faction you joined earns 1 loyalty with it. They do not have to fight, and each prize is yours to keep.")??'')+"\n")+(WikiPages.Head((3+" loyalty"),"One call: the faction fills the shop with its own heroes, even ones a rarity ahead of your shop.")??''))+"\n")+(WikiPages.Head((6+" loyalty"),"The faction's own item, for any hero.")??''))+"\n")+(WikiPages.Head((10+" loyalty"),"Its Legendary hero joins you. They wait if you have no room.")??''))),WikiPages.Rule("The field","Basics","role_front",3105464,(((WikiPages.Head("Three lines","Front, middle and back, with three places each. Enemies attack the front first, then the middle, then the back. Within a line they pick whoever is nearest.")??'')+"\n")+(WikiPages.Head("Where to stand","A shield marks a hero built for the front. A bow marks one for the back.")??''))),WikiPages.Rule("Ghosts","Basics","coin",3105464,(((WikiPages.Head("Who you fight","Every team you field is saved. Later runs meet one of them on the same day. If there is none for that day, the game makes a rival.")??'')+"\n")+(WikiPages.Head("How strong",(((("They fight at "+83)+"% strength at rating ")+1000)+", and at full strength from about 1525."))??''))),WikiPages.Rule("Ranked","Basics","star_on",3105464,(((((WikiPages.Head("Wins",(((((((((((((("Your rating moves once, when the run ends. A win pays "+Elo.StageWin[0])+" on days 1 to ")+((Elo.StageDay[1]-1)))+", ")+Elo.StageWin[1])+" on days ")+Elo.StageDay[1])+" to ")+((Elo.StageDay[2]-1)))+", and ")+Elo.StageWin[2])+" from day ")+Elo.StageDay[2])+"."))??'')+"\n")+(WikiPages.Head("Getting there",(((((((((((((("+"+Elo.StageReached[1])+" for day ")+Elo.StageDay[1])+", +")+Elo.StageReached[2])+" for day ")+Elo.StageDay[2])+", +")+10)+" for meeting the final boss, and +")+15)+" for finishing, with ")+5)+" more for each spare life."))??''))+"\n")+(WikiPages.Head("Entry",(("Every run costs "+35)+". Leaving a run counts it as it stands. Rivals get stronger as you climb."))??''))),WikiPages.Rule("Casual","Basics","heart_on",3105464,WikiPages.Head("Twists",WikiPages.TwistList())),WikiPages.Rule("Burn","Status","status_burn",9058984,(("Hurts once a second, "+4)+" for each stack. More burns add up, but half the stacks go out every second. Best all at once.")),WikiPages.Rule("Poison","Status","status_poison",9058984,(("Hurts once a second, "+1)+" for each stack. It adds up all fight and never wears off. Best in long fights.")),WikiPages.Rule("Chill","Status","status_chill",9058984,(((("Each stack makes attacks "+8)+"% slower, up to ")+40)+"%. It lasts all fight.")),WikiPages.Rule("Shock","Status","status_shock",9058984,(("The next attack on the target deals "+5)+" more for each stack. That uses it all up.")),WikiPages.Rule("Sleep","Status","status_sleep",9058984,"The hero does nothing until it ends. Being hit does not wake them."),WikiPages.Rule("Haste","Status","status_haste",9058984,(("Attacks come faster by the percentage shown. It adds up to "+60)+"% at most.")),WikiPages.Rule("Rising attack","Status","status_power",9058984,"The number is how many times this hero has raised their own attack in this fight. The sword under the health bar shows the attack right now, in gold when it is above the start."),WikiPages.Rule("Dodge","Status","status_dodge",9058984,"How many attacks will still miss this hero completely.")]];
list[2].Picture=ArtLibrary.Unit("Merchant");
list[5].Picture=ArtLibrary.Item("Event Ghost");
for(let i=1;(i<=11);i++){
let f=i;
list.push(Object.assign(new WikiEntry(),{Title:GameText.FactionName(f),Tag:"Faction",Picture:ArtLibrary.Part(("crest_"+(InkUi.FactionKey(f)??''))),Paint:InkUi.FactionColor(f),Note:((f>=8)?"A Mythical hero":"Faction"),Words:GameText.FactionRule(f)}));
}
return list;
}
 static TwistList(){
let all=Twists.All();
let s="A new one every day.";
for(let i=0;(i<all.length);i++){s+=((("\n"+(GameText.Gold(((all[i].Name??'')+":"))??''))+" ")+(all[i].Text??''));
}
return s;
}
}
