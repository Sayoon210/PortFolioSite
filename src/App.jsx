import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';
import portfolioData from './data/portfolioData';

function App() {
  return (
    <>
      <Navbar name={portfolioData.name} />
      <main className="divide-y divide-line">
        <HeroSection data={portfolioData} skills={portfolioData.skills} />
        <AboutSection introduction={portfolioData.introduction} />
        <ProjectsSection projects={portfolioData.projects} />
      </main>
      <Footer links={portfolioData.links} />
    </>
  );
}

export default App;
