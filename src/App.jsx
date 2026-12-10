import Header from "./components/Header";
import Hero from "./components/Hero";
import Technologies from "./components/Technologies";
import About from "./components/About";
import Journey from "./components/Journey";
import Projects from "./components/Projects";
import BeyondCoding from "./components/BeyondCoding";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Technologies />
        <About />
        <Journey />
        <Projects />
        <BeyondCoding />
        <Contact />
      </main>
      <Footer />
    </>
  );
}