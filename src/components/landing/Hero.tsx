import Icon from '@/components/ui/icon';
import { Button } from '@/components/ui/button';

const BANNER =
  'https://cdn.poehali.dev/projects/4523a6ba-ef29-4d37-98ea-9652ebecc62c/bucket/35d9b497-e676-4978-95b9-fdf9500a79ae.png';

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-end overflow-hidden">
      <img
        src={BANNER}
        alt="Новогодняя сказка Серебряное копытце — AMAKS Отель Тула"
        className="absolute inset-0 w-full h-full object-cover object-[68%_center] sm:object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deepblue via-deepblue/40 to-deepblue/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-deepblue/60 via-transparent to-transparent" />

      <div className="container relative z-10 pb-16 sm:pb-24">
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.4em] text-xs sm:text-sm text-gold reveal" style={{ animationDelay: '0.1s' }}>
            Новогодние праздники 2026–2027
          </p>
          <h1
            className="font-display font-semibold leading-[0.95] mt-4 reveal"
            style={{ animationDelay: '0.25s' }}
          >
            <span className="block text-3xl sm:text-4xl text-silver/90">Новогодняя сказка</span>
            <span className="block text-6xl sm:text-8xl text-silver-gradient italic">
              «Серебряное копытце»
            </span>
          </h1>
          <p
            className="mt-6 text-lg sm:text-2xl font-display italic text-gold-gradient reveal"
            style={{ animationDelay: '0.4s' }}
          >
            Время, когда мечты сбываются
          </p>
          <p
            className="mt-4 text-base sm:text-lg text-silver/85 max-w-xl leading-relaxed reveal"
            style={{ animationDelay: '0.55s' }}
          >
            Встречайте Новый год и проведите зимние каникулы в самом сердце Тулы.
          </p>

          <div className="mt-9 flex flex-wrap gap-4 reveal" style={{ animationDelay: '0.7s' }}>
            <Button
              onClick={() => go('#contacts')}
              size="lg"
              className="bg-gold text-deepblue hover:bg-gold/90 font-semibold rounded-full px-8 h-14 text-base glow-pulse"
            >
              Забронировать
            </Button>
            <Button
              onClick={() => go('#pricing')}
              size="lg"
              variant="outline"
              className="rounded-full px-8 h-14 text-base border-silver/40 text-snow hover:bg-snow/10 hover:text-snow bg-transparent"
            >
              Узнать стоимость
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={() => go('#gifts')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-silver/70 hover:text-gold transition-colors float-slow"
        aria-label="Листать вниз"
      >
        <Icon name="ChevronDown" size={30} />
      </button>
    </section>
  );
};

export default Hero;