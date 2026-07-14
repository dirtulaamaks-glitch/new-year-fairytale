import { useState } from 'react';
import SectionTitle from './SectionTitle';
import Icon from '@/components/ui/icon';

const DISH_IMG =
  'https://cdn.poehali.dev/projects/4523a6ba-ef29-4d37-98ea-9652ebecc62c/files/9de02eed-5293-4518-a325-33be5ef63bd9.jpg';

const CATEGORIES = [
  {
    key: 'cold',
    label: 'Холодные закуски',
    icon: 'Fish',
    items: ['Рыбное ассорти с лимоном', 'Мясная тарелка', 'Сырное плато с мёдом и орехами', 'Роллы с красной рыбой'],
  },
  {
    key: 'salads',
    label: 'Салаты',
    icon: 'Salad',
    items: ['Оливье по-царски', 'Салат с телятиной и грушей', 'Селёдка под шубой', 'Греческий с фетой'],
  },
  {
    key: 'hot',
    label: 'Горячее',
    icon: 'Beef',
    items: ['Запечённая утка с яблоками', 'Медальоны из говядины', 'Судак под сливочным соусом', 'Картофель по-деревенски'],
  },
  {
    key: 'dessert',
    label: 'Десерт',
    icon: 'CakeSlice',
    items: ['Новогодний торт «Копытце»', 'Профитроли', 'Тульские пряники', 'Фруктовая ваза'],
  },
  {
    key: 'drinks',
    label: 'Напитки',
    icon: 'Wine',
    items: ['Шампанское под бой курантов', 'Морсы и соки', 'Чай из самовара', 'Глинтвейн'],
  },
];

const Menu = () => {
  const [active, setActive] = useState(CATEGORIES[0].key);
  const current = CATEGORIES.find((c) => c.key === active)!;

  return (
    <section id="menu" className="py-24 bg-deep relative">
      <div className="container relative z-10">
        <SectionTitle
          eyebrow="Гастрономия праздника"
          title="Праздничное меню"
          subtitle="Изысканные блюда от шеф-повара для незабываемого новогоднего застолья."
        />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-all border ${
                active === c.key
                  ? 'bg-gold text-deepblue border-gold font-semibold'
                  : 'glass border-border/60 text-silver/80 hover:border-gold/50'
              }`}
            >
              <Icon name={c.icon} size={16} />
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden h-56 sm:h-72 lg:h-auto lg:min-h-[320px] glass-gold">
            <img
              src={DISH_IMG}
              alt="Новогоднее праздничное меню"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deepblue/70 to-transparent" />
          </div>

          <div className="glass glass-gold rounded-3xl p-8 flex flex-col justify-center animate-fade-in" key={active}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center">
                <Icon name={current.icon} className="text-gold" size={24} />
              </div>
              <h3 className="font-display text-3xl text-silver-gradient font-semibold">{current.label}</h3>
            </div>
            <ul className="space-y-4">
              {current.items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-silver/90 text-lg">
                  <Icon name="Sparkle" className="text-gold shrink-0" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;