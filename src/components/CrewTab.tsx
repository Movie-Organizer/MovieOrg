import { useState } from 'react'
import { CrewMember, Project } from '../types'
import { uid } from '../storage'
import { Modal } from './Modal'

const EMPTY = { name: '', role: '', availability: '' }

export function CrewTab({ project, onChange }: { project: Project; onChange: (p: Project) => void }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY)

  function addMember() {
    if (!form.name.trim() || !form.role.trim()) return
    const member: CrewMember = {
      id: uid(),
      name: form.name.trim(),
      role: form.role.trim(),
      availability: form.availability.trim(),
    }
    onChange({ ...project, crew: [...project.crew, member] })
    setForm(EMPTY)
    setShowForm(false)
  }

  function removeMember(id: string) {
    onChange({ ...project, crew: project.crew.filter((m) => m.id !== id) })
  }

  return (
    <section className="tab-panel">
      <div className="panel-head">
        <h2>👥 Equipo y colaboración</h2>
        <button className="btn primary" onClick={() => setShowForm(true)}>
          + Añadir miembro
        </button>
      </div>

      {project.crew.length === 0 ? (
        <p className="empty">No hay miembros en el equipo todavía.</p>
      ) : (
        <ul className="card-list grid">
          {project.crew.map((m) => (
            <li key={m.id} className="card crew-card">
              <div className="avatar">{m.name.charAt(0).toUpperCase()}</div>
              <div className="crew-info">
                <strong>{m.name}</strong>
                <span className="tag role">{m.role}</span>
                {m.availability && <span className="muted small">{m.availability}</span>}
              </div>
              <button className="icon-btn danger" aria-label="Eliminar miembro" onClick={() => removeMember(m.id)}>
                🗑
              </button>
            </li>
          ))}
        </ul>
      )}

      {showForm && (
        <Modal title="Nuevo miembro del equipo" onClose={() => setShowForm(false)}>
          <label className="field">
            <span>Nombre</span>
            <input autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label className="field">
            <span>Rol</span>
            <input
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="Ej. Directora de fotografía"
            />
          </label>
          <label className="field">
            <span>Disponibilidad</span>
            <input
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              placeholder="Ej. Mañanas, fines de semana…"
            />
          </label>
          <div className="modal-actions">
            <button className="btn" onClick={() => setShowForm(false)}>
              Cancelar
            </button>
            <button className="btn primary" onClick={addMember}>
              Guardar
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
