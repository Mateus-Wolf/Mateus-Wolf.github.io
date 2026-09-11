import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ProjectCard from './ProjectCard'
import ProjectModal, { ProjectDetails } from './ProjectModal'

const PROJECTS = [
  {
    key: 'velo',
    githubUrl: 'https://github.com/Mateus-Wolf/Velo',
    tags: [
      { label: 'React' },
      { label: 'FastAPI' },
      { label: 'Supabase / Postgres' },
      { label: 'JWT & 2FA' },
      { label: 'Firebase Push' },
      { label: 'Gemini AI' },
    ],
    isVibeCoding: true,
  },
  {
    key: 'homedownloader',
    githubUrl: 'https://github.com/Mateus-Wolf/Home-Downloader',
    tags: [
      { label: 'UI Windows XP / 7' },
      { label: 'Tauri (Rust)' },
      { label: 'React' },
      { label: 'FastAPI' },
      { label: 'yt-dlp' },
      { label: 'ffmpeg' },
      { label: 'Windows Explorer API' },
    ],
    isVibeCoding: true,
  },
  {
    key: 'lolassistant',
    githubUrl: 'https://github.com/Mateus-Wolf/lol-assistant',
    liveUrl: 'https://mateus-wolf.github.io/lol-assistant/',
    tags: [
      { label: 'React 19' },
      { label: 'Vite 6' },
      { label: 'TailwindCSS v4' },
      { label: 'TanStack Query v5' },
      { label: 'Riot Data Dragon API' },
    ],
    isVibeCoding: true,
  },
  {
    key: 'musicplayer',
    githubUrl: 'https://github.com/Mateus-Wolf/MusicPlayer',
    tags: [
      { label: 'React Native' },
      { label: 'Expo' },
      { label: 'FastAPI' },
      { label: 'SQLite' },
      { label: 'yt-dlp' },
      { label: 'Offline-first' },
    ],
    isVibeCoding: true,
  },
  {
    key: 'tournamentmanager',
    githubUrl: 'https://github.com/Mateus-Wolf/TournamentManager',
    tags: [
      { label: 'React + Vite' },
      { label: 'TailwindCSS' },
      { label: 'FastAPI' },
      { label: 'PostgreSQL' },
      { label: 'Riot API / Data Dragon' },
      { label: 'Fearless Draft' },
    ],
    isVibeCoding: true,
  },
  {
    key: 'top5movie',
    githubUrl: 'https://github.com/Mateus-Wolf/top5movie',
    liveUrl: 'https://mateus-wolf.github.io/top5movie/',
    tags: [
      { label: 'React' },
      { label: 'Vite' },
      { label: 'TMDB API' },
      { label: 'html-to-image' },
      { label: 'i18n' },
    ],
    isVibeCoding: true,
  },
]

export default function Projects() {
  const { t } = useTranslation()
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null)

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
            <span>AI-assisted</span>
          </span>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => {
            const projectData: ProjectDetails = {
              ...project,
              title: t(`projects.${project.key}.title`),
              description: t(`projects.${project.key}.description`),
            }

            return (
              <div
                key={project.key}
                className={`animate-fade-in-up delay-${(idx + 3) * 100}`}
              >
                <ProjectCard
                  title={projectData.title}
                  description={projectData.description}
                  tags={project.tags}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                  isVibeCoding={project.isVibeCoding}
                  onOpenModal={() => setSelectedProject(projectData)}
                />
              </div>
            )
          })}
        </div>

        {/* Rich Details Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  )
}
