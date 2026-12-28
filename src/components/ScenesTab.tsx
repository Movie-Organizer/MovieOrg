import { useState } from 'react'
import { Project, Scene, SCENE_STATUS_LABELS, SceneStatus } from '../types'
import { uid } from '../storage'
import { Modal } from './Modal'

const EMPTY = { title: '', location: '', description: '', status: 'unwritten' as SceneStatus }

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function ScenesTab({ project, onChange }: { project: Project; onChange: (p: Project) => void }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY)

  const nextNumber = project.scenes.reduce((max, s) => Math.max(max, s.number), 0) + 1

  function addScene() {
    if (!form.title.trim()) return
    const scene: Scene = {
      id: uid(),
      number: nextNumber,
      title: form.title.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      status: form.status,
    }
    onChange({ ...project, scenes: [...project.scenes, scene] })
    setForm(EMPTY)
    setShowForm(false)
  }

  function removeScene(id: string) {
    onChange({
      ...project,
      scenes: project.scenes.filter((s) => s.id !== id),
      schedule: project.schedule.map((d) => ({ ...d, sceneIds: d.sceneIds.filter((sid) => sid !== id) })),
    })
  }

  function setStatus(id: string, status: SceneStatus) {
    onChange({ ...project, scenes: project.scenes.map((s) => (s.id === id ? { ...s, status } : s)) })
  }

  return (
    <section className="tab-panel">
      <div className="panel-head">
        <h2>Guion / Escenas</h2>
        <button className="btn primary" onClick={() => setShowForm(true)}>+ Añadir escena</button>
      </div>

      {project.scenes.length === 0 ? (
        <p className="empty">Aún no hay escenas. Añade la primera para empezar a desglosar tu guion.</p>
      ) : (
        <ul className="scene-list">
          {project.scenes
            .slice()
            .sort((a, b) => a.number - b.number)
            .map((s) => (
              <li key={s.id} className="scene-card">
                <div className={`scene-num ${s.status}`}>{s.number}</div>
                <div className="scene-body">
                  <div className="scene-title-row">
                    <h4 className="scene-title">{s.title}</h4>
                    <select
                      className="select"
                      aria-label="Estado de la escena"
                      value={s.status}
                      onChange={(e) => setStatus(s.id, e.target.value as SceneStatus)}
                    >
                      {Object.entries(SCENE_STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                  {s.location && (
                    <span className="loc-tag">
                      <PinIcon /> {s.location}
                    </span>
                  )}
                  {s.description && <p className="scene-desc">{s.description}</p>}
                </div>
                <button className="icon-btn danger scene-remove" aria-label="Eliminar escena" onClick={() => removeScene(s.id)}>
                  ×
                </button>
              </li>
            ))}
        </ul>
      )}

      {showForm && (
        <Modal title="Nueva escena" onClose={() => setShowForm(false)}>
          <label className="field">
            <span>Título</span>
            <input
              autoFocus
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ej. Encuentro en el café"
            />
          </label>
          <label className="field">
            <span>Localización</span>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Ej. Café Central — interior"
            />
          </label>
          <label className="field">
            <span>Descripción</span>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
            />
          </label>
          <label className="field">
            <span>Estado</span>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as SceneStatus })}>
              {Object.entries(SCENE_STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <div className="modal-actions">
            <button className="btn" onClick={() => setShowForm(false)}>
              Cancelar
            </button>
            <button className="btn primary" onClick={addScene}>
              Guardar escena
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
