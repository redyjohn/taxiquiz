function UiIcon({ name }) {
  const common = {
    className: 'ui-icon',
    viewBox: '0 0 24 24',
    width: '24',
    height: '24',
    'aria-hidden': 'true',
    focusable: 'false',
  }

  if (name === 'taxi') {
    return (
      <svg {...common}>
        <path d="M5 16h14l-1.2-5.2A2 2 0 0 0 15.86 9H8.14a2 2 0 0 0-1.94 1.8L5 16Z" />
        <path d="M7 16v2M17 16v2M4 16h16" />
        <circle cx="8" cy="16" r="1.2" />
        <circle cx="16" cy="16" r="1.2" />
        <path d="M9 9 10 6h4l1 3" />
      </svg>
    )
  }

  if (name === 'book') {
    return (
      <svg {...common}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5Z" />
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      </svg>
    )
  }

  if (name === 'practice') {
    return (
      <svg {...common}>
        <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
        <path d="M13 6.5 16.5 10" />
      </svg>
    )
  }

  if (name === 'library') {
    return (
      <svg {...common}>
        <path d="M5 4h4v16H5zM10 4h4v16h-4zM16 6h3v14h-3z" />
      </svg>
    )
  }

  if (name === 'notes') {
    return (
      <svg {...common}>
        <path d="M7 3h8l4 4v14H7z" />
        <path d="M15 3v4h4M9 12h6M9 16h6" />
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    )
  }

  return null
}

export default UiIcon
