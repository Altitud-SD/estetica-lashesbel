import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui';

const NAV_ITEMS = [
  { href: '#turnos', label: 'Turnos' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#contacto', label: 'Contacto' },
] as const;

const NAV_FONT_STYLE = {
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI Semibold', system-ui, sans-serif",
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-emerald-night/95 text-ivory backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5">
        <a
          href="#inicio"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center"
        >
          <BrandLogo size="md" showText />
        </a>

        <div className="hidden items-center justify-end gap-7 text-[17px] font-semibold text-ivory/90 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={NAV_FONT_STYLE}
              className="font-semibold hover:text-gold-light transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="flex h-10 w-10 items-center justify-center rounded-full text-gold-light transition-colors hover:bg-emerald-deep cursor-pointer md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-gold-dark/20 bg-emerald-night md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-4 py-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  style={NAV_FONT_STYLE}
                  onClick={() => setIsOpen(false)}
                  className="py-2.5 text-base font-semibold text-ivory/90 transition-colors hover:text-gold-light"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
