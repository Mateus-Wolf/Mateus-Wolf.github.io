import { useTranslation } from 'react-i18next'

interface Tag {
  label: string
  color?: string
}

interface ProjectCardProps {
  title: string
  description: string
  tags: Tag[]
  githubUrl: string
  liveUrl?: string
  isVibeCoding?: boolean
  onOpenModal?: () => void
}

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />
  </svg>
)

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

export default function ProjectCard({ title, description, tags, githubUrl, liveUrl, isVibeCoding = false, onOpenModal }: ProjectCardProps) {
  const { t } = useTranslation()

  return (
    <div
      onClick={onOpenModal}
      className="glass-card p-7 flex flex-col gap-5 h-full relative overflow-hidden group cursor-pointer transition-all hover:border-purple-500/40"
      style={{ minHeight: '320px' }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpenModal?.()
        }
      }}
      aria-label={`${title} - Clique para abrir detalhes do projeto`}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top left, rgba(16,185,129,0.08), transparent 60%)',
        }}
      />

      {/* Top row: title + vibe badge */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <h3
          className="font-heading font-bold text-xl"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </h3>

        {isVibeCoding && (
          <span className="vibe-badge flex-shrink-0">
            <span>🤖</span>
            <span>{t('projects.badge')}</span>
          </span>
        )}
      </div>

      {/* Description */}
      <p
        className="text-sm leading-relaxed flex-1"
        style={{ color: 'var(--text-secondary)' }}
      >
        {description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, idx) => (
          <span
            key={idx}
            className="text-xs px-3 py-1 rounded-lg font-medium"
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

      {/* Links row */}
      <div className="flex items-center gap-6 pt-2 border-t" style={{ borderColor: 'var(--glass-border)' }}>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          id={`project-${title.toLowerCase().replace(/\s+/g, '-')}-github`}
          className="flex items-center gap-2 text-sm font-medium transition-all group/link"
          style={{ color: 'var(--accent-primary)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--accent-secondary)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--accent-primary)'
          }}
        >
          <GitHubIcon />
          <span>{t('projects.view_github')}</span>
          <span className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
            <ArrowIcon />
          </span>
        </a>

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            id={`project-${title.toLowerCase().replace(/\s+/g, '-')}-live`}
            className="flex items-center gap-2 text-sm font-medium transition-all group/live"
            style={{ color: 'var(--accent-primary)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--accent-secondary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--accent-primary)'
            }}
          >
            <ExternalLinkIcon />
            <span>{t('projects.view_live')}</span>
            <span className="transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5">
              <ArrowIcon />
            </span>
          </a>
        )}
      </div>
    </div>
  )
}
