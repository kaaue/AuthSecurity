// src/pages/DashboardPage.jsx
import { useNavigate } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import LangToggle from '../components/LangToggle'

export default function DashboardPage() {
  const { t } = useLang()
  const { auth, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="dashboard-layout">
      {/* ── Top Bar ── */}
      <header className="dashboard-topbar">
        <span className="topbar-logo">Auth</span>
        <div className="topbar-right">
          <LangToggle />
          <button className="btn-logout" onClick={handleLogout}>
            {t('dashboardLogout')}
          </button>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="dashboard-content">
        <div className="dashboard-greeting">
          <h1>
            {t('dashboardWelcome')},{' '}
            <span>{auth?.user?.fullName ?? 'User'}</span> 👋
          </h1>
          <p>{t('dashboardSubtitle')}</p>
        </div>

        {/* Info Cards */}
        <div className="info-grid">
          <div className="info-card">
            <p className="info-card-label">{t('dashboardEmail')}</p>
            <p className="info-card-value">{auth?.user?.email}</p>
          </div>

          <div className="info-card">
            <p className="info-card-label">{t('dashboardRole')}</p>
            <p className="info-card-value">
              <span className="role-badge">{auth?.user?.role}</span>
            </p>
          </div>
        </div>

        {/* JWT Token */}
        <div className="token-card">
          <p className="info-card-label">{t('dashboardToken')}</p>
          <p className="token-value">{auth?.token}</p>
          <p className="token-hint">🔒 {t('dashboardTokenHint')}</p>
        </div>
      </main>
    </div>
  )
}
