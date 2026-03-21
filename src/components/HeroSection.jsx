import { useState, useEffect } from 'react';
import { Github, BookOpen, Mail, ChevronDown } from 'lucide-react';
import Badge from './ui/Badge';

const HeroSection = ({ data, skills }) => {
  const { name, headline, introduction, profileImage, info, links } = data;
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="intro" className="min-h-screen flex items-center pt-16 pb-14 relative">
      <div className="max-w-5xl mx-auto px-6 py-20 w-full">
        {/* 헤드라인 */}
        <p className="text-secondary font-mono text-sm mb-4">
          &gt; Initializing Game Developer...
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-2">
          <span className="text-accent">{name}</span>
        </h1>
        <p className="text-2xl sm:text-3xl font-semibold text-primary mb-12">
          {headline}
        </p>

        {/* 프로필 카드 (사진 + 인적사항 + 스킬) */}
        <div className="flex flex-col sm:flex-row gap-8 items-start mb-12">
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

          {/* 인적 사항 및 스킬 */}
          <div className="space-y-6 text-base w-full">
            <div className="space-y-3">
              <InfoRow label="NAME" value={name} />
              <InfoRow label="EDUCATION" value={info.education} />
              {info.company && <InfoRow label="COMPANY" value={info.company} />}
            </div>

            {/* 기술 스택 (Navbar의 Skills 링크 연동을 위해 id="skills" 부여) */}
            <div id="skills" className="pt-2 space-y-5">
              {skills && Object.entries(skills).map(([key, items]) => (
                items?.length > 0 && (
                  <div key={key} className="flex flex-col gap-2 items-start">
                    <span className="font-mono text-accent text-sm">
                      {key.toUpperCase()}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill, i) => (
                        <Badge key={i}>{skill}</Badge>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>

            <div className="flex gap-4 pt-4 border-t border-line/50 w-full sm:w-max mt-2">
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

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500 pointer-events-none ${
          isScrolled ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="text-secondary font-mono text-xs tracking-widest animate-pulse">
          SCROLL DOWN
        </span>
        <ChevronDown size={20} className="text-secondary animate-bounce" />
      </div>
    </section>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="flex gap-4">
    <span className="font-mono text-accent text-sm w-28 flex-shrink-0">{label}</span>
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
