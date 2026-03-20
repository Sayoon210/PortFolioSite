import { useState, useEffect } from 'react';

const Navbar = ({ name }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id) => (e) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    // h-14(56px) + 여유 여백(24px) = 80px
    const headerOffset = 80;
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  };

  const navLinks = [
    { id: 'intro', label: 'Intro' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-background/80 backdrop-blur-md border-b border-line'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* 로고 */}
        <a
          href="#intro"
          onClick={handleClick('intro')}
          className="font-mono text-accent text-lg hover:opacity-80 transition-opacity"
        >
          &lt; {name} / &gt;
        </a>

        {/* 네비게이션 링크 */}
        <div className="flex gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={handleClick(link.id)}
              className="text-secondary text-sm hover:text-accent transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
