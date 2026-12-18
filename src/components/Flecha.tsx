export default function Flecha({ atras = false }: { atras?: boolean }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d={atras ? "M15 9H3M8 4 3 9l5 5" : "M3 9h12M10 4l5 5-5 5"} />
    </svg>
  );
}
