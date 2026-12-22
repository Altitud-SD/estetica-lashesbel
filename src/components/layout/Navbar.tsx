import { BrandLogo } from '@/components/ui';

const NAV_ITEMS = [
  { href: '#turnos', label: 'Turnos' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#experiencias', label: 'Experiencias' },
  { href: '#contacto', label: 'Contacto' },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-emerald-night/95 text-ivory backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5">
        <a href="#inicio" className="flex shrink-0 items-center">
          <BrandLogo size="md" showText />
        </a>

        <div className="flex flex-wrap items-center justify-end gap-4 text-base font-medium text-ivory/90 sm:gap-7 sm:text-[17px]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-gold-light transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
