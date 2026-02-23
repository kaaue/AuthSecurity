// src/pages/LoginPage.jsx
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/authService'
import LangToggle from '../components/LangToggle'

export default function LoginPage() {
  const { t } = useLang()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const onSubmit = async (data) => {
    setApiError('')
    setLoading(true)
    try {
      const res = await authService.login(data)
      login(res.data.token, res.data.user)
      navigate('/dashboard')
    } catch (err) {
      const msg = err.response?.data?.message || t('errorNetwork')
      setApiError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-layout">
      {/* ── Left Panel ── */}
      <div className="auth-panel">
        <div className="panel-orb" />
        <p className="panel-logo">AuthApp</p>
        <p className="panel-tagline">
          Segurança e simplicidade para o seu sistema de autenticação.
        </p>
        <p className="panel-author">Walyson Kaue Garbo</p>
        <div className="panel-dots">
          <div className="panel-dot active" />
          <div className="panel-dot" />
          <div className="panel-dot" />
        </div>
      </div>

      {/* ── Right Form ── */}
      <div className="auth-form-side">
        <LangToggle />

        <div className="auth-card">
          <div className="auth-card-header">
            <h1>{t('loginTitle')}</h1>
            <p>{t('loginSubtitle')}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Email */}
            <div className="field">
              <label htmlFor="email">{t('email')}</label>
              <input
                id="email"
                type="email"
                placeholder={t('emailPlaceholder')}
                className={errors.email ? 'error-input' : ''}
                {...register('email', {
                  required: t('emailRequired'),
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: t('emailInvalid')
                  }
                })}
              />
              {errors.email && (
                <span className="field-error">⚠ {errors.email.message}</span>
              )}
            </div>

            {/* Password */}
            <div className="field">
              <label htmlFor="password">{t('password')}</label>
              <input
                id="password"
                type="password"
                placeholder={t('passwordPlaceholder')}
                className={errors.password ? 'error-input' : ''}
                {...register('password', {
                  required: t('passwordRequired'),
                  minLength: { value: 8, message: t('passwordMin') }
                })}
              />
              {errors.password && (
                <span className="field-error">⚠ {errors.password.message}</span>
              )}
            </div>

            {/* API Error */}
            {apiError && <div className="api-error">⚠ {apiError}</div>}

            {/* Submit */}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading && <span className="spinner" />}
              {loading ? t('loginLoading') : t('loginButton')}
            </button>
          </form>

          <p className="auth-footer">
            {t('noAccount')}{' '}
            <Link to="/register">{t('createAccount')}</Link>
          </p>
        </div>
      </div>
    </div>
  )
}