import { CalendarDays, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button, GoogleReviewsButton } from '@/components/ui';
import { STUDIO_CONFIG } from '@/data';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[460px] w-full items-center overflow-hidden bg-emerald-night px-4 py-16 text-left text-ivory sm:min-h-[540px] sm:py-20"
    >
      <motion.img
        src="/images/hero-bg.jpg"
        alt=""
        aria-hidden="true"
        initial={{ scale: 1 }}
        animate={{ scale: 1.07 }}
        transition={{
          duration: 11,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[55%_center] md:object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-night/90 via-emerald-night/55 to-emerald-night/15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="flex max-w-xl flex-col items-start gap-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <h1 className="text-4xl font-semibold tracking-tight text-gradient-gold sm:text-5xl md:text-6xl">
              {STUDIO_CONFIG.brandName}
            </h1>
            <p className="text-base font-normal tracking-wide text-ivory/90 sm:text-lg">
              {STUDIO_CONFIG.tagline}
            </p>
          </motion.div>

          <div className="flex flex-col items-start gap-4 pt-1">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <GoogleReviewsButton />
            </motion.div>

            <motion.a
              href="#turnos"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button variant="gold" className="px-7 py-3 text-base shadow-md">
                <CalendarDays className="h-4 w-4" />
                Agenda tu turno
              </Button>
            </motion.a>
          </div>
        </div>
      </div>

      <motion.a
        href="#turnos"
        aria-label="Bajar a Turnos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 text-gold-light/85 transition-colors hover:text-gold"
      >
        <motion.span
          className="block"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-6 w-6" strokeWidth={1.75} />
        </motion.span>
      </motion.a>
    </section>
  );
}
