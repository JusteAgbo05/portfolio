interface NameSignatureProps {
  className?: string;
}

export function NameSignature({ className }: NameSignatureProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 280 72"
      role="img"
      aria-label="Juste Vivien Sèdjro AGBO - monogramme JVSA"
    >
      <text
        x="140"
        y="50"
        fill="currentColor"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="48"
        fontWeight="500"
        textAnchor="middle"
        letterSpacing="2"
      >
        JVSA
      </text>
    </svg>
  );
}
