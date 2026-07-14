import Icon from '@/components/ui/icon';

const BREAKFAST_IMG =
  'https://cdn.poehali.dev/projects/4523a6ba-ef29-4d37-98ea-9652ebecc62c/files/a2c61d90-a416-42a9-9f44-1c4b7a031b3a.jpg';

const ITEMS = [
  { icon: 'UtensilsCrossed', label: 'Шведский стол' },
  { icon: 'Music2', label: 'Живая музыка' },
  { icon: 'Wine', label: 'Шампанское' },
  { icon: 'GlassWater', label: 'Водка' },
];

const Breakfast = () => {
  return (
    <section id="breakfast" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deepblue via-[#0b1a3a] to-deepblue" />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden h-56 sm:h-72 lg:h-auto lg:min-h-[360px] glass-gold order-2 lg:order-1">
            <img
              src={BREAKFAST_IMG}
              alt="Поздний праздничный завтрак 1 января"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deepblue/60 to-transparent" />
          </div>

          <div className="order-1 lg:order-2">
            <p className="uppercase tracking-[0.35em] text-xs text-gold/80 mb-4">1 января</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-silver-gradient leading-tight">
              Поздний праздничный завтрак
            </h2>
            <div className="flex items-center gap-3 mt-5 text-gold">
              <Icon name="Clock" size={22} />
              <span className="text-xl font-medium">09:00 – 12:00</span>
            </div>
            <p className="text-silver/85 mt-5 text-lg leading-relaxed">
              Начните первое утро года неспешно — в тёплой атмосфере, под живую музыку и с бокалом
              игристого.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {ITEMS.map((it) => (
                <div key={it.label} className="glass rounded-2xl p-4 flex items-center gap-3">
                  <Icon name={it.icon} className="text-gold shrink-0" size={22} />
                  <span className="text-snow">{it.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Breakfast;