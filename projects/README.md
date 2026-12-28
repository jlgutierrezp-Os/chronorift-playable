# Índice de proyectos

Este repositorio contiene dos aplicaciones distintas. El acceso principal de cada una está separado de forma explícita:

| Proyecto | Qué es | Abrir |
|---|---|---|
| **ChronoRift Playable** | Juego web interactivo | [Jugar ChronoRift](https://jlgutierrezp-os.github.io/chronorift-playable/) |
| **Visualizaciones gráficas numéricas** | Visualizador matemático de primos y clases MOD360 | [Abrir rueda MOD360 3D v1.0](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html) |

## A. Juego — ChronoRift

- [Abrir y jugar](https://jlgutierrezp-os.github.io/chronorift-playable/)
- [Documentación y límites del proyecto](../games/chronorift/README.md)
- El runtime actual (index.html, app.js, style.css) permanece en la raíz para conservar la configuración de GitHub Pages.

## B. Visualización — Rueda MOD360 en espiral 3D

- [Ejecutar en GitHub Pages](https://jlgutierrezp-os.github.io/chronorift-playable/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [Editar el HTML fuente en GitHub](numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [HTML RAW](https://raw.githubusercontent.com/jlgutierrezp-Os/chronorift-playable/main/projects/numeric-visualizations/mod360-spiral-3d/Rueda%20de%20cribado%20mod%20360%20en%20espiral%203D%20v%201.0.html)
- [Manual e instrucciones](numeric-visualizations/mod360-spiral-3d/README.md)

El archivo HTML de esa carpeta es la fuente canónica del visualizador. No editar el runtime de ChronoRift para cambiarlo.

## Estructura

/
- games/chronorift/ — documentación del juego
- projects/numeric-visualizations/ — proyectos de visualización
- projects/numeric-visualizations/mod360-spiral-3d/ — HTML canónico y manual MOD360
- research/ — corpus, datos, contratos, búsqueda y auditoría
- index.html, app.js, style.css — runtime ChronoRift conservado en la raíz

## Regla de separación

El juego y la visualización tienen objetivos, interfaces, archivos canónicos, documentación y validación separados. Los artefactos compartidos se limitan a infraestructura pública y documentación transversal. No mover archivos de runtime de la raíz sin una migración explícita de GitHub Pages y una prueba posterior.
