import { GalleryModalProvider } from '../context/GalleryModalContext'
import { GalleryModal } from './GalleryModal'
import { Languages } from 'lucide-react'
import { getT, type Locale } from '../i18n/config'
import { getOptimizedImageSources } from '../utils/imageOptimization'
import { CONTACT_EMAIL } from './ContactEmailLink'
// Removed Sparkles icon in favor of a static logo image

type Props = {
  children: string | JSX.Element | JSX.Element[];
  title?: string;
  currentPath: string;
  locale?: Locale;
}

export function Layout({ children, title = 'My Portfolio & Blog', currentPath, locale = 'ja' }: Props) {
  const t = getT(locale)
  const logoSources = getOptimizedImageSources('/images/logos/logo_with_frame_and_shadow.png')
  const footerLinks = [
    { href: '/privacy', label: locale === 'ja' ? 'プライバシーポリシー' : 'Privacy Policy' },
    { href: '/terms', label: locale === 'ja' ? '利用規約' : 'Terms of Use' },
    { href: '/guidelines', label: locale === 'ja' ? 'ガイドライン' : 'Guidelines' },
  ]

  // 言語パラメータを保持したURLを生成するヘルパー関数
  const addLangParam = (path: string) => {
    if (locale === 'ja') return path // デフォルトが日本語の場合はパラメータ不要
    return `${path}?lang=${locale}`
  }

  const getLinkClass = (path: string, isBlog = false) => {
    const clean = currentPath.split(/[?#]/)[0].replace(/\/$/, '');
    const isActive = isBlog
      ? clean === path || clean.startsWith(`${path}/`)
      : clean === path;
    return isActive ? 'site-nav-link--active' : '';
  };
  const isPathIn = (paths: string[]) => paths.some((p) => {
    const clean = currentPath.split(/[?#]/)[0].replace(/\/$/, '');
    return clean === p || clean.startsWith(`${p}/`)
  })
  // トップページだけヘッダーをヒーローに重ねる
  const cleanPath = currentPath.split(/[?#]/)[0].replace(/\/$/, '')
  const socialLinks = t('home:social.links', { returnObjects: true }) as Array<{ label: string; handle: string; note?: string }>
  const socialUrls = ['https://x.com/tegnike', 'https://x.com/ai_nikechan', 'https://discord.gg/nikechan', 'https://www.youtube.com/@nikechan']
  const isAboutActive = isPathIn(['/about', '/developer'])
  const isCreateActive = isPathIn(['/tutorials', '/guidelines'])
  const isActivityActive = isPathIn(['/updates', '/ai-news', '/dev-blog', '/activities'])

  return (
    <GalleryModalProvider>
      <header className={`site-header ${cleanPath === '' ? 'site-header--overlay' : ''}`} data-site-header>
        <div className="site-header__inner">
          <div className="site-header__brand">
            <a href={addLangParam("/")} className="site-header__logo" aria-label="Nike Chan - Official Website">
              <img
                src={logoSources?.src ?? "/images/logos/logo_with_frame_and_shadow.png"}
                srcSet={logoSources?.srcSet}
                sizes="151px"
                alt="Nike Chan Logo"
                decoding="async"
                loading="eager"
              />
            </a>
          </div>

          <nav className="site-nav">
            {/* About: AI Nike-chan / developer */}
            <div className="relative" data-header-dropdown>
              <button
                id="about-menu-trigger"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-controls="about-menu"
                className={`site-nav-link site-nav-link--button ${isAboutActive ? 'site-nav-link--active' : ''}`}
                type="button"
                data-header-dropdown-trigger
              >
                {t('navigation:about')}
              </button>
              <div
                id="about-menu"
                role="menu"
                aria-labelledby="about-menu-trigger"
                className="site-nav-menu hidden"
                data-header-dropdown-menu
              >
                <a href={addLangParam('/about')} role="menuitem" className={getLinkClass('/about')}>{t('navigation:aiNikechan')}</a>
                <a href={addLangParam('/developer')} role="menuitem" className={getLinkClass('/developer', true)}>{t('navigation:nikeDeveloper')}</a>
              </div>
            </div>

            {/* Character */}
            <a
              href={addLangParam("/characters")}
              className={`site-nav-link ${getLinkClass("/characters", true)}`}
            >
              {t('navigation:character')}
            </a>

            {/* Gallery (covers /gallery/*) */}
            <a
              href={addLangParam("/gallery")}
              className={`site-nav-link ${getLinkClass("/gallery", true)}`}
            >
              {t('navigation:gallery')}
            </a>

            {/* Creation guides */}
            <div className="relative" data-header-dropdown>
              <button
                id="create-menu-trigger"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-controls="create-menu"
                className={`site-nav-link site-nav-link--button ${isCreateActive ? 'site-nav-link--active' : ''}`}
                type="button"
                data-header-dropdown-trigger
              >
                {t('navigation:create')}
              </button>
              <div
                id="create-menu"
                role="menu"
                aria-labelledby="create-menu-trigger"
                className="site-nav-menu hidden"
                data-header-dropdown-menu
              >
                <a href={addLangParam('/tutorials')} role="menuitem" className={getLinkClass('/tutorials', true)}>{t('navigation:tutorial')}</a>
                <a href={addLangParam('/guidelines')} role="menuitem" className={getLinkClass('/guidelines', true)}>{t('navigation:guidelines')}</a>
              </div>
            </div>

            {/* Public activity */}
            <div className="relative" data-header-dropdown>
              <button
                id="activity-menu-trigger"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-controls="activity-menu"
                className={`site-nav-link site-nav-link--button ${isActivityActive ? 'site-nav-link--active' : ''}`}
                type="button"
                data-header-dropdown-trigger
              >
                {t('navigation:activity')}
              </button>
              <div
                id="activity-menu"
                role="menu"
                aria-labelledby="activity-menu-trigger"
                className="site-nav-menu hidden"
                data-header-dropdown-menu
              >
                <a href={addLangParam("/updates")} role="menuitem" className={getLinkClass('/updates', true)}>{t('navigation:news')}</a>
                <a href={addLangParam("/ai-news")} role="menuitem" className={getLinkClass('/ai-news', true)}>{t('navigation:aiCharacterNews')}</a>
                <a href={addLangParam("/dev-blog")} role="menuitem" className={getLinkClass('/dev-blog', true)}>{t('navigation:articles')}</a>
                <a href={addLangParam("/activities")} role="menuitem" className={getLinkClass('/activities', true)}>{t('navigation:activities')}</a>
              </div>
            </div>

            {/* Language Switcher */}
            <button
              id="language-switcher"
              data-current-locale={locale}
              className="site-header__lang"
              aria-label={`Current language: ${locale === 'ja' ? 'Japanese' : 'English'}. Click to switch to ${locale === 'ja' ? 'English' : 'Japanese'}`}
            >
              <Languages className="h-5 w-5" />
              <span className="text-sm">{locale === 'ja' ? 'JA' : 'EN'}</span>
            </button>
          </nav>

          <div className="site-header__mobile-actions">
            {/* Mobile Language Switcher */}
            <button
              id="mobile-language-switcher"
              data-current-locale={locale}
              className="site-header__mobile-button"
              aria-label={`Current language: ${locale === 'ja' ? 'Japanese' : 'English'}. Click to switch to ${locale === 'ja' ? 'English' : 'Japanese'}`}
            >
              <Languages className="h-4 w-4" />
              <span>{locale === 'ja' ? 'JA' : 'EN'}</span>
            </button>

            <button id="mobile-menu-button" aria-controls="mobile-menu" aria-expanded="false" className="site-header__mobile-button">
              {t('navigation:menu')}
            </button>
          </div>

          {/* Mobile dropdown menu */}
          <div
            id="mobile-menu"
            className="site-mobile-menu hidden"
          >
            <div className="site-mobile-menu__panel">
              <a href={addLangParam("/")} className={`site-mobile-menu__primary-link ${getLinkClass('/')}`}>{t('navigation:home')}</a>
              <a href={addLangParam("/about")} className={`site-mobile-menu__primary-link ${getLinkClass('/about')}`}>{t('navigation:mobileAbout')}</a>
              <a href={addLangParam("/developer")} className={`site-mobile-menu__primary-link ${getLinkClass('/developer', true)}`}>{t('navigation:mobileDeveloper')}</a>
              <a href={addLangParam("/characters")} className={`site-mobile-menu__primary-link ${getLinkClass('/characters', true)}`}>{t('navigation:character')}</a>
              <a href={addLangParam("/gallery")} className={`site-mobile-menu__primary-link ${getLinkClass('/gallery', true)}`}>{t('navigation:gallery')}</a>
              <a href={addLangParam("/tutorials")} className={`site-mobile-menu__primary-link ${getLinkClass('/tutorials', true)}`}>{t('navigation:tutorial')}</a>
              <a href={addLangParam("/guidelines")} className={`site-mobile-menu__primary-link ${getLinkClass('/guidelines', true)}`}>{t('navigation:guidelines')}</a>
              <a href={addLangParam("/updates")} className={`site-mobile-menu__primary-link ${getLinkClass('/updates', true)}`}>{t('navigation:news')}</a>
              <a href={addLangParam("/ai-news")} className={`site-mobile-menu__primary-link ${getLinkClass('/ai-news', true)}`}>{t('navigation:aiCharacterNews')}</a>
              <a href={addLangParam("/dev-blog")} className={`site-mobile-menu__primary-link ${getLinkClass('/dev-blog', true)}`}>{t('navigation:articles')}</a>
              <a href={addLangParam("/activities")} className={`site-mobile-menu__primary-link ${getLinkClass('/activities', true)}`}>{t('navigation:activities')}</a>
            </div>
          </div>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="site-shell">
          <div className="site-footer__top">
            <div>
              <img
                className="site-footer__logo"
                src={logoSources?.src ?? "/images/logos/logo_with_frame_and_shadow.png"}
                srcSet={logoSources?.srcSet}
                sizes="260px"
                alt="Nike Chan Logo"
                loading="lazy"
                decoding="async"
              />
              <p className="site-footer__lead">{t('home:footer.lead')}</p>
            </div>
            <div>
              <h2 className="site-footer__heading">{t('home:footer.follow')}</h2>
              <ul className="site-footer__list">
                {socialLinks.map((link, index) => (
                  <li key={`${link.label}-${link.handle}`}>
                    <a href={socialUrls[index]} target="_blank" rel="noopener noreferrer">{link.label}</a>
                    <small>{link.handle}{link.note ? `（${link.note}）` : ''}</small>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="site-footer__heading">{t('home:footer.contact')}</h2>
              <ul className="site-footer__list">
                <li><a href="https://nikechan.fanbox.cc/" target="_blank" rel="noopener noreferrer">{t('home:support.fanbox.cta')}</a></li>
                <li><a href={addLangParam('/sponsor')}>{locale === 'ja' ? 'ニュース配信のスポンサー募集' : 'Sponsor our news streams'}</a></li>
                <li><a href="https://x.com/tegnike" target="_blank" rel="noopener noreferrer">{t('home:footer.xDm')}</a></li>
                <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              </ul>
            </div>
          </div>
          <div className="site-footer__bottom">
            <p>{t('common:copyright')}</p>
            <nav aria-label={locale === 'ja' ? 'フッターリンク' : 'Footer links'}>
              {footerLinks.map((link) => (
                <a key={link.href} href={addLangParam(link.href)}>{link.label}</a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      <GalleryModal />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    </GalleryModalProvider>
  )
}
