import SectionTitle from './SectionTitle';

const ITEMS = [
  { emoji: '☕', title: 'Самовар с угощениями' },
  { emoji: '🎄', title: 'Дерево желаний' },
  { emoji: '🎁', title: 'Лотерея' },
  { emoji: '📸', title: 'Фотозоны' },
  { emoji: '🏰', title: 'Прогулки по Туле' },
  { emoji: '🎬', title: 'Новогодние фильмы' },
];

const Holidays = () => {
  return (
    <section id="holidays" className="py-24 bg-deep relative">
      <div className="container relative z-10">
        <SectionTitle
          eyebrow="С 1 по 10 января"
          title="Праздники продолжаются"
          subtitle="Каждый день новогодних каникул наполнен теплом, уютом и волшебством."
        />

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {ITEMS.map((it) => (
            <div
              key={it.title}
              className="glass glass-gold rounded-2xl p-8 text-center hover-lift flex flex-col items-center gap-4"
            >
              <span className="text-4xl sm:text-5xl float-slow">{it.emoji}</span>
              <h3 className="font-display text-xl sm:text-2xl text-snow font-medium">{it.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Holidays;
