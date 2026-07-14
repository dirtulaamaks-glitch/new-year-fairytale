import SectionTitle from './SectionTitle';
import Icon from '@/components/ui/icon';
import { Button } from '@/components/ui/button';

const TICKETS = [
  {
    title: 'Взрослый билет',
    age: '14 лет и старше',
    price: 'от 16 000 ₽',
    featured: true,
    icon: 'User',
  },
  {
    title: 'Детский билет',
    age: '5–13 лет',
    price: '13 000 ₽',
    featured: false,
    icon: 'Baby',
  },
  {
    title: 'Малыши',
    age: 'до 4 лет',
    price: 'Бесплатно',
    featured: false,
    icon: 'Heart',
  },
];

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deepblue via-[#0b1a3a] to-deepblue" />
      <div className="container relative z-10">
        <SectionTitle eyebrow="Билеты на праздник" title="Стоимость участия" />

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {TICKETS.map((t) => (
            <div
              key={t.title}
              className={`rounded-3xl p-8 text-center hover-lift relative ${
                t.featured
                  ? 'glass glass-gold ring-1 ring-gold/50'
                  : 'glass'
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-deepblue text-xs font-semibold px-4 py-1 rounded-full">
                  Популярно
                </span>
              )}
              <div className="w-16 h-16 mx-auto rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center mb-5">
                <Icon name={t.icon} className="text-gold" size={28} />
              </div>
              <h3 className="font-display text-2xl text-snow font-medium">{t.title}</h3>
              <p className="text-muted-foreground text-sm mt-1">{t.age}</p>
              <p className="font-display text-4xl mt-5 text-gold-gradient font-semibold">{t.price}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 max-w-2xl mx-auto glass glass-gold rounded-2xl p-5 flex items-center gap-4 justify-center text-center">
          <Icon name="TrendingUp" className="text-gold shrink-0" size={22} />
          <p className="text-silver/90">
            Стоимость увеличивается по мере продажи мест — бронируйте заранее.
          </p>
        </div>

        <div className="text-center mt-10">
          <Button
            onClick={() => go('#contacts')}
            size="lg"
            className="bg-gold text-deepblue hover:bg-gold/90 font-semibold rounded-full px-10 h-14"
          >
            Забронировать билет
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;