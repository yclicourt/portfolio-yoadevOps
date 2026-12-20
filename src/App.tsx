import type { ReactNode } from "react";
import { AboutMe } from "./components/AboutMe";
import { Contact } from "./components/Contact";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Presentation } from "./components/Presentation";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Testimonials } from "./components/Testimonials";
import { Background } from "./components/common/Background";
import { ButtonUp } from "./components/common/ButtonUp";
import { useRouteMeta } from "./seo/routeMeta";

// YoaDevOps Consulting: una sola ruta ("/"). El orden sigue la propuesta
// acordada: Home → About → Services → How we work → Projects & Case
// Studies → Testimonials → FAQ → Contact. Vercel sirve index.html en
// cualquier ruta (vercel.json).
function App({ children }: { children?: ReactNode }) {
  useRouteMeta();

  return (
    <>
      <div>
        <Background>
          <main className="relative z-10 pt-24">
            <section id="home">
              <Header />
              <Presentation />
            </section>
            <section id="about">
              <AboutMe />
            </section>
            <section id="services" className="mt-20">
              <Services />
            </section>
            <section id="how-we-work" className="mt-20">
              <Process />
            </section>
            <section id="projects" className="mt-20">
              <Projects />
            </section>
            <section id="testimonials" className="mt-20">
              <Testimonials />
            </section>
            <section id="faq" className="mt-20">
              <Faq />
            </section>
            <section>
              <Contact />
            </section>
            <ButtonUp />
          </main>

          <section>
            <Footer />
          </section>
          {children}
        </Background>
      </div>
    </>
  );
}

export default App;
