import { useTranslation } from 'react-i18next'

interface ProcessStep {
  number: string
  title: string
  desc: string
}

export default function AIWorkflow() {
  const { t } = useTranslation()

  const steps = t('ai_workflow.steps', { returnObjects: true }) as ProcessStep[]

  return (
    <section id="ai-workflow" className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(52,211,153,0.08))', border: '1px solid rgba(16,185,129,0.3)', color: 'var(--accent-secondary)' }}>
            <span>🤖</span>
            <span>{t('ai_workflow.section_subtitle')}</span>
          </div>
          <h2 className="section-title animate-fade-in-up">{t('ai_workflow.section_title')}</h2>
          <div className="section-divider mx-auto animate-fade-in-up delay-100 mt-4" />
        </div>

        {/* Statement Card */}
        <div
          className="glass-card p-8 sm:p-10 mb-16 animate-fade-in-up delay-200 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(20, 25, 22, 0.8), rgba(15, 20, 15, 0.9))',
            border: '1px solid rgba(16,185,129,0.25)',
          }}
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="p-4 rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
              🧠
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                {t('ai_workflow.statement_title')}
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-gray-300">
                "{t('ai_workflow.statement_desc')}"
              </p>
              <div className="flex flex-wrap gap-2 mt-2 text-xs text-purple-300 font-mono">
                <span className="px-2.5 py-1 rounded-md" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>✓ Arquitetura Própria</span>
                <span className="px-2.5 py-1 rounded-md" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>✓ Modelagem Relacional</span>
                <span className="px-2.5 py-1 rounded-md" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>✓ Revisão de Código & QA</span>
                <span className="px-2.5 py-1 rounded-md" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>✓ Testes & Segurança</span>
              </div>
            </div>
          </div>
        </div>

        {/* Development Process Timeline */}
        <div className="mt-8">
          <h3 className="font-heading font-bold text-xl text-center text-white mb-10">
            {t('ai_workflow.process_title')}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {Array.isArray(steps) && steps.map((step, idx) => (
              <div
                key={idx}
                className="glass-card p-5 flex flex-col gap-3 relative transition-all hover:-translate-y-1 group"
                style={{
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-black text-2xl" style={{ color: 'var(--accent-primary)' }}>
                    {step.number}
                  </span>
                  <div className="w-2 h-2 rounded-full opacity-60 group-hover:scale-125 transition-transform" style={{ background: 'var(--accent-secondary)' }} />
                </div>

                <h4 className="font-heading font-semibold text-sm text-white">
                  {step.title}
                </h4>

                <p className="text-xs text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
