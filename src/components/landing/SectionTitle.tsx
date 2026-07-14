interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

const SectionTitle = ({ eyebrow, title, subtitle, className = '' }: SectionTitleProps) => {
  return (
    <div className={`text-center max-w-3xl mx-auto mb-14 ${className}`}>
      {eyebrow && (
        <p className="uppercase tracking-[0.35em] text-xs sm:text-sm text-gold/80 mb-4 font-body">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] text-silver-gradient">
        {title}
      </h2>
      <div className="divider-ornament my-6">❈</div>
      {subtitle && (
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionTitle;
