# Diseño roguelike (30-nov, borrador aprobado)

## Bucle
1. **Pueblo natal** (casa, taberna, tienda): taberna = elegir 1 compañero de 3 (Helen, Marta, Clara); tienda = comprar y mejorar equipo con el oro de la run. Salida sur = empieza la run.
2. **Mapa tipo Slay the Spire** (1 acto, 8 pisos, 3 caminos por piso, ramas que se cruzan). Piso 4 = **Hoguera** (pueblo distinto): contratar más compañeros (grupo máx. 4 con David), tienda, NPC con misiones secundarias. Piso 8 = jefe.
3. **Muerte** → vuelta a la casa de David; se desbloquea un **Recuerdo** (trozo de historia) y se conserva parte del oro.
4. Victoria = derrotar al jefe del acto 1 (más actos más adelante).

## Qué se conserva al morir
- Se conserva: Recuerdos (historia), 50 % del oro ganado en la run (sin tope) como "oro semilla", compañeros ya vistos.
- Se pierde: niveles, equipo comprado/mejorado, objetos, compañeros contratados. (Las armas se mejoran con oro de la run, así que son de la run.)

## Nodos del mapa
Batalla · Élite (más recompensa) · Descanso (cura) · Cofre/Evento · Mercader · Hoguera (piso 4) · Jefe (piso 8). Los pisos 1-2 solo batallas fáciles.
Misiones de la Hoguera: el NPC pide una condición en una batalla futura (p. ej. "gana sin bajas", "acaba en ≤4 turnos"); al cumplirla da una ventaja para la run (+ataque, pieza de equipo, oro).

## Progresión dentro de la run
XP fija por batalla, nivel máx. 8 (tabla `TT.Growth`), equipo 1 arma + 1 armadura, mejora +1..+3 con oro en la tienda. Sin consumables por ahora.

## Historia (borrador inventado, cambiable)
David hereda la armadura de su padre, que murió defendiendo el paso. Cada vez que cae, despierta en su casa y el pueblo lo recibe como si nada. Recuerdos: (1) la armadura late; (2) el herrero reconoce el acero; (3) la posadera recuerda a su padre; (4) Helen/Marta/Clara también "vuelven" a veces; (5) el padre selló un pacto: su hijo no morirá de verdad, pero el pueblo queda atrapado; (6) el jefe del paso es el padre, atado al mismo pacto. Final: romper el pacto.

## Hitos
- **A** `run.js`: estado de run (oro, grupo, piso, mapa) + Save v3 (meta: recuerdos, oro semilla).
- **B** Generador de mapa + escena `scene_map` (UI 2D, 3 opciones por piso).
- **C** Nodos: batalla (encuentros por piso/dificultad), descanso, cofre.
- **D** Taberna (elegir compañero) + tienda (comprar/mejorar) + XP/niveles de la run (sustituye hitos 11-12).
- **E** Muerte y vuelta + Recuerdos (reescribir `story.js`).
- **F** Hoguera (pueblo 2), contratar, misiones.
- **G** Élites, jefe, eventos, equilibrio.
