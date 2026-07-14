import { useEffect, useState } from 'react';
import Icon from '@/components/ui/icon';
import { Button } from '@/components/ui/button';

const NAV = [
  { label: 'Программа', href: '#gifts' },
  { label: 'Новогодняя ночь', href: '#night' },
  { label: 'Меню', href: '#menu' },
  { label: 'Стоимость', href: '#pricing' },
  { label: 'Проживание', href: '#stay' },
  { label: 'Каникулы', href: '#holidays' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? 'glass py-3 shadow-lg' : 'py-5 bg-transparent'
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#hero" onClick={(e) => { e.preventDefault(); go('#hero'); }} className="flex items-center gap-2">
          <Icon name="Snowflake" className="text-gold" size={22} />
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-snow">
            AMAKS <span className="text-gold/90">Тула</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <button
              key={n.href}
              onClick={() => go(n.href)}
              className="text-sm text-silver/80 hover:text-gold transition-colors"
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            onClick={() => go('#contacts')}
            className="bg-gold text-deepblue hover:bg-gold/90 font-semibold rounded-full px-6"
          >
            Забронировать
          </Button>
        </div>

        <button
          className="lg:hidden text-snow p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Меню"
        >
          <Icon name={open ? 'X' : 'Menu'} size={26} />
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass mt-3 mx-4 rounded-2xl p-5 animate-fade-in">
          <div className="flex flex-col gap-1">
            {NAV.map((n) => (
              <button
                key={n.href}
                onClick={() => go(n.href)}
                className="text-left py-3 px-2 text-silver/90 hover:text-gold border-b border-border/40 transition-colors"
              >
                {n.label}
              </button>
            ))}
            <Button
              onClick={() => go('#contacts')}
              className="mt-4 bg-gold text-deepblue hover:bg-gold/90 font-semibold rounded-full"
            >
              Забронировать
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;