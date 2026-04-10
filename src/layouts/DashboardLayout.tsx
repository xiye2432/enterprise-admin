import { NavLink, Outlet } from 'react-router-dom'

const nav = [
  { to: '/members', label: '会员管理', icon: 'M' },
  { to: '/appointments', label: '预约管理', icon: 'A' },
  { to: '/orders', label: '订单管理', icon: 'O' },
  { to: '/employees', label: '员工管理', icon: 'E' },
  { to: '/statistics', label: '数据统计', icon: 'S' },
] as const

export function DashboardLayout() {
  return (
    <div className="shell">
      <aside className="sidebar" aria-label="主导航">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <div>
            <div className="brand-title">企管后台</div>
            <div className="brand-sub">Enterprise Console</div>
          </div>
        </div>
        <nav className="side-nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                'side-link' + (isActive ? ' side-link--active' : '')
              }
            >
              <span className="side-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <span className="muted">演示数据 · 本地前端</span>
        </div>
      </aside>
      <div className="main-wrap">
        <header className="topbar">
          <h1 className="page-title">企业管理系统</h1>
          <div className="topbar-actions">
            <span className="badge">管理员</span>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
