# 🎬 MovieOrg

> Una herramienta Open Source para filmmakers: organiza, planifica y da seguimiento
> a tus proyectos audiovisuales de principio a fin.

**MovieOrg** nace de una necesidad real: los cineastas independientes y los
pequeños equipos de producción suelen repartir su trabajo entre hojas de cálculo,
notas sueltas y decenas de apps que no hablan entre sí. MovieOrg quiere ser el
lugar único donde planificar un rodaje, gestionar el equipo y no perder de vista
nada del proceso creativo.

> ⚠️ **Estado del proyecto:** Esta es la fase inicial. Por ahora solo existen los
> cimientos del repositorio (licencia, documentación y política de comunidad).
> La aplicación en sí se construirá en etapas posteriores. ¡Tu ayuda es bienvenida
> desde el día uno!

---

## 📦 ¿Qué es MovieOrg?

MovieOrg es un proyecto de software libre pensado para facilitar la vida de
quienes hacen cine, vídeo y contenido audiovisual. El objetivo a largo plazo es
ofrecer:

- 🗂️ **Organización de proyectos** — guiones, escenas, localizaciones y recursos
  en un solo sitio.
- 👥 **Gestión de equipo** — reparto, crew y roles con asignación clara.
- 📅 **Planificación de rodaje** — calendarios, plan de trabajo y disponibilidad.
- 📊 **Seguimiento** — estado de cada pieza del proyecto y hitos de producción.
- 🔓 **Código abierto** — transparente, auditado por la comunidad y sin
  sorpresas de licencia.

La visión completa vivirá en la [hoja de ruta](#-hoja-de-ruta) y se discutirá
abiertamente en los *issues* del repositorio.

---

## 🚀 Primeros pasos

### Prototipo web (funcional)

Ya contamos con un **prototipo web** en esta misma rama. Está construido con
**Vite + React + TypeScript** y persiste los datos en el navegador
(`localStorage`), así que funciona de extremo a extremo sin servidor.

Para ejecutarlo en local:

```bash
npm install      # instala dependencias
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # build de producción en dist/
npm run preview  # sirve el build
```

El prototipo incluye los siguientes apartados del roadmap:

- 🗂️ **Proyectos** — crear, editar y eliminar producciones.
- 📝 **Guion / Escenas** — desglose de escenas con estado (sin escribir, borrador, final).
- 👥 **Equipo** — reparto y crew con rol y disponibilidad.
- 📅 **Planificación de rodaje** — jornadas con escenas asignadas y notas.
- 📊 **Seguimiento** — estado del proyecto, stats y progreso del guion.

> Nota: es un prototipo de interfaz. Aún no tiene backend, autenticación ni
> sincronización en la nube (ver hoja de ruta).

### Más allá del prototipo

Mientras tanto, también puedes:

1. **Leer la documentación** de la comunidad (ver abajo).
2. **Abrir un issue** para proponer ideas, reportar problemas o sugerir
   funcionalidades.
3. **Unirte a la conversación** sobre el diseño y el alcance del proyecto.

---

## 🤝 Cómo contribuir

¡Las contribuciones son el corazón de cualquier proyecto Open Source! Antes de
empezar, por favor lee nuestra [**Guía de contribución**](CONTRIBUTING.md).
Allí encontrarás:

- Cómo reportar bugs y proponer mejoras.
- El flujo de trabajo con *pull requests*.
- Normas de estilo y buenas prácticas.
- Cómo configurar tu entorno de desarrollo.

Todos los participantes deben seguir nuestro
[**Código de conducta**](CODE_OF_CONDUCT.md).

---

## 🛡️ Seguridad

Si descubres una vulnerabilidad de seguridad, **no la reportes en un issue
público**. Consulta nuestra [**Política de seguridad**](SECURITY.md) para saber
cómo comunicarnos de forma privada y responsable.

---

## 🗺️ Hoja de ruta

Esta hoja de ruta es **viva y colaborativa**: se construye en comunidad y puede
cambiar. Cada apartado agrupa objetivos concretos; los elementos marcados con
`[ ]` aún no se han empezado. Participa en los *issues* etiquetados como
`roadmap`.

### 🧭 Fase 0 — Fundamentos
- [x] Definición de la visión y los valores del proyecto.
- [x] Licencia MIT y documentación base (README, CONTRIBUTING, código de conducta, seguridad).
- [ ] **Definición del alcance**: ¿qué problemas reales resolvemos primero?
- [ ] **Elección del stack tecnológico** (web, escritorio, móvil o híbrido).
- [ ] **Arquitectura inicial** y repositorio de decisiones (`docs/adr/`).

### 🗂️ Organización de proyectos
- [ ] Modelo de datos para proyectos audiovisuales (guion, escenas, actos).
- [ ] Gestión de **localizaciones** y permisos de rodaje.
- [ ] Catálogo de **elementos de producción** (vestuario, props, equipo técnico).
- [ ] Versionado de guiones y comparación de revisiones.
- [ ] Etiquetas, búsqueda y filtros para encontrar todo rápido.

### 👥 Equipo y colaboración
- [ ] Perfiles de **reparto y crew** con roles y disponibilidad.
- [ ] Asignación de tareas y responsables por escena.
- [ ] Comentarios y revisión colaborativa dentro del proyecto.
- [ ] Roles y permisos (propietario, editor, colaborador, lectura).

### 📅 Planificación de rodaje
- [ ] **Calendario de producción** y plan de trabajo por jornada.
- [ ] Desglose de escenas (*script breakdown*) y hojas de cámara.
- [ ] Disponibilidad de locales, actores y equipo.
- [ ] Presupuesto por apartado y control de gastos.
- [ ] Exportación a PDF/CSV para uso en set.

### 📊 Seguimiento y producción
- [ ] Estados de avance por escena, tarea o entregable.
- [ ] Hitos (*milestones*) y líneas de tiempo.
- [ ] Tablero tipo *kanban* para producción.
- [ ] Registro de tomas y continuidad.

### 🔌 Integraciones
- [ ] Sincronización con calendarios (Google Calendar, Apple, Outlook).
- [ ] Almacenamiento en la nube (Drive, Dropbox, S3) para assets.
- [ ] Importación/exportación de guiones (PDF, Final Draft, Fountain).
- [ ] API pública y webhooks para extender MovieOrg.

### 🎨 Diseño (UX/UI)
- [ ] Sistema de diseño y componentes accesibles.
- [ ] Prototipos de las pantallas principales.
- [ ] Modo oscuro y tema coherente con el branding.
- [ ] Experiencia móvil y de escritorio.

### 🌍 Internacionalización y accesibilidad
- [ ] Soporte multiidioma (i18n) desde el inicio.
- [ ] Cumplimiento de accesibilidad (WCAG 2.1).
- [ ] Documentación traducida a varios idiomas.

### 🧪 Calidad y pruebas
- [ ] Configuración de CI (lint, tests, build).
- [ ] Pruebas automatizadas (unitarias, integración, e2e).
- [ ] Cobertura de código y calidad continua.
- [ ] Entorno de *staging* para pruebas previas a release.

### 🚀 Despliegue y distribución
- [ ] Estrategia de versionado semántico y *releases*.
- [ ] Empaquetado (web, app de escritorio, móvil según stack).
- [ ] Documentación de instalación y despliegue.

### 📚 Documentación
- [ ] Guía de inicio rápido para usuarios.
- [ ] Documentación técnica para desarrolladores.
- [ ] Tutoriales y ejemplos de flujos de rodaje.

### 🤝 Comunidad y gobernanza
- [ ] Proceso de gobernanza y mantenedores.
- [ ] Programa de *good first issues* para nuevos contribuyentes.
- [ ] Código de conducta y modelo de soporte comunitario.

> ¿Falta algo? Abre un *issue* con la etiqueta `roadmap` y lo sumamos.

---

## 📄 Licencia

Este proyecto se distribuye bajo la **Licencia MIT**.

Consulta el archivo [`LICENSE`](LICENSE) para ver el texto completo.
Resumiendo: puedes usar, modificar y distribuir MovieOrg libremente, siempre que
mantengas el aviso de copyright y la licencia.

---

## 💬 Comunidad

- Repositorio: este mismo proyecto en GitHub.
- Issues y discusiones: la pestaña *Issues* del repositorio.
- Código de conducta: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

¡Gracias por tu interés en MovieOrg! 🎥
