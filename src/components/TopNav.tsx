import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const NAV_LINKS = [
  { href: '#invitation', label: 'Card' },
  { href: '#nikah', label: 'Nikah' },
  { href: '#reception', label: 'Reception' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#wishes', label: 'Wishes' },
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
      transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#C5A467]/30 bg-[#FAF6EE]/92 py-3 shadow-[0_6px_26px_rgba(16,27,20,0.08)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#FAF6EE]/92 via-[#FAF6EE]/55 to-transparent py-4'
      }`}
    >
      {/* Antique gold scroll reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-gradient-to-r from-[#9E7C41] via-[#E2CE9F] to-[#C5A467]"
      />

      <nav
        aria-label="Wedding Invitation Sections"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 sm:px-8"
      >
        <a
          href="#hero"
          className="font-display shrink-0 text-base tracking-[0.16em] text-[#132018] transition-colors hover:text-[#9E7C41] sm:text-lg"
        >
          A <span className="font-script text-xl tracking-normal text-[#B59252]">&amp;</span> S
        </a>

        <ul className="flex items-center gap-2.5 sm:gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#435046] transition-colors hover:text-[#132018] sm:text-[11px] sm:tracking-[0.22em]"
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
