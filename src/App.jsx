import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';
import portfolioData from './data/portfolioData';

function App() {
  return (
    <>
      <Navbar name={portfolioData.name} />
      <main>
        <HeroSection data={portfolioData} />
        <SkillsSection skills={portfolioData.skills} />
        <ProjectsSection projects={portfolioData.projects} />
      </main>
      <Footer links={portfolioData.links} />
    </>
  );
}

export default App;
