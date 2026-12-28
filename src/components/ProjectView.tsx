import { useState } from 'react'
import { Project } from '../types'
import { ScenesTab } from './ScenesTab'
import { CrewTab } from './CrewTab'
import { ScheduleTab } from './ScheduleTab'
import { TrackingTab } from './TrackingTab'

type TabKey = 'scenes' | 'crew' | 'schedule' | 'tracking'

const TABS: { key: TabKey; label: string }[] = [
  { key: 'scenes', label: '📝 Guion' },
  { key: 'crew', label: '👥 Equipo' },
  { key: 'schedule', label: '📅 Rodaje' },
  { key: 'tracking', label: '📊 Seguimiento' },
]

export function ProjectView({ project, onChange }: { project: Project; onChange: (p: Project) => void }) {
  const [tab, setTab] = useState<TabKey>('scenes')

  return (
    <div className="project-view">
      <div className="project-header">
        <div>
          <h1>{project.title}</h1>
          {project.logline && <p className="logline">{project.logline}</p>}
        </div>
      </div>

      <nav className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </nav>

      {tab === 'scenes' && <ScenesTab project={project} onChange={onChange} />}
      {tab === 'crew' && <CrewTab project={project} onChange={onChange} />}
      {tab === 'schedule' && <ScheduleTab project={project} onChange={onChange} />}
      {tab === 'tracking' && <TrackingTab project={project} onChange={onChange} />}
    </div>
  )
}
