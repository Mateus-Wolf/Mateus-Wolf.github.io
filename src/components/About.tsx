import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()

  const skills = t('about.skills', { returnObjects: true }) as string[]

  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-14">
          <h2 className="section-title animate-fade-in-up">{t('about.section_title')}</h2>
          <div className="section-divider animate-fade-in-up delay-100" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Bio card */}
          <div className="glass-card p-8 flex flex-col gap-5 animate-fade-in-up delay-200">
            {/* Decorative top bar */}
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--accent-primary)' }}
              />
              <div
                className="w-2 h-2 rounded-full opacity-60"
                style={{ background: 'var(--accent-secondary)' }}
              />
              <div
                className="w-2 h-2 rounded-full opacity-30"
                style={{ background: 'var(--accent-secondary)' }}
              />
            </div>

            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('about.bio_1')}
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('about.bio_2')}
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('about.bio_3')}
            </p>

            {/* AI highlight box */}
            <div
              className="mt-2 rounded-xl p-4 flex items-start gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(168,85,247,0.08), rgba(192,132,252,0.05))',
                border: '1px solid rgba(168,85,247,0.2)',
              }}
            >
              <span className="text-2xl flex-shrink-0">🤖</span>
              <div>
                <p
                  className="text-sm font-semibold font-heading mb-1"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Vibe Coding + AI Agents
                </p>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Claude · Codex · Gemini
                </p>
              </div>
            </div>
          </div>

          {/* Skills panel */}
          <div className="glass-card p-8 animate-fade-in-up delay-300">
            <h3
              className="font-heading font-semibold text-lg mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('about.skills_title')}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, idx) => (
                <span key={idx} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>

            {/* Info grid */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: '🎓', label: 'UNICESUSC', sub: 'Tecnólogo ADS' },
                { icon: '🧪', label: 'QA Manual', sub: 'Testes' },
                { icon: '📍', label: 'Florianópolis', sub: 'SC, Brasil 🇧🇷' },
                { icon: '💼', label: 'Open to work', sub: 'QA / Dev' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl p-4 flex items-center gap-3 transition-all"
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p
                      className="text-xs font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
