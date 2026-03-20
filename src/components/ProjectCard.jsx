import { useState } from 'react';
import { Github, ExternalLink, FileText, Youtube } from 'lucide-react';
import Badge from './ui/Badge';
import ImageModal from './ui/ImageModal';

const getLinkIcon = (type) => {
  switch (type) {
    case 'github': return <Github size={18} />;
    case 'youtube': return <Youtube size={18} />;
    default: return <ExternalLink size={18} />;
  }
};

const formatDescription = (text) => {
  if (!text) return "";
  return text.split('\n').map(line => line.trim()).join('\n');
};

const ProjectCard = ({ project }) => {
  const { title, summary, period, techStack, teamSize, description, highlights, links, image, docs } = project;
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="bg-surface border border-line rounded-xl p-8 transition-colors duration-300">
      {/* 1. 이미지 */}
      {image && (
        <div
          className="mb-8 w-64 aspect-video rounded-lg overflow-hidden border border-line cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setModalOpen(true)}
        >
          <img
            src={image}
            alt={`${title} 스크린샷`}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      {modalOpen && (
        <ImageModal
          src={image}
          alt={`${title} 스크린샷`}
          onClose={() => setModalOpen(false)}
        />
      )}

      {/* 2. 제목 & 기간 (제일 크게: text-3xl) */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 mb-2">
        <h3 className="text-3xl font-bold text-accent">{title}</h3>
        <span className="text-sm text-secondary">{period}</span>
      </div>

      {/* 3. 한 줄 요약 (그 다음 크게: text-xl) */}
      <p className="text-primary font-bold text-xl mb-10">{summary}</p>

      {/* 4. 프로젝트 개요 (소제목: text-lg, 본문: text-base) */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-primary border-b border-line pb-2 mb-4">개요 (Overview)</h4>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="text-sm font-mono text-secondary w-24 flex-shrink-0">Tech Stack</span>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, i) => (
                <Badge key={i}>{tech}</Badge>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="text-sm font-mono text-secondary w-24 flex-shrink-0">Team Size</span>
            <span className="text-base text-secondary">{teamSize}</span>
          </div>
        </div>
      </div>

      {/* 5. 상세 설명 (소제목: text-lg, 본문: text-base) */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-primary border-b border-line pb-2 mb-4">상세 설명 (Description)</h4>
        <p className="text-secondary text-base leading-relaxed whitespace-pre-wrap">
          {formatDescription(description)}
        </p>
      </div>

      {/* 6. 주요 작업 사항 (소제목: text-lg, 본문: text-base) */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-primary border-b border-line pb-2 mb-4">주요 작업 및 역할 (Role & Highlights)</h4>
        <ul className="space-y-3">
          {highlights.map((item, i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed">
              <span className="text-primary flex-shrink-0 mt-0.5">•</span>
              <span className="text-secondary">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 7. 관련 링크 버튼 (비중 고려하여 text-sm) */}
      <div className="flex flex-wrap gap-3 pt-6">
        {Array.isArray(links) && links.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-line rounded-lg px-4 py-2 text-sm text-secondary hover:bg-line/50 hover:text-primary transition-colors duration-300"
          >
            {getLinkIcon(link.iconType)}
            {link.label}
          </a>
        ))}

        {docs?.map((doc, i) => (
          <a
            key={i}
            href={doc.path}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-line rounded-lg px-4 py-2 text-sm text-secondary hover:bg-line/50 hover:text-primary transition-colors duration-300"
          >
            <FileText size={16} />
            {doc.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
