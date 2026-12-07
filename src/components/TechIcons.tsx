import { useId } from 'react'

export function TechLogo({ name, size = 22 }: { name: string; size?: number }) {
  const uid = useId().replace(/:/g, '')

  switch (name) {
    case 'Java':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M12.5 22.5C9.5 23.2 14.5 24.8 18.8 24.1C19.6 23.9 20.6 23.5 20.6 23.5M12 19.2C9.5 19.8 13.8 21.1 19 20.4M13.6 15.8C11.2 16.4 14.8 17.6 19.8 17"
            stroke="#EA580C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M21 15.5H23.2C24.6 15.5 25.5 16.4 25.5 17.6C25.5 18.8 24.5 19.8 23.2 19.8H21"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M17.5 6C18.8 7.8 15.6 9.5 16.8 11.8M20.2 7.5C21.2 9 18.8 10.2 19.5 12"
            stroke="#F97316"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="M9 26.5C13.5 28 20.5 28 24 26" stroke="#2563EB" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      )

    case 'JavaScript (ES6+)':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#FACC15" />
          <path
            d="M15.2 15.5V22.5C15.2 24.2 14.1 25 12.6 25C11.5 25 10.7 24.4 10.2 23.6"
            stroke="#111827"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M23.8 16.8C23.2 15.9 22.1 15.5 21 15.5C19.5 15.5 18.5 16.3 18.5 17.5C18.5 18.8 19.7 19.3 21.4 19.9C23 20.4 24.2 21 24.2 22.6C24.2 24.1 22.9 25 21 25C19.5 25 18.3 24.4 17.6 23.3"
            stroke="#111827"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'TypeScript':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#2563EB" />
          <path d="M8.5 15.5H16.5M12.5 15.5V24.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M24.2 16.8C23.6 15.9 22.6 15.5 21.4 15.5C19.9 15.5 18.9 16.3 18.9 17.5C18.9 18.8 20.1 19.3 21.8 19.9C23.4 20.4 24.5 21 24.5 22.6C24.5 24.1 23.2 25 21.4 25C19.9 25 18.7 24.4 18 23.3"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'Spring Boot':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z"
            fill="#16A34A"
          />
          <path d="M16 10V16" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M12 12.8C10.5 13.9 9.8 15.8 10.3 17.8C11 20.5 13.4 22.2 16 22.2C18.6 22.2 21 20.5 21.7 17.8C22.2 15.8 21.5 13.9 20 12.8"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'Hibernate':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M8 6H17L12.5 14H3.5L8 6Z" fill="#BCAE79" />
          <path d="M12.5 14L17 22H8L3.5 14H12.5Z" fill="#59666C" />
          <path d="M19.5 18L15 10H24L28.5 18H19.5Z" fill="#59666C" />
          <path d="M24 26H15L19.5 18H28.5L24 26Z" fill="#BCAE79" />
        </svg>
      )

    case 'Spring Data JPA':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9.5" rx="9" ry="3.8" fill="#22C55E" />
          <path d="M7 9.5V16C7 18.1 11 19.8 16 19.8C21 19.8 25 18.1 25 16V9.5" stroke="#16A34A" strokeWidth="2.2" />
          <path d="M7 16V22.5C7 24.6 11 26.3 16 26.3C21 26.3 25 24.6 25 22.5V16" stroke="#15803D" strokeWidth="2.2" />
        </svg>
      )

    case 'Spring Security':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4L26 8V15.5C26 21.8 21.7 26.4 16 28.5C10.3 26.4 6 21.8 6 15.5V8L16 4Z"
            fill="#16A34A"
          />
          <rect x="12" y="15" width="8" height="6.5" rx="1.8" fill="#FFFFFF" />
          <path d="M13.5 15V13C13.5 11.6 14.6 10.5 16 10.5C17.4 10.5 18.5 11.6 18.5 13V15" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      )

    case 'REST API Development':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="7" fill="#0EA5E9" />
          <path
            d="M12.5 10.5C10.8 10.5 10.5 11.8 10.5 13.5C10.5 14.8 9.8 15.8 8.5 16C9.8 16.2 10.5 17.2 10.5 18.5C10.5 20.2 10.8 21.5 12.5 21.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M19.5 10.5C21.2 10.5 21.5 11.8 21.5 13.5C21.5 14.8 22.2 15.8 23.5 16C22.2 16.2 21.5 17.2 21.5 18.5C21.5 20.2 21.2 21.5 19.5 21.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="1.6" fill="#FFFFFF" />
        </svg>
      )

    case 'JWT Authentication':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#0F172A" />
          <path d="M16 6.5V12.5M16 19.5V25.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 11.2L13 14.2M19 17.8L24 20.8" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 11.2L19 14.2M13 17.8L8 20.8" stroke="#FB7185" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.2" fill="#A855F7" />
        </svg>
      )

    case 'WebSocket':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="8" fill="#6366F1" />
          <path d="M9 12H23M23 12L19.5 8.5M23 12L19.5 15.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 20H9M9 20L12.5 16.5M9 20L12.5 23.5" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'Apache Kafka':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="13" cy="16" r="4" stroke="#0F172A" strokeWidth="2.4" />
          <circle cx="13" cy="6.5" r="2.6" stroke="#0F172A" strokeWidth="2.1" />
          <circle cx="13" cy="25.5" r="2.6" stroke="#0F172A" strokeWidth="2.1" />
          <circle cx="22.5" cy="10.5" r="2.6" stroke="#0F172A" strokeWidth="2.1" />
          <circle cx="22.5" cy="21.5" r="2.6" stroke="#0F172A" strokeWidth="2.1" />
          <path d="M13 9.2V12M13 20V22.8M16.4 13.8L20.1 11.8M16.4 18.2L20.1 20.2" stroke="#0F172A" strokeWidth="2" />
        </svg>
      )

    case 'React.js':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#06B6D4" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#06B6D4" strokeWidth="1.9" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="#06B6D4" strokeWidth="1.9" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#06B6D4" strokeWidth="1.9" />
        </svg>
      )

    case 'HTML5':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 4H26L24.2 24.5L16 27.5L7.8 24.5L6 4Z" fill="#E34F26" />
          <path d="M21 9.5H11L11.5 15H20.2L19.6 21L16 22.2L12.4 21L12.1 18" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'CSS3':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 4H26L24.2 24.5L16 27.5L7.8 24.5L6 4Z" fill="#264DE4" />
          <path d="M11 9.5H21L19.8 21L16 22.2L12.2 21L12 18.5M12.5 14.8H20" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'Material UI (MUI)':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M4 9V21L8.5 23.5V15.5L14 19L19.5 15.5V23.5L24 21V9L14 15L4 9Z" fill="#007FFF" />
          <path d="M24 14.5L28 12V21.5L21 25.5V21.5L24 19.8V14.5Z" fill="#0059B2" />
        </svg>
      )

    case 'Axios':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#5A29E4" />
          <path d="M12.5 8V22M12.5 8L9 11.5M12.5 8L16 11.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19.5 24V10M19.5 24L16 20.5M19.5 24L23 20.5" stroke="#C4B5FD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'Redux Toolkit':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M19.5 21.5C22.5 21.2 25 18.6 25 15.4C25 12.1 22.4 9.5 19.2 9.5C15.8 9.5 13 12.3 13 15.7M11.5 10.5C8.6 11.5 7 14.4 7.8 17.5C8.6 20.7 11.9 22.5 15.1 21.7M14.5 24C17.2 25.8 20.9 24.8 22.5 22"
            stroke="#764ABC"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="9.8" r="2" fill="#764ABC" />
          <circle cx="10.2" cy="19.6" r="2" fill="#764ABC" />
          <circle cx="19.6" cy="21.8" r="2" fill="#764ABC" />
        </svg>
      )

    case 'MySQL':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6.5 21C9.5 13.5 15.5 8.5 22 8.5C24.2 8.5 25.6 9.8 25 11.6C24.2 13.8 20.8 14.6 19 16.5C17.8 17.8 18.5 20.8 21.5 22.5"
            stroke="#00758F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="22.3" cy="11" r="1.3" fill="#F29111" />
          <path d="M8 24.5H24" stroke="#F29111" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )

    case 'MongoDB':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4C16 4 23 11 23 18C23 23.2 18.8 26.2 16 27.5C13.2 26.2 9 23.2 9 18C9 11 16 4 16 4Z"
            fill="#10B981"
          />
          <path d="M16 8V29" stroke="#ECFDF5" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      )

    case 'PostgreSQL':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M10 10C10 6.8 12.6 5 16 5C19.4 5 22 6.8 22 10V17.5C22 20.5 19.6 22.5 17.5 22.5V26.5H14.5V22.5C12.4 22.5 10 20.5 10 17.5V10Z"
            fill="#336791"
          />
          <circle cx="13.5" cy="12" r="1.4" fill="#FFFFFF" />
          <circle cx="18.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M16 15.5V23.5" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )

    case 'MS SQL Server':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9" ry="3.5" fill="#DC2626" />
          <path d="M7 8.5V22.5C7 24.4 11 26 16 26C21 26 25 24.4 25 22.5V8.5" fill="#EF4444" fillOpacity="0.22" stroke="#DC2626" strokeWidth="2.1" />
          <path d="M7 15.5C7 17.4 11 19 16 19C21 19 25 17.4 25 15.5" stroke="#DC2626" strokeWidth="2" />
        </svg>
      )

    case 'Maven':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#C71A36" />
          <path d="M8.5 22V10L16 17.5L23.5 10V22" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'Docker':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="11" y="8" width="4" height="3.5" rx="0.8" fill="#0EA5E9" />
          <rect x="16" y="8" width="4" height="3.5" rx="0.8" fill="#0EA5E9" />
          <rect x="6" y="12.5" width="4" height="3.5" rx="0.8" fill="#0EA5E9" />
          <rect x="11" y="12.5" width="4" height="3.5" rx="0.8" fill="#0EA5E9" />
          <rect x="16" y="12.5" width="4" height="3.5" rx="0.8" fill="#0EA5E9" />
          <path
            d="M4.5 17.5H24.5C25.8 15.8 27 14 27 14C27 14 28.5 15.2 28.2 17.2C27.5 22.2 22.8 25.5 15.5 25.5C9.2 25.5 4.8 22.6 4.5 17.5Z"
            fill="#0284C7"
          />
          <circle cx="19.5" cy="20.5" r="1" fill="#FFFFFF" />
        </svg>
      )

    case 'Kubernetes':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,3 27,9 29,21 21,29 11,29 3,21 5,9" fill="#326CE5" />
          <circle cx="16" cy="16.5" r="4.5" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M16 7V12M16 21V25M8.5 12.2L12.2 14.3M19.8 18.7L23.5 20.8M23.5 12.2L19.8 14.3M12.2 18.7L8.5 20.8" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      )

    case 'CI/CD Pipelines':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#0EA5E9" />
          <path
            d="M11 19C8.8 19 7.5 17.6 7.5 16C7.5 14.4 8.8 13 11 13C14 13 18 19 21 19C23.2 19 24.5 17.6 24.5 16C24.5 14.4 23.2 13 21 13C18 13 14 19 11 19Z"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'GitLab':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 27L20.5 14H11.5L16 27Z" fill="#E24329" />
          <path d="M16 27L11.5 14H5L16 27Z" fill="#FC6D26" />
          <path d="M5 14L3.6 18.4C3.4 19 3.6 19.7 4.1 20L16 27L5 14Z" fill="#FCA326" />
          <path d="M5 14H11.5L8.7 5.4C8.5 4.9 7.8 4.9 7.6 5.4L5 14Z" fill="#E24329" />
          <path d="M16 27L20.5 14H27L16 27Z" fill="#FC6D26" />
          <path d="M27 14L28.4 18.4C28.6 19 28.4 19.7 27.9 20L16 27L27 14Z" fill="#FCA326" />
          <path d="M27 14H20.5L23.3 5.4C23.5 4.9 24.2 4.9 24.4 5.4L27 14Z" fill="#E24329" />
        </svg>
      )

    case 'Postman':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#FF6C37" />
          <path d="M10.5 21.5L21 11M21 11H15M21 11V17" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'Swagger':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#85EA2D" />
          <path
            d="M12.2 10.5C10.8 10.5 10.5 11.7 10.5 13.4C10.5 14.7 9.8 15.8 8.6 16C9.8 16.2 10.5 17.3 10.5 18.6C10.5 20.3 10.8 21.5 12.2 21.5M19.8 10.5C21.2 10.5 21.5 11.7 21.5 13.4C21.5 14.7 22.2 15.8 23.4 16C22.2 16.2 21.5 17.3 21.5 18.6C21.5 20.3 21.2 21.5 19.8 21.5"
            stroke="#173647"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="1.5" fill="#173647" />
        </svg>
      )

    case 'Git':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="16" y="3" width="18" height="18" rx="4" transform="rotate(45 16 3)" fill="#F05032" />
          <path d="M12.5 11.5L19.5 18.5M16 15V21" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="16" cy="15" r="2" fill="#FFFFFF" />
          <circle cx="19.5" cy="18.5" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="21" r="2" fill="#FFFFFF" />
        </svg>
      )

    case 'GitHub':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16C3.5 21.5 7.1 26.2 12 27.9C12.6 28 12.8 27.6 12.8 27.3V25.1C9.3 25.9 8.6 23.6 8.6 23.6C8 22.2 7.2 21.8 7.2 21.8C6 21 7.3 21 7.3 21C8.6 21.1 9.3 22.4 9.3 22.4C10.5 24.4 12.3 23.8 13 23.5C13.1 22.7 13.4 22.1 13.8 21.8C11 21.5 8.1 20.4 8.1 15.6C8.1 14.2 8.6 13.1 9.4 12.2C9.3 11.9 8.8 10.6 9.5 8.8C9.5 8.8 10.6 8.5 13 10.1C14 9.8 15 9.7 16 9.7C17 9.7 18 9.8 19 10.1C21.4 8.5 22.5 8.8 22.5 8.8C23.2 10.6 22.7 11.9 22.6 12.2C23.4 13.1 23.9 14.2 23.9 15.6C23.9 20.4 21 21.5 18.2 21.8C18.7 22.2 19.1 23 19.1 24.2V27.3C19.1 27.6 19.3 28 20 27.9C24.9 26.2 28.5 21.5 28.5 16C28.5 9.1 22.9 3.5 16 3.5Z"
            fill="#111827"
          />
        </svg>
      )

    case 'SDLC':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke="#059669" strokeWidth="2.5" strokeDasharray="16 6" />
          <path d="M23 9.5L26 11L24.5 14" stroke="#059669" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="3.5" fill="#10B981" />
        </svg>
      )

    case 'Data Structures':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 9L9.5 16M16 9L22.5 16M9.5 16L6.5 23M9.5 16L13 23M22.5 16L25.5 23" stroke="#047857" strokeWidth="2" />
          <circle cx="16" cy="7.5" r="3" fill="#10B981" />
          <circle cx="9.5" cy="16" r="2.7" fill="#059669" />
          <circle cx="22.5" cy="16" r="2.7" fill="#059669" />
          <circle cx="6.5" cy="23.5" r="2.4" fill="#34D399" />
          <circle cx="13" cy="23.5" r="2.4" fill="#34D399" />
          <circle cx="25.5" cy="23.5" r="2.4" fill="#34D399" />
        </svg>
      )

    case 'Agile / Scrum':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M10 21C7.2 21 5 18.8 5 16C5 13.2 7.2 11 10 11C13 11 15 13.5 15 16C15 18.8 17.2 21 20 21H26" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M23.5 18L27 21L23.5 24" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'Generative AI (Gen AI)':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`genai-${uid}`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            d="M15 4L17.4 12.6L26 15L17.4 17.4L15 26L12.6 17.4L4 15L12.6 12.6L15 4Z"
            fill={`url(#genai-${uid})`}
          />
          <path d="M24 5L24.9 8.1L28 9L24.9 9.9L24 13L23.1 9.9L20 9L23.1 8.1L24 5Z" fill="#38BDF8" />
        </svg>
      )

    case 'OpenAI API (LLM)':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#10A37F" />
          <path
            d="M16 9.5L21.5 12.7V19.1L16 22.3L10.5 19.1V12.7L16 9.5Z"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />
        </svg>
      )

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="7" fill="#1D63DC" />
          <circle cx="16" cy="16" r="4.5" fill="#FFFFFF" />
        </svg>
      )
  }
}
