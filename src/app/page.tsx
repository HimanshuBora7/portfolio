import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import FeaturedProjects from "./components/FeaturedProjects";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
// import GithubOpenSource from "./components/GithubOpenSource";
// import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-32">
        <Hero />
        <TechStack />
        <FeaturedProjects />
        <AboutMe />
        <Experience />
        <Skills />
        {/* <GithubOpenSource /> */}
        {/* <Blog /> */}
        <Contact />
      </main>
    </div>
  );
}
