import { useMemo } from 'react';
import { Star } from 'lucide-react';
import { Button, RevealOnScroll } from '@/components/ui';
import { useBooking } from '@/hooks';
import type { LashService, ServiceCategory } from '@/types';
import { formatPrice } from '@/utils';
import { ServicesBeforeAfter } from './ServicesBeforeAfter';

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  extensiones: 'Extensiones',
  lifting: 'Lifting',
  cejas: 'Cejas',
  mantenimiento: 'Mantenimiento',
  combos: 'Promos',
  otros: 'Otros',
};

const CATEGORY_ORDER: ServiceCategory[] = [
  'extensiones',
  'lifting',
  'cejas',
  'mantenimiento',
  'combos',
  'otros',
];

export function ServicesSection() {
  const { services, isLoadingServices, servicesError, selectService } =
    useBooking();

  const groupedServices = useMemo(() => {
    const ordered = [...services].sort((a, b) => {
      const idxA = CATEGORY_ORDER.indexOf(a.category);
      const idxB = CATEGORY_ORDER.indexOf(b.category);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });

    const groups = new Map<string, { label: string; items: LashService[] }>();

    for (const service of ordered) {
      const label = (
        service.categoryLabel || CATEGORY_LABELS[service.category]
      ).toUpperCase();
      const key = `${service.category}-${label}`;
      const existing = groups.get(key);
      if (existing) {
        existing.items.push(service);
      } else {
        groups.set(key, { label, items: [service] });
      }
    }

    return Array.from(groups.values());
  }, [services]);

  function handleReserveService(serviceId: string) {
    selectService(serviceId);
    document.getElementById('turnos')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="servicios" className="space-y-8 pt-6">
      <RevealOnScroll className="space-y-2">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
          Catálogo
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
          Servicios
        </h2>
        <p className="max-w-xl text-sm text-muted">
          Elegí el tratamiento ideal para tu vos.
        </p>
      </RevealOnScroll>

      {servicesError && (
        <div className="rounded-xl border border-gold-dark/40 bg-gold-tint px-4 py-3 text-xs text-emerald-deep">
          {servicesError}
        </div>
      )}

      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        <RevealOnScroll delay={0.08} className="lg:col-span-4">
          <ServicesBeforeAfter />
        </RevealOnScroll>

        <div className="lg:col-span-8">
          {isLoadingServices && services.length === 0 ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="h-14 animate-pulse rounded-xl bg-sand" />
              ))}
            </div>
          ) : groupedServices.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone bg-white/60 p-8 text-center text-sm text-muted">
              Todavía no hay servicios cargados.
            </div>
          ) : (
            <div className="space-y-8">
              {groupedServices.map((group, groupIndex) => (
                <RevealOnScroll
                  key={group.label}
                  delay={0.08 + groupIndex * 0.08}
                  className="space-y-1"
                >
                  <h3 className="pb-2 text-sm font-semibold tracking-widest text-gold-dark">
                    {group.label}
                  </h3>

                  <div>
                    {group.items.map((service, itemIndex) => (
                      <RevealOnScroll
                        key={service.id}
                        delay={itemIndex * 0.04}
                        y={12}
                        className="flex flex-wrap items-center justify-between gap-3 border-b border-stone py-3.5"
                      >
                        <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink">
                          {service.featured && (
                            <Star
                              className="h-3.5 w-3.5 shrink-0 fill-gold text-gold-dark"
                              aria-label="Destacado"
                            />
                          )}
                          <span>{service.name}</span>
                        </span>

                        <div className="ml-auto flex items-center gap-3.5">
                          <span className="text-base font-semibold tabular-nums text-emerald-deep">
                            {service.price > 0
                              ? formatPrice(service.price)
                              : 'Consultar'}
                          </span>
                          <Button
                            variant="outline"
                            className="px-3.5 py-1.5 text-xs"
                            onClick={() => handleReserveService(service.id)}
                          >
                            Solicitar
                          </Button>
                        </div>
                      </RevealOnScroll>
                    ))}
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
