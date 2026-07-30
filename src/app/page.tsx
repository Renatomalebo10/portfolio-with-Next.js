import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Experience from "./components/Experience";
import GithubSection from "./components/GithubSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certifications from "./components/Certifications";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#080a0f] text-white">
      <Navbar />
      <Hero /> 
      <About />
      <Stack />
      <Projects />
      <Certifications />
      <Experience />
      <GithubSection />
      <Contact />
      <Footer />
    </main>
  );
}