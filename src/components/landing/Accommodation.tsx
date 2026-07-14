import SectionTitle from './SectionTitle';
import Icon from '@/components/ui/icon';

const PACKAGES = [
  { title: 'Заезд 31 декабря', desc: 'Встречайте праздник в отеле', icon: 'CalendarCheck' },
  { title: '1 сутки', desc: 'Новогодняя ночь и завтрак', icon: 'Moon' },
  { title: '2 суток', desc: 'Праздник без спешки', icon: 'BedDouble' },
  { title: 'Длительное проживание', desc: 'Каникулы в комфорте', icon: 'CalendarRange' },
  { title: 'Новогодние каникулы', desc: 'С 1 по 10 января', icon: 'TreePine' },
];

const Accommodation = () => {
  return (
    <section id="stay" className="py-24 bg-deep relative">
      <div className="container relative z-10">
        <SectionTitle
          eyebrow="Уют и комфорт"
          title="Новогодние пакеты проживания"
          subtitle="Выберите удобный формат отдыха — от новогодней ночи до праздничных каникул."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PACKAGES.map((p) => (
            <div key={p.title} className="glass glass-gold rounded-2xl p-7 hover-lift">
              <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center mb-5">
                <Icon name={p.icon} className="text-gold" size={26} />
              </div>
              <h3 className="font-display text-2xl text-snow font-medium">{p.title}</h3>
              <p className="text-muted-foreground mt-2">{p.desc}</p>
            </div>
          ))}

          <div className="rounded-2xl p-7 flex flex-col justify-center bg-gold/10 border border-gold/40">
            <Icon name="Info" className="text-gold mb-3" size={26} />
            <p className="font-display text-xl text-snow font-medium leading-snug">
              Минимальное проживание — 2 суток
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accommodation;
