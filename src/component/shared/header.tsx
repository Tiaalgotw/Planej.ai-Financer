import { Clock, Globe2, SunMoon, TrendingUp, Wallet } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme'
import { useLanguage } from '../../languages/useLanguage'
import type { Language } from '../../languages/languageContext'
import { Button } from './button'

const languages: Language[] = ['en-US', 'pt-BR', 'ja-JP']

const languageLabels: Record<Language, string> = {
  'en-US': 'EN',
  'pt-BR': 'PT',
  'ja-JP': '日本語',
}

export default function Header() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()

  const cycleLanguage = () => {
    const currentIndex = languages.indexOf(language)
    const nextIndex = (currentIndex + 1) % languages.length
    setLanguage(languages[nextIndex])
  }

  return (
    <header className="border-b border-(--border) px-6 py-3">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary flex h-9 w-9 items-center justify-center rounded-full">
            <Wallet size={20} className="text-primary-foreground" />
          </div>
          <span className="text-lg">
            <span className="text-muted-foreground font-medium">Planej</span>
            <span className="font-extrabold">.ai</span>
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <Button
            variant="secondary"
            icon={TrendingUp}
            onClick={() => void navigate('/')}
          >
            <span className="hidden sm:inline">{t('common.simulate')}</span>
          </Button>
          <Button
            variant="ghost"
            icon={Clock}
            onClick={() => void navigate('/historic')}
          >
            <span className="hidden sm:inline">{t('common.history')}</span>
          </Button>
          <Button
            variant="ghost"
            icon={Globe2}
            onClick={cycleLanguage}
            aria-label={`Language: ${languageLabels[language]}`}
          >
            <span className="hidden sm:inline">{languageLabels[language]}</span>
          </Button>
          <Button
            variant="ghost"
            icon={SunMoon}
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            <span className="hidden sm:inline">
              {theme === 'light' ? t('common.darkMode') : t('common.lightMode')}
            </span>
          </Button>
        </div>
      </nav>
    </header>
  )
}
