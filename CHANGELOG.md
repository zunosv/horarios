# Cambios de Atlas

## 22 de diciembre de 2026

### [Íconos SVG](https://github.com/zunosv/horarios/commit/6869caeadb2e399962b596beac5e07311e1367d3)

Se sustituyeron emojis en los controles de quincena, configuración de turnos, generación y horarios futuros. Se mantuvieron los íconos del menú lateral. Se validó la estructura XML de 15 íconos y se probó la generación de las cinco vistas de configuración y los botones de quincena en un entorno simulado.

### [Revisión e intercambio de turnos](https://github.com/zunosv/horarios/commit/6ba72cc0ca852123adc60e1ad78050ac4a99ca59)

Se incorporaron avisos antes de imprimir, intercambio entre dos personas y un historial local con deshacer. Se simularon conflictos, impresión con alertas, recarga, reversión de ambas casillas, cambios posteriores y edición de horarios futuros.

### [Inicio de Atlas](https://github.com/zunosv/horarios/commit/5feb6aceae7ae5b54106718ec61e3e47a3990d57)

Se recuperó la distribución de horario-texaco-6.html con archivos separados, directorio local de empleados, impresión horizontal y sección de horas extras vacía. El index anterior se conservó como noctis.html. Se simularon el guardado, la recuperación de una ficha y el autocompletado.

## Verificación pendiente en navegador real

- Agregar una ficha de prueba, recargar y comprobar el autocompletado con IndexedDB real.
- Probar un intercambio y deshacerlo tras recargar.
- Revisar la alineación de íconos en móvil y escritorio y la salida de una quincena completa en PDF e impresora.
