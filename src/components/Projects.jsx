import "./Projects.css";

const projects = [
  { n:"01", name:"Weather Dashboard", type:"Web Application", desc:"A modern weather application. Forecasts, at a glance.", tags:["React","REST API","CSS3"], theme:"weather" },
  { n:"02", name:"Fit-Lex", type:"Web Application", desc:"A fitness and health platform. Built for better habits.", tags:["React","Node.js","MongoDB"], theme:"fitness" },
  { n:"03", name:"BazeAI", type:"AI Product", desc:"An AI-powered digital product. From thought to possibility.", tags:["TypeScript","React","REST API"], theme:"ai" },
  { n:"04", name:"Algoritm Coin", type:"Learning Platform", desc:"A digital platform. Making everyday progress rewarding.", tags:["React","Redux Toolkit","Node.js"], theme:"coin" },
  { n:"05", name:"TRIPI", type:"Travel Application", desc:"A travel-related web application. Find your next somewhere.", tags:["React","React Query","REST API"], theme:"travel" },
  { n:"06", name:"NotesPro", type:"Productivity App", desc:"A productivity and note-taking application. Space to think.", tags:["React","TypeScript","Firebase"], theme:"notes" },
];

function Preview({ theme }) {
  return <div className={`project-preview preview-${theme}`}>
    {theme === "weather" && <div className="mock-weather"><div className="mock-top">◉ atmos <small>Search a city　⌕</small></div><small>Namangan, Uzbekistan</small><div className="mock-temp">24° <i /></div><small>Mostly sunny · Feels like 26°</small><div className="mock-days">{["Mon 24°","Tue 26°","Wed 23°","Thu 25°","Fri 27°"].map(x=><span key={x}>{x}</span>)}</div></div>}
    {theme === "fitness" && <div className="mock-fitness"><small>fit-lex <span>Programs　 About　 Get started ↗</span></small><h3>Your strongest<br/>self starts here.</h3><p>Move with purpose. Build lasting habits.</p><div className="mock-bars">{[25,42,35,60,48,72,54].map((h,i)=><i key={i} style={{height:`${h}px`}} />)}</div></div>}
    {theme === "ai" && <div className="mock-ai"><small>✺ BazeAI</small><h3>Big ideas.<br/>Meet your unfair advantage.</h3><div>What would you like to create today?　↗</div><small>Write better　 Explore an idea　 Build something</small></div>}
    {theme === "coin" && <div className="mock-coin"><small>◇ algoritm coin</small><div><small>YOUR LEARNING BALANCE</small><strong>2,450</strong><small>COINS　↗ Keep the momentum</small></div><aside>Progress this week<br/><hr/>Completed lessons　12<hr/>Projects delivered　03<hr/>Your ranking　#08</aside></div>}
    {theme === "travel" && <div className="mock-travel"><small>tripi. <span>Explore　 Destinations　 My trips</span></small><h3>Less ordinary.<br/>More out there.</h3><div>UZBEKISTAN　　UZBEKISTAN　　UZBEKISTAN</div><p>Where to?　 |　 When?　 |　 2 travelers　 <b>Explore ↗</b></p></div>}
    {theme === "notes" && <div className="mock-notes"><small>notespro <span>All notes　 Favorites　 + New note</span></small><h3>A little space for your big ideas.</h3><div><i>The next big thing</i><i>Monday, reimagined</i><i>Worth remembering</i></div></div>}
  </div>;
}

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="projects-heading"><div><p className="eyebrow">04 / BUILT WITH PURPOSE</p><h2 className="section-title">Selected Works</h2></div><p>A selection of ideas turned into interfaces.<br/>Concept previews shown below.</p></div>
        <div className="projects-grid">
          {projects.map(project => <article className="project-card" key={project.n}>
            <Preview theme={project.theme}/>
            <div className="project-meta"><h3>{project.name}</h3><span>{project.n}</span></div>
            <p className="project-desc">{project.desc}</p>
            <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            <div className="project-links"><span>Live Demo ↗</span><span>GitHub Repository ↗</span></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}