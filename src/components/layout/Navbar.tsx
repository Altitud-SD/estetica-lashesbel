import { BrandLogo } from '@/components/ui';

const NAV_ITEMS = [
  { href: '#turnos', label: 'Turnos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#experiencias', label: 'Experiencias' },
  { href: '#contacto', label: 'Contacto' },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-dark/25 bg-emerald-deep/95 text-ivory backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#inicio" className="flex items-center">
          <BrandLogo size="md" showText />
        </a>

        <div className="flex items-center gap-6 text-sm text-ivory/85">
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
