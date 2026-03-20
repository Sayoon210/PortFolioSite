import { Github, BookOpen, Mail } from 'lucide-react';

const Footer = ({ links }) => {
  return (
    <footer id="contact" className="py-20 border-t border-line">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold mb-6">
          <span className="text-accent font-mono">#</span> Contact
        </h2>

        <p className="text-secondary mb-8">
          프로젝트 협업이나 채용 관련 문의는 아래로 연락주세요.
        </p>

        {/* 링크 아이콘 */}
        <div className="flex justify-center gap-6 mb-10">
          {links.email && (
            <FooterLink href={`mailto:${links.email}`} icon={<Mail size={20} />} label={links.email} />
          )}
          {links.github && (
            <FooterLink href={links.github} icon={<Github size={20} />} label="GitHub" />
          )}
          {links.blog && (
            <FooterLink href={links.blog} icon={<BookOpen size={20} />} label="Blog" />
          )}
        </div>

        {/* 코더 위트 */}
        <p className="font-mono text-xs text-secondary/50">
          printf(<span className="text-accent/50">"Thank you for visiting"</span>);
        </p>
      </div>
    </footer>
  );
};

const FooterLink = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 text-secondary hover:text-accent transition-colors duration-300"
  >
    {icon}
    <span className="font-mono text-sm">{label}</span>
  </a>
);

export default Footer;
