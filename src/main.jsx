import React, {useEffect, useMemo, useState} from "react";
import {createRoot} from "react-dom/client";
import {
  LayoutDashboard, BookOpen, Bot, BarChart3, Map, ClipboardCheck, MessageCircle,
  Award, UserRound, Settings, LogOut, Bell, Search, ChevronRight, Play, Sparkles,
  Clock3, CheckCircle2, TrendingUp, Menu, X, Star, Send, ArrowUpRight,
  SlidersHorizontal, ArrowLeft, Check, Lock, RotateCcw, Download, Edit3, Save,
  BookOpenCheck, ShieldCheck, CircleHelp, AlertTriangle, Home, Plus, Minus,
  Target, CalendarDays, Trophy, Eye, EyeOff, Mail, KeyRound
} from "lucide-react";
import "./styles.css";

const NAV = [
  ["Dashboard", LayoutDashboard],
  ["My Courses", BookOpen],
  ["AI Recommendations", Bot],
  ["Skill Analysis", BarChart3],
  ["Learning Path", Map],
  ["Quizzes", ClipboardCheck],
  ["AI Tutor", MessageCircle],
  ["Certificates", Award],
];

const COURSES = [
  {id:1,title:"React.js Development",category:"Web Development",progress:78,lessons:24,level:"Intermediate",rating:4.9,duration:"8h 20m",icon:"⚛️",desc:"Build modern interfaces with components, hooks, routing and APIs."},
  {id:2,title:"Node.js Backend Development",category:"Backend",progress:42,lessons:24,level:"Intermediate",rating:4.8,duration:"7h 10m",icon:"🟢",desc:"Build APIs, authentication and backend services with Node.js."},
  {id:3,title:"MySQL & Database Design",category:"Database",progress:24,lessons:20,level:"Beginner",rating:4.7,duration:"6h 00m",icon:"🗄️",desc:"Learn relational databases, SQL and practical database design."},
  {id:4,title:"JavaScript Fundamentals",category:"Programming",progress:100,lessons:22,level:"Beginner",rating:4.9,duration:"5h 30m",icon:"JS",desc:"Master variables, functions, DOM, async JavaScript and ES6+."},
  {id:5,title:"Express.js REST API",category:"Backend",progress:0,lessons:18,level:"Intermediate",rating:4.8,duration:"5h 40m",icon:"🚀",desc:"Create clean REST APIs with Express.js and validation."},
  {id:6,title:"Git & GitHub",category:"Tools",progress:63,lessons:16,level:"Beginner",rating:4.9,duration:"3h 30m",icon:"🔧",desc:"Use Git confidently and manage projects with GitHub."},
];

const LESSONS = ["Introduction & Setup","Components & JSX","Props and State","React Hooks","Routing","API Integration","Final Project"];
const QUIZZES = [
  {id:1,title:"JavaScript Fundamentals",questions:10,time:"8 min",best:90,status:"Completed"},
  {id:2,title:"React Components",questions:10,time:"10 min",best:78,status:"Completed"},
  {id:3,title:"Node.js Fundamentals",questions:15,time:"12 min",best:78,status:"Not attempted"},
  {id:4,title:"SQL Fundamentals",questions:10,time:"8 min",best:0,status:"Not attempted"},
];

function readStore(key, fallback){
  try { const v=localStorage.getItem(key); return v===null?fallback:JSON.parse(v); }
  catch { return fallback; }
}
function writeStore(key,value){ try{localStorage.setItem(key,JSON.stringify(value));}catch{} }

class SafeBoundary extends React.Component {
  constructor(p){super(p);this.state={error:null}}
  static getDerivedStateFromError(error){return {error}}
  render(){
    if(this.state.error) return <div className="crash"><ShieldCheck size={38}/><h1>SkillForge recovered safely</h1><p>This screen hit an unexpected UI error. Your saved learning data is kept.</p><button className="primary" onClick={()=>location.reload()}>Reload SkillForge</button></div>;
    return this.props.children;
  }
}

function App(){
  const [page,setPage]=useState(readStore("sf_page","Dashboard"));
  const [course,setCourse]=useState(COURSES[0]);
  const [toast,setToast]=useState("");
  const [modal,setModal]=useState(null);
  const [search,setSearch]=useState("");
  const [mobile,setMobile]=useState(false);
  const [notifications,setNotifications]=useState(3);
  const [settings,setSettings]=useState(readStore("sf_settings",{email:true,ai:true,weekly:true}));
  const [progress,setProgress]=useState(readStore("sf_progress",Object.fromEntries(COURSES.map(c=>[c.id,c.progress]))));

  useEffect(()=>writeStore("sf_page",page),[page]);
  useEffect(()=>writeStore("sf_settings",settings),[settings]);
  useEffect(()=>writeStore("sf_progress",progress),[progress]);

  const safe=(fn,msg="Done")=>()=>{try{fn?.();setToast(msg)}catch{setToast("Action could not be completed. Nothing was changed.")}};
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(""),2200);return()=>clearTimeout(t)},[toast]);

  const go=(p)=>{setPage(p);setMobile(false);window.scrollTo({top:0,behavior:"smooth"})};
  const openCourse=(c)=>{setCourse(c);go("Course Details")};
  const updateProgress=(id,value)=>setProgress(p=>({...p,[id]:Math.max(0,Math.min(100,value))}));

  const content = {
    Dashboard:<Dashboard go={go} openCourse={openCourse} progress={progress} notify={setToast}/>,
    "My Courses":<MyCourses query={search} openCourse={openCourse} progress={progress} notify={setToast}/>,
    "AI Recommendations":<Recommendations openCourse={openCourse} go={go}/>,
    "Skill Analysis":<SkillAnalysis go={go} notify={setToast}/>,
    "Learning Path":<LearningPath openCourse={openCourse}/>,
    Quizzes:<Quizzes go={go} notify={setToast}/>,
    "AI Tutor":<Tutor notify={setToast}/>,
    Certificates:<Certificates notify={setToast}/>,
    Profile:<Profile notify={setToast}/>,
    Settings:<SettingsPage settings={settings} setSettings={setSettings} notify={setToast}/>,
    "Course Details":<CourseDetails course={course} progress={progress[course.id]??course.progress} go={go} notify={setToast}/>,
    Learning:<Learning course={course} progress={progress[course.id]??course.progress} updateProgress={updateProgress} go={go} notify={setToast}/>,
    "Quiz Attempt":<QuizAttempt go={go} notify={setToast}/>,
    "Quiz Result":<QuizResult go={go}/>,
  }[page] || <Dashboard go={go} openCourse={openCourse} progress={progress} notify={setToast}/>;

  return <div className="app">
    <aside className={"sidebar "+(mobile?"open":"")}>
      <div className="brand"><div className="brand-mark">SF</div><div><b>SkillForge</b><small>Online Learning Platform</small></div><button className="mobile-close" onClick={()=>setMobile(false)}><X size={18}/></button></div>
      <div className="nav-label">MAIN MENU</div>
      <nav>{NAV.map(([name,Icon])=><button key={name} className={"nav-item "+(page===name?"active":"")} onClick={()=>go(name)}><Icon size={18}/><span>{name}</span>{name==="AI Recommendations"&&<em>AI</em>}</button>)}</nav>
      <div className="sidebar-bottom">
        <button className={"nav-item "+(page==="Profile"?"active":"")} onClick={()=>go("Profile")}><UserRound size={18}/><span>Profile</span></button>
        <button className={"nav-item "+(page==="Settings"?"active":"")} onClick={()=>go("Settings")}><Settings size={18}/><span>Settings</span></button>
        <button className="nav-item" onClick={safe(()=>{go("Dashboard")}, "You are safely logged out of the demo session.")}><LogOut size={18}/><span>Logout</span></button>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <button className="hamburger" onClick={()=>setMobile(true)}><Menu size={21}/></button>
        <div className="top-title">{page}</div>
        <div className="top-actions">
          <div className="search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search courses..."/></div>
          <button className="icon-btn" onClick={safe(()=>{setNotifications(0);setModal({title:"Notifications",body:<div className="notice-list"><Notice icon="🎯" title="New AI recommendation" text="Node.js Backend Development matches your skill gap."/><Notice icon="🏆" title="Certificate ready" text="Your React Essentials certificate is available."/><Notice icon="📚" title="Learning reminder" text="Continue your React.js lesson today."/></div>})},"Notifications opened")}><Bell size={19}/>{notifications>0&&<span className="badge">{notifications}</span>}</button>
          <button className="user-mini" onClick={()=>go("Profile")}><div className="avatar">AR</div><div className="user-copy"><b>Ashikur Rahman</b><span>Student</span></div><ChevronRight size={15}/></button>
        </div>
      </header>
      <section className="content">{content}</section>
    </main>
    {toast&&<div className="toast"><CheckCircle2 size={16}/>{toast}</div>}
    {modal&&<Modal title={modal.title} close={()=>setModal(null)}>{modal.body}</Modal>}
  </div>
}

function PageHead({eyebrow,title,desc,action}){return <div className="page-head"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action}</div>}
function SectionTitle({title,action}){return <div className="section-title"><h2>{title}</h2>{action}</div>}
function Stat({icon,title,value,meta,onClick}){return <button className="stat stat-button" onClick={onClick}><div className="stat-icon">{icon}</div><div className="stat-title">{title}</div><div className="stat-value">{value}</div><div className="stat-meta">{meta}</div></button>}

function Dashboard({go,openCourse,progress,notify}){
 const reactProgress=progress[1]??78;
 return <><div className="welcome"><div><div className="eyebrow">STUDENT DASHBOARD</div><h1>Hello, Ashik 👋</h1><p>Here's your learning overview for today.</p></div><div className="date-chip">☀️ 28°C &nbsp; • &nbsp; Dhaka</div></div>
 <div className="stats">
  <Stat icon="📚" title="My Courses" value="6" meta="+2 this month" onClick={()=>go("My Courses")}/>
  <Stat icon="📈" title="Learning Progress" value="72%" meta="+8% from last week" onClick={()=>go("Skill Analysis")}/>
  <Stat icon="🎯" title="Skill Level" value="Intermediate" meta="Improving steadily" onClick={()=>go("Skill Analysis")}/>
  <Stat icon="🏆" title="Certificates" value="3" meta="View certificates →" onClick={()=>go("Certificates")}/>
 </div>
 <SectionTitle title="Continue Learning" action={<button className="link-btn" onClick={()=>go("My Courses")}>View All <ChevronRight size={14}/></button>}/>
 <div className="continue-card"><div className="course-icon big">⚛️</div><div className="continue-info"><div className="tag">WEB DEVELOPMENT</div><h3>React.js Development</h3><p>Build modern interfaces with components, hooks and APIs.</p><div className="progress-row"><span>18 of 24 lessons</span><b>{reactProgress}%</b></div><div className="progress"><i style={{width:reactProgress+"%"}}/></div></div><button className="primary" onClick={()=>openCourse(COURSES[0])}><Play size={15} fill="currentColor"/> Continue</button></div>
 <div className="grid-two"><div><SectionTitle title="AI Recommended For You" action={<button className="link-btn" onClick={()=>go("AI Recommendations")}>View All <ChevronRight size={14}/></button>}/><div className="course-grid">{COURSES.slice(1,4).map(c=><CourseCard key={c.id} c={c} progress={progress[c.id]??c.progress} onClick={()=>openCourse(c)}/>)}</div></div>
 <div className="panel"><SectionTitle title="Skill Overview" action={<button className="link-btn" onClick={()=>go("Skill Analysis")}>Details <ArrowUpRight size={13}/></button>}/>{[["JavaScript",82],["React",75],["Node.js",48],["Database",40]].map(([s,v])=><div className="skill-line" key={s}><div><span>{s}</span><b>{v}%</b></div><div className="progress"><i style={{width:v+"%"}}/></div></div>)}</div></div>
 <div className="grid-two lower"><div className="panel"><SectionTitle title="Weekly Learning Activity" action={<span className="muted">Last 7 days</span>}/><div className="chart">{[42,58,48,72,64,36,54].map((v,i)=><div className="bar-wrap" key={i}><div className="bar" style={{height:v+"%"}}/><span>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span></div>)}</div></div>
 <div className="panel"><div className="ai-head"><div className="ai-icon"><Sparkles size={19}/></div><div><h2>SkillForge AI Tutor</h2><p>Your personal learning assistant</p></div></div><div className="chat-preview"><span>🤖</span><p>Need help with React, JavaScript or your current course?</p></div><button className="primary full" onClick={()=>go("AI Tutor")}>Ask AI Tutor <ArrowUpRight size={15}/></button></div></div></>
}

function CourseCard({c,progress,onClick}){
 return <div className="course-card"><div className="course-thumb">{c.icon}<span className="level">{c.level}</span></div><div className="course-body"><div className="course-cat">{c.category}</div><h3>{c.title}</h3><p>{c.desc}</p><div className="rating"><Star size={13} fill="currentColor"/> {c.rating} <span>•</span> <Clock3 size={12}/> {c.duration}</div><div className="progress-row"><span>{Math.round((progress/100)*c.lessons)} / {c.lessons} lessons</span><b>{progress}%</b></div><div className="progress"><i style={{width:progress+"%"}}/></div><button className="outline full" onClick={onClick}>{progress===100?"Review Course":"View Course"} <ChevronRight size={14}/></button></div></div>
}

function MyCourses({query,openCourse,progress,notify}){
 const [filter,setFilter]=useState("All");
 const list=COURSES.filter(c=>(c.title+" "+c.category).toLowerCase().includes(query.toLowerCase())).filter(c=>filter==="All"||(filter==="Completed"?progress[c.id]===100:progress[c.id]<100));
 return <><PageHead eyebrow="MY LEARNING" title="My Courses" desc="Track your courses, lessons and learning progress." action={<button className="primary" onClick={()=>notify("Course browser is ready in this prototype.")}><Plus size={15}/> Browse Courses</button>}/><div className="filter-row">{["All","In Progress","Completed"].map(f=><button key={f} className={"filter "+(filter===(f==="In Progress"?"Progress":f)?"active":"")} onClick={()=>setFilter(f==="In Progress"?"Progress":f)}>{f} Courses</button>)}<button className="filter" onClick={()=>notify("Filter options are applied to the course list.")}><SlidersHorizontal size={14}/> Filter</button></div>{list.length?<div className="all-courses">{list.map(c=><CourseCard key={c.id} c={c} progress={progress[c.id]??c.progress} onClick={()=>openCourse(c)}/>)}</div>:<div className="panel empty"><Search size={30}/><h2>No courses found</h2><p>Try another search or filter.</p></div>}</>
}

function Recommendations({openCourse,go}){
 return <><PageHead eyebrow="AI POWERED" title="AI Course Recommendations" desc="Personalized courses based on your assessment, goals and learning history."/><div className="ai-banner"><div className="ai-icon large"><Sparkles/></div><div><h2>Recommendations updated</h2><p>SkillForge AI found courses that match your current skill gaps.</p></div><div className="match">92%<small>match</small></div></div><div className="recommend-grid">{COURSES.slice(0,3).map(c=><div key={c.id}><CourseCard c={c} progress={c.progress} onClick={()=>openCourse(c)}/><div className="why"><Sparkles size={14}/><div><b>Why recommended?</b><p>This course strengthens your {c.category.toLowerCase()} skills based on your assessment.</p></div></div></div>)}</div><div className="panel info-panel"><h2>How SkillForge decides</h2><p>Diagnostic assessment → skill gaps → learning history → goals → personalized recommendation.</p><button className="outline" onClick={()=>go("Skill Analysis")}>View My Skill Analysis <ArrowUpRight size={14}/></button></div></>
}

function SkillAnalysis({go,notify}){
 const data=[["JavaScript",82,"Strong"],["React",75,"Strong"],["Node.js",48,"Needs work"],["Database",40,"Needs work"],["Python",58,"Developing"]];
 return <><PageHead eyebrow="AI ANALYTICS" title="Skill Gap Analysis" desc="See where you are now and what you need to learn next." action={<button className="primary" onClick={()=>notify("Personalized learning plan generated safely.")}><Sparkles size={15}/> Generate Plan</button>}/><div className="analysis-top"><div className="score-ring"><div><b>67%</b><span>Overall Skill</span></div></div><div><h2>You're progressing well.</h2><p>Your strongest area is JavaScript. Backend and database skills have the biggest gaps right now.</p><button className="primary" onClick={()=>go("Learning Path")}>View Learning Path <ArrowUpRight size={15}/></button></div></div><div className="panel"><SectionTitle title="Current Skill Levels" action={<span className="muted">AI assessment</span>}/>{data.map(([s,v,t])=><div className="analysis-row" key={s}><div className="analysis-label"><b>{s}</b><span className={t==="Strong"?"good":""}>{t}</span></div><div className="progress tall"><i style={{width:v+"%"}}/></div><strong>{v}%</strong></div>)}</div><div className="gap-grid"><div className="panel"><h2>Priority Skill Gaps</h2><Gap n="01" title="Database Design" text="Target 75% • Current 40%" value="35%"/><Gap n="02" title="Node.js Backend" text="Target 80% • Current 48%" value="32%"/></div><div className="panel"><h2>Recommended Next Steps</h2><ol className="steps"><li>Complete Node.js Fundamentals</li><li>Practice SQL queries and database design</li><li>Build a small full-stack project</li></ol><button className="outline" onClick={()=>go("Learning Path")}>Open Adaptive Path <ChevronRight size={14}/></button></div></div></>
}
function Gap({n,title,text,value}){return <div className="gap-item"><span>{n}</span><div><b>{title}</b><p>{text}</p></div><strong>{value}</strong></div>}

function LearningPath({openCourse}){
 const steps=[["JavaScript Fundamentals",100,"Completed"],["React.js Development",78,"Completed"],["Node.js Backend Development",42,"Current"],["Express.js & REST API",0,"Locked"],["MySQL & Database Design",24,"Locked"],["Full-Stack Capstone Project",0,"Locked"]];
 return <><PageHead eyebrow="ADAPTIVE LEARNING" title="My Learning Path" desc="A personalized path generated from your skill assessment."/><div className="path">{steps.map((s,i)=><div className={"path-item "+(s[2]==="Completed"?"done":s[2]==="Current"?"current":"locked")} key={s[0]}><div className="path-node">{s[2]==="Completed"?<CheckCircle2 size={17}/>:s[2]==="Current"?<Play size={14}/>:<Lock size={13}/>}</div><div className="path-content"><span>STEP {i+1}</span><h3>{s[0]}</h3><p>{s[2]==="Completed"?"Completed successfully":s[2]==="Current"?`${s[1]}% complete • Recommended next course`:"Unlock after completing the previous step"}</p></div>{s[2]==="Current"&&<button className="primary" onClick={()=>openCourse(COURSES[1])}>Continue</button>}</div>)}</div></>
}

function Quizzes({go,notify}){
 const [tab,setTab]=useState("All");
 const list=QUIZZES.filter(q=>tab==="All"||q.status===tab);
 return <><PageHead eyebrow="ASSESSMENT" title="Quizzes" desc="Test your knowledge and track your improvement."/><div className="filter-row">{["All","Completed","Not attempted"].map(t=><button className={"filter "+(tab===t?"active":"")} key={t} onClick={()=>setTab(t)}>{t}</button>)}<button className="filter" onClick={()=>notify("Quiz instructions: select one answer, then submit.")}><CircleHelp size={14}/> Help</button></div><div className="quiz-grid">{list.map(q=><div className="quiz-card" key={q.id}><div className="quiz-icon">{q.id===1?"JS":q.id===2?"⚛️":q.id===3?"🟢":"🗄️"}</div><span className="tag">{q.status.toUpperCase()}</span><h2>{q.title}</h2><p>{q.questions} questions • {q.time}</p><div className="quiz-status">{q.best?<>🏆 Best score: <b>{q.best}%</b></>:<>○ Not attempted</>}</div><button className="primary full" onClick={()=>go("Quiz Attempt")}>{q.status==="Completed"?"Retake Quiz":"Start Quiz"} <ChevronRight size={14}/></button></div>)}</div></>
}

function QuizAttempt({go,notify}){
 const [answer,setAnswer]=useState(""); const [submitted,setSubmitted]=useState(false);
 if(submitted)return <QuizResult go={go}/>;
 return <><PageHead eyebrow="QUIZ • 1 OF 10" title="JavaScript Fundamentals" desc="Choose the best answer and submit when you are ready." action={<span className="muted">Question 1 / 10</span>}/><div className="panel quiz-attempt"><div className="quiz-top"><span>Question 1</span><b>10 points</b></div><h2>What does React use to efficiently update the user interface?</h2>{["Virtual DOM","SQL Database","HTTP Server","CSS Compiler"].map(a=><button key={a} className={"answer "+(answer===a?"selected":"")} onClick={()=>setAnswer(a)}>{answer===a?<CheckCircle2 size={17}/>:<span className="radio"/>}{a}</button>)}<div className="quiz-actions"><button className="outline" onClick={()=>{go("Quizzes");notify("Quiz closed safely. No answer was saved.")}}><ArrowLeft size={14}/> Exit Quiz</button><button className="primary" disabled={!answer} onClick={()=>setSubmitted(true)}>Submit Answer <ChevronRight size={14}/></button></div></div></>
}
function QuizResult({go}){return <><PageHead eyebrow="QUIZ RESULT" title="Great job! 🎉" desc="Here is your result for JavaScript Fundamentals."/><div className="result-card"><div className="result-score">90<span>%</span></div><h2>Excellent performance</h2><p>You answered 9 out of 10 questions correctly.</p><div className="result-stats"><b>9/10<small>Correct</small></b><b>90%<small>Score</small></b><b>8m 12s<small>Time</small></b></div><div className="result-actions"><button className="outline" onClick={()=>go("Quizzes")}><RotateCcw size={14}/> Back to Quizzes</button><button className="primary" onClick={()=>go("Learning Path")}>Continue Learning <ChevronRight size={14}/></button></div></div></>}

function Tutor({notify}){
 const [messages,setMessages]=useState([{who:"ai",text:"Hi Ashik! I’m your SkillForge AI Tutor. Ask me about React, JavaScript, databases or your learning path."}]);
 const [text,setText]=useState("");
 const send=()=>{if(!text.trim()){notify("Please type a question first.");return}const q=text.trim();setText("");setMessages(m=>[...m,{who:"you",text:q},{who:"ai",text:"Here’s a simple way to think about it: break the topic into the concept, a small example, and one practice task. I can guide you through each step."}])};
 return <><PageHead eyebrow="AI ASSISTANT" title="SkillForge AI Tutor" desc="Get explanations, examples and practice questions while you learn."/><div className="tutor"><div className="tutor-head"><div className="ai-icon"><Bot size={20}/></div><div><b>SkillForge AI</b><span>Online • Learning assistant</span></div></div><div className="messages">{messages.map((m,i)=><div className={"msg "+m.who} key={i}><div className="msg-avatar">{m.who==="ai"?"🤖":"AR"}</div><div><span>{m.who==="ai"?"AI Tutor":"You"}</span><p>{m.text}</p></div></div>)}</div><div className="suggestions"><button onClick={()=>setText("Explain REST API simply")}>Explain REST API</button><button onClick={()=>setText("Give me a JavaScript practice question")}>Practice question</button><button onClick={()=>setText("What should I learn next?")}>What next?</button></div><div className="composer"><input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask your AI tutor..."/><button onClick={send}><Send size={16}/></button></div></div></>
}

function Certificates({notify}){
 const certs=["JavaScript Fundamentals","Web Development Basics","React Essentials"];
 return <><PageHead eyebrow="ACHIEVEMENTS" title="Certificates" desc="Your completed learning achievements." action={<button className="outline" onClick={()=>notify("Certificate list refreshed.")}>Refresh</button>}/><div className="cert-grid">{certs.map((c,i)=><div className="certificate" key={c}><div className="cert-badge">🏆</div><div className="cert-label">SKILLFORGE CERTIFICATE</div><h2>{c}</h2><p>Successfully completed the course requirements.</p><div className="cert-footer"><span>Issued Aug {4+i}, 2026</span><button className="outline" onClick={()=>notify(`Opening ${c} certificate preview.`)}><Eye size={14}/> View</button><button className="icon-small" title="Download certificate" onClick={()=>notify("Demo certificate download prepared.")}><Download size={14}/></button></div></div>)}</div></>
}

function Profile({notify}){
 const [editing,setEditing]=useState(false); const [name,setName]=useState("Md. Ashikur Rahman"); const [email,setEmail]=useState("ashikur@example.com");
 const save=()=>{setEditing(false);notify("Profile saved successfully. No data was lost.")};
 return <><PageHead eyebrow="ACCOUNT" title="Profile" desc="Manage your personal learning profile." action={<button className="primary" onClick={()=>editing?save():setEditing(true)}>{editing?<Save size={14}/>:<Edit3 size={14}/>} {editing?"Save Profile":"Edit Profile"}</button>}/><div className="profile-grid"><div className="panel profile-card"><div className="profile-avatar">AR</div>{editing?<input className="profile-input" value={name} onChange={e=>setName(e.target.value)}/>:<h2>{name}</h2>}<p>Software Engineering Student</p><div className="profile-tags"><span>React</span><span>JavaScript</span><span>Node.js</span><span>MySQL</span></div><button className="outline full" onClick={()=>notify("Profile photo picker opened in the prototype.")}>Change Photo</button></div><div className="panel"><h2>Personal Information</h2><label className="field">Full Name<input disabled={!editing} value={name} onChange={e=>setName(e.target.value)}/></label><label className="field">Email Address<input disabled={!editing} value={email} onChange={e=>setEmail(e.target.value)}/></label><label className="field">Learning Goal<textarea disabled={!editing} defaultValue="Become a full-stack developer and build real-world applications."/></label><hr/><h2>Learning Statistics</h2><div className="profile-stats"><b>6<small>Courses</small></b><b>72%<small>Progress</small></b><b>18<small>Hours Learned</small></b><b>3<small>Certificates</small></b></div></div></div></>
}

function SettingsPage({settings,setSettings,notify}){
 const change=(key)=>{setSettings(s=>({...s,[key]:!s[key]}));notify(`${key==="email"?"Email notifications":key==="ai"?"AI learning suggestions":"Weekly progress report"} updated.`)};
 return <><PageHead eyebrow="PREFERENCES" title="Settings" desc="Control your SkillForge preferences."/><div className="panel settings"><Setting title="Email notifications" desc="Receive updates about courses and quizzes." on={settings.email} toggle={()=>change("email")}/><Setting title="AI learning suggestions" desc="Allow SkillForge AI to personalize your recommendations." on={settings.ai} toggle={()=>change("ai")}/><Setting title="Weekly progress report" desc="Get a summary of your learning activity each week." on={settings.weekly} toggle={()=>change("weekly")}/><div className="security-box"><ShieldCheck size={20}/><div><b>Your prototype data is protected</b><p>Preferences are stored locally in this demo. No payment or irreversible transaction is performed by these controls.</p></div></div></div></>
}
function Setting({title,desc,on,toggle}){return <div className="setting"><div><b>{title}</b><p>{desc}</p></div><button aria-label={title} className={"toggle "+(on?"on":"")} onClick={toggle}><i/></button></div>}

function CourseDetails({course,progress,go,notify}){
 return <><button className="back-link" onClick={()=>go("My Courses")}><ArrowLeft size={14}/> Back to My Courses</button><div className="course-detail-hero"><div className="detail-icon">{course.icon}</div><div><div className="eyebrow">{course.category}</div><h1>{course.title}</h1><p>{course.desc}</p><div className="detail-meta"><span>⭐ {course.rating}</span><span>•</span><span>{course.level}</span><span>•</span><span>⏱ {course.duration}</span></div></div></div><div className="detail-grid"><div className="panel"><SectionTitle title="Course Content" action={<span className="muted">{course.lessons} lessons</span>}/>{LESSONS.map((l,i)=><div className="lesson-row" key={l}><div className={"lesson-icon "+(i<3?"done":"")}>{i<3?<Check size={14}/>:i+1}</div><div><b>{l}</b><span>{i<3?"Completed":"Lesson • 35 min"}</span></div>{i<3?<CheckCircle2 size={15} className="green"/>:<Lock size={13} className="muted-icon" />}</div>)}</div><div className="panel sticky-detail"><div className="detail-stat"><span>Your progress</span><b>{progress}%</b></div><div className="progress"><i style={{width:progress+"%"}}/></div><p className="muted">{Math.round(progress/100*course.lessons)} of {course.lessons} lessons completed</p><button className="primary full" onClick={()=>go("Learning")}><Play size={14}/> Start / Continue Learning</button><button className="outline full" onClick={()=>notify("Course saved to My List.")}>♡ Add to My List</button><button className="outline full" onClick={()=>notify("Course sharing options opened.")}>Share Course</button></div></div></>
}

function Learning({course,progress,updateProgress,go,notify}){
 const [current,setCurrent]=useState(Math.min(LESSONS.length-1,Math.floor((progress/100)*LESSONS.length)));
 const next=()=>{if(current<LESSONS.length-1){const n=current+1;setCurrent(n);updateProgress(course.id,Math.max(progress,Math.round(((n+1)/LESSONS.length)*100)));notify("Lesson completed and progress saved.")}else{updateProgress(course.id,100);notify("Course completed successfully!")}};
 return <><button className="back-link" onClick={()=>go("Course Details")}><ArrowLeft size={14}/> Back to Course</button><div className="learning-layout"><div className="video-box"><div className="video-screen"><Play size={38} fill="currentColor"/><span>Lesson preview • Prototype video area</span></div><h1>{LESSONS[current]}</h1><p className="muted">{course.title} • Lesson {current+1} of {LESSONS.length}</p><div className="learning-actions"><button className="outline" disabled={current===0} onClick={()=>setCurrent(c=>Math.max(0,c-1))}>Previous</button><button className="primary" onClick={next}>{current===LESSONS.length-1?"Complete Course":"Complete & Next"} <ChevronRight size={14}/></button></div></div><div className="panel lesson-list"><SectionTitle title="Course Lessons" action={<span className="muted">{progress}%</span>}/>{LESSONS.map((l,i)=><button key={l} className={"lesson-select "+(i===current?"selected":"")} onClick={()=>setCurrent(i)}><span>{i<3?<CheckCircle2 size={14}/>:i+1}</span><div><b>{l}</b><small>{i<3?"Completed":"35 min"}</small></div></button>)}</div></div></>
}

function Modal({title,close,children}){return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&close()}><div className="modal"><div className="modal-head"><h2>{title}</h2><button className="icon-small" onClick={close}><X size={16}/></button></div>{children}<button className="primary full" onClick={close}>Done</button></div></div>}
function Notice({icon,title,text}){return <div className="notice"><span>{icon}</span><div><b>{title}</b><p>{text}</p></div></div>}

createRoot(document.getElementById("root")).render(<SafeBoundary><App/></SafeBoundary>);
