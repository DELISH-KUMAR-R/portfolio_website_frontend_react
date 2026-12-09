export function PlatformLogo({ platform, size = 26 }: { platform: string; size?: number }) {
  switch (platform) {
    case 'LeetCode':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M21.2 22.8L18.7 25.3C17.2 26.8 14.8 26.8 13.3 25.3L7.4 19.4C5.9 17.9 5.9 15.5 7.4 14L13.3 8.1C14.8 6.6 17.2 6.6 18.7 8.1L21.2 10.6"
            stroke="#FFA116"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 5.2L10.4 9.3"
            stroke="#111827"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M15.2 16.7H25.5"
            stroke="#9CA3AF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'HackerRank':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#0F172A" />
          <path
            d="M11 10.5V21.5M18 10.5V16M11 16H18"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="16.5" y="17.5" width="5" height="4.5" rx="0.8" fill="#00EA64" />
        </svg>
      )

    case 'SkillRack':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="10.5" height="10.5" rx="2.5" fill="#2B95D6" />
          <rect x="17.5" y="17.5" width="10.5" height="10.5" rx="2.5" fill="#2B95D6" />
          <path
            d="M18.2 9.4L21 12.2L27 5.8"
            stroke="#F59E0B"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.6 20.5L5.2 22.8L7.6 25M11.6 20.5L14 22.8L11.6 25M10.2 19.6L9 25.8"
            stroke="#0F172A"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    default:
      return null
  }
}

export function CertLogo({ title, size = 26 }: { title: string; size?: number }) {
  if (title.toLowerCase().includes('wipro')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="5.5" r="2.2" fill="#EC4899" />
        <circle cx="23.4" cy="8.6" r="2.1" fill="#F97316" />
        <circle cx="26.5" cy="16" r="2.2" fill="#FACC15" />
        <circle cx="23.4" cy="23.4" r="2.1" fill="#10B981" />
        <circle cx="16" cy="26.5" r="2.2" fill="#06B6D4" />
        <circle cx="8.6" cy="23.4" r="2.1" fill="#3B82F6" />
        <circle cx="5.5" cy="16" r="2.2" fill="#8B5CF6" />
        <circle cx="8.6" cy="8.6" r="2.1" fill="#E11D48" />
        <circle cx="16" cy="16" r="4.8" fill="#0F172A" />
        <circle cx="16" cy="16" r="2" fill="#FFFFFF" />
      </svg>
    )
  }

  if (title.toLowerCase().includes('cisco') || title.toLowerCase().includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M5 17V14M8.5 17V11M12 17V14M16 17V8.5M20 17V14M23.5 17V11M27 17V14"
          stroke="#049FD9"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text
          x="16"
          y="25.5"
          textAnchor="middle"
          fontFamily="system-ui, sans-serif"
          fontSize="7"
          fontWeight="800"
          fill="#0F172A"
        >
          CISCO
        </text>
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="12" fill="#EFF6FF" stroke="#1D63DC" strokeWidth="2" />
      <ellipse cx="16" cy="16" rx="5.5" ry="12" stroke="#1D63DC" strokeWidth="1.7" />
      <path d="M5 16H27M7 10.5H25M7 21.5H25" stroke="#1D63DC" strokeWidth="1.5" />
    </svg>
  )
}
