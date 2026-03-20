import { Github, BookOpen, Mail } from 'lucide-react';

const HeroSection = ({ data }) => {
  const { name, headline, introduction, profileImage, info, links } = data;

  return (
    <section id="intro" className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-20 w-full">
        {/* 헤드라인 */}
        <p className="text-secondary font-mono text-sm mb-4">
          &gt; Initializing Game Developer...
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-2">
          <span className="text-accent">{name}</span>
        </h1>
        <p className="text-2xl sm:text-3xl font-semibold text-primary mb-8">
          {headline}
        </p>

        {/* 자기소개 */}
        <div className="space-y-4 mb-12 max-w-2xl">
          {introduction.map((paragraph, i) => (
            <p key={i} className="text-secondary leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* 프로필 카드 */}
        <div className="flex flex-col sm:flex-row gap-8 items-start">
          {/* 프로필 이미지 */}
          <div className="w-36 h-36 rounded-xl overflow-hidden border border-line flex-shrink-0 bg-surface">
            <img
              src={profileImage}
              alt={`${name} 프로필`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>

          {/* 인적 사항 */}
          <div className="space-y-3 text-sm">
            <InfoRow label="NAME" value={name} />
            <InfoRow label="EDUCATION" value={info.education} />
            {info.company && <InfoRow label="COMPANY" value={info.company} />}
            <div className="flex gap-4 pt-2">
              {links.github && (
                <LinkIcon href={links.github} icon={<Github size={18} />} label="GitHub" />
              )}
              {links.blog && (
                <LinkIcon href={links.blog} icon={<BookOpen size={18} />} label="Blog" />
              )}
              {links.email && (
                <LinkIcon href={`mailto:${links.email}`} icon={<Mail size={18} />} label="Email" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="flex gap-4">
    <span className="font-mono text-accent text-xs w-24 flex-shrink-0">{label}</span>
    <span className="text-primary">{value}</span>
  </div>
);

const LinkIcon = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-1.5 text-secondary hover:text-accent transition-colors duration-300"
    aria-label={label}
  >
    {icon}
    <span className="font-mono text-xs">{label}</span>
  </a>
);

export default HeroSection;
