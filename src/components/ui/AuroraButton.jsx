// AuroraButton — flat CSS classes, no nested spans, no JS hover
export function AuroraButton({ children, href, onClick, target, rel, variant = 'primary', style, type, className = '' }) {
  const cls = `${variant === 'primary' ? 'aptux-btn--primary' : 'aptux-btn--secondary'} ${className}`

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={cls} style={style}>
        {children}
      </a>
    )
  }
  return (
    <button onClick={onClick} type={type || 'button'} className={cls} style={style}>
      {children}
    </button>
  )
}
