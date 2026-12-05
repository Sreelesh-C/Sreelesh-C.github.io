import Nav from "@/components/Nav";
import { About, Background, Contact, Education, Experience, Footer, Hero, Projects, Skills } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
