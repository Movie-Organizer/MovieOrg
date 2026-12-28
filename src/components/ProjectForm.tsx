import { useState } from 'react'
import { Project, PROJECT_STATUS_LABELS, ProjectStatus } from '../types'
import { uid } from '../storage'
import { Modal } from './Modal'

interface Props {
  initial?: Project
  onClose: () => void
  onSave: (p: Project) => void
}

export function ProjectForm({ initial, onClose, onSave }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [logline, setLogline] = useState(initial?.logline ?? '')
  const [status, setStatus] = useState<ProjectStatus>(initial?.status ?? 'idea')

  function save() {
    if (!title.trim()) return
    if (initial) {
      onSave({ ...initial, title: title.trim(), logline: logline.trim(), status })
    } else {
      const project: Project = {
        id: uid(),
        title: title.trim(),
        logline: logline.trim(),
        status,
        createdAt: Date.now(),
        scenes: [],
        crew: [],
        schedule: [],
      }
      onSave(project)
    }
  }

  return (
    <Modal title={initial ? 'Editar proyecto' : 'Nuevo proyecto'} onClose={onClose}>
      <label className="field">
        <span>Título</span>
        <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej. Luces del Puerto" />
      </label>
      <label className="field">
        <span>Logline / sinopsis corta</span>
        <textarea value={logline} onChange={(e) => setLogline(e.target.value)} rows={2} />
      </label>
      <label className="field">
        <span>Estado</span>
        <select value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)}>
          {Object.entries(PROJECT_STATUS_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <div className="modal-actions">
        <button className="btn" onClick={onClose}>
          Cancelar
        </button>
        <button className="btn primary" onClick={save}>
          {initial ? 'Guardar cambios' : 'Crear proyecto'}
        </button>
      </div>
    </Modal>
  )
}
