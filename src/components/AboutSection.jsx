const AboutSection = ({ introduction }) => {
  return (
    <section id="about" className="py-14">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-8">
          <span className="text-accent font-mono">#</span> About
        </h2>
        <div className="space-y-4 max-w-2xl bg-surface/30 p-8 rounded-xl border border-line/50">
          {introduction.map((paragraph, i) => (
            <p key={i} className="text-secondary text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
