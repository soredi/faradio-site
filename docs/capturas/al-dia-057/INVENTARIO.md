# Inventario del sitio y de la web app frente a Faradio 0.57.0

Revisado el 31 de diciembre de 2026, contra el CHANGELOG 0.55 a 0.57, `docs/DECISIONES.md` y `docs/pruebas/2026-12-31-iphone-auto-real.md` de la app.

## Sitio (faradio.app)

| Dónde | Lo que decía | Estado | Qué se hizo |
|---|---|---|---|
| Todo el sitio | Versión 0.54.0 | Atrasado | 0.57.0 |
| Inicio, descripciones e imagen al compartir | Apple Watch próximamente | Atrasado (0.57) | Mac, iPhone, iPad y Apple Watch; imagen nueva `og-4.png` |
| Inicio | Nada de Dashcam | Faltaba (0.56) | Sección y renglón en la barra lateral |
| Inicio, iPhone y iPad | Apple Watch: planeado, solo autos de ejemplo | Atrasado | Sección propia: en pruebas, necesita el iPhone, lo que falta |
| Inicio, iPhone y iPad | Sin confirmar en un auto real | Atrasado | En iPhone ya se confirmó: lectura, quitar seguros, luces y clima. El iPad, no |
| Inicio, controles; FAQ; llave virtual | Cada comando se firma en tu Mac | Atrasado (0.55) | Lo firman los servidores si entraste con Tesla; el dispositivo, con credenciales propias |
| Inicio, planes | Trace decía dos veces grabar con la Mac apagada: en pruebas y planeado | Contradictorio | Queda «En pruebas» |
| Inicio, primera pantalla | Captura con credenciales de desarrollador | Atrasada | `sign-in-*` |
| FAQ, cómo empezar, hoja de ruta | La Alpha pide credenciales de desarrollador | Atrasado (0.55) | Solo la cuenta de Tesla; las credenciales quedan en Avanzado |
| FAQ | Nada de videos ni del reloj | Faltaba | Tema Dashcam (3 preguntas) y dos preguntas del reloj |
| Guías | Ni Dashcam ni Apple Watch | Faltaba | `docs/dashcam.html` y `docs/apple-watch.html` |
| Cuenta de Faradio, privacidad y seguridad (guías) | La cuenta es opcional y sin ella nada pasa por los servidores | Atrasado (0.55) | Entrar con Tesla ya es la cuenta. Sin ella, solo con credenciales propias |
| Planes | Sin Dashcam | Faltaba | Un renglón, en los cuatro planes; lo planeado, con su plan según la app |
| Pantallas | Siete secciones, ⌘1 a ⌘8 | Atrasado | Ocho, hasta ⌘9 |
| Solución de problemas, navegador, hoja de ruta, novedades | Sin nada de 0.55 a 0.57 | Faltaba | Agregado |
| `gift-*` | «regalo de SOREDI» | Nombre viejo | Recortadas de la misma captura, sin ese renglón |
| Sugerencias, TestFlight | Al día desde 0.54 | Bien | Sin cambios, salvo que TestFlight también es para Mac y Apple Watch |
| Mapa del sitio (sitemap) y robots | No existen | — | No se agregaron |

## Web app (app.faradio.app)

| Dónde | Lo que decía | Estado | Qué se hizo |
|---|---|---|---|
| Ajustes | Nada de otros dispositivos | Faltaba | «Faradio en tus otros dispositivos»: Dashcam no está aquí y por qué, Apple Watch, historial |
| `docs/PARIDAD.md`, README | Hasta 0.50 | Atrasado | Renglones de 0.55 a 0.57 |
| Planes | Sin Dashcam | Sin cambio | La lista sale de lo que da el servicio; Dashcam es gratis y no pasa por él |
| Novedades | No hay esa pantalla | — | No se creó |

## Queda atrasado

- Aviso de privacidad y términos (no se tocan aquí): no hablan de Dashcam, del Apple Watch ni de que entrar con Tesla pasa por los servidores.
- Capturas de Dashcam en iPad y de la primera pantalla completa: todavía dicen «servicio de SOREDI». No se usan; hay que repetirlas en la app.
- No hay captura de la primera pantalla nueva en Mac ni en oscuro.
