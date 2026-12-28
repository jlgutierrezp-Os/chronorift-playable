# Repositorio ChronoRift Playable — índice de proyectos

Este repositorio contiene **dos proyectos independientes**. El enlace del juego y el de visualización numérica llevan a aplicaciones distintas; no deben confundirse.

## 1. ChronoRift Playable — juego

**Abrir y jugar:**  
https://jlgutierrezp-os.github.io/chronorift-playable/

- [Documentación del proyecto de juego](games/chronorift/README.md)
- [Código fuente y runtime en GitHub](https://github.com/jlgutierrezp-Os/chronorift-playable/tree/main)

El runtime se mantiene en la raíz del repositorio para conservar la configuración vigente de GitHub Pages. La carpeta `games/chronorift/` funciona como entrada documental independiente. No mover los archivos de runtime sin migrar y validar Pages.

## 2. Visualizaciones gráficas numéricas — rueda MOD360

**Abrir la aplicación HTML (visualización interactiva):**  
[ Rueda de cribado MOD360 en espiral 3D — v1.0 ](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)

- [Ver y modificar el HTML en GitHub](projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [HTML RAW](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [Instrucciones de uso, controles y límites](projects/numeric-visualizations/mod360-spiral-3d/README.md)

Esta visualización es un proyecto gráfico-numérico separado del juego. Su HTML canónico vive exclusivamente en `projects/numeric-visualizations/mod360-spiral-3d/`. Para modificarla, edita ese archivo, no el runtime de ChronoRift.

## Mapa del repositorio

- `games/chronorift/`: documentación de ChronoRift.
- `projects/numeric-visualizations/mod360-spiral-3d/`: visualizador MOD360 v1.0 y documentación.
- `research/`: catálogo bibliográfico, listas numéricas, contratos, esquemas y bitácoras del trabajo de investigación numérica.
- Archivos de la raíz (`index.html`, `app.js`, `style.css`): runtime actual de ChronoRift y su interfaz de publicación; se conservan en su ubicación para no romper GitHub Pages.

## Regla de gobernanza

Mantener separados los objetivos, interfaces, código fuente, datos, documentación y versiones de ambos proyectos. Compartir el repositorio no significa compartir runtime ni ciclo de cambios.

Para el índice de carpetas y proyectos, consulta [projects/README.md](projects/README.md).
