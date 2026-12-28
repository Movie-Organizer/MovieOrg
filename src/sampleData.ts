import { Project } from './types'
import { uid } from './storage'

// Proyecto de ejemplo para que el prototipo muestre datos desde el primer momento.
export function sampleProject(): Project {
  const pId = uid()
  const scenes = [
    { id: uid(), number: 1, title: 'Encuentro en el café', location: 'Café Central — interior', description: 'Los protagonistas se conocen por casualidad.', status: 'final' as const },
    { id: uid(), number: 2, title: 'La revelación', location: 'Departamento — interior', description: 'Descubren el secreto del abuelo.', status: 'draft' as const },
    { id: uid(), number: 3, title: 'Huida nocturna', location: 'Puerto — exterior noche', description: 'Escena de acción en el muelle.', status: 'unwritten' as const },
  ]
  const crew = [
    { id: uid(), name: 'Lucía Fernández', role: 'Directora', availability: 'Completa' },
    { id: uid(), name: 'Marco Ríos', role: 'Director de fotografía', availability: 'Fine de semana' },
    { id: uid(), name: 'Sofía Lima', role: 'Protagónista', availability: 'Mañanas' },
  ]
  const schedule = [
    { id: uid(), date: '2026-02-10', sceneIds: [scenes[0].id], notes: 'Empezar temprano, luz de mañana.' },
    { id: uid(), date: '2026-02-12', sceneIds: [scenes[1].id, scenes[2].id], notes: 'Traer generador para la noche.' },
  ]
  return {
    id: pId,
    title: 'Luces del Puerto',
    logline: 'Una joven hereda un faro y descubre que su familia ocultaba un secreto.',
    status: 'preproduction',
    createdAt: Date.now(),
    scenes,
    crew,
    schedule,
  }
}
