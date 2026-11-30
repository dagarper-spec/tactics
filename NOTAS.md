# NOTAS del proyecto (leer esto al empezar una conversación nueva)

## Reglas de trabajo
- Diseño primero, cambiar solo lo necesario, respuestas cortas, avisar de riesgos. No releer código que ya funciona.
- Scripts clásicos en `js/` y `css/`, three.js r128, delta time, lógica separada de la vista, cada archivo < ~11 KB acabado en `// FIN DE ARCHIVO`.
- Audio: Claude nunca hace música; dice qué sonidos crear (Flow Music) y el usuario envía los archivos.
- Tests (scratchpad): smoke6.js (batalla), verify.js, area_smoke.js. Cada uno acaba en "TODO OK".

## Historia
David (= guerrero, armadura de su padre, quiere ver una feria de caballos), Helen (arquera) y Marta (maga) son atacados por bandidos en el camino y se unen. En la 2ª batalla se une Clara (clériga). Ids internos: warrior/archer/mage/cleric.
Prólogo por defecto: casa de David (armadura + cofre) → ponerse la armadura → madre da consejo → taberna con rumores de bandidos → se abre salida sur → batalla 1 (David+Helen+Marta) → batalla 2 con Clara.

## Progresión (enfoque ligero, aprobado)
XP fija por batalla igual para todos, nivel máx. 8, tabla de crecimiento por clase (`TT.Growth`), enemigos fijos por encuentro. Habilidades como premio de batalla (por ahora todas). Equipo: 1 arma + 1 armadura, modificadores pequeños; se compra, se encuentra en cofres, se mejora en herrería (+1..+3, monedas + material). Sin consumables por ahora.

## Hitos
- HECHO: motor de batalla, sprites PixelLab, UI, escenas, guardado, pueblo, **10a** (`party.js`, `encounters.js`, Save v2), **10b** (código escrito, SIN probar en navegador).
- 10b: `dialog.js` (+`css/dialog.css`), `story.js` (guion como datos + hechos: intro, armor, mother, rumor, b1, b2, river), casa de David (`house` en areas.js, cofre = spot 'a'), NPC con `id` (madre, tabernera), salida sur del pueblo = batallas `ambush1` → `ambush2` (entra Clara) → `river`. Fin de batalla en historia: Continuar/Reintentar (`Encounters.cur.fromStory`). Nueva partida empieza en la casa. Enemigos de ambush1/2 sin equilibrar: ajustar jugando (`mod` en encounters.js).
- Casas del pueblo: texturas nuevas en `areatex.js` (entramado, ventanas con luz, tejas redondeadas, tejadillo en la puerta, hastial con ventana), 32 px/casilla. Árboles, suelo y props siguen con el estilo antiguo (pendiente si se quiere unificar).
- Pack externo "Pixel Crawler - Free Pack" (Anokolisa; uso comercial OK, no redistribuir el pack): solo se suben recortes usados en `img/env/` (árboles, arbustos, flores), cargados por `js/pack.js` (`canvas.sc` = escala). Siguiente: mobiliario de casa/taberna, NPC (aldeanos, camarero, caballero, mago, pícaro), fachadas y suelos. Densidad: pack 16 px/tile vs PixelLab celda 88.
- David civil: hoja PixelLab convertida con tools/make_pl.py como `traveler` (img/traveler.png, js/sheet_traveler.js); es el protagonista hasta ponerse la armadura (entonces `warrior`). Los interiores siguen 3D como antes; los muebles del pack se descartaron (no mezclaban).
- RECONSTRUCCIÓN DEL PUEBLO CON PIXELLAB (exterior sin casas; lista y prompts en el artefacto "Pueblo en PixelLab"): 1 casilla ≈ 32 px. HECHO: césped base (`img/env/ground_grass.png`, usado en `AreaTex.ground`, girado/espejado al azar por casilla; caminos y adoquines siguen procedurales ampliados x2). La tanda 1 trajo además decals con transparencia (flores, piedras, trigo, hojas) aún sin usar. Pendiente: resto de la lista.
- CAMBIO DE RUMBO: PixelLab no daba baldosas opacas ni caminos; se adopta el pack gratuito Pixeljad "Village Top Down" (16 px/baldosa, crédito a Pixeljad). `img/env/pj_terrain.png` (atlas: césped+detalles, tierra+detalles, parche 3x3) + `js/groundpj.js`: suelo a 2x2 baldosas por casilla (32 px), camino de tierra con borde autotile y esquinas interiores, adoquines en ':'. `AreaTex.ground` lo usa si está cargado. Pendiente: árboles/casas/vallas de Pixeljad (sin decidir; las casas giran con la cámara, ojo con billboards). Pixeljad tiene también versión NOCHE. Cainos Basic descartado (ruinas, gris).
- OBJETOS DEL PUEBLO: pack gratis CraftPix "Free Village Pixel Tileset for Top-Down Defense" → `img/env/cx_props.png` (atlas de recortes) + `js/propspx.js` (`TT.PropsPX.cell`, llamado al inicio de `AreaProps.cell` en exteriores): barriles 'o', cajas 'q', puestos 'v' (4 toldos), pozo 'w', farol 'l', carreta 'c' y leña 'g' (nuevos en el mapa, sólidos). Billboards 1/32..1/48 por px. Casas del pack descartadas (solo vista frontal; la cámara gira). Árboles/vallas/casas siguen con el estilo anterior. Caché de scripts `?v=1128f`.
- Sombras y brillos exteriores en pixel art (`areaview.js`): `blob(x,z,rx,rz)` = elipse dura de 32 px/casilla (tamaño según el objeto); `glow` exterior = 3 anillos escalonados (x0,6); sin brillo en puertas de casas. Pendiente: sombras reales de edificios (PCFShadowMap, bordes suaves) y bloom (render.js); areaview.js ya ronda 11 KB, partir si crece.
- PIXELADO GLOBAL (opción en ⚙): `TT.Quality.pix()` (localStorage tt_pix, 0 No / 1 Suave pr 0.67 / 2 Fuerte pr 0.5) baja el pixel ratio del render y el canvas usa image-rendering: pixelated. Sin probar en navegador; si gusta, hacerlo por defecto y ajustar según el zoom. Caché `?v=1128g`.
- INTERIORES CON PIXEL ART (prueba solo en la casa de David, `px: true` en areas.js): pack gratis CraftPix "Main Character's Home" → `img/env/cx_home.png` + `js/propsin.js` (`TT.PropsIN.cell`, llamado al inicio de `AreaProps.cell` en salas): fondo 'k' = estanterías/cajas como carteles, 'b' cama (nuevo), 't' mesa, 'o' barril, alfombra 'r' como plano en el suelo. Guild Hall (gratis, CraftPix) también descargado: tiene cofres, bancos, armeros, ciudadana (NPC familiar posible, ~24 px) — sin usar aún. Si gusta la casa, extender a taberna y tienda (activar `px` y mapear 'c' mostrador). Caché `?v=1128h`.
- Interior casa v2: los muebles planos (carteles) se veían como paneles → ahora cajas 3D (`propsin.js`): dibujo del pack en la cara frontal ('k' fondo), mesa con tapa texturizada y patas, cama con colchón en la tapa y cabecero; alfombra plana en el suelo; muro de piedra y suelo del pack (`wallTex`/`floorTex`, atlas ampliado a 176 px); luz ambiente 0.95 y sin brillos de pared en salas `px` (la pared salía blanca). Caché `?v=1128i`.
- Casa v3: cofre 'a' (caja con cofre del Guild Hall en la cara frontal), taburete 's' 3D de madera, chimenea 'p' (piedra del muro + llama del pack + 1 brillo), jarra y planta sobre la mesa, 2 ventanas en el muro oeste (`PropsIN.decor`, hijas del muro). Atlas cx_home.png ampliado (212 px alto). Mesa/cofre/etc. siguen el mismo patrón para taberna/tienda. areaview.js ya mide ~11,3 KB: si crece, partir. Caché `?v=1128k`.
- Casa v4: chimenea 'p' en el muro oeste entre las dos ventanas (col 0, fila 3; orientable: columna 0 = oeste), cofre en dos cajas con flejes dorados, cama de 2 casillas ('bb') contra el muro este con cabecero y pie. Mapa casa: filas 1-3 cambiadas. propsin.js ~10 KB. Caché `?v=1128l`.
- Casa v5 (más acogedora): sala 7x7 en vez de 9x7 (`k.k.k.k`, cofre (6,1), cama vertical 'b' (6,3)-(6,4) con el costado contra el muro este, chimenea (0,3), alfombra 2x2 junto al fuego, mesa (4,3), puerta 'e' (3,6)); 4 muebles en el muro norte con 2 ventanas entre ellos (cols 1 y 5) + 2 ventanas en el oeste. area_test.js actualizado a esas coordenadas. Caché `?v=1128m`.
- Casa v6 (aún más pequeña): sala 6x5 (`k.k..k`, cofre (5,1), cama vertical (5,2)-(5,3), chimenea (0,2), alfombra 2x2 (1..2,2..3), mesa (3,2) + taburete (3,3), puerta 'e' (2,4), madre en (2,1)); ventanas N en columnas 1 y W-2. story_test.js/area_test.js actualizados. Caché `?v=1128n`.
- Pueblo v2: adoquines de la plaza = 2 baldosas de CraftPix (`img/env/cx_cobble.png`, recoloreadas a gris cálido; 4 variantes con espejo; `groundpj.js`); camino de tierra hasta la salida sur (col 9, filas 10-11), quitado el ramal sin salida de la col 5 y la carreta movida a (11,10). Casa de David: cerrada, no tocar más. Siguiente: taberna y tienda (activar `px` y reusar `propsin.js`). Caché `?v=1128o`.
- SIGUE: probar 10b → **11** XP/niveles → **12** equipo/tienda/herrería.

## Pendiente del usuario
Audio: hit_light (music_victory y music_defeat ya incluidas). Sprites: NPC familiar, enemigos soldier/crossbow/captain, animaciones del hechicero. Confirmar defaults del prólogo.

## Taberna y tienda v1 (px)
- Ambas `px: true`: muro/suelo de piedra de la casa, muebles de pared (`furn` por columna en areas.js), mostrador 'c' y barril 'o' como cajas/cilindros 3D con textura propia (propsin.js). Tienda 7x6, taberna 9x7 con chimenea en el muro O.

## Cambios 29-nov (v1128q)
- Ballestero PixelLab (`img/crossbow.png`, `sheet_crossbow.js`) vía make_pl.py (el script falla al añadir el tag si index.html lleva `?v=`: añadirlo a mano).
- NPC del pack Guild Hall (`tools/make_npc.py`: solo idle, 4 direcciones; ~24 px, sc para 1.0 casilla): `aldeana` (tabernera), `aldeano` (mercader), `guardia`; 3 NPC por el pueblo (pozo, este, salida sur).
- Casa: sin madre y sin sus diálogos (flujo: armadura → taberna → salida; hecho `mother` eliminado); cofre en (0,3) junto a la chimenea; mesa más baja (0.56).
- Fix v1128r: la aldeana tenía `face: 6`; las caras válidas son 0-3 (N,E,S,O) y rompía la carga del pueblo.

## Cambios 30-nov (v1130a)
- Pueblo: quitados los 3 NPC (aldeano, aldeana, guardia). Único NPC exterior: `herrero` (PixelLab, `tools/make_pl.py` → `img/herrero.png`, `js/sheet_herrero.js`, solo idle 5 dirs) en (8,8). Los dos adjuntos eran el mismo archivo: falta el segundo NPC. Interiores (mercader, tabernera) intactos. Sin probar en navegador. Caché `?v=1130a`.

## NUEVO RUMBO (30-nov): roguelike — ver DISENO_ROGUELIKE.md (hitos A-G, sustituye hitos 11-12 y el prólogo lineal).

## ESTADO ACTUAL (30-nov) — por dónde vamos
- Interiores casa/taberna/tienda en pixel art hechos; falta que el usuario confirme con capturas la taberna y la tienda (mostrador y barriles con textura por código: pueden desentonar) y los NPC del pack (24 px, solo idle).
- Pendiente: probar 10b en navegador, equilibrar ambush1/2, hito 11 (XP/niveles) → 12 (equipo/tienda/herrería). Assets del usuario: poses de disparo/daño del ballestero, soldier, captain, sorcerer.
- Para gastar menos tokens: no releer archivos que funcionan; cambios con python/sed; no volcar tests largos; commits cortos.
- Pueblo: solo el herrero como NPC exterior. Segundo NPC: `posadera` (PixelLab) en (12,4). Interiores: tienda = herrero; taberna = posadera tras la barra + Helen (2,5), Marta (6,5) y Clara (8,3, mesa nueva (7,3)) como NPC 'de pie' en el sitio de los taburetes (sin pose sentada; taburetes quitados). Caché `?v=1130c`. Sin probar en navegador.
- Siguiente: hito A (`run.js` + Save v3). Antes, probar en navegador pueblo/taberna/tienda con los NPC nuevos.
- v1130d: pueblo sin NPC exteriores; quitado el taburete de Clara (taberna (8,3)). Pendiente: menús de inventario/equipo por personaje y selección de grupo para batalla (hito D).
- HITO A HECHO (v1130e): `js/run.js` (TT.Run: start/gold/party/recruit/bag/equip/end, oro semilla 20 % máx. 100, Recuerdos) + Save v3 (`run`, `meta`; migra v2). Test: `node tools/run_test.js` (acaba en TODO OK). Sin integrar en escenas aún. Siguiente: hito B (mapa).
- HITO B HECHO (v1130f, sin probar en navegador): `js/runmap.js` (generador seeded: 8 pisos, 3 nodos, piso 4 hoguera, piso 8 jefe; `avail/choose`), `js/scene_map.js` + `css/map.css` (escena DOM 'map', #runmap en index.html). `Story.exit` ahora empieza la run (compañero por defecto 'archer' hasta el hito D) y abre el mapa; el prólogo lineal quedó en `Story.exitOld`. Tocar un nodo solo lo marca (hook `TT.Run.onNode(n)` para el hito C). Test: `node tools/map_test.js`. Siguiente: hito C (batalla por nodo, descanso, cofre).
