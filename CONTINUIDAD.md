# Continuidad · AcostaDev · portafolio

**Corte documental:** 28 de diciembre de 2026. **Estado general:** Completado para la entrega validada.

Portafolio público Next.js con fichas de proyectos, CI y despliegue Vercel.

## Punto de partida

- **Carpeta principal.** `antigravity/m19-portfolio-product-polish` en `6c833b0`.
- **Base con el avance citado.** `PORTAFOLIO-security-worktree` contiene `99a061d`. La referencia local de `origin/feature/portfolio-redesign-acosta` apunta al merge `32e9e30`, reportado como desplegado.
- Las referencias Git son las observadas localmente al preparar esta entrega. Las pruebas corresponden al commit y al ambiente indicados en los informes.

## Estado por frente

| Estado | Frente | Trabajo realizado y evidencia |
| --- | --- | --- |
| Completado | Calidad y seguridad | `aa79d8d` recuperó smoke/CI y retiró URL privadas. PR #3 fusionó la actualización Next.js y el arreglo del ciclo de vida del smoke en `db51516`. |
| Completado | Veracidad y publicación | PR #4 fusionado en `32e9e30`: fichas con afirmaciones verificables, sin porcentajes de cobertura sin medir y sin ficha pública de FinaTrack. El dossier del 27 registra CI y Vercel exitosos. |
| Completado | Verificación histórica | El dossier registró 200 en home, Kerigma, HIS, robots y sitemap, y 404 en FinaTrack. `32e9e30` es el corte del que proceden esos resultados. |

## Roadmap para retomar

1. **Mantenimiento.** Partir de la referencia `32e9e30` o su sucesor verificado. Comparar el checkout principal y el worktree antes de portar cambios.
2. **Antes de una nueva publicación.** Ejecutar CI, smoke y build. Confirmar rutas públicas, que FinaTrack siga privado y que las fichas puedan respaldar sus afirmaciones.
3. **Si hay una regresión.** Revisar el plan de reversión del dossier y el estado real del hosting antes de actuar.

## Verificación y referencias

`npm test`, `npm run lint`, `npm run build` y el script `smoke` de la rama de publicación. Los resultados de producción son históricos del dossier, sin prueba de red en este corte.

- [Dossier de entrega del 27 de diciembre](../../AcostaDev-Auditoria/2026-12-23/ACOSTADEV_HANDOVER_2026-12-27/06_ACOSTADEV_PORTAFOLIO.md)
- [Fase V de Codex](../codex-worktrees/RESULTADO_CODEX_FASE_V_DESARROLLO_FUNCIONAL_28D.md) · [Backlog con criterios de aceptación](../codex-worktrees/CODEX_BACKLOG_VIVO.md) · [Índice de continuidad](../CONTINUIDAD_PROYECTOS.md)

**Escala.** No iniciado = trabajo pendiente sin implementación registrada. En inicio = análisis, diseño o prototipo. En desarrollo = implementación parcial. Desarrollo avanzado = funciones principales implementadas con pruebas focalizadas. En validación / candidato de entrega = revisión identificada con evidencia y aceptación pendiente. Completado = alcance descrito con criterio de cierre aprobado. Bloqueado señala una dependencia concreta.
