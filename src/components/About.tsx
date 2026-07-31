import { useTranslation } from 'react-i18next'

interface StackCategory {
  title: string
  items: string[]
}

interface StackObj {
  frontend?: StackCategory
  backend?: StackCategory
  tools?: StackCategory
  qa?: StackCategory
}

export default function About() {
  const { t } = useTranslation()

  const goals = t('about.goals', { returnObjects: true }) as string[]
  const stack = t('about.stack', { returnObjects: true }) as StackObj

  const stackCategories = stack && typeof stack === 'object' ? Object.values(stack) : []

  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-14">
          <h2 className="section-title animate-fade-in-up">{t('about.section_title')}</h2>
          <div className="section-divider animate-fade-in-up delay-100" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Bio & Career Objectives Column */}
          <div className="flex flex-col gap-6 animate-fade-in-up delay-200">
            {/* Bio Card */}
            <div className="glass-card p-8 flex flex-col gap-5">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent-primary)' }} />
                <div className="w-2.5 h-2.5 rounded-full opacity-60" style={{ background: 'var(--accent-secondary)' }} />
                <div className="w-2.5 h-2.5 rounded-full opacity-30" style={{ background: 'var(--text-muted)' }} />
              </div>

              <p className="text-base leading-relaxed text-gray-300">
                {t('about.bio_1')}
              </p>

              {/* AI Highlight */}
              <div
                className="mt-2 rounded-xl p-4 flex items-start gap-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(52,211,153,0.05))',
                  border: '1px solid rgba(16,185,129,0.2)',
                }}
              >
                <span className="text-2xl flex-shrink-0">🤖</span>
                <div>
                  <p className="text-sm font-semibold font-heading mb-1" style={{ color: 'var(--accent-primary)' }}>
                    AI-assisted Development
                  </p>
                  <p className="text-xs leading-relaxed text-gray-400">
                    Prototipação e boilerplate acelerados com suporte de IA sob revisão técnica humana.
                  </p>
                </div>
              </div>
            </div>

            {/* Career Goal / What I'm Looking For Card */}
            <div
              className="glass-card p-6 flex flex-col gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.05), rgba(20, 20, 30, 0.8))',
                border: '1px solid rgba(34, 197, 94, 0.2)',
              }}
            >
              <h3 className="font-heading font-semibold text-green-400 text-base flex items-center gap-2">
                {t('about.goals_title')}
              </h3>

              <div className="flex flex-col gap-2 mt-1">
                {Array.isArray(goals) && goals.map((goal, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-200">
                    <span className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      ✓
                    </span>
                    <span>{goal}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🎓', label: 'UNICESUSC', sub: 'Tecnólogo ADS' },
                { icon: '🧪', label: 'QA Manual', sub: 'Testes & Qualidade' },
                { icon: '📍', label: 'Florianópolis', sub: 'SC, Brasil 🇧🇷' },
                { icon: '💼', label: 'Open to work', sub: 'QA (Profissional) | Dev (Estudos)' },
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
                    <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {item.label}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Categorized Skills Panel */}
          <div className="glass-card p-8 animate-fade-in-up delay-300 flex flex-col gap-6">
            <h3 className="font-heading font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
              {t('about.skills_title')}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {stackCategories.map((category: StackCategory, idx: number) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl flex flex-col gap-3"
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  <h4 className="font-heading font-semibold text-sm text-white">
                    {category.title}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {category.items?.map((item: string, itemIdx: number) => (
                      <span key={itemIdx} className="skill-tag text-xs">
                        {item}
                      </span>
                    ))}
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
