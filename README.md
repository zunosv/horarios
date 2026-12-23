# Atlas · Texaco Aeropuerto

Abrí [index.html](index.html) desde un servidor web con las carpetas css y js del proyecto. Para uso local, ejecutá `python -m http.server 8000 --bind 127.0.0.1` desde la raíz y visitá [Atlas local](http://127.0.0.1:8000/). Usá siempre la misma dirección, navegador y perfil para acceder a tus datos.

## Preparar la quincena

1. En **Empleados**, agregá nombres y cargos o importá una lista desde el HTML original o un respaldo de empleados de Atlas. Las fichas se identifican por nombre al importar. Revisá los homónimos. Desactivar una ficha conserva los horarios anteriores.
2. Elegí Pista, Tienda, Cafetería, MTTO o Admin. Verificá estación, mes y días y pulsá **Actualizar**. Cambiar las fechas modifica el período de la tabla actual. Para preparar otro horario sin reemplazar el actual, usá el generador de quincenas futuras.
3. Pulsá **Agregar empleado**. Escribí al menos dos letras para buscar en el directorio. Elegí el turno y la asignación inicial. En **Gestión de Turnos** podés ajustar los turnos y cargos por área.
4. Tocá una casilla para editarla. Para **Intercambiar turnos**, elegí un día y dos personas del área. Revisá la vista previa y confirmá. Las casillas vacías y las vacaciones quedan excluidas.
5. En **Historial**, al pie del menú lateral, consultá hasta 100 ediciones de turnos con fecha, hora y valores anteriores y nuevos. Podés deshacer la última edición si las filas, el período y las casillas siguen coincidiendo. El intercambio se revierte completo. Los cambios en el directorio no se deshacen desde aquí.
6. Usá **Revisar conflictos** antes de compartir. Atlas señala turnos regulares sin personal, turnos de Pista sin JP y posibles asignaciones dobles por nombre el mismo día, aunque los horarios no se solapen. En la quincena anterior solo revisa el área visible.
7. **Imprimir / PDF** prepara el área abierta en horizontal. Si hay alertas, podés volver a la tabla o continuar. Elegí una impresora o guardar como PDF en el diálogo del sistema si está disponible.

## Datos y versiones anteriores

Atlas guarda fichas, horarios e historial en IndexedDB en el navegador. No hay sincronización entre dispositivos. **Respaldar lista** exporta solo empleados. Guardá los respaldos fuera del repositorio público. Borrar los datos del sitio puede eliminar el trabajo local.

Al iniciar por primera vez, Atlas intenta recuperar nombres y cargos de las quincenas locales de NOCTIS que no sean de ejemplo. Para consultar los horarios anteriores, abrí [noctis.html](noctis.html) en el mismo origen y perfil. Los archivos HTML originales se conservan.

**Horas extras** está vacío hasta definir las reglas de cálculo.

Consultá el [registro de cambios y pruebas](CHANGELOG.md).
