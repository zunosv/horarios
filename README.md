# NOCTIS · Texaco Aeropuerto

Planificador quincenal para Pista, Tienda, Cafetería, Mantenimiento y Administración.

Descarga el ZIP del proyecto, extrae toda la carpeta y abre `index.html` en un navegador moderno. Funciona sin instalar dependencias. Para un origen de almacenamiento estable puedes ejecutar `python -m http.server 8000 --bind 127.0.0.1` y abrir http://127.0.0.1:8000.

## Preparar el horario

1. Selecciona **Empezar con mi equipo** para retirar los ejemplos. Elige el mes y la quincena en Calendario.
2. Agrega personas por área. Como alternativa, en **Archivos** puedes importar la lista de Pista del archivo original `horario-texaco-6.html`. Se leen nombres, cargos y turnos base. Los códigos especiales sin turno se inicializan con D. Revisa el turno y el descanso de cada persona antes de generar. La importación deja los días vacíos y sustituye el plan completo si todavía estás en modo de ejemplo.
3. Selecciona un código y toca las casillas. Para rellenar una fila, toca el nombre, define su descanso y marca la opción de rehacer la fila. Puedes crear códigos con entrada y salida propias.
4. Para planificar otra quincena, abre el destino y pulsa **Generar horario**. Elige el origen, una o todas las áreas y la asignación. La rotación avanza un turno por generación en Pista. Revisa las ausencias y la cobertura diaria antes de compartir.
5. **Imprimir** usa el área y filtro visibles. **Archivos → Exportar quincena** incluye todas las áreas en CSV. La cobertura cuenta personas asignadas por día, sin comprobar los mínimos de cada turno.

Los datos se guardan en el navegador y dispositivo actuales. Descarga un respaldo JSON antes de mover la carpeta, cambiar de navegador o borrar los datos del sitio. Restaurar un respaldo sustituye todas las quincenas. Guarda los respaldos y CSV en privado.

## Código

- `index.html` contiene la interfaz.
- `css/horarios.css` define las vistas de escritorio, móvil e impresión.
- `js/plan.js` contiene fechas, plantillas y validación.
- `js/app.js` gestiona edición, historial, almacenamiento e intercambio de archivos.
