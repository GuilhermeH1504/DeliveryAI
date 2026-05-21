import { IconBell, IconSettings } from '@tabler/icons-react'
import { showToast } from './Toast'

interface Props { username?: string }

export function Topbar({ username = 'Admin' }: Props) {
  const initial = username.charAt(0).toUpperCase()

  return (
    <header className="topbar">
      <a href="/" className="logo">
        <div className="logo-dot" />
        DeliveryAI
      </a>
      <div className="topbar-right">
        <button
          className="topbar-icon"
          onClick={() => showToast('Nenhuma notificação nova.', 'bell')}
          title="Notificações"
        >
          <IconBell size={18} stroke={1.6} />
        </button>
        <button className="topbar-icon" title="Configurações">
          <IconSettings size={18} stroke={1.6} />
        </button>
        <div className="user-chip">
          <div className="user-avatar">{initial}</div>
          {username}
        </div>
      </div>
    </header>
  )
}
