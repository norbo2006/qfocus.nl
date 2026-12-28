// De Q uit het officiële logo, als losse vorm (cirkel met staart onder 45 graden).
export const Q_PAD =
  'M221.5,440.6l-5.8-5.7c3.1-4.6,4.8-10.2,4.5-16.2-.6-13.5-11.3-24.6-24.8-25.7s-30.4,12.5-29.1,29.1c1.1,13.4,12.2,24.2,25.7,24.8,6,.3,11.6-1.4,16.2-4.5l5.8,5.7c1.2,1.2,3.3,1.2,4.5,0l2.9-2.9c1.2-1.2,1.2-3.3,0-4.5ZM177.6,419.9c0-8.7,7.1-15.8,15.8-15.8s15.8,7.1,15.8,15.8-7.1,15.8-15.8,15.8-15.8-7.1-15.8-15.8Z';

export function QVorm({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="165 392 59 59" aria-hidden="true" focusable="false" className={className}>
      <path fill="currentColor" d={Q_PAD} />
    </svg>
  );
}
