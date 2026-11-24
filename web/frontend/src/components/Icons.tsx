import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function base(props: IconProps) {
  return {
    width: 20,
    height: 20,
    viewBox: '0 0 20 20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    ...props,
  }
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="8.75" cy="8.75" r="5.25" />
      <path d="m12.75 12.75 3 3" />
    </svg>
  )
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 10h11" />
      <path d="m11 5.5 4.5 4.5-4.5 4.5" />
    </svg>
  )
}

export function BackIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M15.5 10h-11" />
      <path d="M9 5.5 4.5 10 9 14.5" />
    </svg>
  )
}

export function UploadIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10 13V4.5" />
      <path d="m6.25 8 3.75-3.75L13.75 8" />
      <path d="M4 13.75v1.5a1.25 1.25 0 0 0 1.25 1.25h9.5A1.25 1.25 0 0 0 16 15.25v-1.5" />
    </svg>
  )
}

export function CopyIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="7" y="7" width="9" height="9" rx="1.75" />
      <path d="M12.5 4.75v-.5A1.25 1.25 0 0 0 11.25 3h-6.5A1.25 1.25 0 0 0 3.5 4.25v6.5A1.25 1.25 0 0 0 4.75 12h.5" />
    </svg>
  )
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10 3.5V12" />
      <path d="m6.25 8.5 3.75 3.75L13.75 8.5" />
      <path d="M4 13.75v1.25A1.5 1.5 0 0 0 5.5 16.5h9a1.5 1.5 0 0 0 1.5-1.5v-1.25" />
    </svg>
  )
}

export function TrashIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 6h12" />
      <path d="M8 3.75h4" />
      <path d="M5.5 6l.6 9.25A1.5 1.5 0 0 0 7.6 16.7h4.8a1.5 1.5 0 0 0 1.5-1.45L14.5 6" />
      <path d="M8.5 9v4.5M11.5 9v4.5" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m4.5 10.5 3.25 3.25L15.5 6" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m5.5 5.5 9 9M14.5 5.5l-9 9" />
    </svg>
  )
}
