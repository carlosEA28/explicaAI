interface BrandMarkProps {
  size?: number
}

export function BrandMark({ size = 22 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className="brand-mark"
    >
      <rect x="0.75" y="0.75" width="20.5" height="20.5" rx="6" fill="currentColor" />
      <path
        d="M6 12.4v1.3M9.2 9.2v4.5M12.4 6.4v7.3M15.6 10.2v3.5"
        stroke="#FBF9FF"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}
