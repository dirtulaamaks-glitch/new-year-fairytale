import SectionTitle from './SectionTitle';

const ITEMS = [
  { emoji: '🎉', title: 'Новогодний банкет' },
  { emoji: '🎤', title: 'Ведущий и интерактивы' },
  { emoji: '🎶', title: 'Кавер-группа' },
  { emoji: '🎷', title: 'Живая музыка' },
  { emoji: '🍾', title: 'Шампанское под бой курантов' },
  { emoji: '🎁', title: 'Подарки и лотерея' },
  { emoji: '☕', title: 'Самовар и пряники' },
  { emoji: '🏨', title: 'Комфортное проживание' },
];

const Features = () => {
  return (
    <section id="gifts" className="py-24 bg-deep relative">
      <div className="container relative z-10">
        <SectionTitle eyebrow="Праздник для каждого" title="Что ждёт гостей" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {ITEMS.map((it) => (
            <div
              key={it.title}
              className="glass glass-gold hover-lift rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-4"
            >
              <span className="text-4xl sm:text-5xl float-slow">{it.emoji}</span>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-snow leading-snug">
                {it.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
