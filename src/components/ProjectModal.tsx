import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

interface Tag {
  label: string
  color?: string
}

export interface ProjectDetails {
  key: string
  title: string
  description: string
  githubUrl: string
  liveUrl?: string
  tags: Tag[]
  isVibeCoding?: boolean
}

interface ProjectModalProps {
  project: ProjectDetails | null
  onClose: () => void
}

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useTranslation()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (project) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const key = project.key
  const roleList = t(`projects.${key}.role`, { returnObjects: true }) as string[]
  const metricsList = t(`projects.${key}.metrics`, { returnObjects: true }) as string[]
  const archFlow = t(`projects.${key}.architecture_flow`, { returnObjects: true }) as string[]
  const impactList = t(`projects.${key}.impact`, { returnObjects: true }) as string[]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-card p-6 sm:p-8 rounded-2xl shadow-2xl z-10 flex flex-col gap-6 animate-fade-in-up"
        style={{
          background: 'rgba(20, 20, 30, 0.96)',
          border: '1px solid var(--glass-border)',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--glass-border)' }}>
          <div>
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                {t(`projects.${key}.title`)}
              </h2>
              <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                📌 {t('projects.badge')}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2.5 py-1 rounded-md font-medium"
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    color: tag.color || 'var(--accent-secondary)',
                  }}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-white transition-colors"
            style={{ background: 'var(--glass-bg)' }}
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex flex-col gap-6 text-sm text-gray-300 leading-relaxed">
          {/* Problem & Solution Grid */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-4 rounded-xl" style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              <h3 className="font-heading font-semibold text-red-400 text-sm mb-2 flex items-center gap-1.5">
                {t('projects.modal.problem')}
              </h3>
              <p>{t(`projects.${key}.problem`)}</p>
            </div>

            <div className="p-4 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.06)', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
              <h3 className="font-heading font-semibold text-green-400 text-sm mb-2 flex items-center gap-1.5">
                {t('projects.modal.solution')}
              </h3>
              <p>{t(`projects.${key}.solution`)}</p>
            </div>
          </div>

          {/* Architecture Flow Diagram */}
          {Array.isArray(archFlow) && archFlow.length > 0 && (
            <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(20, 20, 35, 0.9), rgba(15, 15, 25, 0.9))', border: '1px solid var(--glass-border)' }}>
              <h3 className="font-heading font-semibold text-purple-300 text-sm mb-4 flex items-center gap-2">
                <span>🔄</span>
                <span>{t('projects.modal.architecture_flow')}</span>
              </h3>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 overflow-x-auto pb-2">
                {archFlow.map((node, idx) => (
                  <div key={idx} className="flex items-center gap-2 w-full sm:w-auto">
                    <div
                      className="px-3 py-2 rounded-xl text-xs font-semibold text-center whitespace-nowrap w-full sm:w-auto"
                      style={{
                        background: 'var(--glass-bg)',
                        border: '1px solid rgba(16,185,129,0.3)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {node}
                    </div>

                    {idx < archFlow.length - 1 && (
                      <span className="text-purple-400 font-bold hidden sm:inline text-base">➔</span>
                    )}
                    {idx < archFlow.length - 1 && (
                      <span className="text-purple-400 font-bold sm:hidden text-base my-1">↓</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* High Impact Bullets */}
          {Array.isArray(impactList) && impactList.length > 0 && (
            <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(250, 204, 21, 0.05), rgba(20, 20, 30, 0.8))', border: '1px solid rgba(250, 204, 21, 0.2)' }}>
              <h3 className="font-heading font-semibold text-amber-300 text-sm mb-3 flex items-center gap-2">
                <span>⚡</span>
                <span>{t('projects.modal.impact')}</span>
              </h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {impactList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-200">
                    <span className="text-amber-400 font-bold">✔</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architecture Details */}
          <div className="p-5 rounded-xl" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
            <h3 className="font-heading font-semibold text-white text-base mb-2">
              {t('projects.modal.architecture')}
            </h3>
            <p>{t(`projects.${key}.architecture`)}</p>
          </div>

          {/* My Role & Metrics */}
          <div className="grid md:grid-cols-2 gap-5">
            {/* My Role */}
            <div className="p-5 rounded-xl flex flex-col gap-3" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
              <h3 className="font-heading font-semibold text-green-300 text-base">
                {t('projects.modal.role')}
              </h3>
              <ul className="flex flex-col gap-2">
                {Array.isArray(roleList) && roleList.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs">
                    <span className="text-green-400">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Metrics */}
            <div className="p-5 rounded-xl flex flex-col gap-3" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
              <h3 className="font-heading font-semibold text-blue-300 text-base">
                {t('projects.modal.metrics')}
              </h3>
              <ul className="flex flex-col gap-2">
                {Array.isArray(metricsList) && metricsList.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs">
                    <span className="text-blue-400">⚡</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Responsible AI Usage */}
          <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(52,211,153,0.04))', border: '1px solid rgba(16,185,129,0.2)' }}>
            <h3 className="font-heading font-semibold text-green-300 text-base mb-2">
              {t('projects.modal.ai_usage')}
            </h3>
            <p className="text-xs sm:text-sm">{t(`projects.${key}.ai_usage`)}</p>
          </div>

          {/* Key Learnings */}
          <div className="p-5 rounded-xl" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
            <h3 className="font-heading font-semibold text-amber-300 text-base mb-2">
              {t('projects.modal.learnings')}
            </h3>
            <p className="text-xs sm:text-sm">{t(`projects.${key}.learnings`)}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 border-t pt-5 mt-2" style={{ borderColor: 'var(--glass-border)' }}>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all text-gray-300 hover:text-white"
            style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
            aria-label="Close modal"
          >
            {t('projects.modal.close')}
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all"
            style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)' }}
            aria-label="View on GitHub"
          >
            <GitHubIcon />
            <span>{t('projects.view_github')}</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs px-4 py-2 rounded-xl flex items-center gap-2"
              aria-label="View Live Demo"
            >
              <ExternalLinkIcon />
              <span>{t('projects.view_live')}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
