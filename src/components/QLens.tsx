// Richting B: de Q als lens rond een foto. De ring is de Q, de staart staat onder 45 graden.
type Props = {
  beeld: string;
  alt: string;
  ring?: 'focus' | 'wit';
  className?: string;
  prioriteit?: boolean;
};

export function beeldBronnen(naam: string) {
  return {
    src: `/img/${naam}-800.webp`,
    srcSet: `/img/${naam}-480.webp 480w, /img/${naam}-800.webp 800w`,
  };
}

export function QLens({ beeld, alt, ring = 'focus', className = '', prioriteit = false }: Props) {
  const kleur = ring === 'focus' ? 'border-focus' : 'border-white';
  const { src, srcSet } = beeldBronnen(beeld);
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <img
        src={src}
        srcSet={srcSet}
        sizes="(min-width: 1024px) 480px, 80vw"
        alt={alt}
        width={800}
        height={800}
        loading={prioriteit ? 'eager' : 'lazy'}
        fetchPriority={prioriteit ? 'high' : 'auto'}
        decoding="async"
        className={`absolute inset-0 h-full w-full rounded-full border-[clamp(14px,4.5vw,34px)] object-cover ${kleur}`}
      />
      <span
        aria-hidden="true"
        className="absolute right-[-11%] bottom-[5%] h-[14%] w-[42%] rotate-45 rounded-full bg-focus"
      />
    </div>
  );
}
