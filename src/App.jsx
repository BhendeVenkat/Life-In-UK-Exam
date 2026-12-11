import { useRoute } from "./store.js";
import Home from "./pages/Home.jsx";
import Day from "./pages/Day.jsx";
import Practice from "./pages/Practice.jsx";
import Quiz from "./pages/Quiz.jsx";
import Results, { MockReview } from "./pages/Results.jsx";
import Stats from "./pages/Stats.jsx";
import Learn from "./pages/Learn.jsx";
import Flashcards from "./pages/Flashcards.jsx";
import Settings, { Revise } from "./pages/Settings.jsx";

const NAV = [
  ["", "🏠", "Home"],
  ["practice", "📝", "Practice"],
  ["learn", "🧠", "Learn"],
  ["flashcards", "🃏", "Cards"],
  ["stats", "📈", "Progress"],
  ["settings", "⚙️", "Settings"],
];
const SECTION = { day: "", quiz: "practice", results: "practice", mock: "stats", revise: "learn" };

function page([p, a]) {
  switch (p) {
    case "": return <Home />;
    case "day": return <Day d={+a} key={a} />;
    case "practice": return <Practice />;
    case "quiz": return <Quiz />;
    case "results": return <Results />;
    case "mock": return <MockReview i={+a} />;
    case "stats": return <Stats />;
    case "learn": return <Learn />;
    case "flashcards": return <Flashcards />;
    case "revise": return <Revise />;
    case "settings": return <Settings />;
    default: return <div className="card"><h2>Page not found</h2><a className="btn primary" href="#/">Home</a></div>;
  }
}

export default function App() {
  const route = useRoute();
  const active = route[0] in SECTION ? SECTION[route[0]] : route[0];
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#/"><span className="flag">🇬🇧</span> Life in the UK <span className="brand2">Trainer</span></a>
        <nav className="nav">
          {NAV.map(([r, icon, label]) => (
            <a key={r} href={"#/" + r} className={active === r ? "active" : ""}><span className="ni">{icon}</span><span className="nl">{label}</span></a>
          ))}
        </nav>
      </header>
      <main className="container">{page(route)}</main>
      <footer className="footer">
        Study notes and practice questions based on the official handbook <em>Life in the United Kingdom: A Guide for New Residents</em>.
        Progress is saved in this browser only.
      </footer>
    </>
  );
}
