interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={inverted ? '#FFF5E8' : '#35105F'}
        />
        <path
          d="M11 15C11 12.2386 13.2386 10 16 10H20C22.7614 10 25 12.2386 25 15V15.5H11V15Z"
          fill={inverted ? '#C69AEF' : '#FFF5E8'}
        />
        <path
          d="M11.5 16.5H24.5L22.5 26.5C22.25 27.65 21.25 28.5 20.05 28.5H15.95C14.75 28.5 13.75 27.65 13.5 26.5L11.5 16.5Z"
          fill={inverted ? '#6825A5' : '#8B3DD1'}
        />
        <circle
          cx="18"
          cy="11.5"
          r="3.2"
          fill={inverted ? '#8B3DD1' : '#C69AEF'}
        />
        <path
          d="M14.5 19.5C16.5 20.5 19.5 20.5 21.5 19.5"
          stroke={inverted ? '#FFF5E8' : '#FFF5E8'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight whitespace-nowrap ${
          inverted ? 'text-white' : 'text-[#35105F]'
        }`}
      >
        Açaí com Leite Ninhooo
      </span>
    </span>
  );
}
