import { Project, PROJECT_STATUS_LABELS, ProjectStatus, SCENE_STATUS_LABELS } from '../types'

export function TrackingTab({ project, onChange }: { project: Project; onChange: (p: Project) => void }) {
  const totalScenes = project.scenes.length
  const finalScenes = project.scenes.filter((s) => s.status === 'final').length
  const draftScenes = project.scenes.filter((s) => s.status === 'draft').length
  const progress = totalScenes ? Math.round((finalScenes / totalScenes) * 100) : 0

  const stats = [
    { label: 'Escenas', value: totalScenes },
    { label: 'Final', value: finalScenes },
    { label: 'Borrador', value: draftScenes },
    { label: 'Equipo', value: project.crew.length },
    { label: 'Jornadas', value: project.schedule.length },
  ]

  return (
    <section className="tab-panel">
      <div className="panel-head">
        <h2>📊 Seguimiento y producción</h2>
      </div>

      <div className="status-row">
        <label className="field inline">
          <span>Estado del proyecto</span>
          <select value={project.status} onChange={(e) => onChange({ ...project, status: e.target.value as ProjectStatus })}>
            {Object.entries(PROJECT_STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="stat-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="progress-block">
        <div className="progress-head">
          <span>Guion finalizado</span>
          <strong>{progress}%</strong>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="legend">
        {Object.entries(SCENE_STATUS_LABELS).map(([k, v]) => (
          <span key={k} className={`legend-dot ${k}`}>
            {v}
          </span>
        ))}
      </div>
    </section>
  )
}
