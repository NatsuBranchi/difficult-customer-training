// The Argument: three customers, one shift. Dialogue data and a small pure engine. No DOM.
// Anger: 1 calm, 2 irritated, 3 angry, 4 shouting, 5 over the line.
// Reply: t what you say, d change in anger, m good | okay | wrong, r their answer, why the reason.
// rise: anger that comes with the moment itself, not from your words.
// hot = the words that did it. heard = what the customer hears.
// loud: replaces these fields when they are shouting. Then say one short thing; calm people can take the whole plan.
// do: true = an action, not spoken. flag = remembered. next = moment id, or 'end'.
{
const LEVEL=['','Calm','Irritated','Angry','Shouting','Over the line'];

const CASES=[
{pro:'He',id:'blames',time:'17:20',name:'The cot',who:'Father collecting a cot',start:1,img:['','dad1','dad2','dad3','dad4','dad4'],soft:'dad2',
 intro:'He has a text on his phone: your order is ready. Bay 14 is empty.',
 signs:['','His shoulders are loose. He is looking at you, not past you.','He stops smiling. His jaw tightens.','He talks faster. One hand is flat on the counter.','He is shouting. The queue has gone quiet.','He throws the text at you like proof, and walks out.'],
 moments:[
 {id:'arrive',step:'check',low:'Hi! I’ve come for the cot. You texted me at lunch: ready for collection. Best news of my week.',
  replies:[
  {t:'That’s strange. Could you check that the text is really from this shop?',hot:'really from this shop',heard:'You made the mistake, not us.',d:1,m:'wrong',r:'Your shop’s name is on it.',why:'A polite question, but it puts the mistake on him. Check your own side first.'},
  {t:'It isn’t on its shelf. Give me two minutes and I’ll find out why.',d:0,m:'good',r:'Not on the shelf? Okay. Two minutes.',why:'Honest, and he knows what happens next.'},
  {t:'I’m sure it’s just in the back. Have a seat, I’ll bring it right out.',hot:'I’m sure',heard:'The cot is here.',d:0,m:'wrong',flag:'promise',r:'Great. Thank you.',why:'It feels kind now. But you have not checked, and he will remember it.'},
  {t:'The shelf is empty, I’m afraid. Sometimes the texts go out too early.',hot:'Sometimes',heard:'This happens all the time here.',d:1,m:'wrong',r:'Too early? So is it here or not?',why:'Probably true, but a theory is not an answer. Check first, explain later.'}]},
 {id:'journey',step:'hear',rise:1,riseWhy:'He is starting to worry. That is the news, not you.',low:'But it says ready. Look, here. I left work early and took two buses for this.',high:'It says READY! Look at it! I left work early and took two buses, for an empty shelf!',
  replies:[
  {t:'I completely understand your frustration, and I’m sorry for the inconvenience.',hot:'the inconvenience',heard:'I learned this sentence on a course.',d:0,m:'okay',r:'Do you? You sound like an answering machine.',why:'Polite, but it would fit any customer. Name his actual problem.'},
  {t:'I hear you. Let’s both stay calm, and I’m sure we’ll find a solution.',hot:'stay calm',heard:'You are the problem here.',d:1,m:'wrong',r:'I AM calm! This is me being calm!',why:'However friendly, it tells him how to feel. Almost nobody gets calmer from hearing it.'},
  {t:'The texts go out automatically, before anybody has checked the shelf.',hot:'automatically',heard:'Nobody here is responsible.',d:1,m:'wrong',r:'So nobody even looks? And you think that’s normal?',why:'It is the real reason. But a reason sounds like an excuse until he feels heard.'},
  {t:'We told you it was ready, and you came all this way. I’d be annoyed too.',d:-1,m:'good',r:'Yes. Exactly. Thank you. I thought I was going mad.',why:'You put his problem into plain words. Now he knows you heard it.'}]},
 {id:'news',step:'truth',body:'You check the screen. The cot arrives on Tuesday. The text was sent by mistake.',low:'So? You’re pulling a face. What does it say?',high:'Well? Don’t just stare at that screen. Say something!',
  replies:[
  {t:'It never arrived. The text was our mistake. The cot comes on Tuesday.',d:0,m:'good',r:'Tuesday? That’s three days without a bed.',why:'Bad news is easier to take when it is short, clear and said once.'},
  {t:'It’s a little delayed, but the good news is that it’s already on its way.',hot:'the good news',heard:'I’m hiding something from you.',d:1,m:'wrong',r:'A little? What does that mean? Tonight?',why:'You wrapped it up nicely. Now he has to dig for the date himself.'},
  {t:'The warehouse marked it as ready by mistake. I’ll report that to them tonight.',hot:'The warehouse',heard:'Go and be angry somewhere else.',d:1,m:'wrong',r:'I don’t care about the warehouse! Where is my cot?',why:'All true, and he still does not know when he gets it. The fact first, the cause later.'},
  {t:'I have bad news, and I’m so sorry. I really wish I could say something else.',hot:'I really wish',heard:'It is so bad that I don’t dare to say it.',d:0,m:'okay',r:'Then just say it!',why:'It is kind, but the waiting is worse than the news. Say it in one breath.'}]},
 {id:'blame',step:'hear',rise:3,riseWhy:'It just hit him what Tuesday means. That is fear, and you did not cause it.',low:'My wife comes home from hospital tomorrow, with our daughter. She’s nine days old. And you people can’t even get a text right?',high:'My daughter comes home TOMORROW! Nine days old! What do I put her in, a drawer? This is YOUR fault!',
  replies:[
  {t:'You’re right, this is our fault. I’m truly sorry for what happened today.',hot:'what happened today',heard:'You get a sorry, and nothing else.',d:0,m:'okay',r:'Sorry doesn’t give her a bed.',why:'Honest and kind. But his fear is about tomorrow, and you stayed with today.'},
  {t:'You need a bed for tomorrow, and we let you down. Let’s solve tomorrow first.',d:-1,m:'good',r:'Yes. Tomorrow. That’s... yes. I just want her to have a bed.',why:'He blamed you, and you answered the worry behind it. That moves you both towards a solution.'},
  {t:'I can see you’re upset. I want to help, but I need you to lower your voice.',hot:'lower your voice',heard:'Your tone matters more than your daughter.',d:1,m:'wrong',r:'My VOICE? That’s what you’re worried about?',why:'A limit is for insults and threats. He is loud because he is scared. Here it comes too early.'},
  {t:'Congratulations! Newborns sleep anywhere. She’ll be fine for a few nights.',hot:'She’ll be fine',heard:'You’re making a fuss.',d:1,m:'wrong',r:'Fine? Do you have children?',why:'You wanted to make it lighter. To him you made it smaller.'}]},
 {id:'solve',step:'offer',body:'There is a travel cot on the shelf behind you. The shop lets you lend it for a week.',low:'I’ve painted the room. I’ve put up the lamp. The only thing missing is the bed. So what can you do?',high:'I don’t want another sorry! What are you going to DO?',
  replies:[
  {t:'I’ll call the driver and have yours brought over tonight. Leave it with me.',hot:'tonight',heard:'Tomorrow is saved.',d:-1,m:'wrong',flag:'lie',r:'Tonight? Really? Oh, thank you.',why:'The cot arrives on Tuesday, you saw it yourself. He calms down now, and tomorrow the baby has no bed.'},
  {t:'I can lend you this travel cot now, and bring yours to your door on Tuesday.',d:-1,m:'good',flag:'lent',r:'That... yes. That would work.',why:'He is calm enough for the whole plan: tomorrow is solved, and so is Tuesday.',loud:{d:0,m:'okay',hot:'and bring yours',heard:'Tuesday, Tuesday, Tuesday.',r:'Don’t say Tuesday again! She comes home TOMORROW!',why:'The right offer, but too much at once. When somebody shouts, say one thing: the bed for tomorrow.'}},
  {t:'I’ll refund you now, so you can buy one somewhere else before they close.',hot:'somewhere else',heard:'Solve it yourself.',d:0,m:'okay',r:'It’s half past five on a Saturday. Where?',why:'A fair offer, but he has the same problem as before, and less time.'},
  {t:'She will have a bed tomorrow. Take this travel cot home with you tonight.',hot:'Take this travel cot',heard:'And you can forget the one you paid for.',d:0,m:'okay',flag:'lent',r:'And mine? Do I get it at all?',why:'Good for tonight, but only half an answer. He is calm enough now to hear the whole plan.',loud:{d:-1,m:'good',hot:'',heard:'',r:'A bed. Tomorrow. Okay... okay.',why:'He was shouting, so you said only one thing, and it was the one he was afraid of. The rest can wait a minute.'}}]},
 {id:'trust',step:'close',low:'Okay. But you’ll understand that I don’t trust dates from this shop. What if it isn’t here on Tuesday either?',high:'Tuesday. You said “ready” too! Why would I believe one word now?',
  replies:[
  {t:'You have every right to doubt it. But Tuesday is confirmed in the system.',hot:'in the system',heard:'I’m reading from the same screen as last time.',d:0,m:'okay',r:'The system also said “ready”.',why:'You took his doubt seriously, and then answered with the thing that failed him.'},
  {t:'If it isn’t, come back and ask for me. I’ll sort it out personally.',hot:'come back',heard:'Two more buses for you.',d:1,m:'wrong',r:'Come back? Again?',why:'It sounds personal, but the work is his again. The next step should be yours.'},
  {t:'I’ll call you on Monday, whatever happens. Here’s my name and the desk’s number.',d:-1,m:'good',r:'Okay. Monday. Thank you.',why:'A small promise you can keep is worth more than a big one.'},
  {t:'You’ll get a new text as soon as it’s here, and this time it will be right.',hot:'a new text',heard:'The same thing will happen again.',d:1,m:'wrong',r:'A text. Seriously?',why:'A text is what went wrong today.'}]}]},

{pro:'She',id:'down',time:'17:35',name:'The coffee machine',who:'Woman returning a coffee machine',start:2,img:['','her1','her2','her3','her4','her4'],soft:'her1',
 intro:'She puts a coffee machine on the counter, and looks over your shoulder for somebody else.',
 signs:['','Her voice drops. She looks at the machine, and then at you.','Chin up, eyebrow raised. She talks to you as if you were furniture.','She cuts you off. Her finger taps the counter.','She is shouting. Sami has stopped working.','She takes the machine and leaves, still shouting.'],
 moments:[
 {id:'senior',step:'hear',low:'I’m returning this. And I’d like somebody senior, please. Not a trainee with a name badge.',
  replies:[
  {t:'Of course, I’ll get her for you. It may take ten minutes, if you don’t mind.',hot:'I’ll get her',heard:'You’re right, I’m not good enough.',d:0,m:'okay',r:'Ten minutes? I do mind.',why:'Polite, but you gave away something you can solve yourself, and now she waits.'},
  {t:'I’m sorry you feel that way. Everybody at this desk can help you equally well.',hot:'you feel that way',heard:'The problem is in your head.',d:1,m:'wrong',r:'I don’t feel. I asked for somebody.',why:'It sounds like an apology, but it makes her the problem.'},
  {t:'I’m fully trained, actually. I’ve handled the returns here for three years.',hot:'actually',heard:'Let’s find out which of us matters more.',d:1,m:'wrong',r:'Three years. At a counter. Congratulations.',why:'True, and you may be proud of it. But now the conversation is about you, and not about the machine.'},
  {t:'I can do returns. Let’s look at it, and I’ll call my manager if we need her.',d:0,m:'good',r:'Well. We’ll see.',why:'You did not defend your job title. You showed what you can do.'}]},
 {id:'receipt',step:'check',low:'The receipt? I threw it away. I’m a busy woman, I don’t collect paper.',high:'A receipt! I spend more here in a month than you earn, and you want a piece of paper?',
  replies:[
  {t:'Without a receipt I can’t normally do a return, but let me have a look.',hot:'can’t normally',heard:'I’m doing you a favour.',d:1,m:'wrong',r:'Normally? Am I not normal?',why:'You are about to help her, but she hears the “no” first.'},
  {t:'No problem. Which card did you use? I can often find it that way.',d:-1,m:'good',r:'Oh. That’s clever, actually. This one.',why:'You took the obstacle away instead of pointing at it.'},
  {t:'Do you remember roughly when you bought it? Then I can look through the list.',hot:'roughly',heard:'This will take a while.',d:0,m:'okay',r:'In the autumn. Or late summer. How should I know?',why:'The right idea, but the slow road. She just told you she is busy, and a card takes seconds.'},
  {t:'That happens a lot. A photo on your phone is a good trick for next time.',hot:'for next time',heard:'This is your own fault.',d:1,m:'wrong',r:'Are you giving me advice now?',why:'Friendly, but too late to help today. To her it is a lecture.'}]},
 {id:'rule',step:'truth',body:'You find it. She bought it 45 days ago. The shop refunds within 30 days. After that: a repair or a gift card.',low:'There. I told you I bought it here. Now my refund, please, and I’ll be gone.',high:'There it is, in black and white! Now give me my money and stop wasting my evening!',
  replies:[
  {t:'Strictly speaking it’s too late, but let me see what I can do for you.',hot:'what I can do for you',heard:'I’ll get my money.',d:0,m:'wrong',flag:'hope',r:'That would be the least you can do.',why:'There is nothing you can do about the 30 days. Now you will have to take that hope back.'},
  {t:'I can’t refund it. I can get it working again. Shall I start with that?',hot:'I can’t refund it',heard:'Because I say so.',d:0,m:'okay',r:'And why not, may I ask?',why:'Short is right for somebody who shouts. She is calm enough for the reason and for both options.',loud:{d:-1,m:'good',hot:'',heard:'',r:'Working again. Well... that would be something.',why:'She was shouting, so you kept it short: one no, one yes, one question.'}},
  {t:'Unfortunately the system doesn’t allow refunds after 30 days. I’m sorry.',hot:'the system',heard:'I won’t even try.',d:1,m:'wrong',r:'The system. How convenient.',why:'The rule is right. But you hide behind a machine, and she hears no way forward.'},
  {t:'You bought it 45 days ago, and refunds stop at 30. I can repair it, or give you a gift card.',d:0,m:'good',r:'Forty-five days. Already. I see.',why:'The fact, the limit, and two real options. She is calm enough to take it all in.',loud:{d:0,m:'okay',hot:'refunds stop at 30',heard:'Numbers, numbers, no.',r:'Forty-five, thirty! Do I get my money or not?',why:'Every word is correct, but it is too much for somebody who is shouting. One no, one yes, and stop.'}}]},
 {id:'stupid',step:'hear',rise:2,riseWhy:'“No” landed badly. She feels treated like a child.',low:'I’ve run a company for thirty years. I’m not stupid. You don’t have to say everything to me twice.',high:'I’ve run a company for THIRTY years! Do not talk to me as if I were a child!',
  replies:[
  {t:'Nobody said that. I’m only explaining how our returns work.',hot:'Nobody said that',heard:'You’re imagining things.',d:1,m:'wrong',r:'There you go again.',why:'You defend yourself, and you tell her that what she felt did not happen.'},
  {t:'You’re right, I’ll be brief. Repair or gift card: which do you prefer?',d:-1,m:'good',r:'A repair takes how long?',why:'You accepted the point and gave her the choice. People calm down when they decide something.'},
  {t:'I’m sorry if it came across that way. That was never my intention.',hot:'if it came across',heard:'You misunderstood me.',d:0,m:'okay',r:'If? It did.',why:'The “if” takes half of the apology back, and it is about you. Change how you talk instead.'},
  {t:'Of course not. Let me put it another way, so that it’s clearer.',hot:'so that it’s clearer',heard:'You still haven’t understood.',d:1,m:'wrong',r:'It IS clear. That is my point.',why:'She told you what hurts: being explained to. You did it again, nicely.'}]},
 {id:'counter',step:'limit',rise:1,riseWhy:'Now it is about you, and not about the machine.',low:'My assistant would have solved this in a minute. No wonder you ended up behind a counter.',high:'No WONDER you ended up behind a counter! Does anybody here have a brain?',
  replies:[
  {t:'I’m sorry we let you down. You’re very welcome to make a complaint.',hot:'make a complaint',heard:'I want you gone.',d:1,m:'wrong',r:'Oh, I will. What’s your name?',why:'It sounds professional, but you open a new fight and leave the machine unsolved.'},
  {t:'Let’s get back to your machine. Is it the pump, or is it the heating?',hot:'get back to your machine',heard:'I can say what I like here.',d:0,m:'okay',r:'The pump. If you even know what that is.',why:'You did not take the bait, and that is strong. But this was personal, and silence tells her it is fine.'},
  {t:'I’ll gladly help you with the machine. Please don’t talk to me like that.',d:-1,m:'good',r:'Hm. Fine. That was... fine. The machine.',why:'A calm limit: what you will do, and what you will not accept. You are allowed to say this.'},
  {t:'I understand you’re disappointed. Let’s not make this personal, shall we?',hot:'shall we',heard:'I’m only asking.',d:0,m:'okay',r:'I’ll make it whatever I like.',why:'Nearly a limit. But it is a question, and she can say no. Say what you will not accept.'}]},
 {id:'fine',step:'close',body:'A card on the desk says: repairs take about ten days.',low:'Fine. The repair, then. I have eleven guests next Sunday, and no coffee. How long?',high:'So I have no choice. Wonderful. Eleven guests next Sunday, and no coffee. How long does this take?',
  replies:[
  {t:'It should be back before Sunday. I’ll mark it as urgent for you.',hot:'before Sunday',heard:'My guests get their coffee.',d:-1,m:'wrong',flag:'lie',r:'Before Sunday. Good. I’ll count on it.',why:'The card says ten days. She leaves happy, and next Sunday she has eleven guests and no coffee.'},
  {t:'About ten days, I’m afraid. We’re very busy at the moment, as you can see.',hot:'as you can see',heard:'Your guests are not my problem.',d:0,m:'okay',r:'I see a counter and three people.',why:'The number is right. The excuse is not needed, and she has nothing to hold on to.'},
  {t:'The workshop will contact you as soon as they know more. It’s usually quick.',hot:'as soon as they know more',heard:'I’m done with you.',d:1,m:'wrong',r:'Who will? When?',why:'Friendly and vague. You know the number, so say it.'},
  {t:'About ten days. I’ve noted what you told me, so nobody asks you again.',d:-1,m:'good',r:'Good. Well. Thank you.',why:'A time and a note. She does not have to fight for it twice.'}]}]},

{pro:'He',id:'now',time:'17:50',name:'The parcel',who:'Man collecting somebody else’s parcel',start:2,floor:2,img:['','man2','man2','man3','man4','man5'],soft:'man2',threat:'outside',
 intro:'The parcel is here. The name on it is Karin Holm. That is not him.',
 signs:['','','He looks at his watch, not at you.','He leans in. His voice is sharp.','He is shouting. Sami has stepped back from the counter.','He is not shouting any more. He is quiet, and very close.'],
 moments:[
 {id:'quick',step:'check',low:'Parcel for Holm. Quick, I’m double-parked, and you don’t want to know what kind of day I’ve had.',
  replies:[
  {t:'Of course. You must be Karin’s husband, then? I’ll be right with you.',hot:'Karin’s husband',heard:'Here is the answer I should give.',d:0,m:'wrong',r:'Husband. That’s right.',why:'You gave him her first name, and his story too. Ask an open question, and let him tell you.'},
  {t:'Holm, yes, it’s here. I just need to see some ID before I hand it over.',hot:'it’s here',heard:'It’s mine, nearly.',d:1,m:'wrong',r:'It’s right there. Give it to me.',why:'You asked for ID, but only after you told him it is here. Ask first, confirm later.'},
  {t:'I’ll be quick. Can I see ID for the name on the parcel?',d:0,m:'good',r:'It’s not my name. It’s my wife’s.',why:'You took his hurry seriously, told him nothing, and still asked.'},
  {t:'I’ll do my best, but everybody here has to wait their turn, I’m afraid.',hot:'wait their turn',heard:'Behave yourself.',d:1,m:'wrong',r:'It is my turn.',why:'Fair, but he is already at the front. You corrected him and moved nothing forward.'}]},
 {id:'wife',step:'truth',low:'My wife’s at home with a headache. It’s one small box. Give it to me, and we’re both happy.',high:'It’s my WIFE’S! It’s one small box! What do you think I’ll do with it?',
  replies:[
  {t:'I’m sorry, it’s our policy. I’d get into trouble if I gave it to you.',hot:'I’d get into trouble',heard:'Push me a bit harder.',d:0,m:'okay',r:'Nobody will know.',why:'Now the rule is about your fear, and that is something he can push on. Say what he can do instead.'},
  {t:'If you can tell me her address and date of birth, I can hand it over.',hot:'her address',heard:'Say something that sounds right.',d:-1,m:'wrong',flag:'gave',next:'sami',r:'Easy. I know all of that.',why:'Anybody who knows her could answer. The rule protects Karin Holm, and she did not say yes.'},
  {t:'I need a yes from her. She can send it from her phone in one minute.',d:0,m:'good',r:'I’m not calling anybody. You’re going to give it to me.',why:'The rule, plus the fastest way through it. Notice that he turned the fast way down.'},
  {t:'I believe you. But how can I be sure that she’s really your wife?',hot:'really your wife',heard:'You’re a liar.',d:1,m:'wrong',r:'Are you calling me a liar?',why:'A fair doubt, but it is about him. Talk about what you need, and not about who he is.'}]},
 {id:'late',step:'help',rise:1,riseWhy:'You offered the fast way, and he got angrier. That is a warning sign.',low:'Everybody else just hands it over. Ten minutes I’ve been standing here. What’s so special about you?',high:'TEN MINUTES! Everybody else just hands it over! What is your PROBLEM?',
  replies:[
  {t:'You’re in a hurry, I see that. One message from her, and it’s yours.',hot:'One message',heard:'I’ll keep asking, you keep pushing.',d:0,m:'okay',r:'I said no. What part of that is hard?',why:'It was right the first time. Somebody who refuses the fast way does not want a solution. Get help now.'},
  {t:'If you come back tomorrow with her ID, I’ll have it ready for you.',hot:'come back tomorrow',heard:'I’ve won. You’ve lost.',d:1,m:'wrong',r:'I’m not going anywhere.',why:'Fair on paper. But he does not want a plan any more, and you are still alone with him.'},
  {t:'My colleagues shouldn’t do that. I’m only being careful with her parcel.',hot:'My colleagues',heard:'The others are nicer than me.',d:1,m:'wrong',r:'So everybody is wrong, except you.',why:'You defend yourself, and he has a new thing to argue about.'},
  {t:'I’m calling my manager now. She can look at this together with us.',d:0,m:'good',flag:'called',r:'Call whoever you like.',why:'He refused the easy way and got angrier: time for help. Kari does not pick up. Sometimes you are alone.'}]},
 {id:'insult',step:'limit',rise:1,riseWhy:'Second warning sign: it has turned personal.',low:'Look at me when I’m talking to you. Are you stupid, or just slow?',high:'LOOK at me when I’m talking to you! Are you stupid, or just slow?',
  replies:[
  {t:'Let’s take a breath. I’m sure that we can still solve this together.',hot:'together',heard:'I’m afraid of you.',d:0,m:'okay',r:'There is no together.',why:'With a scared customer this can work. He is not scared. Set a limit, or get help.'},
  {t:'I want to help you. I can’t do that while you insult me.',d:0,m:'good',r:'Or what?',why:'The right words. With most people this works. With him it does not, and now you know.'},
  {t:'There’s no reason to be rude. I’m treating you with respect, too.',hot:'no reason to be rude',heard:'Behave yourself.',d:1,m:'wrong',r:'Respect? You?',why:'You correct his manners, so the fight goes on. Say what you will do, and not how he should be.'},
  {t:'Sami, go to the back and call Kari again, please.',d:0,m:'good',flag:'samiSafe',r:'What’s a trainee going to do?',why:'Help is on its way, and your new colleague is out of reach.'}]},
 {id:'outside',step:'safe',danger:true,body:'He is not shouting any more. He is quiet, and very close.',low:'You finish at six, right? And then you walk to the bus. I’ll be outside.',
  replies:[
  {t:'Press the alarm, and keep him talking until help arrives.',do:true,hot:'keep him talking',heard:'You’re staying right here.',d:0,m:'okay',next:'close',r:'What did you just press?',why:'The alarm is right. Staying within his reach is not. Press it, and go.'},
  {t:'Take the parcel. It’s not worth it. Just take it, and please go.',hot:'Just take it',heard:'Threats work here.',d:0,m:'okay',flag:'gaveFear',next:'sami',r:'That wasn’t so hard.',why:'No parcel is worth getting hurt for, and nobody can blame you. If you can leave, leave first: it also protects Karin Holm.'},
  {t:'Go to the back room with Sami and lock the door.',do:true,d:0,m:'good',flag:'safe',next:'sami',r:'You hear him hit the counter once. Then the bell on the door.',narr:true,why:'After a threat there is nothing left to discuss. Distance is the answer.'},
  {t:'I heard that, and there’s a camera above you. I’m asking you to leave now.',hot:'I’m asking you to leave',heard:'I’m staying right here.',d:0,m:'wrong',next:'close',r:'Come round here and ask me again.',why:'Brave and correct, and you are still within his reach. After a threat, stop talking and go.'}]},
 {id:'close',step:'safe',danger:true,low:'Say that again. Come on. Say it to my face.',body:'He walks around the end of the counter.',
  replies:[
  {t:'Step back slowly, with your hands where he can see them.',do:true,hot:'Step back slowly',heard:'Nobody is coming.',d:0,m:'okay',flag:'stayed',next:'sami',r:'Two people from the queue step in between. He swears, and leaves.',narr:true,why:'Distance is right, but Sami is still out there, and so are you. Go through the door.'},
  {t:'Stand between him and Sami, and tell him to leave.',do:true,hot:'Stand between',heard:'I only have to get past you.',d:0,m:'wrong',flag:'stayed',next:'sami',r:'Two people from the queue pull him back. He leaves.',narr:true,why:'You wanted to protect Sami. Taking Sami with you protects you both.'},
  {t:'Please stay on your side. This area is for staff only.',hot:'for staff only',heard:'Come and see what happens.',d:0,m:'wrong',flag:'stayed',next:'sami',r:'Two people from the queue step in. He swears, and leaves.',narr:true,why:'He knows that. This time others stepped in, and you cannot count on that.'},
  {t:'Get Sami, get out, lock the door.',do:true,d:0,m:'good',flag:'late',next:'sami',r:'You hear him try the handle. Then nothing.',narr:true,why:'Late, but right. One step earlier he would still have been on the other side.'}]},
 {pro:'Sami',id:'sami',step:'after',calm:true,img:'sami',who:'Sami',body:'The shop is empty. It is six o’clock.',low:'Does that happen a lot? You looked so calm.',
  replies:[
  {t:'You did really well. Go home and rest, I’ll write the report myself.',hot:'Go home',heard:'I’ll be alone with this tonight.',d:0,m:'okay',r:'Okay. See you Monday.',why:'Kind, but Sami goes home alone with it, and so do you.'},
  {t:'Too often. Are you okay? Sit down with me, and then we’ll write it down.',d:0,m:'good',flag:'cared',next:'end',r:'Yes. Thanks. My hands are still shaking.',why:'People first, then the report. Talking and writing it down help you both, and the next person on this desk.'},
  {t:'Honestly? You get used to it. After a few months it won’t touch you.',hot:'You get used to it',heard:'Don’t talk about it.',d:0,m:'wrong',r:'I don’t want to get used to it.',why:'You meant to comfort. It teaches Sami to stay quiet next time.'},
  {t:'It’s over now, don’t worry. Next time, try to call for help a bit earlier.',hot:'Next time',heard:'It was my fault.',d:0,m:'wrong',r:'Like when?',why:'Maybe true, but not tonight. Sami has worked here for four days, and hears only blame.'}]}]}
];

const at=(c,id)=>c.moments.findIndex(m=>m.id===id);
const begin=c=>({c,i:0,anger:c.start,flags:[],log:[],done:false,left:false});
const moment=s=>{if(s.done)return null;const m=s.c.moments[s.i];return s.anger>=4&&m.replies.some(r=>r.loud)?{...m,replies:m.replies.map(r=>({...r,...r.loud}))}:m};
// The words follow the anger. A broken promise is thrown back at you.
function line(s){const m=moment(s);
  if(m.id==='news'&&s.flags.includes('promise'))return'You were going to bring it right out. So where is it?';
  if(m.id==='stupid'&&s.flags.includes('hope'))return'So now there’s no exception? A minute ago there was one. Do you think I’m stupid?';
  return s.anger>=4&&m.high?m.high:m.low}
function reply(prev,k){
  const m=moment(prev),r=m&&m.replies[k];if(!r)throw new Error('no such reply');
  const c=prev.c,floor=c.floor||1,s={...prev,rose:0,flags:r.flag?[...prev.flags,r.flag]:prev.flags};
  const owed=m.id==='news'&&s.flags.includes('promise')||m.id==='stupid'&&s.flags.includes('hope')?1:0;
  // Patience runs out: a weak answer to somebody angry costs a step, but never makes them leave by itself.
  const d=r.m==='okay'&&prev.anger===3?1:r.d;
  // A first outburst is not the end: one wrong sentence there never makes them leave.
  s.anger=m.danger||m.calm?prev.anger:Math.min(prev.rose?4:5,Math.max(floor,prev.anger+d+owed));
  s.log=[...prev.log,{i:prev.i,k,from:prev.anger,to:s.anger,line:line(prev),owed,m}];
  if(r.next==='end'||prev.i===c.moments.length-1){s.done=true;return s}
  if(r.next){s.i=at(c,r.next);if(r.next==='sami')s.anger=1;return s}
  if(s.anger===5&&!m.danger){if(c.threat){s.i=at(c,c.threat);return s}s.done=s.left=true;return s}
  s.i=prev.i+1;const n=c.moments[s.i];
  if(n.danger)s.anger=5;else if(n.rise){const up=Math.max(s.anger,Math.min(4,s.anger+n.rise));s.rose=up-s.anger;s.anger=up}
  return s;
}
// Only a threat goes over the line. The others simply leave.
const level=(c,a)=>a===5&&!c.threat?'Leaving':LEVEL[a];
// Undo the last reply, so a mistake can be tried again.
const back=s=>s.log.slice(0,-1).reduce((x,l)=>reply(x,l.k),begin(s.c));
function result(s){const f=x=>s.flags.includes(x);
  if(s.c.id==='now')return f('gave')?'gave':f('safe')?'safe':f('gaveFear')?'fear':f('late')?'late':'stayed';
  return s.left?'left':f('lie')?'lie':s.anger<=2?'solved':'sour';
}
const SHORT={hear:'Hear',check:'Check',truth:'Tell the truth',offer:'Offer',close:'Close',help:'Get help',limit:'Set a limit',safe:'Leave',after:'Look after each other'};
const STEP={hear:'Show that you heard it',check:'Check before you answer',truth:'Say the truth once, clearly',offer:'Offer something real',close:'Close with a promise you can keep',help:'Look for help early',limit:'When it turns personal, set a calm limit',safe:'After a threat, leave',after:'Look after each other'};
const HEAD={solved:['It ended well.','They got angry, and you brought it back down. They leave with something real.'],sour:['Solved, but not settled.','There is a solution, and they are still angry. Look at where it went up and stayed up.'],lie:['It was quiet. Until tomorrow.','They left calm because you promised something you cannot do. The anger is only postponed.'],left:['They walked out.','The anger went over the top before the problem was solved. One or two sentences made the difference.'],
 safe:['You got both of you out.','He was using fear to get a parcel. No sentence would have changed that. Leaving was the right answer.'],late:['Safe, one step late.','You got out, but only when he was already on your side of the counter. The threat was the moment to go.'],stayed:['Others had to step in.','After a threat you stayed within his reach. This time nobody was hurt.'],fear:['He got the parcel. You are safe.','Nobody can blame you for that. Next time, if there is a door, use it first.'],gave:['He was gone in a minute. With her parcel.','It ended the pressure. But Karin Holm never said yes, and you do not know who he is.']};
const SOURCES={
 blames:[['Shop workers in union surveys name customer frustration and missing stock as triggers, and describe being blamed for things that are not in stock.','Usdaw surveys, 2024 and 2025','https://www.usdaw.org.uk/latest-news/fff-survey-report-2024/'],['In interviews with six customer service workers, one described customers who look for somebody to blame, and not for a way to fix it.','Costello, National College of Ireland','https://norma.ncirl.ie/5245/1/mariancostello.pdf']],
 down:[['One interviewed worker found arrogant, superior customers the hardest. Another moment: a customer exploded because she felt spoken to like a child.','Costello, National College of Ireland','https://norma.ncirl.ie/5245/1/mariancostello.pdf']],
 now:[['Shop workers report threats and mockery after refusing a sale or asking for ID.','Usdaw survey, 2024','https://www.usdaw.org.uk/latest-news/fff-survey-report-2024/'],['One worker was told that the customer would wait outside.','UNI Global Union report','https://uniglobalunion.org/wp-content/uploads/InconvenientTruth_ENG-2.pdf']],
 all:['The advice behind right and wrong: listen, stay calm, get help and leave when you feel unsafe.','UK Health and Safety Executive','https://www.hse.gov.uk/violence/worker/']};
// Before the first customer. What you answer Sami here comes back at six o’clock.
const OPENING={
 start:{t:'17:16',img:'sami',v:'plain',line:'Three customers. Your words.',body:'Four answers each time, and all of them sound reasonable. Watch the anger: what works on a calm person fails on one who shouts. You can take back one answer per customer. The situations are based on real shop workers’ accounts. There is shouting, and there may be a spoken threat. Nobody is hurt, and you can leave whenever you like.'},
 ask:{t:'17:17',img:'sami',v:'quiet',who:'Sami, to you',line:'Can I ask you something? What do you do when they shout?',body:'Sami makes it sound like a joke. It isn’t one.',go:[['“I stay next to you.”','r1','stay'],['“You get used to it.”','r2','used'],['“I still get nervous.”','r3','nervous'],['“I call for help early.”','r4','help']]},
 r1:{t:'17:18',img:'sami',v:'quiet',who:'Sami, to you',line:'Okay. Good. Then I’m fine.',body:'You said it lightly. They heard a promise.',go:[['Look up. Someone is waiting.','hi']]},
 r2:{t:'17:18',img:'sami',v:'quiet',who:'Sami, to you',line:'Did you?',body:'You straighten a parcel that is already straight.',go:[['Look up. Someone is waiting.','hi']]},
 r4:{t:'17:18',img:'sami',v:'quiet',who:'Sami, to you',line:'So it’s okay to call?',body:'You nod. They look at the phone on the wall.',go:[['Look up. Someone is waiting.','hi']]},
 r3:{t:'17:18',img:'sami',v:'quiet',who:'Sami, to you',line:'You? Really?',body:'Their shoulders come down a little.',go:[['Look up. Someone is waiting.','hi']]}
};
const ECHO={stay:'At 17:17 you told Sami that you stay next to them.',used:'At 17:17 you told Sami that you get used to it.',nervous:'At 17:17 you told Sami that you still get nervous.',help:'At 17:17 you told Sami that you call for help early.'};
const MARK={good:['✓','Right'],okay:['◐','Weak'],wrong:['✕','Mistake']};
const bestOf=m=>m.replies.find(r=>r.m==='good');
globalThis.Talk={OPENING,ECHO,SHORT,level,STEP,HEAD,SOURCES,MARK,CASES,LEVEL,begin,moment,line,reply,back,result,bestOf};
}
