import { Github, ExternalLink } from 'lucide-react';
import Badge from './ui/Badge';

const ProjectCard = ({ project }) => {
  const { title, summary, period, techStack, teamSize, description, highlights, links } = project;

  return (
    <div className="bg-surface border border-line rounded-xl p-8 hover:border-accent/30 transition-colors duration-300">
      {/* 헤더: 제목 + 기간 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <h3 className="text-xl font-bold text-primary">{title}</h3>
        <span className="font-mono text-xs text-secondary">{period}</span>
      </div>

      {/* 한 줄 요약 */}
      <p className="text-secondary mb-4">{summary}</p>

      {/* 기술 스택 + 팀 규모 */}
      <div className="flex flex-wrap gap-2 mb-3">
        {techStack.map((tech, i) => (
          <Badge key={i}>{tech}</Badge>
        ))}
      </div>
      <p className="text-sm text-secondary mb-4 font-mono">참여 인원: {teamSize}</p>

      {/* 상세 설명 */}
      <p className="text-secondary leading-relaxed mb-6">{description}</p>

      {/* 문제 해결 하이라이트 */}
      <div className="mb-6">
        <h4 className="text-sm font-mono text-accent mb-3">문제 해결 및 구현 상세</h4>
        <ul className="space-y-2">
          {highlights.map((item, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed">
              <span className="text-accent flex-shrink-0 mt-0.5">▹</span>
              <span className="text-secondary">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 링크 버튼 */}
      <div className="flex gap-3">
        {links.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-line rounded-lg px-4 py-2 text-sm text-secondary hover:text-accent hover:border-accent/30 transition-colors duration-300 font-mono"
          >
            <Github size={16} />
            GitHub
          </a>
        )}
        {links.demo && (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-line rounded-lg px-4 py-2 text-sm text-secondary hover:text-accent hover:border-accent/30 transition-colors duration-300 font-mono"
          >
            <ExternalLink size={16} />
            Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
