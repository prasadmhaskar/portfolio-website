import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import {
  About,
  Assistant,
  Skills,
  Journey,
  Contact,
  Footer,
} from "./components/Sections";
import Effects from "./components/Effects";
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex="-1">
        <Hero />
        <About />
        <Projects />
        <Assistant />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
