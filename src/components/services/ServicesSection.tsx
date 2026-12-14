import { useMemo } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui';
import { useBooking, useServicesFilter, type CategoryFilter } from '@/hooks';
import type { ServiceCategory } from '@/types';
import { cn, formatPrice } from '@/utils';

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  extensiones: 'Extensiones',
  lifting: 'Lifting',
  cejas: 'Cejas',
  mantenimiento: 'Mantenimiento',
  combos: 'Promos',
  otros: 'Otros',
};

export function ServicesSection() {
  const {
    services,
    isLoadingServices,
    servicesError,
    refreshServices,
    selectService,
  } = useBooking();
  const { selectedCategory, setSelectedCategory, filteredServices } =
    useServicesFilter(services);

  const availableCategories = useMemo(() => {
    const present = new Set<ServiceCategory>(services.map((s) => s.category));
    const ordered: ServiceCategory[] = [
      'extensiones',
      'lifting',
      'cejas',
      'mantenimiento',
      'combos',
      'otros',
    ];
    return ordered.filter((category) => present.has(category));
  }, [services]);

  function handleReserveService(serviceId: string) {
    selectService(serviceId);
    document.getElementById('turnos')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="servicios" className="space-y-8 border-t border-stone pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Catálogo
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
            Servicios y valores
          </h2>
          <p className="max-w-xl text-sm text-muted">
            Elegí el tratamiento ideal para tu mirada y preseleccionalo directo en tu reserva.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshServices()}
          disabled={isLoadingServices}
          title="Actualizar lista de servicios"
          className="inline-flex items-center gap-1.5 rounded-full border border-stone bg-ivory px-3.5 py-1.5 text-xs font-medium text-emerald-deep transition-colors hover:border-gold-dark hover:bg-gold-tint cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={cn('h-3.5 w-3.5', isLoadingServices && 'animate-spin')} />
          Actualizar servicios
        </button>
      </div>

      {servicesError && (
        <div className="rounded-xl border border-gold-dark/40 bg-gold-tint px-4 py-3 text-xs text-emerald-deep">
          {servicesError}
        </div>
      )}

      {availableCategories.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {(['all', ...availableCategories] as CategoryFilter[]).map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'border-gold-dark bg-emerald-deep text-gold-light'
                    : 'border-stone bg-ivory text-muted hover:border-gold-dark hover:text-emerald-deep',
                )}
              >
                {cat === 'all' ? 'Todos' : CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>
      )}

      {isLoadingServices && services.length === 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-36 animate-pulse rounded-2xl bg-sand" />
          ))}
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone bg-white/60 p-8 text-center text-sm text-muted">
          Todavía no hay servicios cargados en esta categoría.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone bg-white/80 p-5 shadow-xs transition-colors hover:border-gold-dark/60"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-sage-mist px-2.5 py-0.5 text-[11px] font-medium capitalize text-emerald-deep">
                    {service.categoryLabel || CATEGORY_LABELS[service.category]}
                  </span>
                  {service.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold-tint px-2.5 py-0.5 text-[11px] font-semibold text-gold-dark">
                      <Sparkles className="h-3 w-3" />
                      Destacado
                    </span>
                  )}
                </div>

                <h3 className="text-base font-semibold text-emerald-deep">
                  {service.name}
                </h3>
              </div>

              <div className="space-y-3 border-t border-stone/70 pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted">Valor</span>
                  <span className="text-base font-semibold text-emerald-deep">
                    {service.price > 0 ? formatPrice(service.price) : 'Consultar'}
                  </span>
                </div>

                <Button
                  variant="outline"
                  className="w-full py-2 text-xs"
                  onClick={() => handleReserveService(service.id)}
                >
                  Reservar este servicio
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
