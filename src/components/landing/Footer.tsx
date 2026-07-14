import Icon from '@/components/ui/icon';

const Footer = () => {
  return (
    <footer id="contacts" className="border-t border-border/40 bg-deepblue py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Icon name="Snowflake" className="text-gold" size={22} />
            <span className="font-display text-2xl font-semibold text-snow">
              AMAKS <span className="text-gold/90">Отель Тула</span>
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            Новогодняя сказка «Серебряное копытце» · 2026–2027
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-silver/70 hover:text-gold transition-colors"><Icon name="Send" size={20} /></a>
            <a href="#" className="text-silver/70 hover:text-gold transition-colors"><Icon name="MessageCircle" size={20} /></a>
            <a href="mailto:tula@amaks.ru" className="text-silver/70 hover:text-gold transition-colors"><Icon name="Mail" size={20} /></a>
          </div>
        </div>
        <p className="text-center text-muted-foreground/60 text-xs mt-8">
          © 2026 AMAKS Отель Тула. Встречайте Новый год 2027 в самом сердце Тулы.
        </p>
      </div>
    </footer>
  );
};

export default Footer;