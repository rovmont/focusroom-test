/* ---------- shared data ---------- */
const TIERS={must:'Must',should:'Should',could:'Could',wont:"Won't"};
function tier(t){return '';}
const TAGS=['Computer Science','Engineering','Psychology','Nursing','Thesis','Board exam review'];
const POOL=[['Alex J.','AJ','av-blue'],['Max L.','ML','av-peach'],['Rae C.','RC','av-lilac'],['Bea T.','BT','av-mint'],['Jon P.','JP','av-sun'],['Kai S.','KS','av-sea'],['Mia D.','MD','av-rose']];
const TASKS=['Stats problem set 6','Read chapter 4 notes','Draft methods section','30 board review items','Lab report intro','Gantt chart drills','Pharmacology flashcards','Fix thesis references','Calculus worksheet 3'];
const QUESTIONS=['Is SJF preemptive by default?','When do I use a two-tailed test?','How do I cite a secondary source?','Why is option C wrong on item 14?','Can someone check my Gantt chart?'];
const REACTIONS=[['thumb','Keep going'],['coffee','Take a break'],['sparkle','Nice work'],['flame','On a roll']];
const BREAK_LEN=5*60;
const IDLE_AFTER=10, AWAY_AFTER=45; // seconds, shortened for the demo (real app: 1 and 5 minutes)

const SOLO_PACES=[
 {id:'low',label:'Gentle ramp',min:15,sub:'Low energy · ease in slowly'},
 {id:'steady',label:'Steady sprint',min:25,sub:'Standard focus rhythm'},
 {id:'deep',label:'Deep block',min:50,sub:'Long problem sets or writing'}
];
const FIRST_STEP_CHIPS=['Open notes & read heading 1','Solve item #1 only','Write 2 rough sentences','List 3 flashcards to review'];
const SOLO_CORNER_COUNT=18;

let rooms=[
 {id:'a',kind:'focus',vis:'public',campus:'university.edu.ph',name:'Library Sprint',len:25,phase:'focus',remain:18*60+25,count:4,capacity:6,desc:'Quiet accountability for reading, writing, and assignments.',tags:['Computer Science','Psychology']},
 {id:'b',kind:'focus',vis:'public',campus:'other.edu.ph',name:'Deep Work Block',len:50,phase:'break',remain:3*60+10,count:5,capacity:6,desc:'Longer sprints for projects and exam prep. On a shared break right now.',tags:['Engineering','Thesis']},
 {id:'p1',kind:'focus',vis:'private',campus:'university.edu.ph',name:'Block 4 Thesis Desk',len:25,phase:'focus',remain:14*60+12,count:2,capacity:5,subject:'Invite-only · familiar classmates',desc:'Private desk for blockmates. Starts right away with 1–2+ invited peers.',tags:['Thesis','Engineering']},
 {id:'e',kind:'focus',vis:'public',campus:'university.edu.ph',name:'Thesis Writing Hour',len:50,phase:'lobby',remain:0,count:2,capacity:6,subject:'Chapter drafts',desc:'Open campus room. Starts together as soon as 3 students are ready.',tags:['Thesis']},
 {id:'c',kind:'study',vis:'public',campus:'university.edu.ph',name:'Peer Study Circle',len:40,disc:10,phase:'discuss',remain:6*60+30,count:4,capacity:6,subject:'Psych stats · hypothesis testing',desc:'Solo work blocks, then a turn-based discussion round.',tags:['Psychology','Nursing'],video:false,screen:'stats'},
 {id:'d',kind:'study',vis:'public',campus:'other.edu.ph',name:'OS Scheduling Review',len:50,disc:10,phase:'work',remain:22*60+5,count:4,capacity:8,subject:'CPU scheduling',desc:'The host shares the problem set. Questions wait for the discussion round.',tags:['Computer Science'],video:true,screen:'os'},
 {id:'p2',kind:'study',vis:'private',campus:'university.edu.ph',name:'Bio Lab Group 2',len:25,disc:10,phase:'work',remain:11*60+45,count:2,capacity:5,subject:'Invite-only · lab partners',desc:'Private study circle for known classmates. No 3-person wait required.',tags:['Nursing'],video:false,screen:'board'},
 {id:'f',kind:'study',vis:'public',campus:'university.edu.ph',name:'Board Exam Circle',len:25,disc:10,phase:'work',remain:9*60+40,count:3,capacity:6,subject:'Review questions',desc:'Short work blocks, then the group goes through the hard items.',tags:['Nursing','Board exam review','Engineering'],video:false,screen:'board'}
];
rooms.forEach(r=>r.resources=[{t:r.kind==='study'?'Shared problem set':'Pomodoro tips',u:'https://example.org/'+(r.kind==='study'?'problem-set':'pomodoro'),by:'Alex J.'}]);

let upcomingSlots=[
 {id:'u1',kind:'focus',time:'Today · 7:00 PM',name:'Evening Quiet Sprint',len:25,tags:['Thesis','Psychology'],spots:4,reserved:false},
 {id:'u2',kind:'study',time:'Today · 8:30 PM',name:'Algorithms & OS Prep',len:50,tags:['Computer Science'],spots:3,reserved:false},
 {id:'u3',kind:'focus',time:'Tomorrow · 8:00 AM',name:'Morning First-Step Block',len:25,tags:['Engineering','Board exam review'],spots:6,reserved:false}
];

let verified=false,consented=false,page='welcome',S=null,filterTag='All',filterTags=[],filterVis='all',filterCampus=false,filtersOpen=false,showTiers=true,pendingAfter=null,modalName='';
let calmMode=false,lowBw=false;
let soloDraft={pace:'steady',task:'Review my course notes',parts:5,firstStep:'Open notes & read heading 1',corner:true};
let profile={color:'av-you',acc:'',plus:false};
let wrapPick='',wrapProofMode='file',flagPick='',voteState=null,checkPick='',reactTarget=null,leaveTo='';
const today=new Date();
let log=[
 {d:0,kind:'solo',room:'Solo sprint · Steady',task:'Review Pharmacology flashcards',firstStep:'Open deck & tag weak cards',result:'Completed',note:'Got through 25 cards cleanly',proof:true,proofType:'recall',recallNote:'Reviewed beta-blocker contraindications and digoxin toxicity signs.',min:25,driftMin:1,active:92},
 {d:-1,kind:'focus',room:'Library Sprint',task:'Read OS notes, chapter 4',result:'Completed',note:'Done with 3 of 5 sections',proof:true,proofType:'file',min:25,driftMin:4,active:84},
 {d:-1,kind:'study',room:'OS Scheduling Review',task:'Gantt chart drills',result:'Partially completed',note:'2 of 4 charts',proof:true,proofType:'file',min:50,driftMin:14,active:71},
 {d:-2,kind:'study',room:'Peer Study Circle',task:'Stats problem set 6',result:'Completed',note:'Finished 8 of 10',proof:true,proofType:'file',min:40,driftMin:9,active:78},
 {d:-3,kind:'focus',room:'Deep Work Block',task:'Draft related works',result:'Need more time',note:'1 paragraph in',proof:true,proofType:'recall',recallNote:'Outlined two related body-doubling studies in intro.',min:50,driftMin:24,active:52},
 {d:-5,kind:'focus',room:'Library Sprint',task:'French vocab list',result:'Completed',note:'',proof:true,proofType:'recall',recallNote:'Practiced 30 verb conjugations aloud.',min:25,driftMin:3,active:88}
];
