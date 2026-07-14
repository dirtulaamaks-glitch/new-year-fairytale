import SectionTitle from './SectionTitle';
import Icon from '@/components/ui/icon';

const PROGRAM = [
  { icon: 'Wine', title: 'Welcome-фуршет', time: '20:00' },
  { icon: 'Coffee', title: 'Самовар и угощения', time: '20:30' },
  { icon: 'UtensilsCrossed', title: 'Новогодний банкет', time: '21:00' },
  { icon: 'Mic', title: 'Ведущий', time: '21:30' },
  { icon: 'Music', title: 'Кавер-группа', time: '22:00' },
  { icon: 'Gift', title: 'Лотерея и подарки', time: '23:00' },
  { icon: 'Sparkles', title: 'Бой курантов и шампанское', time: '00:00' },
  { icon: 'PartyPopper', title: 'Танцевальная программа', time: 'до утра' },
];

const NewYearNight = () => {
  return (
    <section id="night" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deepblue via-[#0b1a3a] to-deepblue" />
      <div className="container relative z-10">
        <SectionTitle
          eyebrow="Главное событие"
          title="31 декабря — главная ночь года"
          subtitle="Волшебный вечер, где каждая минута наполнена праздником, музыкой и чудесами Серебряного копытца."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent -translate-x-1/2" />
          <div className="grid md:grid-cols-2 gap-4 md:gap-x-16">
            {PROGRAM.map((p, i) => (
              <div
                key={p.title}
                className={`glass rounded-2xl p-5 flex items-center gap-4 hover-lift ${
                  i % 2 === 0 ? 'md:text-right md:flex-row-reverse' : ''
                }`}
              >
                <div className="shrink-0 w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center">
                  <Icon name={p.icon} className="text-gold" size={22} />
                </div>
                <div className={i % 2 === 0 ? 'md:text-right' : ''}>
                  <p className="text-gold text-sm font-medium">{p.time}</p>
                  <h3 className="font-display text-xl text-snow font-medium">{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewYearNight;
