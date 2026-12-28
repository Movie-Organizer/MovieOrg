import { useEffect, useState } from 'react'
import { Project, PROJECT_STATUS_LABELS } from './types'
import { loadProjects, saveProjects } from './storage'
import { sampleProject } from './sampleData'
import { ProjectView } from './components/ProjectView'
import { ProjectForm } from './components/ProjectForm'

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  // Carga inicial: si no hay nada, sembramos un proyecto de ejemplo.
  useEffect(() => {
    const loaded = loadProjects()
    if (loaded.length === 0) {
      const seeded = [sampleProject()]
      setProjects(seeded)
      saveProjects(seeded)
    } else {
      setProjects(loaded)
    }
  }, [])

  function persist(next: Project[]) {
    setProjects(next)
    saveProjects(next)
  }

  function updateProject(updated: Project) {
    persist(projects.map((p) => (p.id === updated.id ? updated : p)))
  }

  function addProject(p: Project) {
    const next = [p, ...projects]
    persist(next)
    setSelectedId(p.id)
    setShowForm(false)
  }

  function removeProject(id: string) {
    if (!confirm('¿Eliminar este proyecto? Esta acción no se puede deshacer.')) return
    persist(projects.filter((p) => p.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  function restoreSample() {
    const next = [sampleProject(), ...projects]
    persist(next)
  }

  const selected = projects.find((p) => p.id === selectedId) ?? null

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">🎬</span>
          <span className="brand-name">MovieOrg</span>
        </div>
        <button className="btn primary full" onClick={() => setShowForm(true)}>
          + Nuevo proyecto
        </button>
        <div className="project-list">
          {projects.length === 0 ? (
            <p className="muted small pad">Sin proyectos.</p>
          ) : (
            projects.map((p) => (
              <button
                key={p.id}
                className={`project-item ${selectedId === p.id ? 'active' : ''}`}
                onClick={() => setSelectedId(p.id)}
              >
                <span className="pi-title">{p.title}</span>
                <span className="pi-status">{PROJECT_STATUS_LABELS[p.status]}</span>
              </button>
            ))
          )}
        </div>
        <div className="sidebar-foot">
          <span className="muted tiny">Prototipo · datos en tu navegador</span>
        </div>
      </aside>

      <main className="content">
        {selected ? (
          <ProjectView project={selected} onChange={updateProject} />
        ) : (
          <div className="dashboard">
            <header className="dash-head">
              <h1>Tus proyectos</h1>
              <p className="muted">Organiza guion, equipo, rodaje y seguimiento de cada producción.</p>
            </header>
            {projects.length === 0 ? (
              <div className="empty-box">
                <p>No tienes proyectos todavía.</p>
                <div className="row">
                  <button className="btn primary" onClick={() => setShowForm(true)}>
                    Crear proyecto
                  </button>
                  <button className="btn" onClick={restoreSample}>
                    Cargar ejemplo
                  </button>
                </div>
              </div>
            ) : (
              <div className="project-cards">
                {projects.map((p) => {
                  const pct = p.scenes.length
                    ? Math.round((p.scenes.filter((s) => s.status === 'final').length / p.scenes.length) * 100)
                    : 0
                  return (
                    <div key={p.id} className="project-card" onClick={() => setSelectedId(p.id)}>
                      <div className="pc-top">
                        <h3>{p.title}</h3>
                        <button
                          className="icon-btn danger"
                          aria-label="Eliminar proyecto"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeProject(p.id)
                          }}
                        >
                          🗑
                        </button>
                      </div>
                      {p.logline && <p className="muted small">{p.logline}</p>}
                      <div className="pc-stats">
                        <span className="tag">{PROJECT_STATUS_LABELS[p.status]}</span>
                        <span className="muted tiny">{p.scenes.length} escenas</span>
                        <span className="muted tiny">{p.crew.length} equipo</span>
                      </div>
                      <div className="progress-bar mini">
                        <div className="progress-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {showForm && (
        <ProjectForm
          onClose={() => setShowForm(false)}
          onSave={(p) => (projects.some((x) => x.id === p.id) ? updateProject(p) : addProject(p))}
        />
      )}
    </div>
  )
}
