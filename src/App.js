import Banner from './Components/Banner/Banner';
import Navbar from './Components/Navbar/Navbar';
import About from './Components/About/About';
import Skills from './Components/Skills/Skills';
import Contact from './Components/Contact/Contact';
import Projects from './Components/Projects/Projects';
import Footer from './Components/Footer/Footer';
import projectsData from './projects.json';

function App() {
  return (
    <div className="min-h-screen bg-midnight text-slate-100 font-sans">
      <Navbar />
      <main>
        <Banner />
        <About />
        <Projects projects={projectsData} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;