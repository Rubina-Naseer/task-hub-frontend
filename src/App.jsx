
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import TaskManager from "./components/TaskManager";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <TaskManager />
      </main>

      <footer className="footer">
        <p>© 2026 TaskHub. Stay organized. Achieve more.</p>
      </footer>
    </>
  );
}

export default App;
