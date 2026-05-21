import { useRef } from 'react'
import {
  IconLayoutDashboard,
  IconTruckDelivery,
  IconPackage,
  IconUsers,
  IconBuildingStore,
  IconChartLine,
} from '@tabler/icons-react'

interface NavItem { label: string; href: string; icon: React.ReactNode; active?: boolean }

const navItems: NavItem[] = [
  { label: 'Dashboard',       href: '/',                    icon: <IconLayoutDashboard  size={16} stroke={1.6} />, active: true },
  { label: 'Entregas',        href: '/entregas/',           icon: <IconTruckDelivery    size={16} stroke={1.6} /> },
  { label: 'Produtos',        href: '/produtos/',           icon: <IconPackage          size={16} stroke={1.6} /> },
]
const navCadastros: NavItem[] = [
  { label: 'Clientes',        href: '/clientes/',           icon: <IconUsers            size={16} stroke={1.6} /> },
  { label: 'Transportadoras', href: '/transportadoras/',    icon: <IconBuildingStore    size={16} stroke={1.6} /> },
]
const navAI: NavItem[] = [
  { label: 'Previsões',       href: '/previsoes/',          icon: <IconChartLine        size={16} stroke={1.6} /> },
]

function NavLink({ item }: { item: NavItem }) {
  const ref = useRef<HTMLAnchorElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el) return
    const r = document.createElement('span')
    r.className = 'ripple'
    const rect = el.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`
    el.appendChild(r)
    r.addEventListener('animationend', () => r.remove())
  }

  return (
    <a
      ref={ref}
      href={item.href}
      className={`nav-item${item.active ? ' active' : ''}`}
      onClick={handleClick}
    >
      {item.icon}
      {item.label}
    </a>
  )
}

export function Sidebar() {
  return (
    <nav className="sidebar">
      <p className="nav-section">Geral</p>
      {navItems.map(i => <NavLink key={i.label} item={i} />)}
      <p className="nav-section">Cadastros</p>
      {navCadastros.map(i => <NavLink key={i.label} item={i} />)}
      <p className="nav-section">IA</p>
      {navAI.map(i => <NavLink key={i.label} item={i} />)}
    </nav>
  )
}
