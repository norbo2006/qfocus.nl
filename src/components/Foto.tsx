// Foto in de paarse duotoon van de huisstijl, in 480 en 800 px.
export function beeldBronnen(naam: string) {
  return {
    src: `/img/${naam}-800.webp`,
    srcSet: `/img/${naam}-480.webp 480w, /img/${naam}-800.webp 800w`,
  };
}

export function Foto({
  beeld,
  alt,
  className = '',
  sizes = '(min-width: 1024px) 45vw, 100vw',
  prioriteit = false,
}: {
  beeld: string;
  alt: string;
  className?: string;
  sizes?: string;
  prioriteit?: boolean;
}) {
  const { src, srcSet } = beeldBronnen(beeld);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={800}
      height={800}
      loading={prioriteit ? 'eager' : 'lazy'}
      fetchPriority={prioriteit ? 'high' : 'auto'}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}
