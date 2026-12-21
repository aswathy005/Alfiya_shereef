import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const NAV_LINKS = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#nikah', label: 'Nikah' },
  { href: '#reception', label: 'Reception' },
  { href: '#gallery', label: 'Gallery' },
];

export function TopNav({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#B6955A]/25 bg-[#FFFFFF]/92 py-3 shadow-[0_4px_24px_rgba(42,51,36,0.06)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#FFFFFF]/90 via-[#FFFFFF]/55 to-transparent py-4'
      }`}
    >
      {/* Subtle scroll reading progress line */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#B6955A]"
      />

      <nav
        aria-label="Wedding Invitation Sections"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-8"
      >
        <a
          href="#hero"
          className="font-serif text-lg tracking-[0.12em] text-[#2A3324] transition-colors sm:text-xl"
        >
          A <span className="font-script text-xl text-[#B6955A]">&amp;</span> S
        </a>

        <ul className="flex items-center gap-4 sm:gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#474D41] transition-colors hover:text-[#2A3324] sm:text-xs"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
