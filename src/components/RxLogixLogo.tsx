interface RxLogixLogoProps {
  className?: string;
  heightClass?: string;
  variant?: 'default' | 'plate';
}

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/RxLogix_Unified_Safety_Platform_Logo_65610baf.png`;

/**
 * Displays the official RxLogix Unified Safety Platform logo tightly framed
 * to remove excess vertical whitespace in the source PNG while preserving crisp fidelity.
 */
export default function RxLogixLogo({
  className = '',
  heightClass = 'h-10',
  variant = 'default',
}: RxLogixLogoProps) {
  const logoGraphic = (
    <span
      className={`relative inline-block overflow-hidden aspect-[3.35/1] shrink-0 ${heightClass}`}
    >
      <img
        src={LOGO_SRC}
        alt="RxLogix — Unified Safety Platform"
        className="absolute max-w-none pointer-events-none select-none mix-blend-multiply"
        style={{
          width: '108%',
          left: '-4.2%',
          top: '-58%',
          height: 'auto',
        }}
      />
    </span>
  );

  if (variant === 'plate') {
    return (
      <span
        className={`inline-flex items-center bg-white rounded-md px-3.5 py-2 shadow-sm ${className}`}
      >
        {logoGraphic}
      </span>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{logoGraphic}</span>;
}
