# Para el abogado: lo que falta en los textos legales (2026-12-31)

Los textos revisados son los borradores de la app (`docs/legal/`: aviso de privacidad y términos, en los dos idiomas). Aquí no se cambió ninguno. Esta nota describe lo que hace el programa; no es una opinión legal ni texto para clientes, y no se publica con el sitio.

**Estado:** «existe» = ya está en la app, en pruebas por invitación. «Planeado» = construido o decidido, pero apagado; el texto hace falta **antes de encenderlo**.

| # | Tema | Estado | Qué hace | Qué les falta a los textos |
|---|---|---|---|---|
| 1 | Arranque remoto | Existe (0.59) | Cualquiera dentro del auto puede manejarlo sin la llave durante dos minutos. Pregunta cada vez; 2 por minuto y 10 al día | Términos 6.2 no lo menciona. Falta quién responde por quien maneja |
| 2 | Modos de clima con ocupantes: mantener clima, perro, campamento y protección contra calor | Existe (0.59) | Apagarlos pregunta antes, porque puede haber alguien adentro. Un comando puede fallar o llegar tarde | Términos 6.2 advierte sobre el clima en general, no sobre estos modos ni sobre apagarlos |
| 3 | Apple Watch | Existe (0.57; nuevo aspecto en 0.60) | Recibe del iPhone el estado de los autos, sin VIN, ubicación ni sesión, y manda comandos a través de él | No aparece. Los textos hablan de la Mac |
| 4 | Apple Watch sin el iPhone | Planeado | El reloj tendría su propia llave y sesión. Se enlaza con confirmación en el iPhone; máximo 3; abre el auto solo si el reloj tiene código | Un equipo más con acceso a la cuenta, y qué hacer si se pierde |
| 5 | Dashcam | Existe (0.56) | Lee la memoria del auto en el equipo de la persona. Nada se sube. Guarda copias y un reporte de una página | No aparece. Los videos muestran a terceros, sus caras y sus placas. Falta también decir qué valor tiene el reporte como evidencia |
| 6 | Datos en vivo en la memoria del servidor | Planeado | El último valor de cada dato queda legible en memoria mientras el auto está conectado y **hasta 30 minutos después**. Con permiso de ubicación, incluye dónde está | Aviso, sección 6: dice «unos 10 segundos». Dejaría de ser cierto para quien siga su auto en vivo. Revisar también la frase aprobada del sitio, «un instante en memoria» |
| 7 | Cochera | Planeado | Al presionar, se usa la ubicación **del teléfono**, no la del auto. No se guarda, y **se envía a Tesla** con el comando, porque Tesla la exige | El aviso solo habla de la ubicación del auto. Falta este dato, su finalidad y Tesla como quien lo recibe (sección 5) |
| 8 | Permiso del dueño a un conductor | Planeado | El dueño autoriza una vez, desde su cuenta, que un conductor grabe el auto. Lo quita cuando quiera. Máximo 5 por auto | No aparece. Aviso 3.5 solo pide avisar a otras personas. Lo grabado puede incluir trayectos del dueño o de otros, y se queda con el conductor aunque termine el permiso |
| 9 | Lo que ve el dueño | Planeado | La etiqueta que puso el conductor, la fecha del permiso, el último día con grabación y si terminó. No ve lo grabado | Falta decírselo a los dos |
| 10 | Varios dueños | Planeado | Cualquier cuenta dueña del auto puede ver y quitar los permisos. Así, **un dueño puede enterarse de que existe otro** y de que dio o quitó un permiso | Falta avisarlo, y decidir si se acepta |
| 11 | Todos los controles desde el navegador | Planeado | Los que abren el auto o dejan manejarlo piden una llave de acceso cada vez; incluye el arranque remoto | Términos 6.3 tiene una lista cerrada de comandos delicados, sin arranque remoto ni cochera, y dice que hoy solo se hacen desde la app |

Las preguntas sobre el permiso del dueño ya están en el repositorio del servicio: `docs/legal/permiso-del-dueno-para-abogado.md`.

## Lo que hay que decidir primero

1. **Punto 6**, antes de encender los datos en vivo: el plazo del aviso y la frase del sitio.
2. **Puntos 1 y 2**: ya se usan en las pruebas, y los términos no los cubren.
3. **Puntos 8 y 10**, antes de encender el permiso del dueño.
