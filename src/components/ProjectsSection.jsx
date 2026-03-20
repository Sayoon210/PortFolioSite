import ProjectCard from './ProjectCard';

const ProjectsSection = ({ projects }) => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-10">
          <span className="text-accent font-mono">#</span> Projects
        </h2>

        <div className="space-y-10">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
