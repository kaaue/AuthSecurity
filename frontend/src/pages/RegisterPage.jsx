// src/pages/RegisterPage.jsx
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/authService'
import LangToggle from '../components/LangToggle'

export default function RegisterPage() {
  const { t } = useLang()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm()

  const passwordValue = watch('password')

  const onSubmit = async (data) => {
    setApiError('')
    setLoading(true)
    try {
      const res = await authService.register(data)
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
          Crie sua conta e comece a usar o sistema agora mesmo.
        </p>
        <p className="panel-author">Walyson Kaue Garbo</p>
        <div className="panel-dots">
          <div className="panel-dot" />
          <div className="panel-dot active" />
          <div className="panel-dot" />
        </div>
      </div>

      {/* ── Right Form ── */}
      <div className="auth-form-side">
        <LangToggle />

        <div className="auth-card">
          <div className="auth-card-header">
            <h1>{t('registerTitle')}</h1>
            <p>{t('registerSubtitle')}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Full Name */}
            <div className="field">
              <label htmlFor="fullName">{t('fullName')}</label>
              <input
                id="fullName"
                type="text"
                placeholder={t('fullNamePlaceholder')}
                className={errors.fullName ? 'error-input' : ''}
                {...register('fullName', {
                  required: t('fullNameRequired'),
                  minLength: { value: 2, message: t('fullNameMin') }
                })}
              />
              {errors.fullName && (
                <span className="field-error">⚠ {errors.fullName.message}</span>
              )}
            </div>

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

            {/* Confirm Password */}
            <div className="field">
              <label htmlFor="confirmPassword">{t('confirmPassword')}</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder={t('confirmPasswordPlaceholder')}
                className={errors.confirmPassword ? 'error-input' : ''}
                {...register('confirmPassword', {
                  required: t('confirmPasswordRequired'),
                  validate: (val) =>
                    val === passwordValue || t('passwordsMismatch')
                })}
              />
              {errors.confirmPassword && (
                <span className="field-error">⚠ {errors.confirmPassword.message}</span>
              )}
            </div>

            {/* API Error */}
            {apiError && <div className="api-error">⚠ {apiError}</div>}

            {/* Submit */}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading && <span className="spinner" />}
              {loading ? t('registerLoading') : t('registerButton')}
            </button>
          </form>

          <p className="auth-footer">
            {t('hasAccount')}{' '}
            <Link to="/login">{t('backToLogin')}</Link>
          </p>
        </div>
      </div>
    </div>
  )
}