import { Project } from './types'
import { uid } from './storage'

// Proyectos de ejemplo para que el prototipo muestre datos desde el primer momento.
export function sampleProjects(): Project[] {
  const luces: Project = {
    id: uid(),
    title: 'Luces del Puerto',
    logline: 'Una joven hereda un faro y descubre que su familia ocultaba un secreto.',
    status: 'preproduction',
    createdAt: Date.now(),
    scenes: [
      { id: uid(), number: 1, title: 'Encuentro en el café', location: 'Café Central — interior', description: 'Mañana. La protagonista se reúne con el antiguo cuidador del faro para confirmar la historia.', status: 'final' },
      { id: uid(), number: 2, title: 'La revelación', location: 'Departamento — interior', description: 'Tarde. Descubren un diario oculto entre las paredes del cuarto de servicio.', status: 'draft' },
      { id: uid(), number: 3, title: 'Huida nocturna', location: 'Puerto — exterior noche', description: 'Noche. Escapan por el muelle mientras se escuchan los motores de la lancha.', status: 'unwritten' },
    ],
    crew: [
      { id: uid(), name: 'Lucía Fernández', role: 'Directora', availability: 'Completa' },
      { id: uid(), name: 'Marco Ríos', role: 'Director de fotografía', availability: 'Fines de semana' },
      { id: uid(), name: 'Sofía Lima', role: 'Protagonista', availability: 'Mañanas' },
    ],
    schedule: [],
  }
  luces.schedule = [
    { id: uid(), date: '2026-02-10', sceneIds: [luces.scenes[0].id], notes: 'Empezar temprano, luz de mañana.' },
    { id: uid(), date: '2026-02-12', sceneIds: [luces.scenes[1].id, luces.scenes[2].id], notes: 'Traer generador para la noche.' },
  ]

  const niebla: Project = {
    id: uid(),
    title: 'Cortometraje Niebla',
    logline: 'Un repartidor se pierde en un pueblo que no aparece en los mapas.',
    status: 'production',
    createdAt: Date.now(),
    scenes: [],
    crew: [],
    schedule: [],
  }

  const sur: Project = {
    id: uid(),
    title: 'Documental Sur',
    logline: 'Historias de las cooperativas pesqueras del sur.',
    status: 'idea',
    createdAt: Date.now(),
    scenes: [],
    crew: [],
    schedule: [],
  }

  return [luces, niebla, sur]
}
