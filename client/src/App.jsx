import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import PortfolioChatbot from "./components/PortfolioChatbot";

function App() {
  return (
    <div className="min-h-screen bg-[#0c0c0e] text-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />

      <PortfolioChatbot />
    </div>
  );
}

export default App;
