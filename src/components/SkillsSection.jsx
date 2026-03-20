import Badge from './ui/Badge';

const SkillsSection = ({ skills }) => {
  const categories = [
    { key: 'engines', label: 'Engines' },
    { key: 'languages', label: 'Languages' },
    { key: 'graphics', label: 'Graphics' },
    { key: 'tools', label: 'Tools' },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-10">
          <span className="text-accent font-mono">#</span> Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {categories.map(({ key, label }) => (
            skills[key]?.length > 0 && (
              <div key={key}>
                <h3 className="font-mono text-accent text-sm mb-3">{label}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills[key].map((skill, i) => (
                    <Badge key={i}>{skill}</Badge>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
