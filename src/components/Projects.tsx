import { useTranslation } from 'react-i18next'
import ProjectCard from './ProjectCard'

const PROJECTS = [
  {
    key: 'velo',
    githubUrl: 'https://github.com/Mateus-Wolf/Velo',
    tags: [
      { label: 'React' },
      { label: 'FastAPI' },
      { label: 'Supabase' },
      { label: 'PostgreSQL' },
    ],
    isVibeCoding: true,
  },
  {
    key: 'homedownloader',
    githubUrl: 'https://github.com/Mateus-Wolf/Home-Downloader',
    tags: [
      { label: 'Python' },
      { label: 'YouTube' },
      { label: 'Windows' },
      { label: 'Desktop' },
    ],
    isVibeCoding: true,
  },
  {
    key: 'lolassistant',
    githubUrl: 'https://github.com/Mateus-Wolf/lol-assistant',
    liveUrl: 'https://mateus-wolf.github.io/lol-assistant/',
    tags: [
      { label: 'React' },
      { label: 'Vite' },
      { label: 'TailwindCSS' },
      { label: 'Riot API' },
    ],
    isVibeCoding: true,
  },
]

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="mb-6">
          <h2 className="section-title animate-fade-in-up">{t('projects.section_title')}</h2>
          <div className="section-divider animate-fade-in-up delay-100" />
        </div>

        {/* Subtitle with badge context */}
        <div className="flex items-center gap-3 mb-12 animate-fade-in-up delay-200">
          <p
            className="text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            {t('projects.section_subtitle')}
          </p>
          <span className="vibe-badge">
            <span>🤖</span>
            <span>AI Agents</span>
          </span>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.key}
              className={`animate-fade-in-up delay-${(idx + 3) * 100}`}
            >
              <ProjectCard
                title={t(`projects.${project.key}.title`)}
                description={t(`projects.${project.key}.description`)}
                tags={project.tags}
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
                isVibeCoding={project.isVibeCoding}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
