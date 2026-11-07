import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import {
  Certifications,
  Education,
  LearningThroughProjects,
} from "@/components/portfolio/Journey";
import { Contact, Footer, ResumeCTA } from "@/components/portfolio/Contact";
import {
  AmbientBackground,
  BackToTop,
  CustomCursor,
  Loader,
} from "@/components/portfolio/effects";
import { useRevealAll } from "@/hooks/use-portfolio";

const title = "Mohammed Shadil PK — Data Analyst Portfolio";
const description =
  "Portfolio of Mohammed Shadil PK, a fresher Data Analyst skilled in Power BI, SQL, Python and Excel — turning raw data into clear, actionable insights.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  useRevealAll();
  return (
    <>
      <Loader />
      <CustomCursor />
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <LearningThroughProjects />
        <Education />
        <Certifications />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
