import type { CSSProperties } from 'react'

type Props = { name: string; role: string; color: string; initials: string }
export function DeveloperAvatar({ name, role, color, initials }: Props) {
  return <div className="developer-avatar"><div className="avatar-orb" style={{ '--avatar': color } as CSSProperties}><span>{initials}</span><i /></div><div><strong>{name}</strong><small>{role}</small></div></div>
}
