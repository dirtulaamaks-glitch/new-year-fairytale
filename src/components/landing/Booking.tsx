import { useState } from 'react';
import SectionTitle from './SectionTitle';
import Icon from '@/components/ui/icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const CONTACTS = [
  { icon: 'Phone', label: '+7 (4872) 00-00-00', href: 'tel:+74872000000' },
  { icon: 'MessageCircle', label: 'WhatsApp', href: '#' },
  { icon: 'Send', label: 'Telegram', href: '#' },
  { icon: 'Mail', label: 'tula@amaks.ru', href: 'mailto:tula@amaks.ru' },
];

const Booking = () => {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) next.name = 'Укажите имя';
    if (!/^[\d\s+()-]{10,}$/.test(phone.trim())) next.phone = 'Укажите корректный телефон';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      toast({
        title: 'Заявка отправлена! 🎄',
        description: `${name}, мы свяжемся с вами для подтверждения брони.`,
      });
      setName('');
      setPhone('');
    }
  };

  return (
    <section id="booking" className="py-24 bg-deep relative">
      <div className="container relative z-10">
        <SectionTitle
          eyebrow="Успейте до Нового года"
          title="Забронируйте праздник уже сегодня"
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <form onSubmit={submit} className="glass glass-gold rounded-3xl p-8">
            <h3 className="font-display text-2xl text-snow font-medium mb-6">Оставьте заявку</h3>
            <div className="space-y-5">
              <div>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше имя"
                  className="bg-secondary/40 border-border/60 text-snow h-12 placeholder:text-muted-foreground"
                />
                {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Телефон"
                  className="bg-secondary/40 border-border/60 text-snow h-12 placeholder:text-muted-foreground"
                />
                {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gold text-deepblue hover:bg-gold/90 font-semibold rounded-full h-14"
              >
                Забронировать номер
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full rounded-full h-12 border-silver/40 text-snow hover:bg-snow/10 hover:text-snow bg-transparent"
              >
                Узнать стоимость
              </Button>
            </div>
          </form>

          <div className="glass rounded-3xl p-8 flex flex-col justify-center">
            <h3 className="font-display text-2xl text-snow font-medium mb-6">Свяжитесь с нами</h3>
            <div className="space-y-4">
              {CONTACTS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center group-hover:bg-gold group-hover:text-deepblue transition-colors">
                    <Icon name={c.icon} className="text-gold group-hover:text-deepblue" size={22} />
                  </div>
                  <span className="text-lg text-silver/90 group-hover:text-gold transition-colors">
                    {c.label}
                  </span>
                </a>
              ))}
            </div>
            <div className="divider-ornament my-7">❈</div>
            <p className="text-muted-foreground flex items-start gap-2">
              <Icon name="MapPin" className="text-gold shrink-0 mt-1" size={18} />
              AMAKS Отель Тула, в самом сердце города, рядом с Тульским Кремлём.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
