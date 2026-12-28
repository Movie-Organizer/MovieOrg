export type ProjectStatus =
  | 'idea'
  | 'development'
  | 'preproduction'
  | 'production'
  | 'postproduction'
  | 'completed'

export type SceneStatus = 'unwritten' | 'draft' | 'final'

export interface Scene {
  id: string
  number: number
  title: string
  location: string
  description: string
  status: SceneStatus
}

export interface CrewMember {
  id: string
  name: string
  role: string
  availability: string
}

export interface ShootDay {
  id: string
  date: string
  sceneIds: string[]
  notes: string
}

export interface Project {
  id: string
  title: string
  logline: string
  status: ProjectStatus
  createdAt: number
  scenes: Scene[]
  crew: CrewMember[]
  schedule: ShootDay[]
}

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  idea: 'Idea',
  development: 'Desarrollo',
  preproduction: 'Preproducción',
  production: 'Rodaje',
  postproduction: 'Postproducción',
  completed: 'Completado',
}

export const SCENE_STATUS_LABELS: Record<SceneStatus, string> = {
  unwritten: 'Sin escribir',
  draft: 'Borrador',
  final: 'Final',
}
