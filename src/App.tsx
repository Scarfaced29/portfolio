import { Navigation, Hero, About, Skills, Projects, Experience, Contact, Footer } from "./components";

function App() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;