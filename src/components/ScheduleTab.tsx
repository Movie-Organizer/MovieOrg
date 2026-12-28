import { useState } from 'react'
import { Project, ShootDay } from '../types'
import { uid } from '../storage'
import { Modal } from './Modal'

export function ScheduleTab({ project, onChange }: { project: Project; onChange: (p: Project) => void }) {
  const [showForm, setShowForm] = useState(false)
  const [date, setDate] = useState('')
  const [sceneIds, setSceneIds] = useState<string[]>([])
  const [notes, setNotes] = useState('')

  const sceneById = (id: string) => project.scenes.find((s) => s.id === id)

  function addDay() {
    if (!date) return
    const day: ShootDay = { id: uid(), date, sceneIds, notes: notes.trim() }
    onChange({ ...project, schedule: [...project.schedule, day] })
    reset()
  }

  function reset() {
    setDate('')
    setSceneIds([])
    setNotes('')
    setShowForm(false)
  }

  function removeDay(id: string) {
    onChange({ ...project, schedule: project.schedule.filter((d) => d.id !== id) })
  }

  function toggleScene(id: string) {
    setSceneIds((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  const sortedDays = project.schedule.slice().sort((a, b) => a.date.localeCompare(b.date))

  return (
    <section className="tab-panel">
      <div className="panel-head">
        <h2>📅 Planificación de rodaje</h2>
        <button className="btn primary" onClick={() => setShowForm(true)} disabled={project.scenes.length === 0}>
          + Añadir jornada
        </button>
      </div>

      {project.scenes.length === 0 && <p className="empty">Crea algunas escenas antes de planificar el rodaje.</p>}

      {project.schedule.length === 0 && project.scenes.length > 0 ? (
        <p className="empty">Aún no hay jornadas de rodaje planificadas.</p>
      ) : (
        <ul className="card-list">
          {sortedDays.map((d) => (
            <li key={d.id} className="card day-card">
              <div className="day-date">
                <strong>{d.date}</strong>
                <button className="icon-btn danger" aria-label="Eliminar jornada" onClick={() => removeDay(d.id)}>
                  🗑
                </button>
              </div>
              <div className="day-scenes">
                {d.sceneIds.length === 0 ? (
                  <span className="muted small">Sin escenas asignadas</span>
                ) : (
                  d.sceneIds.map((sid) => {
                    const sc = sceneById(sid)
                    return sc ? (
                      <span key={sid} className="tag scene">
                        #{sc.number} {sc.title}
                      </span>
                    ) : null
                  })
                )}
              </div>
              {d.notes && <p className="muted small">{d.notes}</p>}
            </li>
          ))}
        </ul>
      )}

      {showForm && (
        <Modal title="Nueva jornada de rodaje" onClose={reset}>
          <label className="field">
            <span>Fecha</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <div className="field">
            <span>Escenas a rodar</span>
            <div className="scene-picker">
              {project.scenes.map((s) => (
                <label key={s.id} className="check">
                  <input type="checkbox" checked={sceneIds.includes(s.id)} onChange={() => toggleScene(s.id)} />
                  #{s.number} {s.title}
                </label>
              ))}
            </div>
          </div>
          <label className="field">
            <span>Notas</span>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} />
          </label>
          <div className="modal-actions">
            <button className="btn" onClick={reset}>
              Cancelar
            </button>
            <button className="btn primary" onClick={addDay}>
              Guardar jornada
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
