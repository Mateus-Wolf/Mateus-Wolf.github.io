import { useTranslation } from 'react-i18next'

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />
  </svg>
)

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const ArrowDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
)

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Avatar */}
          <div className="flex-shrink-0 animate-fade-in-up delay-100">
            <div className="avatar-ring">
              <div className="rounded-full overflow-hidden w-44 h-44 lg:w-56 lg:h-56">
                <img
                  src="/fotoPerfil.png"
                  alt="Mateus Wolf"
                  className="w-full h-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            {/* Floating bot badge */}
            <div
              className="mt-4 flex justify-center"
              style={{ animation: 'float 4s ease-in-out infinite 1s' }}
            >
              <span className="vibe-badge text-xs">
                <span>🤖</span>
                <span>AI-Assisted</span>
              </span>
            </div>
          </div>

          {/* Text content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
            <p
              className="text-sm font-medium tracking-widest uppercase animate-fade-in-up delay-200"
              style={{ color: 'var(--accent-primary)' }}
            >
              {t('hero.greeting')}
            </p>

            <h1
              className="font-heading font-black animate-fade-in-up delay-300"
              style={{
                fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                lineHeight: '1.05',
                color: 'var(--text-primary)',
              }}
            >
              <span className="gradient-text">{t('hero.name')}</span>
            </h1>

            <p
              className="font-heading font-semibold text-xl lg:text-2xl animate-fade-in-up delay-400"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('hero.role')}
            </p>

            <p
              className="max-w-lg text-base leading-relaxed animate-fade-in-up delay-500"
              style={{ color: 'var(--text-muted)' }}
            >
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-2 animate-fade-in-up delay-600">
              <a
                id="hero-cta-projects"
                href="#projects"
                className="glass-btn-accent px-6 py-2.5 text-sm font-semibold"
              >
                {t('hero.cta_projects')}
              </a>
              <a
                id="hero-cta-github"
                href="https://github.com/Mateus-Wolf"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                <GitHubIcon />
                {t('hero.cta_github')}
              </a>
              <a
                id="hero-cta-linkedin"
                href="https://www.linkedin.com/in/mateus-pedrini-wolf-b3b1b927b"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                <LinkedInIcon />
                {t('hero.cta_linkedin')}
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: 'var(--text-muted)', animation: 'float 2.5s ease-in-out infinite' }}
        >
          <ArrowDownIcon />
        </div>
      </div>
    </section>
  )
}
