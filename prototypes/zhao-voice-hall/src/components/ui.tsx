import type { ReactNode } from 'react'
import type { User } from '../data/mock'

export function Avatar({
  user,
  size = 'md',
  className = '',
}: {
  user?: Pick<User, 'avatar' | 'name'> | null
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}) {
  if (!user) {
    return <div className={`avatar ${size} ${className}`} style={{ opacity: 0.4 }} />
  }
  return <img className={`avatar ${size} ${className}`} src={user.avatar} alt={user.name} />
}

export function IconBtn({
  children,
  onClick,
  title,
}: {
  children: ReactNode
  onClick?: () => void
  title?: string
}) {
  return (
    <button className="icon-btn" onClick={onClick} title={title} type="button">
      {children}
    </button>
  )
}

export function BottomNav({
  active,
  onChange,
}: {
  active: 'home' | 'square' | 'messages' | 'profile'
  onChange: (k: 'home' | 'square' | 'messages' | 'profile') => void
}) {
  const items = [
    { key: 'home' as const, icon: '🎙', label: '大厅' },
    { key: 'square' as const, icon: '✨', label: '广场' },
    { key: 'messages' as const, icon: '💬', label: '消息' },
    { key: 'profile' as const, icon: '我', label: '我的' },
  ]
  return (
    <nav className="bottom-nav">
      {items.map((it) => (
        <button
          key={it.key}
          className={`nav-item ${active === it.key ? 'active' : ''}`}
          onClick={() => onChange(it.key)}
          type="button"
        >
          <span className="icon">{it.icon}</span>
          {it.label}
        </button>
      ))}
    </nav>
  )
}

export function Wave() {
  return (
    <span className="wave" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  )
}
