// src/components/LangToggle.jsx
import { useLang } from '../context/LanguageContext'

export default function LangToggle() {
  const { lang, toggleLang } = useLang()

  return (
    <button className="lang-toggle" onClick={toggleLang} title="Change language">
      <span className={lang === 'pt' ? 'active' : ''}>PT</span>
      <span className="divider">|</span>
      <span className={lang === 'en' ? 'active' : ''}>EN</span>
    </button>
  )
}
