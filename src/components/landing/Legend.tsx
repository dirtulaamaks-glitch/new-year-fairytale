import Icon from '@/components/ui/icon';

const LEGEND_IMG =
  'https://cdn.poehali.dev/projects/4523a6ba-ef29-4d37-98ea-9652ebecc62c/files/4e3ff0cf-4703-4e7e-8632-1c506fa01892.jpg';

const GEMS = [
  { top: '20%', left: '15%', color: '#7dd3fc', delay: '0s' },
  { top: '55%', left: '30%', color: '#f0abfc', delay: '0.8s' },
  { top: '35%', left: '70%', color: '#fca5a5', delay: '1.4s' },
  { top: '70%', left: '80%', color: '#86efac', delay: '2s' },
  { top: '15%', left: '55%', color: '#fde68a', delay: '2.6s' },
];

const Legend = () => {
  return (
    <section id="legend" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deepblue via-[#0a1730] to-deepblue" />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden h-64 sm:h-80 lg:h-auto lg:min-h-[400px] glass-gold">
            <img
              src={LEGEND_IMG}
              alt="Легенда о Серебряном копытце"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deepblue/50 to-transparent" />
            {GEMS.map((g, i) => (
              <span
                key={i}
                className="absolute gem-shimmer"
                style={{ top: g.top, left: g.left, color: g.color, animationDelay: g.delay }}
              >
                <Icon name="Gem" size={16} className="sm:hidden" />
                <Icon name="Gem" size={22} className="hidden sm:block" />
              </span>
            ))}
          </div>

          <div>
            <p className="uppercase tracking-[0.35em] text-xs text-gold/80 mb-4">Легенда праздника</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-silver-gradient leading-tight">
              О сказке «Серебряное копытце»
            </h2>
            <div className="divider-ornament my-7 justify-start">
              <span className="text-gold/70">❈ ❅ ❈</span>
            </div>
            <p className="text-silver/90 text-xl leading-relaxed font-display italic">
              По старинной зимней сказке Серебряное копытце приходит лишь к тем, кто верит в чудеса.
              Там, где звенит его серебряное копытце, исполняются самые заветные желания.
            </p>
            <div className="flex items-center gap-3 mt-8 text-gold">
              <Icon name="Sparkles" size={22} />
              <span className="font-medium">Загадайте желание этой новогодней ночью</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Legend;