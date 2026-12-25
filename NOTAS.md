# NOTAS del proyecto (leer esto al empezar una conversación nueva)

## Reglas de trabajo
- Diseño primero, cambiar solo lo necesario, respuestas cortas, avisar de riesgos. No releer código que ya funciona.
- Scripts clásicos en `js/` y `css/`, three.js r128, delta time, lógica separada de la vista, cada archivo < ~11 KB acabado en `// FIN DE ARCHIVO`.
- Audio: Claude nunca hace música; dice qué sonidos crear (Flow Music) y el usuario envía los archivos.
- Tests (scratchpad): smoke6.js (batalla), verify.js, area_smoke.js. Cada uno acaba en "TODO OK".

## Historia
(NOMBRES NUEVOS, 6-dic: ver sección «Nombres y plan de personajes» al final; esta historia aún usa los antiguos.)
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
- HITO C HECHO (v1130g, sin probar en navegador): `js/runnodes.js` (`Run.makeEnc` encuentro por piso/tipo, escalado 0.75+0.06*piso; `Run.onNode`: batalla/élite/jefe → escena battle con `{enc:'run', run:true}`; descanso = cura todo; cofre = objeto (60 %) u oro; mercader y hoguera = mensaje; `Run.after`: guarda vida de cada héroe (caídos revivem al 35 %), botín de oro, derrota → `Run.end(false)` y vuelta a la casa, jefe → `Run.end(true)` y pueblo), `js/items.js` (7 objetos de prueba). La vida pasa entre batallas (`enc.run` en units.js). `run.pending` repite la batalla si se recarga. Continuar en el título abre el mapa si hay run. Tests: `node tools/nodes_test.js`. Sin XP/niveles aún y sin menú de equipo. Pendiente de pulir: mapa más vistoso (el usuario lo quiere con más arte), pantalla de derrota con Recuerdo. Siguiente: hito D (taberna: elegir compañero; tienda; menús de equipo y grupo; XP).
- HITO D1 HECHO (v1130h, sin probar en navegador): `js/menu.js` + `css/menu.css` (ventana emergente `TT.Menu.show/close/card`, #menu en index.html). Taberna: hablar con Helen/Marta/Clara (NPC con `recruit`) abre el menú de compañero → flag `companion`; `Story.exit` exige armadura y compañero, y empieza la run (el flag se limpia). `Story.goal` actualizado. XP: `Party.addXp/need` (coste 30+10*nivel), `Run.after` da 15+3*piso (élite 45) a los del grupo y avisa de subidas. Pendiente D2: tienda (comprar/mejorar +1..+3 con oro de la run) y menú de equipo por personaje + grupo (botón en pueblo/mapa).
- HITO D2 HECHO (v1130i, sin probar en navegador): la run EMPIEZA al elegir compañero en la taberna (`Run.begin`; se puede cambiar mientras no se salga: `Run.canPick`), así tienda y equipo funcionan en el pueblo (oro = semilla). `js/equipui.js`: `TT.EquipUI` (botón «Equipo» en la barra superior, pueblo y mapa: héroes, ranuras, mochila, equipar/quitar) y `TT.ShopUI` (hablar con el herrero de la tienda: comprar los 7 objetos y mejorar +1..+3; coste = precio*0.6*(+actual+1); objetos concretos como 'sword1:2' vía `TT.Item`). Sin restricciones de clase por objeto. Menú de grupo (cambiar compañeros) solo en la taberna/Hoguera (F). Tests: run_test.js cubre XP y tienda. Siguiente: probar en navegador D1+D2, luego E (muerte y Recuerdos), F (Hoguera), G, y más arte para el mapa.
- 1-dic (v1130k, sin probar en navegador; three.js no carga desde la nube): Run: al ganar se recupera 40 % de vida (mín. 40 %, caídos vuelven al 40 %); enemigos más suaves (0.65+0.05*piso; 2/3/4 enemigos); `Run.finish(win)` (llamado desde `HUD.end`) aplica oro/XP/subidas y `Run.summaryHtml` los muestra en el panel de victoria, con el oro semilla. CONSUMIBLES: `TT.Cons` (potion 45 PV, bomb 40 fuego 3x3) como skills con `item`/`flat` (skills.js, actions.js, combat.js, selection.js: botón «Objetos» en modo move), cantidades en `run.cons`, se compran en la tienda (`Run.buyCons`). PUEBLO: taberna = casa sureste (letra N, puerta 'n'; la antigua B queda cerrada), cartel de poste con texto (`def.signs` en areas.js → `signCanvas` en areaprops.js) para TIENDA y TABERNA, arco de madera en la salida ('x', `arch` en areaprops.js), carro quitado, adoquines con relieve (pasada final en groundpj.js: luz NO, sombra S/E). Tests: `node tools/items_test.js`, `areas_test.js`. Siguiente: hito E.
- 1-dic (v1130l): nodos no-batalla: Mercader (piso aleatorio) abre `TT.ShopUI` y Hoguera (piso 4) cura todo el grupo. APLAZADO por decisión del usuario: pueblo intermedio de la Hoguera (contratar hasta 4, misiones secundarias; diseño pensado: área 'camp' con NPC reclutables a 60 monedas, quest NPC con 3 misiones tipo 'victoria limpia', 'en ≤5 rondas', 'derrota una élite'). Siguiente: hito E (muerte y Recuerdos).
- 1-dic (v1130m): oro semilla = 50 % del oro ganado en la run, sin tope (antes 20 %, máx. 100). Constante `SEED_PCT` en run.js.
- 2-dic (v1130n, sin probar en navegador): HISTORIA: la armadura y el AMULETO (flag `amulet`, «renacer en el pueblo»; su texto sale en el menú Equipo) los da el herrero de la tienda la primera vez que se habla con él (`Story.talk`, diálogo `smith`, David se viste con `dress`); el cofre de casa está vacío. La tabernera (`bar_tax`) da una poción a David y cuenta lo de los impuestos del rey; flag `tax`; si aún no hay run, `potionPending` la da al empezar; en cada run siguiente da otra al hablar con ella (`run.flags.potion`). HABILIDADES: los héroes empiezan sin ellas (`skills: []`, `sp`), cada nivel da 1 punto y se activan en «Equipo» (`Party.unlock/locked`); `Actions.kit` filtra solo con run activa (la batalla de prueba tiene todas). EQUILIBRIO: enemigos 0.5+0.04*piso, 2 enemigos hasta el piso 4 y 3 después; oro por batalla 20+8*piso(+0-9), élite 50+10*piso, jefe 250, cofre 40+10*piso; XP 20+4*piso, élite 60. TABERNA: Clara en la misma mesa que Marta (7,4), mesa extra quitada. MÚSICA: `Audio.playThen` y `Run.wake`: tras morir, la música de derrota suena (o continúa) al despertar en casa y luego pasa a la del pueblo. DUDA abierta: Clara de batalla y de la taberna usan la misma hoja (img/cleric.png), no se ve diferencia en el código; pedir captura. Tests: kit_test.js (kit por run, regalo de poción), run_test.js (habilidades).
- HITO E HECHO (v1130o, sin probar en navegador): `js/cine.js` + `css/cine.css` (#cine: «clip» de imágenes fijas, fondo en degradado + sprites ampliados + texto, tocar avanza, botón Saltar; `TT.Cine.play(frames, done)`), `js/memories.js`: 6 Recuerdos (uno por muerte: armadura late, herrero, posadera, Helen/Marta/Clara, pacto, jefe = padre), escena de caída (`Memories.wake`, con piso y oro conservado), final del acto 1 (`Memories.finale`, tras vencer al jefe, con música de victoria) y reacciones de herrero (2 y 5 recuerdos) y tabernera (3 y 6) una sola vez cada una (`Memories.react`, llamado desde `Story.talk`). `Run.lastEnd`/`Run.wake`/`Run.finale` enlazan la batalla con `scene_area`. Test: `node tools/memories_test.js`. Siguiente: probar todo el bucle en el navegador; luego pueblo intermedio de la Hoguera (contratar, misiones), arte del mapa, restricciones de objetos por clase, Clara de batalla vs taberna (pedir captura).
- 2-dic (v1130p): CLIP nivel 1 (`js/cine.js`): sprites con reposo de 2 fotogramas + vaivén, zoom lento, partículas según el fondo (brasas/polvo/nieve/motas), texto que se escribe solo (un toque lo completa, otro avanza), destello blanco en la escena de caída (`flash`). Probado en Chromium con maqueta (sin errores). MAPA ILUSTRADO (`js/mapart.js`, SVG): hierba, cordillera y laderas, castillo en el jefe, río con puentes (piso 5-6), caminos de tierra (los de la hoguera/aldea se resaltan en dorado), bosque, casitas, aldea al sur, tienda del mercader, tienda+hoguera animada en el piso 4, bandera en élites, tienda verde en descansos. `scene_map.js` usa `MapArt.pos/svg` y `aspect-ratio` en vez de altura fija. Capturado con Playwright y revisado. Nota: nivel 2 (personajes que caminan) reservado para las escenas del pacto y del final.

## v1130q — XP visible
- Botón "Equipo ★n" brillante cuando hay puntos de habilidad; panel de Equipo con filas "Activar (1 punto)" por habilidad.
- Kit UI Craftpix evaluado: paneles Equipment/Inventory/Craft, botones, iconos usables; sin árbol de habilidades (se puede hacer con círculos/candado/estrellas del panel Levels). Pendiente de decidir.

## v1130r — Menú Equipo con kit Craftpix
- `img/ui/` (panel.png 9-slice, nodes.png circulos+candado, icons.png): recortes del kit gratis Craftpix "Basic Pixel Art UI for RPG" (revisar licencia en su License.txt; no redistribuir el pack).
- #menuBox usa border-image (panel verde/pergamino) en TODOS los menús. `E.open`: pestañas por héroe, ranuras arma/armadura con icono, árbol de habilidades (nodos: oscuro=activa, claro brillante=disponible, candado=sin puntos; click activa). Icono por habilidad en `skIcon`.
- Pendiente: árbol con ramas/dependencias reales y más habilidades por clase; tienda con el mismo estilo (iconos).
- v1130s: tienda con filas de icono (arma/armadura/poción/explosivo) y títulos de sección.
- v1130t: css/skin.css (cargado el último): paneles pergamino/madera (paper.png, wood.png) y botones verdes (btn.png, btn_main.png) para .panel, #hud, #end, #dlg, #title/#queue/#cfg, .plank y botones de acción. Probado solo en maqueta (menú); revisar batalla/título/diálogo en el juego real (posible ajuste de padding/tamaños).
- v1130u: menús vuelven al estilo anterior (skin.css quitado, copia en scratch; los marcos del kit solo quedan en Equipo/tienda). Soldado enemigo PixelLab (img/soldier.png, js/sheet_soldier.js, solo idle) vía make_pl.py; tag añadido a mano. Faltan sus poses de ataque/daño/muerte.
- v1130v: soldado: reconocidas sus animaciones reales (golpe de lanza=sword 9 fotogramas, Walking). make_pl.py: 'golpeando' antes de 'lanz' (antes se tomaba como cast). Faltan hurt/die del soldado.

## v1130w — Dones de nivel (decisiones)
- `js/perks.js` (`TT.Perks`): cada nivel da 1 punto de habilidad (`sp`) Y 1 don (`pk`) a elegir entre 3 con contrapartida (12 dones, 4 por clase). Oferta determinista guardada en `r.offer`; elegidos en `r.perks`; `Party.stats` suma sus mods. Menú Equipo: bloque «✦ Don de nivel» arriba; badge «Equipo ★n» cuenta sp+pk. Test: tools/perks_test.js.
- Ya existían hit-stop, temblor, números y SFX de impacto (playfx.js/impact.js): no hace falta rehacerlos.
- Siguiente según análisis de producto: reliquias/eventos en el mapa, más tipos de enemigo + telegrafiar su acción, tutorial/previsión de daño, más contenido (2º escenario), unificar estilo artístico.

## v1130x — Reliquias
- `js/relics.js` (`TT.Relics`): 9 reliquias pasivas de run (`run.relics`, oferta guardada en `run.relicOffer`): stats de grupo (df/at/hp/rs+mg/vl), +25 % oro, +25 % XP, +20 % curación tras victoria, -20 % precios (`Run.price`, usado en tienda/mejoras/consumibles). Ganar una élite deja a elegir 1 de 3 al pulsar Continuar (`R.relicPick`); cofres: 25 % reliquia directa. Equipo muestra «Reliquias:». Test: tools/relics_test.js.
- Pendiente: eventos con dilema en el mapa; enemigos nuevos con acción anunciada; tutorial/previsión de daño.

## Prototipo low poly (4-dic) — `proto/lowpoly.html` (abrir en .../tactics/proto/lowpoly.html)
- Archivo único independiente (three r128 + bloom + FXAA): tablero diorama 8x8, héroes David/Helen/Marta y enemigos soldado x2 + capitán procedurales con rig de piezas (idle, caminar, ataque con embestida, golpe/parpadeo, caída), números y partículas con pools, hit-stop, temblor, cámara orbital (botones ⟲⟳ o arrastrar), HUD oscuro. Tocar héroe → tile azul (mover) o enemigo (atacar); «Fin de turno» ejecuta la IA enemiga.
- Probado solo con THREE falso en Node (sin excepciones en turnos); el aspecto real lo juzga el usuario. Decisión pendiente: migrar todo a low poly (orden: batalla, mapa, pueblo-diorama, recuerdos) o descartar.

## v1130y — Batalla en low poly (en el juego real)
- `js/lpchar.js` (`TT.LPChar.make(tipo)`: 9 modelos con rig; `TT.LP` = interruptor, `?lp=0` vuelve al pixel art, `?lp=1` lo enciende, se guarda en localStorage `tt_lp`), `js/lpprops.js` (árbol, roca, antorcha), `js/unitview3d.js` (mismo contrato que `TT.UnitView`: picks/items/busy/select/face/flash/kill/attack/posOf/snap/moveAlong/update; pose de brazos por tipo de animación de `TT.Anim`, giro suave, parpadeo rojo, azul si roto, muerte cayendo y encogiéndose). `terrain.js`/`scenery.js` con ramas `TT.LP` (colores lisos, agua con brillo, puente liso; árboles/rocas/antorchas 3D). `scene_battle.js`: elige vista según TT.LP; cámara más cerca (dist 15, mín. 6).
- Se mantiene la lógica, habilidades, alturas y ríos del mapa. Sin probar renderizado (three no carga en la nube): test `node tools/lp_test.js` con THREE falso.
- Pendiente: retratos/cola de turnos/insignias siguen con sprites pixel (UnitArt) — pasar a fichas con inicial o cabezas 3D; pueblo/interiores/mapa/escenas de recuerdos aún en pixel; luz y colores sin ajustar (esperando captura del usuario).
- v1130z: según captura del usuario la cámara empezaba demasiado cerca: ahora dist 21 (mín. 8, máx. 30) y pitch 0.92 en low poly. El aspecto de modelos/terreno/agua se ve bien en móvil; retratos de la cola/ficha aún en pixel.
- v1131a: retratos low poly (`js/lpportrait.js`, `TT.LPPortrait.get(tipo,size)`: busto del modelo renderizado una vez por tipo en un WebGL propio, con caché; si falla o no hay modelo cae al retrato pixel). Usado en la cola de turnos y el diálogo. NPC del pueblo (herrero, posadera…) siguen en pixel hasta migrar el pueblo. Sin ver renderizado.
- v1132a: **Hub low poly** (`js/lphub.js`, `js/scene_hub.js`, `css/hub.css`). Con `TT.LP`, `Scenes.go('area', {id: village|house|shop|bar})` se redirige a la escena `hub` (`TT.Hub.handles`): un diorama pequeño 8x12 con casa de David, herrería, taberna, pozo, plaza, puerta de «Salida», árboles/rocas/antorchas, humo y brasas animados. Se toca un edificio o una persona (sin caminar): Casa = cofre (`Story.spot`), Herrería = herrero (`Story.talk` → armadura/amuleto, tienda si hay run), Taberna = tabernera, Helen/Marta/Clara = `Story.recruitMenu`, Salida = `Story.exit`. Rótulos DOM sobre cada edificio y el del objetivo actual (`Story.goal`) late en dorado. Reutiliza wake/finale (`Memories`), música e intro. David pasa de viajero a guerrero con `dress()`. Cámara fija de diorama (fov 42, ajusta la distancia al ancho de pantalla, zoom limitado). Modelos nuevos `herrero` y `posadera` en `TT.LPChar` (también mejoran los retratos). Con `?lp=0` sigue el pueblo pixel de siempre. Test: `node tools/hub_test.js` (THREE/DOM falsos). Sin ver renderizado: colores, encuadre y tamaño de rótulos a ajustar con capturas.
- Pendiente tras el hub: mapa de la run y escenas de recuerdos/cine aún en pixel; interiores (tienda/taberna) ahora son los menús/diálogos, no hay escena dentro.
- v1132b: arreglo de cámara: el hub dejaba el giro en 0 y la batalla de la run salía con otro ángulo que la de prueba; ahora batalla y salida del hub restablecen yaw π/4 y paso 0.
- v1132c: hub: rótulos más pegados a los edificios y tejadillo de la puerta de salida a dos aguas. **Mapa de la run en 3D low poly** (`js/lpmap.js`: terreno largo con río+puentes entre pisos 5-6, montañas, árboles, aldea y una maqueta por tipo de nodo —espadas, calavera+bandera, tienda, cofre, puesto, hoguera, castillo—; `js/scene_map3d.js`). `Scenes.go('map')` redirige a `map3d` con `TT.LP`. El grupo (hasta 4 modelos) camina al nodo tocado y entonces se llama `Run.onNode`; los nodos disponibles tienen anillo dorado, rótulo con su tipo y botean; caminos activos en dorado; arrastre vertical = recorrer el mapa (se sustituye `Cam.pan` mientras dura la escena); encuadre según ancho de pantalla. Mismo flujo/estado que `scene_map` (Run/RunMap). Con `?lp=0` sigue el mapa SVG. `lphub.js` expone `TT.LPHub.kit` (piezas reutilizables). Test: `node tools/map3d_test.js`. Sin ver renderizado.
- Pendiente: escenas de recuerdos/cine (cine.js) aún en pixel; ajustar colores/encuadre del mapa con captura.
- v1132d: mapa 3D: menos brillo (pedestal disponible sin emisión, aro dorado con emisión baja, blancos de espadas/calavera/cimas apagados, caminos dorados más oscuros).
- v1132e: escenas de recuerdo/final (cine.js) con modelos low poly de cuerpo entero (`TT.LPPortrait.full(tipo, yaw, w, h)`: renderer propio con caché, giro de tres cuartos hacia el centro); sin low poly o si falla WebGL, vuelven los sprites pixel. Fondo en degradado y partículas DOM sin cambios. Sin ver renderizado.

## v1205b — Personajes del usuario y pueblo caminando
- Modelos del usuario, código original en `js/lpm_*.js` (`TT.LPModels`): traveler = David civil (Tomás), warrior = David con armadura de milicia, archer = Bruno (Helen ahora es chico), mage = Lía, cleric = Nerea. Asignación Lía/Nerea decidida por Claude: confirmar. Los nombres e historia del juego aún NO se han cambiado (los cambiará con el usuario). `js/lpdavid.js` eliminado.
- `js/lpfolk.js`: adapta al contrato de `LPChar.make(tipo, combate)`; en combate añade armas (escudo al brazo y daga, arco y carcaj, báculos); fusiona mallas por material (40-54 por personaje).
- Pueblo: David empieza en el centro y camina al destino tocado (`js/hubwalk.js` rutas y paradas, `js/hubmove.js` pasos/seguimiento); la acción ocurre al llegar. El compañero elegido le sigue; si se cambia, el anterior vuelve a su sitio.
- Sin ver con three.js real (visor aproximado). `tools/three_extra.js` amplía el THREE falso de las pruebas.
- PENDIENTE del usuario: HTML con animaciones de habilidades (funciones sobre pivotes, progreso 0..1, ids de `skills.js`). Enemigos aún con el modelo antiguo.

## v1205c — Menús low poly
- `css/lowpoly.css` (paneles, botones, ficha, cola), `lowpoly2.css` (ventanas, diálogo, rótulos) y `lowpoly3.css` (iconos y paisaje del título). Solo con `html.lp` (lo pone `lpchar.js`); `?lp=0` vuelve al aspecto anterior. Marcos = SVG facetado como border-image.
- Probado en Chromium móvil (390x780) con el HTML/CSS/JS reales sin three.js. Quedan en pixel los iconos de tipo de daño de la ficha (`TT.Icons`).
- El mapa SVG y el kit Craftpix solo se usan ya con `?lp=0`.

## v1206a → v1206b — Escena Cero (clip inicial)
- Al pulsar «Nueva partida» (tras confirmar el borrado) se reproduce el clip del usuario (`js/intro_scene.js` mundo 3D con render propio, `js/intro.js` guion/cámara/subtítulos, `css/intro.css`, `#intro` en index.html) y luego se abre la casa. Botón pequeño «Saltar» arriba a la derecha (fundido a negro de 0,3 s). Dura 39,6 s; libera el render al acabar. Si no hay WebGL o falla, pasa directo.
- Usa el modelo del aldeano del juego (`TT.LPModels.traveler`). Subtítulos con los nombres del clip (TOM, MALAKOR): cambiar con el resto de la historia. Sonido del clip original desactivado (su `sound()` empezaba con `return`): sin audio hasta que haya.
- Test: `node tools/intro_test.js` (THREE falso: fin natural, saltar, done una sola vez). Sin ver renderizado 3D real (three no carga en la nube); UI comprobada en Chromium.
- **v1206b: sustituido por el clip nuevo (con música y más detalle).** Se regeneran `js/intro_scene.js` (mundo: aldea, reloj colosal, torre y Malakor, espada, partículas con textura `dot`, que se libera en `dispose`) y `js/intro.js` (END=41 s). Misma activación y botón «Saltar».
- Música: `audio/music_intro.mp3` (43 s, extraída del clip). `new Audio` reutilizado y precargado desde el título (`TT.Intro.preload()`); volumen 1 con el mismo fundido final que el clip (desde 38,4 s); respeta el interruptor de Sonido (`TT.Audio.enabled===false` → muted); si el MP3 tarda en arrancar se coloca en el punto del clip (`playing` → `currentTime`); al saltar se apaga en 0,3 s junto al velo negro; se pausa al acabar.
- Test ampliado (`Audio` y `createElement` falsos): duración ≈41 s, música una vez y parada al final, mute, saltar.

## Nombres y plan de personajes (6-dic) — SOLO ANOTADO, aún no cambiado en el código
- Nombres nuevos (cuidado: «Helen» pasa a ser otro personaje): David → **Tom** (`warrior`/`traveler`), Helen → **John** (`archer`), Marta → **Helen** (`mage`), Clara → **Martha** (`cleric`), Tabernera → **Ann**, Herrero → **Joseph**. Los ids internos (`warrior/archer/mage/cleric`) no cambian. Hacer el cambio en un solo paso (textos de `story.js`, menús, cine/recuerdos, subtítulos del clip TOM/MALAKOR, rótulos del hub) para no mezclar nombres.
- Cada uno de los 4 de batalla (Tom, John, Helen, Martha) tiene dos juegos de ropa y animaciones:
  - Ropa de pueblo + animación de andar → HECHO (los 4).
  - Ropa de batalla + una animación por habilidad y otra por ataque normal. Hay 3 versiones según suban de nivel → Tom ya tiene la primera (confirmar con el usuario si es ropa, animaciones o ambas); falta el resto de Tom (niveles 2 y 3) y todo John, Helen y Martha.
- HECHO: modelos de pueblo de los 4 + Tom con armadura, caminar en el hub, clip inicial con música.
- POR HACER:
  - Ann y Joseph como personajes con detalle (hoy son modelos sencillos `herrero`/`posadera` de `TT.LPChar`).
  - Enemigos nuevos con todas sus animaciones de habilidades (hoy usan el modelo antiguo).
  - Escenas de diálogo de historia.
  - Animaciones de habilidades del usuario (HTML pendiente): una función por habilidad `animar_xxx(rig, p)`, p 0..1, solo giros de pivotes, empieza y acaba en reposo; ataque normal incluido.
  - Cambio de nombres e historia (arriba).

## v1206c — Historia nueva: escenas de diálogo (novela visual)
- **Quitado** el cuadro de diálogo antiguo (`js/dialog.js`, `css/dialog.css`, `#dlg`) y TODO el guion antiguo (`story.js` reescrito: sin intro de la casa, sin diálogos de la tabernera ni del cofre, sin reacciones de NPC en `Memories.react`, sin textos de las batallas de historia). Efectos: la tabernera ya no regala la poción (queda `Run` con `potionPending`, sin quien lo active), tocar la casa no dice nada y las frases de NPC sin guion salen como antes en el rótulo del pueblo. Los recuerdos/final (`cine.js`, `memories.js` wake/finale) NO se han tocado y aún usan los nombres antiguos.
- **Nuevo sistema** `TT.VN` (`js/vn.js` + `css/vn.css`, `#vn` en index.html): `TT.VN.play(escena, [[quién, texto], ...], done)`. Fondo 3D fijo (`TT.VNScenes[escena]`), franjas de cine con trama, cuadro de pergamino con etiqueta de nombre, retrato en rombo (`TT.LPPortrait.get`) y gema ▼. El cuadro **salta al lado de quien habla** (`side` L/R de la escena) y solo salta si cambia el hablante; máquina de escribir (38 letras/s); tocar completa el texto y luego avanza; botones **Auto** y **Saltar** arriba a la derecha. Línea sin quién = narración centrada. Fundido a negro al abrir/cerrar; `TT.VN.open` sustituye a `TT.Dialog.open`.
- **Escena de la herrería** (`js/vn_forge.js`, `TT.VNScenes.forge`): interior low poly con fragua animada (llamas, luz que parpadea, ascuas), yunque, banco, barril y armero; Tom (`traveler`, izquierda) y Joseph (`herrero`, derecha) frente a frente con respiración, gesto al hablar y cámara que se ladea un poco hacia quien habla. Render propio que se libera al acabar. Encuadre calculado a mano (personajes sobre el cuadro de diálogo en horizontal y vertical).
- **Flujo**: Escena Cero → pueblo con la herrería parpadeando (objetivo) → Tom camina a la herrería → escena con 4 diálogos (Tom, Joseph, Tom, Joseph) con el texto provisional «xxxxxx» (`SCRIPT.forge` en `story.js`) → Tom se viste con la armadura y recibe el amuleto (flags `armor`/`amulet`) y el pueblo sigue como antes (taberna → salida).
- Tests: `node tools/vn_test.js` (DOM/THREE falsos: flujo, saltos de lado, saltar, done una sola vez, herrería construida/animada/liberada). Cuadros probados en Chromium 844x390 y 390x780 con un fondo falso; **la herrería 3D no se ha visto renderizada** (three no carga en la nube): pedir captura para ajustar luz, encuadre y tamaño de los personajes.
- POR HACER (historia): escribir los diálogos reales; más escenas con fondo propio (taberna con Ann, etc.); cambiar nombres en todo el juego; Ann y Joseph con modelo detallado (Joseph aún usa el modelo `herrero` sencillo).

## v1206d — Modelos nuevos (Tom, Tom armado, Ann, Joseph) y herrería detallada
- Modelos del usuario sustituidos/añadidos: Tom civil = `aldeano-low-poly` nuevo (`lpm_tomas.js`, tipo `traveler`), Tom con armadura = `tomas-guerrero` (`lpm_guerrero.js`, `warrior`), **Ann** = `lpm_ann.js` (tipo `posadera`), **Joseph** = `lpm_joseph.js` (tipo `herrero`). Ann y Joseph usan el constructor común `TT.LPModels.base` (`lpm_base.js`, idéntico al de los archivos del usuario). Al registrarse en `TT.LPModels`, `LPChar.make` los usa solos (hub, retratos, escena de diálogo); los modelos procedurales antiguos de herrero/posadera quedan sin uso. Generador (en el scratchpad): `gen2.py`.
- Previsualización aproximada de los cuatro (pueblo y batalla) revisada: se construyen bien y las proporciones encajan.
- **Escena de la herrería sustituida** por la del usuario (`herreria-dialogo.html`): `js/vn_kit.js` (utilidades), `js/vn_forge_env.js` (interior: mampostería, fragua con llamas/brasas/chispas, yunque con pieza al rojo, fuelle, cubo de temple, bancos, estantes, barriles, rótulo, farol; 11,6 KB por ser código original) y `js/vn_forge.js` (luces con sombras, Tom y Joseph con los modelos del juego, encuadre fijo, cámara que se aleja en pantallas estrechas, quien habla asiente). Render con sombras PCFSoft y pixel ratio máx. 1,75: si va justo en el móvil, bajar `mapSize` o desactivar sombras.
- Cuadros de diálogo (`css/vn.css`) con el aspecto del diseño del usuario: franjas de rombos violetas con filete crema, botones Auto/Saltar crema arriba, etiqueta de nombre en paralelogramo, pergamino con esquinas cortadas, retrato en rombo de tres capas. Mantienen el salto de lado según quien habla.
- Probado: tests (`vn_test`, `lp_test`, `hub_test`…) y capturas Chromium de los cuadros; la herrería 3D real NO se ha visto renderizada (three no carga en la nube).

## v1206e — Habilidades de Tom con armadura (del laboratorio del usuario)
- `js/tomanim.js`: motor de poses por canales con fotogramas clave (golpe=`slash`, remolino=`whirl`, escudo=`shield`, provocar=`taunt`). La espada vuela vaina↔mano y el escudo espalda↔frente (`scene.attach`, sin duplicarse); al acabar todo vuelve a su sitio. Usa `ch.raw` (pivotes con los lados del usuario) y `ch.ks` (escala modelo→juego).
- `js/tomfx.js`: partículas (shader propio, tamaño en píxeles según cámara y `ks`), anillos, hojas, estela de la espada (en el mundo) y remolino. **Provocar ya no muestra el signo de exclamación** (solo anillos dorados y destellos).
- Enlaces: `unitview3d.js` (`v.tom`, solo si el modelo trae `raw.sword`; `kill` lo cancela), `anim.js` `delay(id, u)` y `selection.js` pasan la unidad para que el daño salga en el momento del golpe (slash .43 s, whirl 1.0 s, shield .48 s, taunt .3 s). Sacudida de cámara, números y hitstop siguen en `TT.PlayFX`.
- `lpfolk.js`: no añade el escudo/daga antiguos si el modelo trae espada; `merge` se salta con `THREE.noMerge` (pruebas). Prueba: `tools/lp_test.js` (+ `three_extra.js` ampliado).
- PENDIENTE: verificar con captura real en móvil las 4 habilidades (tamaño de partículas, altura del impacto, vuelo de espada/escudo). Muerte portada (`TT.TomAnim` `death`: cae de espaldas, queda tumbado ~0,6 s y se encoge; `kill` la dispara con `dieTime` 2,3 s). Levantarse: no hace falta (decisión del usuario). Tom civil y armado solo cambian el bigote entre versiones (aclarado por el usuario: no hay «niveles» de ropa de Tom distintos por ahora).

## v1206f — Escena de la taberna (Tom y Ann)
- Primera vez que se toca la taberna (la tabernera, `id: 'tabernera'`; flag `tavern`) sale la escena de diálogo con el guion de 8 líneas Ann/Tom del archivo del usuario (`SCRIPT.tavern` en `story.js`). Se dispara con cualquier estado de la historia (antes o después de la herrería); si hace falta forzar el orden (tras la armadura), basta añadir `F('armor') &&` en `Story.talk`.
- `js/vn_tavern_env.js` (interior original: tablones, muro con ventanas, barra, estantería, mesas con velas, polvo; 7,4 KB) y `js/vn_tavern.js` (escena `TT.VNScenes.tavern`: Tom = `traveler`, Ann = `posadera`, y John/Helen/Martha sentados con sus configuraciones de `TT.LPModels.base`; cámara lateral fija que se aleja en pantallas estrechas; Tom izquierda, Ann derecha; el que habla asiente, John bebe, Helen lee, Martha mira). Solo vista, libera todo con `dispose`.
- Tests: `vn_test.js` (escena construida/animada/liberada), `hub_test.js` (sale una vez), comprobación del flag en `Story.talk`. Sin ver renderizado real: pedir captura (encuadre, luz, tamaño de los personajes sobre el cuadro de diálogo).
- Los tres clientes de la taberna (John, Helen, Martha) son solo de esta escena; no son aún los modelos de batalla `archer/mage/cleric`.

## v1206f (cont.) — Pueblo en 3 partes, progreso permanente, nombres nuevos, escenas en blanco
- **Escenas en blanco (causa y arreglo)**: `TT.VN` e `TT.Intro` reutilizaban el mismo `<canvas>` y al acabar hacían `forceContextLoss()`; un lienzo con el contexto perdido no vuelve a dibujar (la 2ª escena —p. ej. taberna tras herrería— salía en blanco). Ahora cada escena crea un `<canvas>` nuevo (`replaceChild`). Además, un fallo de dibujo ya no bloquea el texto (try/catch que descarta la 3D y sigue con fondo liso) y el temporizador de cierre no oculta una escena que ya empezó otra.
- **Progreso PERMANENTE** (decisión del usuario): nivel, EXP, habilidades, dones, equipo, mochila, consumibles y monedas se conservan entre expediciones y al morir (`meta.gold/bag/cons`, migración desde `run.*` en `Run.inv()`; `Run.start` ya no reinicia el reparto; `Run.end` no pierde nada). Sigue por run: mapa, vida, reliquias, banderas. El texto de fin de batalla/Recuerdos ya no habla de «oro semilla».
- **Subir de nivel MANUAL en la casa**: `Party.addXp` solo acumula EXP (devuelve true cuando ya puede subir); `Party.canLevel/levelUp` (cada nivel = 1 punto de habilidad + 1 don). Tras la batalla sale «X ya puede subir de nivel (en la Casa)». `Story.goal` avisa de mejoras pendientes.
- **Pueblo en 3 partes**: CASA (tocar la casa) = `js/houseui.js` (los 4 héroes en pestañas con retrato, tarjeta con barra de EXP y «¡Subir de nivel!», estadísticas con bono de equipo, ranuras arma/armadura con comparación de estadísticas, puntos, dones, 4 habilidades con descripción y «Aprender · 1 ★»); HERRERÍA (Joseph) = `TT.ShopUI` en `js/shopui.js` (pestañas Comprar / Mejorar; sin consumibles salvo el mercader ambulante del mapa, `{cons:true}`); TABERNA (Ann; `tavern:true` en areas.js) = `TT.TavernUI` (elegir compañero John/Helen/Martha con retrato y comprar poción/explosivo). El botón «Equipo» de la barra solo sale en el mapa de la run y abre la casa en modo campo (solo equipar). Utilidades comunes en `js/equipui.js` (`TT.EqKit`), estilos `css/house.css` (vertical y apaisado). `TT.Menu.show` admite `cls`.
- **Joseph, primera visita** (`SCRIPT.forge`, 8 líneas): explica la EXP y los niveles, las monedas, la compra y la mejora de armas/armaduras en la herrería y el amuleto; Tom recibe armadura y amuleto al acabar.
- **Nombres nuevos aplicados**: Tom (warrior), John (archer), Helen (mage), Martha (cleric), Ann (tabernera), Joseph (herrero) en `party.js` (migra partidas antiguas), `areas.js`, `memories.js`, `scene_hub.js`. Los ids internos no cambian.
- Tests: `run_test` (permanencia, subir de nivel manual), `kit_test`, `perks_test`, `hub_test` (casa/herrería/taberna). Menús revisados con capturas Chromium 390x780 y 844x390 (arnés `scratchpad/ui3.js`, sin three.js). Sigue sin verse la 3D real.
- PENDIENTE: la casa aún no tiene rótulo/brillo propio cuando hay mejoras (solo el texto del objetivo); mapa/cine/recuerdos con nombres antiguos en textos largos no revisados a fondo; la escena del taller sigue con texto de Joseph provisional salvo la visita 1.

## v1206g — Enemigos del ejército (modelos y animaciones del laboratorio)
- Modelos nuevos: `js/lpm_ejercito.js` (soldado `soldier`, capitán `captain`) y `js/lpm_ejercito2.js` (ballestero `crossbow`, mago `sorcerer`). Todos guardan el arma en `rig.arma`.
- `js/enemyanim.js`: motor de poses (mismo que Tom). Ataques: soldado=tajo (`stab`), capitán=tajo fuerte (`cleave`), ballestero=virote (`bolt`, vuelo .25 s), mago=orbe de ceniza (`dark` y `blaze` comparten animación, vuelo .5 s). Caída compartida con Tom (`TT.TomAnim.death`); levantarse no se usa.
- Proyectiles: un mesh reutilizado por unidad; efectos de impacto en el mundo con un único `TT.TomFX` compartido (`scene.userData.enemyFx`).
- Cableado: `unitview3d.attack(u, skill, aim)` (aim = casilla objetivo), `Anim.delay(id, u)` devuelve el retardo del enemigo (soldado .43, capitán .6, ballestero .68, mago 1.3), `selection.js` pasa `aim`.
- `tomfx.make(scene, view, world)`: modo mundo, arma de la estela configurable (`bind`), `dust/sparks/puff`.
- Pendiente: verlo en el móvil (three.js no carga en la nube, solo probado con THREE falso); ajustar tiempos/escala con capturas.

## v1206h — Ejército orco + selector de batalla de prueba
- Botón «Probar batalla» del título: abre un menú con un ejército por entrada (`TT.Encounters.tests` en encounters.js: `river` = humanos de Malakor, `orcs` = Ofensiva orca). **Para añadir otro ejército**: modelos `lpm_xxx.js`, animaciones `enemyanim_xxx.js` (`TT.EnemyAnim.reg`), tipos en `TT.Defs`/`TT.Kit`/skills, encuentro en `E.list` y una línea en `E.tests`.
- Orcos: tipos `orcsoldier` (Orco, `chop` Hachazo), `orccaptain` (Señor de la guerra, `warcut` Tajo de guerra, golpe fuerte con onda), `orcarcher` (Arquero orco, `arrow`: flecha con cuerda del arco tensándose), `orcshaman` (Chamán orco, `curse` Maldición de fuego y `blaze`, orbe). Modelos en `js/lpm_orcos.js` y `js/lpm_orcos2.js` (`TT.LPOrc`); stats provisionales en `TT.Defs`. Sin low poly usan los sprites humanos (`specs_e.js`).
- `js/enemyanim.js` pasó a ser motor genérico y los datos de cada ejército van en `enemyanim_ejercito.js` (humanos) y `enemyanim_orcos.js` (orcos). Config por unidad: pose base (los orcos van encorvados: urx/hdx), fotogramas, eventos (`trailOn/Off, hit, smash, shoot, hide/show, charge, ring`), proyectil (`box`/`orb`), colores, caída propia (el capitán orco es «pesado»).
- `lpfolk.merge` respeta `userData.keep` (cuerda del arco no se fusiona).
- Pendiente: ver los orcos en el móvil (sin three.js real no se ha visto); ajustar stats y nombres de habilidades.

## v1206i — Ejército de esqueletos
- Tipos `skelsoldier` (Esqueleto, `rustcut` Tajo oxidado), `skelcaptain` (Capitán esqueleto, `doomcut` Tajo del condenado), `skelarcher` (Arquero esqueleto, `bonearrow`), `skelmage` (Nigromante, `bonespear` Lanzas de hueso). Menú «Probar batalla»: «Ejército de esqueletos» (`skels`, Legión de huesos).
- Modelos: `js/lpm_esqueleto.js` (constructor `crearEsqueleto` + piezas, `TT.LPSkel`) y `js/lpm_esqueletos2.js` (los 4). El material de las cuencas (`ojo`, sin emisión) se saca de `mats` para que no falle el parpadeo rojo; al morir las cuencas se apagan (`rig.ojoMat`).
- Animación: `js/enemyanim_esqueletos.js` (soldado/capitán/mago reutilizan fotogramas humanos `TT.EnemyAnim.K`; arquero propio) y `js/enemyanim_fx.js` (`TT.EnemyAnim.X`: `spears` = abanico de lanzas de hueso hacia el objetivo, daño a .8+.35 s; `bones` = 18 huesos que saltan al caer). Config nueva: `extra`, `bow`, `cc`.
- Stats provisionales: débiles a contundente/luz/fuego. Pendiente: verlo en el móvil.

## v1206j — Ajustes del modo de prueba
- Batalla de prueba (`Encounters.cur.test`, lo pone `scene_battle` cuando no viene de historia ni de run): cada héroe usa las 16 habilidades de las 4 clases (`Actions.kit`); botón «⌂ Inicio» arriba (`#exitBtn`) y «Volver al inicio» en la pantalla final. Nombre «Ejército humanos».
- Insignias sobre las cabezas retiradas (`badges.js` es un stub): escudos, ROTO, Potenciar y debilidades están en la caja de abajo (`HUD.card`, ahora con iconos de escudo y flecha de Potenciar).
- Caja de información (`#hud`, `#end`) con esquinas redondeadas en low poly: el fondo rectangular de `ui.css` asomaba tras el marco facetado; ahora borde de madera + `border-radius`. `#actions` con scroll si hay muchas habilidades.
- Retratos: los orcos, esqueletos y demás modelos del usuario no tenían retrato 3D (`LPChar.types` solo listaba los antiguos) y caían al sprite pixel humano → `TT.LPChar.has(tipo)`. El encuadre se calcula midiendo la cabeza real (casco/cuernos/capucha) con `Box3`, y se renderiza a 128 px y se reduce (antes quedaba al tamaño de la primera petición). Sin verlo renderizado: pedir captura de la cola de turnos.

## v1206k — Prueba: kit propio, estilo low poly en iconos/números, reacción de daño
- Batalla de prueba: cada héroe usa SOLO el kit de su clase (completo, sin filtro de la run).
- Iconos de la caja de abajo (tipos de daño, escudo, flecha de Potenciar): SVG low poly de caras planas claras/oscuras con contorno achaflanado (`js/icons.js`: `I.url`, `shieldUrl`, `boostUrl`; con `?lp=0` siguen los pixel). Números flotantes y «¡ROTO!»/«¡Débil!» etc. (`js/fx.js` `drawLP`): letras gruesas Trebuchet, esquinas achaflanadas, doble contorno y relleno en dos tonos. Cursor de casilla: marco cuadrado liso (`RingGeometry`) en vez del marco pixel.
- Reacción al recibir daño (`js/hurtanim.js`, `TT.HurtAnim`): se arquea hacia atrás con los brazos abiertos, se encoge retorciéndose a un lado y a otro y se recompone (0,6 s), sin retroceso del cuerpo; funciona con todos los modelos del usuario y restituye la postura base de cada ejército (`A.rest` de los motores). OJO: no había animación de daño en los archivos del usuario; está inspirada en el primer tramo de la caída. Si tiene una propia, sustituir las claves de `hurtanim.js`.
- Sigue pixel (si se quiere): partículas de impacto (puntos cuadrados), sombra bajo las unidades, escenas del pueblo con `?lp=0`.

## v1206l — todo en low poly, cámaras VN más cerca, rendijas de la taberna
- Nuevo `js/lpfx.js` (`TT.LPFX`): sombra heptagonal plana (`shadowGeo/shadowMat`), halo octogonal (`halo`) en vez de texturas suaves.
- Sombras de unidades, personajes del pueblo y árboles/rocas: polígono plano (sin textura). Halo de antorchas: octógonos.
- `impact.js`: en LP, `buildLP` = InstancedMesh de tetraedros (1 draw call) que giran y se encogen; el modo `?lp=0` conserva Points.
- `particles.js`: luciérnagas = octaedros aditivos instanciados; niebla = hexágonos planos. Cielo de batalla = color plano de la niebla. Botón "Pixelado" oculto en LP (`Q.pix()` devuelve 0).
- Herrería: cámara `d` mín. 5.6 (antes 8), mira a y=1.2. Taberna: `d` mín. 5.8 (antes 8.2), mira a y=1.2.
- Taberna, líneas blancas: causa = fondo casi blanco (0xe9e0d0) visible por rendijas del suelo (tablón .325 sobre paso .34), zócalo de piedra (.57×.27 sobre paso .6×.3 sin nada detrás) y hueco entre muro (hasta y=4.8) y techo (4.83). Arreglo: fondo/niebla oscuros, suelo base oscuro, argamasa tras el zócalo, tablones/piedras sin hueco, muro hasta 4.9 y ensanchado a 32 para pantallas anchas.
- Tests: `three_extra.js` con Circle/Tetra/Octa, InstancedMesh, Color; `lp_test.js` prueba impactos y luciérnagas LP.

## v1206m — Mapa 3D más elaborado + números de daño menos brillantes
- Nuevo `js/lpmap_decor.js` (`LM.decor`, llamado desde `LM.world`): pinos grandes en 4 capas (~70), rocas con musgo, campamentos alternos (tienda+fogata, carreta+cajas, ruinas, empalizada con tienda), matas y flores, torres de guardia con antorchas en cada puente, espuma/brillo en el río, niebla de hexágonos, castillo de fondo con 3 torres. `LM.slabs` pone losas sueltas en cada tramo de camino (`scene_map3d.js`). Llamas del decorado animadas en `scene_map3d`.
- Referencia: imagen del usuario (mapa con pinos, puentes con torres, campamentos). Sin ver renderizado: ajustar densidad/rendimiento con captura (≈400 mallas; si va justo, bajar el nº de pinos/matas).
- `fx.js` `drawLP`: números flotantes con relleno más oscuro (antes aclarado hacia blanco) y opacidad 0.92.

## v1206n — Ejército espectral (modo prueba)
- Menú «Probar batalla»: «Ejército espectral» (`ghosts`, Procesión espectral). Tipos `ghostsoldier` (Espectro, `ghostcut` Tajo espectral), `ghostcaptain` (Caballero fantasma, `knightcut`), `ghostarcher` (Arquero espectral, `ghostarrow`), `ghostmage` (Alma en pena, `wail` Aullido espectral, tipo hielo). Débiles a luz y fuego; stats provisionales.
- Modelos: `js/lpm_espectro.js` (constructor `TT.LPGhost.make`) y `js/lpm_espectros2.js` (los 4). Materiales translúcidos con `userData.keepEi` (lpfolk respeta su emisión) y sin sombra proyectada; cuerda del arco con `keep`.
- Motor (`enemyanim.js`): canal `op` (opacidad por material, `rig.fm`), flotación con `base.hy`, cola/capa ondean y sueltan niebla (`cfg.mist`), `fade` (volutas al morir), `uncharge`. Extra `howl` (anillos del aullido) en `enemyanim_fx.js`. Datos en `enemyanim_espectros.js`.
- Diferencia con el laboratorio: el arquero lanza UNA flecha de luz (el lab lanzaba 3). Reaparecer («levantarse») no se usa. Sin ver renderizado.

## v1206o — Módulo de pruebas («Probar batalla») + espectros menos brillantes
- «Probar batalla» abre `TT.Lab.open()` (`js/testlab.js`, `css/testlab.css`): **Escenario** (lista `L.scenarios`, hoy solo «El paso del río»), **Héroes** (activar/desactivar cada uno, nivel 1-8, «todos ±») y **Enemigos** (hasta 8 filas: ejército `L.armies` humanos/orcos/esqueletos/espectros, arquetipo soldado/capitán/arquero/mago, nivel 1-10, «todos ±», «+ Ejército completo (4)», Vaciar). La config se recuerda (`tt_lab`). «¡A luchar!» construye `Encounters.list.lab` (`L.build`) y lanza la batalla de prueba.
- Niveles: héroes = base de clase + `TT.Growth` por nivel, sin equipo/dones (`enc.heroes[].lv` en `units.js`). Enemigos = `L.mod(lv)`: +14 % vida, +9 % ataque/magia, +7 % defensa/resistencia por nivel sobre `TT.Defs`.
- Casillas: héroes por clase (Tom 4,7 · John 2,7 · Helen 3,8 · Martha 5,8); enemigos al norte por orden de entrada (`ESLOT`).
- Para ampliar: nuevo ejército = una entrada en `L.armies`; nuevo escenario = una en `L.scenarios` (la batalla aún usa el único mapa `TT.Map`). Los atajos (p. ej. saltar a un piso, dar monedas/nivel) quedan por definir con el usuario.
- Espectros: emisión propia al 40 % (`TT.LPGhost.make`).

## v1206p — Segundo escenario «El Altozano» + detalle low poly del terreno
- `js/mapdata.js`: ahora hay un registro `MAPS` (`river`, `hills`) y `TT.Map.use(id)` cambia `M.cells`, el muro (`wall`) y `TT.Props.torches`. Casillas nuevas: `Dn` = tierra (`soil`, altura n). `Units.init` y `scene_battle` llaman a `Map.use(enc.map)` (por defecto el río).
- **El Altozano** (10x10, sin río): 4 alturas (0-3), camino de tierra central que sube a la meseta norte, riscos al oeste (3→1) y este (colina de altura 3), árboles/rocas, 3 antorchas. Casillas de inicio comprobadas (héroes sur, enemigos meseta). Aparece en el módulo de pruebas (`TT.Lab.scenarios`; el encuentro lleva `map`).
- Terreno (`terrain.js`): altura 3 (`PAL.terrain[3]`), tierra (`PAL.soil`), el agua/lecho solo se crean si el mapa tiene agua.
- Nuevo `js/lpdetail.js` (`TT.LPDetail.build`, también en el río): matas, flores, piedrecillas, arbustos y setas horneados en una malla con colores por vértice; rocas apiladas en los riscos (caída ≥ 2 niveles, con sombra); y, solo en mapas sin río, suelo exterior, ~150 pinos y colinas nevadas de fondo. Probado con THREE falso (sin ver renderizado): vigilar rendimiento en el móvil (unos 60-70k vértices).

## v1206q — Anillo exterior en todo, menos matas, herrero visible, música de victoria, hoguera con niveles y tienda
- `TT.LPDetail.ring(group, {cx,cz,ex,ez,y,r0,seed})` (suelo, pinos, colinas) se usa en todos los mapas de batalla (también el río) y en el pueblo (`lphub.js`). Menos matas/flores/piedrecillas (aprox. la mitad).
- Pueblo: herrero a la izquierda de la herrería (0,75 · 9,1), cajas y barril quitados (`lphub.js`, `hubwalk.js` con la parada de David en 1,5 · 9,4).
- Herrería (escena de diálogo): cámara más cerca (`d` mín. 4,3 antes 5,6).
- BUG música de victoria: `S.ended` vivía en `TT.Audio` y no se reiniciaba, así que solo sonaba en la primera batalla. Ahora es un flag local por batalla (`selection.js`).
- Hoguera (nodo del mapa): cura y abre `R.campMenu` → «Niveles y habilidades» (`HouseUI.open(…, {camp:true})`, ventana completa de la casa), «Tienda» (`ShopUI` de mercader) y «Seguir». El nodo muestra además un puesto del mercader (`lpmap.js`) y se rotula «Hoguera y tienda». El resumen tras la batalla dice «(en la Hoguera o en la Casa)».

## v1206r — John con ropa de batalla y animaciones (de `jhon-batalla-nivel1.html`)
- `js/lpm_jhon.js`: modelo del laboratorio (capucha con pluma, jubón con tachuelas, brazales, espinilleras, carcaj, daga, galón). Solo en combate (`TT.LPModels.archer(true)`); el pueblo sigue con Bruno (`lpm_amigos.js`). Cambio pedido: reposo con brazos caídos y el **arco colgando de la mano izquierda** (hijo de `elbowL`), flecha oculta salvo al apuntar.
- `js/johnanim_data.js` (posturas y fotogramas) + `js/johnanim.js` (motor, `TT.JohnAnim`, mismo contrato que Tom; `unitview3d` marca `v.john`). Habilidades: shot, aimed (certero, con carga de luz), rain, retreat.
- Arquero **de lado**: cuerpo girado (hry+ury ≈ −1,45), cabeza hacia el blanco (`hdy` 1,3), arco en brazo izquierdo extendido, cuerda con la derecha. Posturas de brazos por cinemática inversa (script en el scratchpad `ik4.js`; brazos con orden de Euler XZY y giro `aly/ary`). El arco se orienta en el torso compensando brazo y codo (canales `wy` guiñada, `wx` cabeceo; `dr` = tensado).
- **Lluvia**: ambos brazos en diagonal hacia arriba, arco casi vertical (wx −1,08), torso atrás, mira al cielo; flecha que sube + 18 flechas que caen (pool de 22).
- **Retirada**: salto atrás de ~1,2 unidades de modelo y **vuelve a su casilla** (el desplazamiento real lo sigue decidiendo el juego).
- Gira hacia el objetivo (`aw` × guiñada hasta ±0,9). Caída = `TT.TomAnim.death`.
- SIN VER EN 3D: comprobar en el móvil que el arco queda bien en la mano, la mano de la cuerda llega a la flecha, y la cabeza no se tuerce demasiado.

## v1206s — Helen de batalla (sin sombrero) + efectos que escalan con el nivel
- `js/lpm_helen.js`: modelo del laboratorio `helen-batalla-nivel1` **sin el sombrero de pico** (túnica morada, mantón, brazales rúnicos, frascos, grimorio, bastón con orbe). Solo en combate (`TT.LPModels.mage(true)`); el pueblo sigue con `lpm_lia.js` (se carga DESPUÉS de lia). Materiales con brillo propio marcan `keepEi`.
- `js/helenanim.js` (`TT.HelenAnim`, mismo contrato que John/Tom; `unitview3d` marca `v.helen`) + `js/helenanim_fx.js` (bolas, lanza, cristales, esquirlas, llamas). Mapeo: `flame` = ataque (bola verde), `fireball`, `icelance`, `frost`. Caída = `TomAnim.death`. Orbe de color según hechizo (`userData.em` para que el parpadeo de daño no lo pise).
- **Efectos por nivel** (`js/fxtier.js`, `TT.FXTier`): `of(u)` → 1 (niv. 1-2), 2 (3-5), 3 (6-8); `k(t)` = ×1/1,7/2,6 de partículas. Hay UNA `PointLight` compartida (intensidad 0 en reposo; `pulse`/`hold`) que ilumina la escena en lanzamientos e impactos: nivel 1 sin luz, 2 fogonazo medio, 3 fogonazo fuerte. Además más anillos, más cristales (6/9/14), llamas persistentes tras la bola de fuego (niv. 2-3), ondas de escarcha, esquirlas. John usa lo mismo (certero: luz + anillos; lluvia 18/26/36 flechas, onda y luz). Tom aún NO escala (pendiente si se quiere).
- Probado con THREE falso (`lp_test`: Helen a niv. 1, 4 y 7 con las 4 habilidades, y caída). Sin ver 3D: revisar brillo de la luz puntual y que los niveles altos no sean excesivos en el móvil.

## v1206t — Efectos por nivel de Tom, pelo de John, casa que brilla
- `js/tomtier.js` (`TT.TomTier.wrap`, llamado desde `tomanim.js`): envuelve `golpe/escudo/provocar/remolino` de `TomFX` y añade según `TT.FXTier.of(view.u)`: niv. 2 = más anillos, chispas y fogonazo de luz; niv. 3 = onda de choque, columna dorada del grito, luz sostenida y chispas en espiral durante el remolino. John y Helen ya escalaban (v1206r/s). La luz puntual es única y compartida (`TT.FXTier.light`).
- John (`lpm_jhon.js`): tenía la frente calva bajo la capucha abierta → casquete de pelo ceniza (hemisferio 0,4π) que cubre la frente sin tapar las cejas. Sin ver en 3D: si tapa cejas/ojos, subir `y` (1,64) o bajar el tamaño.
- Casa: `Party.pending()` (nivel disponible + puntos de habilidad + dones sin gastar). En el pueblo (`scene_hub.js`): octógono dorado en el suelo + haz de luz que laten, y el rótulo «Casa ★» con brillo (`css/hub.css` `div.up`). Se apaga al gastar todo.

## v1206u — John sin capucha, retratos de batalla, Helen menos brillante
- John (`lpm_jhon.js`): quitadas capucha, cono, pluma; solo pelo ceniza (casquete que cubre la frente + melena corta hasta la nuca). Sin verlo en 3D.
- Retratos: `TT.LPPortrait.get(tipo, size, fight)` (caché por tipo+fight); la cola de turnos de la batalla (`queueui.js`) los pide con ropa de batalla (Tom armado, John, Helen sin sombrero; Martha usa su modelo de combate antiguo hasta que haya el nuevo). Casa y escenas de diálogo siguen con ropa de pueblo.
- Helen (`helenanim_fx.js`/`helenanim.js`): luces ~×0,45, halo de las bolas 0,2, partículas más pequeñas, menos partículas por nivel (K = 1 + 0,55·(k−1)), orbe con emisión 0,45 y pulso más suave.

## v1206v — Martha con ropa y animaciones de batalla
- `js/lpm_martha.js`: ropa de clériga de batalla (toca blanca, tabardo con sol, bastón con orbe). Solo en combate; en el pueblo sigue `lpm_amigos.js`. Marca `rig.martha`.
- `js/marthaanim.js` (motor, mismo contrato que Helen) + `js/marthaanim_fx.js` (bolas, columna de luz, motas; escalan con `TT.FXTier`).
- Habilidades: `ray` (bola verde, vuelo .3 s), `heal` (bola rosa .4 s, motas), `bless` (**bola dorada LENTA .65 s**, antes lanza), `holy` (bola sube, cae luz mayor con columna; impacto a 1.57 s).
- Cableado: `unitview3d` (`ch.raw.martha`), `anim.js` delay para `cleric`, `lpfolk` no añade bastón viejo, index.html (`?v=1206u`), lp_test.
- Sin verificar en 3D real: pedir capturas (ropa, brillos, velocidad de la bendición).

## v1206w — Martha más guerrera
- `lpm_martha.js`: sin toca, diadema, soles ni dorados; colores apagados (jubón grisáceo, tabardo liso, peto y hombreras de acero, cuero). Pelo canoso con casquete que cubre la frente + melena y trenza. Bastón de madera con garra de acero; el orbe sigue brillando según el hechizo. Sin ver en 3D.

## v1206x — Martha con la cabeza del pueblo + mapa de la run en bosque
- `lpm_martha.js`: la cabeza es la de Martha del pueblo (`CFG_AMIGA.head`: pelo rubio, pañuelo rojo, coletas); piel/pelo/acc iguales.
- Mapa de la run (`scene_map3d`): sin la chapa gris ni el aro dorado. `js/lpmap_nodes.js` (`LM.prop`): cada nodo es una escena en un claro de tierra con matas y piedras (batalla = barricada rota con espadas y estandarte; élite = empalizada con cráneo, huesos y antorchas; descanso = tienda y troncos; cofre = entre rocas y arbusto; mercader = carreta con toldo; hoguera = fogata + puesto; jefe = fortaleza). Disponible = 4 luciérnagas doradas que orbitan + rótulo; ya pasado = claro musgoso.
- `js/lpmap_forest.js` (`LM.forest`): bosque horneado en 2 mallas (`TT.LPDetail.Bake`, expuesto): pinos, robles (algunos otoñales), abedules, arbustos, helechos, troncos, tocones, rocas, setas, flores y hierba. Deja libres caminos y claros (posiciones deterministas), el río, la aldea, los campamentos de `lpmap_decor.js` y el castillo. Losa de suelo ensanchada a 26, montañas más lejos y `LPDetail.ring` alrededor. Se quitaron los pinos/rocas/matas sueltos de `lpmap.js` y `lpmap_decor.js`.
- Prueba en seco del bosque con Bake falso: ~860 piezas duras + ~2200 blandas (unos 60-90k vértices). SIN VER en 3D: pedir captura (densidad, rendimiento, claridad de los nodos, brillo de las luciérnagas).

## v1206y — Mapa: nodos que no delatan lo que son
- Batalla, élite, descanso y cofre son idénticos: solo un ensanche de camino (sin montículos ni objetos) y sin rótulo. Rótulo solo en hoguera, mercader y jefe.
- Hoguera = fuego en el centro con anillo de piedras (sin tienda ni puesto). Mercader = carreta medieval de madera con toldo pardo (sin rojo ni blanco). Quitada la tienda de los campamentos decorativos (ahora ruinas).
- Los 3 caminos iniciales usan el mismo color de tierra que el resto.
- Un solo puente (centro) sobre el río; `LM.via(a,b)` hace que los caminos que cruzan el río pasen por él (también en `lpmap_forest.js` para dejar libre el paso). Una sola torre de guardia.
- Cache de scripts `?v=1206y` (los archivos nuevos del mapa estaban en `1206w`; ahora unificado).

## v1206z — Mapa: sin colores de ruta, hoguera en el piso 3, más bosque
- Caminos: un solo color de tierra siempre (quitado el naranja de «puedes ir» y el marrón oscuro de lo ya recorrido; las luciérnagas marcan los nodos disponibles).
- Hoguera en el piso 3 (`TT.Run.CAMP = 3`, `map_test` actualizado).
- Bosque más denso (2600 intentos, árboles también entre caminos con menos holgura) y más variado: pino, abeto, roble (algunos otoñales), abedul, chopo, sauce llorón y árbol seco. ~1500 piezas duras + ~2500 blandas (prueba en seco). Vigilar rendimiento en el móvil.

## v1207a — Bosque mucho más denso, desembarcos del puente, selector de niveles en pruebas
- Captura del usuario (móvil, 59 FPS con el bosque anterior): se veía poco bosque. Ahora 6500 intentos de colocación, árboles también entre caminos (holgura 0,8/1,2) y `stones()` (menhires y rocas altas agrupadas, como las de arriba a la izquierda de la captura) por todas partes. Prueba en seco: ~3400 piezas duras + ~2500 blandas (antes 1500/2500): vigilar FPS; si baja de ~40, reducir intentos o la sombra de los árboles.
- Puente: desembarcos de tierra en ambos extremos (`lpmap.js`); `LM.via` ya converge todos los caminos en el inicio del puente.
- Módulo de pruebas: sección «Niveles» arriba de la ventana (`TT.Lab.levels`: Nivel 1 · El bosque = el mapa de la run actual; Nivel 2 · La torre, desactivado «próximamente»). `TT.Lab.level(id, c)` crea (si no hay partida, una nueva) una run con Tom + los héroes activados en la configuración y abre el mapa; el progreso permanente se conserva. `TT.Lab.levelParty(c)`. Los niveles de la torre se añadirán a `L.levels`.

## v1207b — Mapa: pisos 5 y 6 con un solo nodo, sin caminos de tierra, bosque por todas partes
- Según la captura del usuario (cruces rojas): los pisos 5 y 6 (los dos junto al puente) tienen 1 nodo central cada uno (`runmap.js`; el mapa pasa de 20 a 16 nodos; `map_test` y `map3d_test` actualizados).
- Se quitan los caminos de tierra (`K.seg`); queda solo el ensanche de cada nodo, el desembarco del puente y piedras sueltas (`LM.slabs`) que insinúan la ruta. Las luciérnagas marcan los nodos disponibles.
- Bosque: holgura mínima alrededor de las líneas de ruta (0,45) y de los nodos (1,25); el pie del mapa solo reserva el camino de salida y las dos casas. ~3600 piezas duras + ~2650 blandas (prueba en seco): vigilar FPS.

## v1207c — Estaciones del nivel 1 (bosque): hoguera, carro y cabaña; río que corre
- **Cofre y descanso eliminados** de la generación (`runmap.js`; `runnodes.js` los sigue entendiendo por partidas antiguas). Tipos: `battle`, `elite`, `camp`, `shop`, `inn`, `boss`.
- **Estaciones** (se ven por su maqueta y rótulo; batallas/élites siguen sin delatarse):
  - `camp` HOGUERA = la casa del pueblo (`HouseUI.open(null, {camp:true})`: niveles, habilidades, dones y equipo) + cura total del grupo.
  - `shop` CARRO (medieval, madera/pardo) = herrería (`ShopUI.open(null)`: comprar y mejorar armas/armaduras; ya sin consumibles).
  - `inn` CABAÑA (nueva maqueta de troncos con tejado de paja y ventana encendida) = taberna (`TavernUI.open(null, {inn:true})`: cambiar de compañero con `Run.swapMate` y comprar consumibles).
- **Orden del nivel 1** (`runmap.js` `types()`): pisos 1-2 batallas · 3 hoguera · 4 carro/cabaña/batalla (orden al azar) · 5 batalla o élite · 6 élite (puente) · 7 hoguera/carro/batalla · 8 jefe. Tests: `map_test.js` (estructura y tipos), `nodes_test.js` (hoguera/carro/cabaña/swapMate).
- **Río animado**: 34 franjas de espuma que avanzan en x (se envuelven) y brillo del agua que late (`lpmap_decor.js` `userData.flow`, `lpmap.js` `userData.water`, animado en `scene_map3d.js`).
- Sin ver en 3D: revisar cabaña y carro con captura; el aviso de mapa (`note`) usa los textos nuevos.

## v1207d — Espuma apagada, arco de madera, cabaña en el piso 2, «El camino 2» (orcos)
- Espuma y brillo del río menos brillantes (colores azul grisáceo). Quitadas las torres de ladrillo del puente; ahora un arco de madera (postes, jabalcones y viga) a la entrada.
- Cabaña (`inn`) pasa al piso 2 (cabaña + 2 batallas en orden al azar); piso 4 = carro + batalla + élite. Resto igual.
- Nuevo nivel «Nivel 2 · El camino 2 (orcos)» en el módulo de pruebas (`TT.Lab.levels`, id `road2`; la torre pasa a «Nivel 3», desactivado). La run guarda `run.level`. Mismo mapa y estaciones; enemigos orcos (`orcsoldier/orcarcher/orcshaman/orccaptain`, stats de la run ×0,82; jefe «El señor de la horda») en `R.makeEnc`. Paisaje otoñal (hojas anaranjadas, suelo más seco; `LM.level` leído por `lpmap.js` y `lpmap_forest.js`).
- Las partidas normales (sin pasar por el módulo de pruebas) siguen en el nivel «forest».

## v1207e — Ropa que mejora con el nivel; sin castillo en el bosque; sin río en el camino 2
- `js/lpgear.js` (`TT.LPGear`): 4 tramos de ropa de batalla según el nivel del héroe: 1-2 base · **3-4** capa corta + hombreras · **5-7** capa larga con ribete, hombreras con pinchos, emblema que brilla, tocado (cresta de Tom, plumas de John, diadema con gema de Helen y Martha; alas en las hombreras de Martha; cristales flotantes de Helen) · **8** conjunto dorado, halo tras la cabeza, aura en el suelo, y extras por héroe (penacho y runas de Tom, plumas de luz de John, 5 cristales de Helen). Umbrales en `TT.LPGear.LV = [3, 5, 8]`. Los efectos de habilidades siguen con sus tramos de `FXTier` (1-2, 3-5, 6-8): si se quiere alinear, cambiar `FXTier.of`.
- Cableado: envuelve `TT.LPModels.warrior/archer/mage/cleric` (solo con `fight`, tras `lpm_martha.js`); `unitview3d` y `lpportrait.get(tipo, size, fight, tramo)` fijan `TT.LPGear.cur` al crear (y lo restablecen a 1); `queueui` pide el retrato del tramo; la caché de fusión de mallas de `lpfolk` incluye el tramo. Pueblo, casa, escenas VN y mapa NO cambian (ropa de pueblo).
- Todos los `?v=` de index.html unificados a `1207e` (algunos scripts habían quedado con versiones antiguas y podían servirse de la caché).
- Nivel 1: quitado el castillo de fondo (solo el camino 2 lo conserva). Camino 2: sin río, puente, arco ni desembarcos; `LM.via` va recto y el bosque ocupa esa franja (`LM.level` = `run.level`).
- Sin ver en 3D: revisar colisiones de capa con el escudo de Tom / carcaj de John, tamaño de hombreras y del halo, y el brillo del tramo 4.

## v1207f — Cabaña: añadir héroes al grupo; hoguera solo con el grupo
- Cabaña del mapa (`TavernUI.open(null, {inn:true})`): cada héroe que no viaja tiene «Añadir al grupo» (`Run.recruit`, máx. `Run.MAXGROUP` = 4); si está completo sale «Grupo completo». Quitado `Run.swapMate`. La taberna del pueblo sigue con «Elegir» (compañero único antes de salir).
- Hoguera y botón Equipo del mapa (`HouseUI.open` con `camp` o `field` y run activa): las pestañas muestran solo los héroes del grupo (`Run.party()`); la casa del pueblo sigue mostrando los 4.
- `?v=` de index.html a `1207f`.

## v1207g — Nuevo escenario de batalla «El claro del bosque» y reparto por mapa
- `mapdata.js` `forest`: mucha tierra (`D`), árboles y rocas sueltas, alturas 0-3, risco al oeste (fila 3, x1/x2) y subida central de tierra. Casillas de salida de la run comprobadas (`lp_test`). También en el módulo de pruebas (`TT.Lab.scenarios`).
- Reparto en la run (`R.mapFor` en `runnodes.js`, el encuentro lleva `map`): batallas de los pisos 4-7 del bosque = «El paso del río» (cerca del río del mapa); el resto (pisos 1-3 y jefe) alterna «El Altozano» y «El claro del bosque» según piso+columna. En «El camino 2» (sin río) nunca sale el paso del río.
- Sin ver en 3D: revisar altura/risco del nuevo mapa y colocación de antorchas.

## v1207h — Cuarto escenario «La loma de los orcos» (camino 2)
- `mapdata.js` `orcridge`: meseta de altura 3 al sur (héroes) que baja en rampa de tierra hasta una hondonada de altura 0 al norte (enemigos); riscos laterales, algo de roca y árboles. Casillas de salida comprobadas en `lp_test` (y `orcridge`: héroes ≥3 niveles por encima de los enemigos).
- `R.mapFor`: en «El camino 2» TODAS las batallas usan `orcridge`. También sale en la lista de escenarios del módulo de pruebas.

## v1207i · Torre (prototipo) y escenas post-batalla apagadas
- `TT.CINE_OFF = true` (en `memories.js`): no se lanzan Memories.wake/finale tras morir o vencer al jefe; el código sigue. Poner `false` para reactivarlas.
- Nivel 3 «La torre» (`js/lpmap_tower.js`, id `tower`, en el módulo de pruebas): 4 terrazas de piedra apiladas (2 pisos de la run por terraza, altura 2.2), escaleras radiales, antorchas/tiendas/cajas en la parte trasera de los anillos, bosque alrededor. Pisos en zigzag por la mitad delantera (izq/der) para que nada quede tapado; jefe en la cima.
- `LM.pos` devuelve `y` en la torre; `scene_map3d` usa `y` para token, props, pickers y rótulos; cámara más alejada (ancho 15) siguiendo la terraza actual.
- Enemigos provisionales: orcos (como el camino 2); mapas hills/forest/orcridge. SIN VERIFICAR EN 3D REAL (pedir captura).

## v1207j · Guardar/cargar, opciones, limpieza de textos, mapa
- `js/slots.js` (`TT.Slots`): partidas con nombre en localStorage (`tt_slots` índice + `tt_slot_<id>`; máx. 20; mismo nombre = sobrescribe con confirmación). `openSave()` (campo de nombre + lista), `openLoad(done)` (Cargar / Borrar con doble toque). Test: `tools/slots_test.js`.
- Título: botones Cargar, Nueva partida, Opciones (`js/options.js`: sonido, calidad, Idioma y Dificultad = solo botones «próximamente»). Rueda dentada (#cfg): Guardar, Inicio y Salir (Salir intenta `window.close()` y muestra «ya puedes cerrar»). `camera.js` ignora teclas dentro de un input.
- Casa: sin «protagonista/viaja contigo», sin texto bajo la EXP en campo, sin amuleto del renacer, habilidades sin aprender = «Pendiente».
- Mapa: caminito de piedras muy sutil (`LM.stonePath`, 1 InstancedMesh, doble fila, sin pisar los nodos). Fuego de hoguera con 7 lenguas que bailan + brillo; humo en hoguera y en la chimenea de la cabaña (`o.smoke`). Piso 2 sin cabaña (3 batallas; la cabaña queda sin generar, el código sigue).
- Nombres: nivel 1 «El camino», nivel 2 «El bosque (orcos)», nivel 3 «La torre» (se rehará).
- SIN VER EN 3D: piedras, llama, humo.

## v1207k
- Escenarios del nivel 1: pisos 4-7 = «El paso del río»; el resto aleatorio entre El Altozano y El claro del bosque, estable por nodo (hash de `map.seed` + id; si se recarga repite).
- Pisos 5-6 (río): la élite lleva 2 + capitán = 3 enemigos (antes 4).
- Rueda dentada: abre un menú normal (`TT.Menu`, cls `gear`): Guardar, Cargar, Opciones, Inicio, Salir, Cerrar. Ya no se usa el panel `#cfg`.

## v1207l · Equilibrio con simulador (`tools/sim.js`)
- Simulador sin vista: `node tools/sim.js tabla [reps] [vida]` (victoria %/vida perdida % por grupo, nivel y nodo), `camp [n] [runs]` (campañas de runs seguidas con progreso permanente), `run`. `NOVICE=0.4` hace que el héroe juegue al azar el 40 % de los turnos (jugador torpe). No simula equipo, consumibles ni dones: es conservador.
- Hallazgos: subir de nivel era muy rápido (nivel 8 en ~2 runs) y la IA ganaba todo salvo el jefe; las batallas normales/élite no eran el problema con el grupo completo, sí el jefe con 4 enemigos y los pisos 5-6 con 2 héroes.
- Ajustes (todo en `TT.Bal`, balance.js): EXP necesaria = 15 + 35·nivel (antes 30 + 10·nivel; nivel 8 en ~4 runs); EXP por batalla sin cambios. Enemigos por grupo (`R.enemyCount`): pisos 1-4 = max(2, héroes-1), pisos 5+ = héroes; la élite cambia un enemigo normal por un capitán (mismo total). Jefe: 3 enemigos con 2-3 héroes, 4 con 4 héroes; vida del capitán ×1,25 y +12 % por héroe extra.
- Resultado (jugador torpe, run 1/2/3): 2 héroes 43/70/~90 % de ganar al jefe; 3 héroes ~88/100; 4 héroes ~63/100.
- OJO: sin la cabaña (quitada del piso 2) el grupo es de 2 héroes; con más héroes la dificultad sube sola.

## v1207m
- Cabaña (`inn`) de vuelta en el piso 2, solo en el nivel 1 «El camino» (`RunMap.gen(seed, level)`; en «El bosque» y la torre no sale). Las runs ya empezadas conservan su mapa.

## v1207n
- Nivel 1: el piso 3 deja de ser la hoguera única (3 batallas) y la hoguera pasa a una de las 3 opciones del piso 4 (sustituye al primer carro): piso 4 = hoguera/batalla/élite al azar. `Run.CAMP = 0` (sin piso de hoguera única). Quedan 18 nodos. El segundo carro (piso 7) sigue.
- Bug: las batallas cerca del río no usaban «El paso del río» en partidas normales (`run.level` indefinido); ahora indefinido = nivel 1.

## v1207o · Los niveles encadenados
- Al vencer al jefe ya no se vuelve al pueblo: `R.nextLevel(run)` (runnodes.js, `R.LEVELS` = camino → bosque → torre) mueve la MISMA run al siguiente nivel (grupo, reliquias y banderas se conservan; vida al máximo; mapa nuevo; aviso «Has llegado a …»). Solo tras la torre (último nivel) se acaba la run con victoria y vuelta al pueblo. Hueco previsto para una cinemática entre niveles en esa rama de `R.after`.

## v1207p · Nivel 3 = El cementerio (esqueletos) y equilibrio por niveles
- La torre se elimina (`lpmap_tower.js` borrado). Nivel 3 = «El cementerio» (`run.level = 'grave'`, `R.LEVELS`, lab «Nivel 3 · El cementerio (esqueletos)»). Mismo mapa de 8 pisos que los otros, sin río (`LM.dry()`), sin castillo ni aldea de salida.
- Aspecto (`js/lpmap_grave.js`, `LM.grave`, horneado en 2 mallas como el bosque): lápidas, cruces, tumbas con túmulo, sarcófagos, obeliscos, estatuas, panteones a los lados y gran panteón al fondo, verjas de hierro rotas, árboles muertos, zarzas, huesos y piedras. Escena nocturna (`scene_map3d`: fondo/niebla azul oscuro cerca, luces tenues frías), suelo oscuro, montañas apagadas, faroles de hierro con llama verdosa y niebla baja. Dry-run: ~3000 piezas duras + ~4000 blandas. SIN VER EN 3D: pedir captura (oscuridad, densidad, rendimiento).
- Enemigos: esqueletos (`skelsoldier/skelarcher/skelmage/skelcaptain`), jefe «El rey de los huesos». Escenarios de batalla: hills/forest/orcridge alternados.
- Equilibrio (`tools/sim.js jour`: viaje completo camino→bosque→cementerio con progreso permanente; `NOVICE=0.4`): `TT.Bal.lvOff` = fuerza extra de los enemigos por nivel (0 / 0,2 / 0,4) y `perHero` = +0,12 por héroe sobre 2. Resultado (jugador torpe, sin equipo): 2 héroes ganan el viaje entero ~15 % en la run 1, ~65 % en la 2, ~75-90 % de la 3 en adelante; 3 héroes ~20 % / 85 % / 98 %. Los jefes de cada nivel son los puntos de muerte.
- Bug cazado: en `lpmap_grave.js` una `var B` del bucle pisaba la función `B` (hoisting); ahora `E`.

## v1207r · Cementerio: más árboles siniestros, estaciones apagadas, 3 escenarios de batalla oscuros
- Mapa del cementerio: árboles muertos más grandes y retorcidos (tronco inclinado, raíces, 6 ramas con ramitas) también entre los caminos; las estaciones (`LM.prop`) se oscurecen ×0,45 en `grave` (las llamas conservan su brillo). Captura del usuario: 60 FPS.
- 3 escenarios de batalla con tema `grave` (`mapdata.js`, campo `theme` → `M.theme`): `crypt` La cripta olvidada (enemigos en plataforma de altura 2, pilares), `graves` El camposanto (campo abierto con lápidas y árboles muertos), `bonehill` La colina de los huesos (enemigos en lo alto, altura 3). En tema grave: terreno gris azulado oscuro (`terrain.js` `dusk`), árboles = árbol muerto (`LPProps.dead`), rocas = lápida/cruz/sarcófago (`LPProps.tomb`), matas apagadas, anillo exterior negro con árboles muertos y colinas oscuras (`lpdetail.js` `dark`), escena de noche (`scene_battle.js`). Se reparten al azar (estable por nodo) en el nivel 3 (`R.mapFor`); también en el módulo de pruebas. SIN VER EN 3D.
- Equilibrio: `lvOff.grave` 0,3 (los escenarios con enemigos en lo alto lo hacían más duro).

## v1207s
- Cementerio: sin hexágonos de bruma; el jefe es una montaña con cueva (ojos y llamas verdes); sin panteón final.
- Nuevo mapa de batalla `cavern` (La caverna, tema `cave`: oscuro azulado, cristales = árboles, estalagmitas = rocas). Solo en el laboratorio; aún no está en ningún nivel (futuro ejército de espectros).
- Arreglado test run_test (XP del nivel 1 = 50).

## v1207t · Nivel 4 = La caverna (espectros)
- `R.LEVELS` añade `cavern` tras el cementerio (ahora el final de la run es la caverna). Enemigos `ghost*`, jefe «El señor de los espectros», escenario de batalla único `cavern`, `lvOff.cavern` 0,4 (SIN equilibrar con el simulador: pendiente).
- Mapa 3D (`js/lpmap_cave.js`, `LM.cave`): suelo y montañas oscuros azulados, estalagmitas, rocas, racimos de cristales, setas luminosas, huesos; faroles = cristales brillantes cian/violeta; jefe = portal espectral entre cristales. Escena de noche verdosa. `LM.night()` = grave o cavern (sin aldea, sin bruma, estaciones apagadas).
- Lab: «Nivel 4 · La caverna (espectros)». SIN VER EN 3D.

## v1207u
- Caverna: el jefe es una torre oscura con ventanas violetas (antes portal). Nivel 5 (torre de pisos con puertas) en diseño.

## v1207v · Nivel 5 = La torre
- `R.LEVELS` termina en `tower`; al vencer a su jefe la run acaba con victoria. `RunMap.gen(seed,'tower')`: 7 rellanos (3,3,2,3,2,3 puertas + jefe), `col` 0/1/2 = izq/centro/der; f2 cabaña posible, f3/f5 élite o batalla, f4 hoguera/carro, f6 hoguera/élite/carro.
- Vista (`js/lpmap_tower.js`): `LM.pos` da y (1,8 por rellano) y z (-3,4); la pared trasera de cada rellano lleva las puertas y su borde superior es el suelo del siguiente; escalera a la izquierda (x -5,5). Puertas con símbolo siempre visible (`LM.door`): espadas = batalla, calavera = élite, llama = hoguera, moneda = carro, casita = cabaña; marco dorado = disponible; la del jefe es una puerta grande con braseros. El grupo sube por la escalera (`LM.towerPath`, movimiento por tramos en `scene_map3d`), cámara `LM.towerAim`, ancho 13, sin arrastre.
- Batalla: escenario `hall` (tema `hall`: suelo de piedra, braseros = árboles, columnas = rocas, sin hierba ni anillo), `lvOff.tower` 0,5. Enemigos PROVISIONALES: humanos (cambiar por golems cuando lleguen: mapping en `R.makeEnc`, como `GM`/`SM`). Jefe «El guardián de la torre».
- SIN VER EN 3D: pedir captura (encuadre, escalera, si la pared tapa el rellano de arriba, legibilidad de símbolos).

## v1207w · La torre en primer plano (sustituye el diseño de v1207v)
- Solo se ve el rellano actual (`userData.fg[f]` en `LM.tower`; `showStage` en `scene_map3d`): pared con 3 puertas (la del jefe, 1 grande) con el símbolo encima, escalera que llega desde abajo a la izquierda, antorchas y paredes laterales. Cámara baja (pitch 0,5, ancho 9,8) como las escenas de la taberna. Puertas más grandes (×1,25) y zona de toque mayor.
- Los héroes llegan subiendo la escalera (`LM.towerArrive`) hasta su sitio (`towerStand`); con más de 3 héroes solo se ve a Tom. Al tocar una puerta caminan hasta ella y se resuelve el nodo; al volver, se cambia al rellano siguiente con la misma llegada. Puertas x = (col-1)*2,3.
- SIN VER EN 3D: ajustar cámara (distancia/altura), tamaño de puertas y escalera con captura.

## v1207x · La torre con más detalle y la escalera de lado
- Captura: se veía lejos, tosco y la escalera iba de frente. Ahora: cámara más cerca (ancho 10,4), escalera que SUBE de izquierda (abajo, fuera de pantalla) a derecha hasta el rellano (`NS` 9 peldaños de 0,62 en x), puertas separadas 2,6.
- `js/lpmap_tower.js` (`room`): muro de sillares con juntas (hiladas desplazadas, color variado), frente del rellano, losas, alfombra roja con ribete, escalera con barandilla y poste, columna, vigas, estandartes, aspillera, barril y cajas, molduras, 3 antorchas con llama y `PointLight` con parpadeo (`deco.userData.lights`). ~385 piezas horneadas por rellano.
- `js/lpmap_door.js` (`LM.door`): jambas de sillares, arco de dovelas con clave, hoja de tablones con bandas y remaches, umbral, medallón en el tímpano con símbolo detallado (espadas, calavera con espadas, hoguera con troncos, monedas, jarra, calavera con cuernos y braseros para el jefe). Disponible = medallón brillante + luz; no elegible = apagado; pasada = abierta y oscura.
- Dry-run con THREE falso OK (`/tmp/tower_dry.js`). SIN VER EN 3D: pedir captura (encuadre, escala de puertas, luz).

## v1207y
- Torre: quitadas las vigas del techo (tapaban las puertas), puertas más grandes (1,8×1,9), medallones y símbolos ×1,3, héroes ×1,15 en la torre, ancho 9,6.

## v1207z · La torre: cámara tipo taberna
- Referencia del usuario: escena de la taberna (cámara baja y cercana, el decorado llena la pantalla vertical, personajes de cara a la pantalla). Torre: fov 58, pitch 0,2, ancho de la pared 6,9 (3 puertas, separación 2,2), `TD` = 8,6 de fondo de rellano, pared de 9,5 con piso alto (sillares grandes, 5 ventanales, 3 estandartes largos, vigas, lámpara de aro con velas y luz), gran escalera de ancho completo que sube de izquierda a derecha, barandilla en el borde, columna, losas. Alfombra quitada. Héroes ×1,2, quietos y caminando mirando a la cámara (sin giro).
- Puertas con 3 variantes (`LM.door(type,state,node)`, v = (floor*5+col*3)%3): lisa, oscura con reja y 2 bandas, clara con musgo y aldaba grande; arco de piedra de distinto tono. Medallón con símbolo ×1,15.
- Los rellanos se construyen al mostrarse (`userData.build(f)`, ~760 piezas cada uno).
- Compromiso: en pantalla vertical, 3 puertas + cercanía como la taberna no caben a la vez; se usa fov amplio. Alternativa si no gusta: sala en U (puerta izquierda, central y derecha en tres paredes).

## v1207za · La torre en U (prueba)
- Sala en U: puerta central en la pared del fondo y puertas izquierda/derecha en las paredes laterales (`LM.pos` devuelve `ry`; `LM.towerFront(n)` = casilla frente a cada puerta). Sala de 4,8 de ancho y 7 de fondo; bloque grueso a la izquierda y la escalera (9 peldaños en x, de izquierda abajo a derecha) entra por el frente-izquierda; fov 64, ancho 7,4, aim x -0,5. Héroes ×1,35, se giran hacia donde andan (de lado en la escalera) y vuelven a mirar a la cámara al parar.
- Luces rebajadas (antorchas 0,55, lámpara 0,7, puerta disponible 0,4 a 2,2 de distancia; ambiente 0,75): las puertas salían quemadas.
- Sin ver en 3D: la escalera puede quedar casi fuera de pantalla por el borde izquierdo (si es así, mover aim o ensanchar fov).

## v1207zb · Torre: U abierta, escalera de lado en el frente, Tom civil
- Sala más ancha (6,4) y de 5 de fondo; la escalera ya no está a un lado fuera de pantalla: cruza el FRENTE de la sala, baja a la izquierda y sube a la derecha (9 peldaños en x, `LM.towerArrive`: entra por la izquierda fuera de pantalla, sube de lado y gira hacia las puertas). Tom usa el modelo civil (`traveler`) en la torre; los héroes acaban mirando a las puertas (giro π). Cámara fov 66, pitch 0,25, ancho 7,9.
- Lámpara rehecha (cadena, cubo, aro de 12 segmentos, 6 radios, portavelas con velas y llama). Las «banderas negras» eran ventanas: ahora ventanales ojivales con marco de piedra, cristal azul luminoso y parteluz (`win`). Puertas en x = (col-1)*3,2.
- Sin ver en 3D: revisar escalera visible, encuadre y colocación de las puertas laterales.

## v1207zc — Ejército de gólems de arena + escenarios de desierto (nivel 5, la torre)
- Gólems del usuario (laboratorio `golems-ejercito.html`): `js/lpm_golem.js` (constructor `TT.LPGolem` + soldado) y `js/lpm_golems2.js` (arquero, mago, capitán). Tipos `golemsoldier` (Gólem de arena, `golemcut`), `golemarcher` (`sanddart`), `golemmage` (Gólem invocador, `sandstorm`), `golemcaptain` (Coloso de dunas, `dunehammer`). Débiles a contundente/hielo (el mago a contundente/perforante); stats provisionales sin simular. Entradas: `E.list.golems` («Ejército de gólems» en pruebas), `L.armies` 'golem', `runnodes` (tower → `GL`, jefe «El coloso de la torre»).
- Animaciones: `js/enemyanim_golems.js` (reg + extras `sandhit` y `storm` de `TT.EnemyAnim.X`). Motor: canal nuevo `esc` + `cfg.sink` (el cuerpo se deshace en arena al morir, con montón), `A.hurt` (llamado desde `unitview3d.flash`): estallido de arena al recibir daño además de la reacción genérica `hurtanim.js`; goteo de arena en las juntas.
- Escenarios (tema `desert`): `js/mapdata_desert.js` (`dunes` Las dunas, `ruins` Las ruinas, `canyon` El cañón, `quarry` La cantera; `TT.Map.desert`), `js/lpdetail_desert.js` (suelo de arena, anillo de dunas, ondulaciones, riscos de arenisca), `js/lpprops_desert.js` (`cactus`, `sandrock`, `ruin`), `terrain.js` `sandy()`, luz cálida en `scene_battle.js`. `R.mapFor` del nivel `tower` elige uno de los 4 (estable por nodo). `hall` sigue en el módulo de pruebas.
- Sin verificar en 3D real (solo THREE falso): pendiente captura del móvil de gólems y escenarios.
- v1207zd: desierto menos brillante (ambiente .4, sol .62, cielo 0x9a7648); puertas de la torre: medallón x1.5 con fondo de color por tipo y aro dorado; quitadas las bolas verdes de musgo de las puertas.

## v1207ze — Ajustes tras partida completa
- Derrota: ya no vuelve al pueblo; se reinicia el nivel actual (piso 0, vida completa, se conserva todo; `meta.deaths++`). Tras vencer al jefe se abre la hoguera (`HouseUI camp`) al llegar al nivel siguiente.
- Mapa de run: cabaña (`inn`) en el piso 2 de todos los niveles; nunca dos estaciones en una fila (piso 7 solo carro; torre: hoguera en piso 4, carro en 6). Aviso rojo de la hoguera usa `EqKit.sp(q)` (0 si ya aprendió todas).
- Enemigos: `js/runspawn.js` `TT.Run.spawn` = salidas aleatorias agrupadas (filas 0-3) en cada combate; `ESLOT` solo de reserva.
- Escenarios nuevos (`js/mapdata_more.js`, `TT.Map.sets`): nivel 2 → orcridge/glade/ravine/stump; cementerio → crypt/graves/bonehill/chapel/mausoleum.
- Brillos: John (`johnanim.js`) luz ×0.45 y sin ondas en la lluvia de flechas; desierto: `FXTier.dim` 0.4 + `AdditiveBlending`→Normal solo en esa batalla (`scene_battle.js`, `TT.ADD` guarda el original); golems emisivo ×0.28; montón de arena de la muerte más pequeño y se hunde.
- Pendiente (plan del usuario): más escenas de historia, jefes finales por nivel, sonido, dificultad.

## v1207zf — Dificultad, mecánicas de enemigos, caídos persistentes, resumen de combate
- **Dificultad elegible** (permanente, `meta.diff`; Taberna de Ann: Fácil/Normal/Difícil). `TT.Bal.diffOff` {easy -0.12, normal 0, hard +0.2} suma a la fuerza enemiga; `diffRew` ×1/×1/×1.25 oro y EXP. API `TT.Run.diff()/setDiff()`.
- **Héroes caídos** (`run.hp[id] = 0`) siguen caídos tras vencer; solo la hoguera (nodo `camp`, o la de entre niveles) los levanta. En batalla empiezan con hp 0 y la vista los oculta. Vivos recuperan 40 %.
- **Mecánicas** (`js/mech.js`, rasgo `trait` en `TT.Defs`; texto en la tarjeta de la unidad `Mech.TRAITS`): Orco `charge` (×1.5 si corre 3+, `u.charged`), Nigromante `skelmage` `summon` (alza `skelsoldier`, máx 2, recarga 3; `U.spawn`, `Turns.add`), Gólem de arena `rearm` (se levanta al 50 % y 35 %, `Mech.onHit` desde `C.apply`; vista `view.rearm` + `A.rise`), Espectro `ghostsoldier` `blink` (se esfuma y reaparece a la espalda; `U.teleport`, vista `view.vanish/appear`, `A.fadeTo`). Vista en `js/unitview_mech.js` (envuelve `UnitView3D.build`; `unitview3d.js` ahora expone `view.add(u)`).
- **Resumen de combate** (`HUD.stats`): daño hecho/recibido y estado por héroe. En derrota el botón dice «Reintentar el nivel».
- **Mapa**: carro en piso 3, cabaña piso 2, hoguera pisos 4 y 7 (torre: hoguera pisos 4 y 6, carro piso 1); nunca 2 estaciones en una fila.
- **Equilibrio** (`tools/sim.js jour2 N RUNS`, env `DIFF`, `LEVEL`): `lvOff` {road2 .22, grave .35, cavern .62, tower .3}, `perHero` .15, golem soldado hp 92. Sim sin equipo/consumibles/reliquias: 3 héroes normal ≈ 0-1 muertes por nivel salvo nivel 1; fácil ≈ sin problemas; difícil muy duro.
- Tests: `tools/mech_test.js` nuevo; `lp_test` cubre rearme/invocación en vista. Sin verificar en 3D real.

## v1207zg — Jefe final orco: Gorthak
- Modelo del usuario `js/lpm_orcboss.js` (`TT.LPModels.orcboss`, sc 1.6 (antes 2.4: tapaba a los héroes y no se veía su casilla; ocupar 2 casillas se descartó por pathfinding/área/objetivos); espada en `rig.arma`, escudo, arco a la espalda `rig.arco`). Def `orcboss` (hp 250, at 24, df 20, débil a hielo/luz/punzante), nodo `boss` de `road2` = Gorthak + chamán + ballestero(s) (`runnodes.js`).
- Habilidades: `gorthcut` Tajo demoledor (melee, pot 1.4) y `gorthrain` Lluvia de flechas ardientes (alcance 5, área, fuego, recarga 3). Animación propia por habilidad: `cfg.alt[skillId]` en `enemyanim.js` (`EnemyAnim.delay/dur(type, id)`); `js/enemyanim_boss.js` (extras `bowOn/bowOff`: el arco pasa a la mano izquierda y la espada se oculta).
- Mecánica `warlord` (`mech.js`): al bajar del 65 % y del 35 % de vida invoca un `orcsoldier` (recarga 3, máx. 2).
- Sim `LEVEL=road2 node tools/sim.js jour2 20 3`: 3-4 héroes ≈ 1 muerte media en el nivel 2, 2 héroes ≈ 3-5 (muy duro). Sin ver en 3D.

## v1207zh — Módulo de pruebas: jefes finales directos
- `TT.Lab.boss(nivel)` (testlab.js): fila «Jefes finales» con un botón por nivel; crea una run en ese nivel, genera su mapa y entra directo en el combate del nodo `boss` (`Run.onNode`). Grupo = héroes activados en el módulo; niveles de los héroes = los de la partida guardada.

## v1207zj — Grito del jefe, humo de invocación y red de seguridad del turno
- Gorthak al invocar hace la animación `gorthshout` (alza la espada y la clava; `cfg.alt`, `view.cast` en `unitview_mech.js`; `EnemyAnim.can(type,id)`). La unidad invocada surge de una nube de humo con fundido (`view.summonFx`).
- Bug reportado: batalla bloqueada tras atacar el orco invocado (no reproducido: lógica y vistas idénticas a un orco normal en tests). `selection.js` ahora tiene `guard()`: si un paso del turno enemigo lanza un error, se muestra «Error en el turno: …» en el HUD y el turno se cierra solo (`rescue`) en vez de bloquear. Si vuelve a pasar, pedir captura del mensaje.

## v1207zk — Escenas en el módulo de pruebas
- Fila «Escenas de historia» en el módulo de pruebas: un botón por cada entrada de `TT.Story.scenes` (clip inicial, taberna, herrería); al terminar la escena vuelve al módulo. Para añadir una escena nueva basta con una entrada más en `Sy.scenes` (story.js).

## v1207zm — Jefe final esquelético: Valdrek, el Rey Huesudo
- Modelo del usuario `js/lpm_skelboss.js` (`TT.LPModels.skelboss`, sc 1.5; usa `TT.LPSkel`, va tras `lpm_esqueletos2`), anims `js/enemyanim_skelboss.js` (tajo, lluvia de flechas de hueso con arco en mano vía extras `bowOn/bowOff` de `enemyanim_boss.js`, grito `alt.shout`, reagrupación `rise`). Def `skelboss` (hp 125, at 19, débil a contundente/luz/fuego), habilidades `bonecut` y `bonerain` (alcance 5, área, cd 3). Nodo `boss` de `grave` = Valdrek + nigromante + arqueros.
- Mecánica `boneking` (`mech.js`, ahora con tablas `SUMTHR`/`REARMS` por rasgo): alza un esqueleto al bajar del 60 % y del 35 % y, al caer, se reagrupa una vez con el 30 % (`view.rearm` + `cfg.rise`). El grito de invocación es `alt.shout` en ambos jefes.
- Sim `LEVEL=grave jour2 20 3`: 3 héroes ≈ 1,6-1,9 muertes de media en el nivel 3; 4 héroes ≈ 0,1-0,8; 2 héroes muy duro. Sin ver en 3D.

## v1207zn — Diálogo de Ann
- Nuevo guion de la taberna (8 líneas): ánimo con David, regalo de 1 poción + 1 explosivo (`gift()` en story.js, al acabar la escena la primera vez; desde el módulo de pruebas no se da) y consejo de escoger compañero.

## v1207zo — Escenas del bosque (nivel 1) y John se une en el camino
- 3 escenas 3D nuevas (mismo formato que taberna/herrería): `forest1` (despedida de Ann, llega John y duda), `tracks` (huellas de orco antes del jefe, atardecer) y `clock` (el reloj de arena roto con la voz «Tom…», de noche). Entorno `js/vn_forest_env.js` (camino, árboles instanciados, motas, huellas `opts.tracks`, reloj roto `opts.clock`), escenas `js/vn_forest.js` (modelos de combate de Tom/John/compañero elegido + Ann, John entra caminando al hablar por 1.ª vez). Guiones en `story.js` (`SCRIPT.forest1/tracks/clock`); también salen en la fila «Escenas de historia» del módulo de pruebas.
- Ganchos (`story.js`): `Sy.runStart` (al abrir el mapa del nivel 1 con la run recién empezada: `Run.recruit('archer')`, escena solo la 1.ª vez, flag `sForest1`), `Sy.bossIntro` (en `R.onNode` antes de la batalla del jefe, flag `sTracks`) y `Sy.afterBoss` (en `R.after` tras vencer al jefe, antes del siguiente nivel, flag `sClock`). Solo nivel 1 y una vez por partida.
- John ya no es elegible en la taberna: quitado de `areas.js`, del hub 3D (`scene_hub.js`) y de la escena de la taberna (`vn_tavern.js`). Compañeros elegibles: Helen (maga) y Martha (clériga); la cabaña del nivel 3 recluta al que falte.
- Test nuevo `tools/story_test.js`; `vn_test`/`hub_test` actualizados. Sin ver en 3D (three no carga en la nube): posiciones, cámara y orientación del arco/modelos a ojo.

## v1207zp — Escenas del bosque: encuadre en vertical y parpadeo del suelo
- Causa de que «no aparecieran» el compañero y John: el juego se usa en VERTICAL y la cámara solo abarcaba ±1,3 m; ahora `vn_forest.js` junta a los personajes (factor `S` según la proporción de pantalla) y aleja la cámara lo justo para que quepan todos (horizontal sin cambios). El capitán caído también se acerca.
- Parpadeo del suelo (z-fighting): las losas del camino estaban solapadas a la misma altura; ahora cada una está un pelo más alta (`i*.0015`) y huellas, sombras y brillo van por encima (y .06-.07).

## v1207zq — Jefe espectro: Señor de los espectros (diseño propio)
- `js/lpm_ghostboss.js` (sc 1.5, corona de llamas, capa, cetro con orbe `rig.orbe`; sin arco), `js/enemyanim_ghostboss.js` (alt `shout`, `soulwail`).
- Skills `kingcut` (melee, blunt) y `soulwail` (Lamento de las almas: burst 3x3, mag, rango 5, cd 3). Def `ghostboss` hp 130 mg 24, rasgo `wraithlord`: invoca `ghostsoldier` al 55 % y hace `blink` a la espalda (reusa plan blink).
- Nodo jefe de `cavern` (ghost) usa `ghostboss`; botón en lab (`boss` del ejército ghost).
- Sim cavern 3 héroes: ≈0.3-1.2 muertes en el último nivel. 3D sin verificar visualmente.

## v1207zr — Jefe gólem: Zahar, Coloso eterno (diseño propio)
- `js/lpm_golemboss.js` (sc 1.65, corona alta, núcleo dorado, fragmentos flotando, martillo rúnico), `js/enemyanim_golemboss.js` (usa `TT.EnemyAnim.GK` expuesto por enemyanim_golems.js; alt `quake`, `shout`).
- Skills `titanhammer` (melee 1.4) y `quake` (Temblor: shape 'around', cd 3). Def `golemboss` hp 135 at 21 df 16, rasgo `titan`: invoca `golemsoldier` al 60 % y se rearma una vez al 30 %.
- Nodo jefe de `tower` usa `golemboss`; lab `boss` del ejército golem. Sim tower 3 héroes: último nivel ≈1.4-2.9 muertes (algo duro, vigilar). 3D sin verificar.

## v1207zs — Jefe bandido (Brogan) y súper jefe Malakor
- Nivel 1 (forest): jefe `banditboss` (Brogan; `lpm_banditboss.js`, hacha doble; skills `bandaxe`, `knives` cross cd3; trait `raider` invoca soldado al 55 %). Nodo jefe: nombre "El rey de los bandidos".
- Malakor: `lpm_malakor.js` (túnica, halo de reloj roto, bastón), skills `ashbolt`, `ashstorm` (burst, cd 3), trait `chrono` (soldados al 70/40 %, rearme único al 30 %). Anims de ambos en `js/enemyanim_finales.js`.
- Flujo: al vencer al jefe de la torre (`R.after`, flag `run.flags.malakor`='fighting') empieza una batalla final vs Malakor + capitán + hechicero (+ballestero); al ganar → 'done' y final; al perder se resetea el flag y la torre. Lab: botón "Malakor (final)"; sim: env `MALAKOR=1 LEVEL=tower`.
- PENDIENTE: escenas de historia previa/posterior a Malakor, ajustar la escena `clock` (menciona "capitán de Malakor" tras el jefe del nivel 1). 3D sin verificar.

## v1207zt — Historia: escenas de los niveles 2-5 y final
- Guion en `js/story_levels.js` (`TT.StoryLevels`, mezclado en `SCRIPT` de story.js); escenas visuales en `js/vn_levels.js` (reutilizan `TT.VNForest.scene`, expuesto desde vn_forest.js, con otra hora y personajes: Gorthak, Malakor, David).
- Escenas (una vez cada una, flag `s_<id>`; tracks/clock respetan los flags antiguos sTracks/sClock): antes del jefe `tracks` (nivel 1), `orcs`, `graves`, `cavern`, `tower`; tras el jefe `clock`, `gorthak`, `valdrek`, `ghostend`, `malakor1` (tras Zahar, antes de Malakor) y `ending` (tras Malakor, run.flags.malakor='fighting'). Todas con botón en el lab ("Escenas de historia").
- Trama: cada jefe suelta un reloj de arena roto con la voz de David; Malakor detuvo el tiempo por perder a su hijo; al vencerle David vuelve. Compañero (Helen/Martha) sin diálogo. `clock` ahora habla del cabecilla bandido.
- Aún sin escena: hoguera/descansos. 3D de las escenas sin verificar (Gorthak/Malakor agachados, posiciones).

## v1207zu — Cambios tras probar una run
- Joseph: las monedas se gastan en cabañas y hogueras. Taberna: sin John elegible (solo en cabañas) y sin dificultad. Dificultad: se elige al empezar partida nueva (`TT.Options.pickDiff`, antes del clip) y en Opciones (botón cíclico).
- Casa: solo salen Tom y el compañero elegido (`TT.Run.party()`; sin run solo Tom). Resumen de victoria: "en la hoguera", sin "Nada se pierde".
- Mapa: John llega andando desde un lado y el grupo se recoloca (`joiner` en scene_map3d.js). Escenario del río solo en pisos 6-7 (tras el río, que está entre el 5 y el 6).
- Balance: `lvOff.forest` 0 → -0.15 (sim run 1 nivel 1: ~4.5 → 1.8 muertes, 77 % completan). Idea pendiente: 1 habilidad gratis al inicio por héroe.

## v1207zv
- Escena de bienvenida del 4º héroe (`fourthM` Helen / `fourthC` Martha, guion en story_levels.js, visual en vn_levels.js; hook `Story.fourth` desde la cabaña en shopui.js; una sola vez).
- `tracks` solo con Tom y John (sin compañero). Reloj de arena de las escenas a escala .45.
- Pantalla negra al cargar: `Scenes.go` dejaba el fundido puesto para siempre si `enter()` lanzaba una excepción. Ahora `Sc.fail` muestra el error en un cuadro rojo (tocar para cerrar) y libera el fundido. Causa de fondo aún sin identificar (el nivel de orcos): pedir el texto del error. map3d_test cubre ya road2 (OK con THREE falso).

## v1207zw — Cambios tras otra run
- Hoguera/cabaña/carro de la estación actual se pueden reabrir tocándolos (scene_map3d `pick`). Carro: título «Carro del herrero». Carteles de victoria: sin «o en la Casa».
- Marcos de la cola de turnos más gruesos y saturados (azul héroes / rojo enemigos, css/lowpoly.css). Cresta roja de Tom quitada (lpchar.js, retrato/mapa).
- Elixir de vida (`TT.Cons.elixir`, 160 ◎, skill `elixir` kind 'revive'): revive a un héroe caído (casilla libre, rango 2) con el 50 % de PV; `view.revive` (unitview_mech.js) anula la pose de muerte vía `tom.cancel()`. Cabaña/carro muestran «Tienes: N».
- Iconos: arco (k6-8), bastón (k7-8), elixir (k6-7) en css/lowpoly3.css; `K.slotIc/K.wIc` según objeto/héroe. «Hacha pesada» → «Espadón de guerra».
- Invocaciones: aparecen poco a poco (materiales clonados con fundido de 1,8 s) y con humo repetido.
- Escenas: con 4 héroes salen los dos compañeros (`mate2()` en vn_forest.js). Brillos de luz de los efectos por nivel (FXTier pulse/hold) a la mitad.
- Freeze del cementerio: `runAI` ahora va dentro de `guard()` y captura fallos de `AI.plan` (muestra «Error de IA (nombre · tipo)» y salta el turno). Causa no reproducida: pedir el texto del error si vuelve a pasar.
- Vendas: la reliquia es «Vendas benditas» (+20 % de vida tras cada victoria).

## Música por nivel (v1207zx, 20-dic)
El usuario aporta 5 canciones (audio/music_orcs, music_grave, music_cavern, music_tower, music_malakor.mp3). `TT.Audio.LEVEL_MUSIC` las asocia a run.level road2/grave/cavern/tower y a la pelea final de Malakor (flags.malakor==='fighting'); `A.battleList()` decide la lista de batalla (un solo tema = bucle continuo; forest sigue con music_battle/battle2). Se cargan bajo demanda (`A.preloadLevel()` al entrar al mapa), no en `A.NAMES`. Pendiente verificar en el móvil que suenan y enlazan bien en bucle.

## Efectos Kenney (v1207zy, 20-dic)
Los efectos generados por IA (zip de ChatGPT) se descartaron por sonar robóticos. Se usan packs Kenney (CC0, usuario los aporta) convertidos a `audio/k_<nombre><n>.mp3` (261 KB). `js/sfxmap.js`: alias con variantes al azar (arrow, bolt, boom, rumble, potion, revive, summon, bell, slice, chop, mining, plate, zap, coin, door_open/close, hit_light) y `TT.Audio.skillSfx(id, dl)` con tabla por habilidad (arcos, ballesta, explosivo, poción, elixir, kingcut, soulwail, titanhammer, quake, bandaxe, knives, ashbolt, ashstorm). Hooks: selection.js (jugador y IA), unitview_mech summonFx, run.js buy (monedas), scene_area (puerta). `hit_light` ya suena (antes no existía el archivo). Sin cubrir: ambientes por nivel, rugido de jefe grabado, miss/crit (no hay mecánica). Pendiente que el usuario pruebe y diga qué sustituir.
- v1207zz: reloj de arena de las escenas (clock) movido delante de los personajes (z 1.9, antes -0.9 quedaba tapado).

## Escenas de hoguera (v1208a, 20-dic)
`js/story_camp.js`: guion `camp1..camp5` (TT.StoryLevels) + escenas visuales con hoguera 3D (`opts.fire` en vn_forest_env.js) + `TT.StoryCamp.pick`. Al abrir una hoguera del mapa (`runnodes` camp) sale la siguiente escena sin ver, una vez por hoguera: camp1 Tom+John (pasado de Tom y de John), camp2 si hay Helen (magia del tiempo, sus maestros), camp3 si hay Martha (templo, curar), camp4 Tom+John (miedo de Tom), camp5 solo con los 4 (qué harán al acabar). `TT.Story.camp(done)` en story.js; flags `s_campN` (permanentes, como el resto de escenas); `run.flags['c'+nodo]` evita repetir en la misma hoguera. El texto (historia de John: aldea vaciada por las sombras de la torre; Tom: David desapareció al pasar junto a la torre; Helen: maestros desaparecidos; Martha: criada en el templo) es INVENTADO por Claude: el usuario puede cambiarlo. Pendiente verlo en el móvil (hoguera, posiciones).
- v1208b: ambientes por nivel con los amb_*.mp3 del zip de ChatGPT (bucles de 25 s, bajo la música, bus de efectos, vol 0.4): forest/road2 → amb_forest, grave, cavern, tower (`A.ambient/levelAmbient/stopAmbient` en sfxmap.js; suena en mapa y batalla, se corta en pueblo/victoria/derrota). Sin conectar aún: amb_fire (hoguera) y amb_river (escenario del río). Las demás efectos de ChatGPT siguen descartados.
- v1208c: quitada la feria de caballos de las escenas de hoguera (el usuario ya no la usa en la historia).

## Clip final (v1208d, 20-dic)
`js/ending.js` (`TT.Ending.play(done)`): 8 planos con las escenas 3D de diálogo (bosque amanecer/atardecer/noche y taberna), subtítulos, fundidos, FIN, créditos y una escena tras los créditos (reloj de arena). Se lanza tras la escena `ending` (story.js afterBoss, solo la primera vez) y está en el modo de prueba (Escenas de historia → «Clip final»). Planos: reloj/amanecer, Tom y David vuelven, Ann y Joseph los reciben, John/Helen/Martha, brindis en la taberna, FIN, créditos, sting. Música: `audio/music_ending.mp3` si existe; si no, la del pueblo (el usuario debe generarla, ~60 s, cálida). Sin ver en pantalla: pendiente captura/feedback (posiciones, cámara fija por plano).
- v1208e: BUG botín de élite sin reliquias disponibles (ya las tenías todas) mostraba menú vacío y bloqueaba → ahora da 120 monedas con botón Continuar. Quitado el penacho dorado de Tom (lpgear.js, guerrero tier≥4).

## Fondos de las escenas (v1208f, 21-dic)
Las escenas de historia ya no usan siempre el camino del bosque: `js/vn_env_x.js` (`TT.VNEnvX`) con 4 fondos, elegidos con `env.kind` en `js/vn_levels.js`: `orcs` (empalizada, antorchas, estandartes; escenas orcs/gorthak), `grave` (lápidas, cruces, árboles secos, valla; graves/valdrek), `cavern` (rocas, estalactitas, cristales azules; cavern/ghostend), `tower` (sala de losas con pilares, antorchas, ventanal; tower/malakor1/ending). Las escenas de hoguera eligen fondo según `run.level` (road2/grave/cavern/tower). Forest/tracks/clock/fourthM/C/clip final siguen con el bosque. Sin ver en pantalla: ajustar con capturas (colores, densidad, posiciones, antorchas).

## Dificultad v1 (v1208g, 21-dic)
Queja: desde el nivel 2 con 4 héroes y subiendo de nivel todo se gana fácil. Cambios: (1) `Bal.perLv 0.02 / lvRef 2`: la fuerza de los enemigos suma `perLv × (nivel medio del grupo − lvRef)` (`R.avgLv` en runnodes.js; nivel 8 ≈ +0.12). (2) IA (`ai.js`): +18 de prioridad al clérigo y +10 al mago, y los de distancia (rango ≥ 2) penalizan acabar pegados a un héroe (−11 por héroe adyacente). Sim (`PERLV=x LEVEL=… node tools/sim.js jour2 6 8`): con 0.03 la finalización cae a 17–33 %, con 0.02 ≈ 50–67 %; muy ruidoso, la IA del simulador es peor que el jugador real: ajustar con el feedback del usuario. Siguientes pasos acordados: 2) cobertura y terreno que reacciona, 3) combos y elegir habilidad al subir, 4) altura/sigilo; objetivos distintos a "matar a todos" y refuerzos.

## Hoguera obligatoria (v1208h, 22-dic)
Feedback de run: murió Martha, el usuario eligió el camino sin hoguera (la del piso 4 era opcional: una de 3 casillas), no podía subir de nivel ni revivir hasta el piso 7 y el tramo se hizo "imposible"; tras la hoguera, trivial. Cambio: `Run.CAMP = 4` → el piso 4 es una única hoguera obligatoria en niveles normales; en la torre el 4.º rellano también. La 2.ª hoguera (piso 7 / rellano 6) sigue opcional. map3d_test: 16 nodos (antes 18).
- v1208i: Brogan (jefe nivel 1) demasiado fácil con héroes nivel 4 (feedback del usuario): ahora invoca un bandido al 75 % y al 45 % de vida (antes solo al 55 %) y se levanta una vez al 25 % con el escudo lleno (`REARMS.raider`). El simulador no sirve para validarlo (los héroes empiezan en nivel 8). Si sigue fácil: subir `hp` de banditboss (120) o su `at`.
- v1208j: BUG Brogan no se levantaba al rearmarse (banditboss sin rise → se quedaba en el suelo varios turnos); ahora usa RISE de enemyanim_finales. Quitado el ambiente de bosque (silbido de pájaros constante) del mapa y las batallas de forest/road2.
- v1208k: fondo 'orcs' más detallado (doble empalizada, torres de vigía, tiendas de piel, calaveras en estacas, barriles/cajas, huesos, 4 estandartes rojos con reloj de arena dorado). vn_env_x.js ya ocupa 10,3 KB: si se detallan más fondos, dividir en otro archivo.
- v1208l: fondos detallados de cementerio (mausoleo, ángel, luna, niebla animada, cuervos, farolillos, portón), caverna (hongos luminosos, lago con ondas, haz de luz, vigas de mina, estalagmitas) y torre (alfombra, escaleras, arcos, engranajes que giran, péndulo, candelabro con luz). Van en js/vn_env_y.js (11 KB) sobre los helpers de vn_env_x.js (orcs).
- v1208m: misión del río (nivel 1). Piso 5 = «Cruzar» (todos los héroes vivos al norte, y<=3, hasta la ronda 5; si no, derrota). Piso 6 = «Aguantar» (héroes ya al norte; ningún enemigo con y<=3 hasta acabar la ronda 5). Campo opcional encounter.objective {type,rounds,line}; sin él = matar a todos. turns.js checkOver, hud.js (etiqueta y texto final), runnodes.js (HNORTH/ESOUTH). Test tools/river_test.js. Copia de seguridad: etiqueta/rama pre-rio (= v1208l, commit 85fb53a). El agua profunda sigue sin pisarse (puente x4 y vado x7-8).
- v1208n: la etiqueta visible #ver de index.html estaba atascada en v1207zc; ahora se actualiza junto al ?v= (cambiar también <div id="ver"> en cada versión).
- v1208o: misión del río: aviso grande al empezar (HUD.objIntro, «Entendido») y barra fija con contador de rondas y héroes al norte (HUD.objBar); oculta en el mapa por css/map.css.
- v1208p: BUG: los pisos 5/6 eran élite (50 % / 100 %) y la élite no llevaba objetivo → no salía el aviso. Ahora pisos 5 y 6 son siempre batalla; el objetivo del río se aplica a cualquier nodo no-jefe de esos pisos (también en runs ya guardadas). Floor 6 ya no es élite.
- v1208q: misión B (aguantar): héroes miran al sur y enemigos al norte al empezar (units.js, face según objective.type==='hold').
- v1208r: con el grupo completo (4 héroes) al generar el mapa ya no hay cabaña (runmap.js noInn: ese hueco pasa a batalla; también en la torre). El carro del herrero ahora vende también consumibles (cart+cons, con «Tienes: N»). Mapas ya generados no cambian.
- v1208s: JUEGO RENOMBRADO «Ceniza y arena» (título, portada de inicio, créditos). Portada/banner en marketing/ (generador portada.js: node marketing/portada.js dir; PNG 1260x1000, 1920x1080, 630x500 para itch). PC: js/pckeys.js (1-9 acciones, Espacio/Intro principal, Esc cancelar/atrás; números visibles solo con ratón en html.pc; pista en el inicio). Comentarios: js/feedback.js (Opciones > Enviar comentarios: copia versión/partida/errores; rellenar TT.Feedback.URL con la página de itch). PLAN: fase1 cerrar partida completa + portada; fase2 itch gratis; fase3 precio; fase4 Steam/Play.
- v1208t: (1) pitido en la caverna: audio/amb_cavern.mp3 tenía un tono puro de ~1215 Hz (medido con FFT) → ambiente de caverna desconectado (AMB sin cavern; el fichero sigue en audio/). (2) Tienda: «Tienes: N» también en armas/armaduras (mochila + equipadas). (3) Mapa 3D: los héroes miraban al revés al caminar en niveles sin torre (la orientación solo se aplicaba con TW) → ahora igual en todos los niveles.
- v1208u: Marta de pie en el clip final; al acabar el juego vuelve al título (runnodes endBoss); quitados Probar batalla, FPS y Enviar comentarios (feedback.js borrado; los comentarios van por itch); portada con botón Comenzar (img/cover-p.jpg vertical, cover-l.jpg horizontal; generador marketing/portada.js genera vertical.svg y banner.svg); fondo del menú nuevo js/titlebg.js (paisaje al atardecer con torre del reloj, río, puente, fogata, brasas).
- v1208v: INGLÉS. js/i18n.js (TT.lang es|en guardado en tt_lang, por defecto según navigator.language; TT.T(texto); traductor automático del DOM con MutationObserver + hook de canvas fillText/strokeText; sustitución por sub-cadenas con las claves más largas primero, así valen los fragmentos que el código concatena) + datos js/lang_en1-3.js (702 claves es→en; generadas con tools/i18n_extract.js y traducidas por subagentes). Si añades texto nuevo en español: ejecutar tools/i18n_extract.js, traducir lo nuevo y añadirlo a TT.EN. Texto con máquina de escribir (vn.js, cine.js) se traduce antes de teclear (#vnText/#cineText se saltan en el observador). Opciones: «Language: English/Español» (recarga). Portadas inglesas img/cover-*-en.jpg. tools/i18n_test.js.
- v1208w: créditos en Opciones; tools/build_itch.sh genera ceniza-y-arena-itch.zip (~27 MB, 324 ficheros; index.html en la raíz). Pendiente lanzamiento: three.js se carga de jsdelivr (CDN) → mejor incluirlo en /lib; página de itch (textos EN/ES), capturas, vídeo, probar el zip en itch en modo borrador, revisar inglés en pantalla.
- v1208x (feedback PC): música en el inicio (tras Comenzar); subtítulo del inicio resaltado; pozo sin parpadeo (agua elevada, z-fighting); Ann/Tom «sin ti»; Helen/Martha llegada más adelante (árbol); mapa de nivel en PC encuadra también por altura; botón Pausa en la rueda (TT.paused congela Scenes.update y suspende audio); Continuar con batalla a medias → sigue en el mapa (run.pending=null); cola de retratos más corta en PC (>=900px); John de pie mirando las huellas; árboles otoñales intercalados en nivel road2 (batalla y exterior); botón Subir de nivel dorado con pulso. Duda abierta: «Quitar el texto táctica por turnos…» vs «ponlo en otro color»: se dejó y se recoloró.
- marketing/trailer.js: teaser de 30 s (arte+texto+música music_battle; node marketing/trailer.js <dir> 24; necesita banner-en.svg en <dir>, generado por marketing/portada.js <dir> en). Sin imágenes reales de juego (el 3D no se puede renderizar en la nube): pendiente intercalar grabaciones de pantalla del usuario.
- marketing/trailer_clips.py: tráiler de 60 s con grabaciones de móvil (c1..c5.mp4; recorta barra del navegador; música music_intro+music_battle; salida vertical y horizontal). v1 hecho con 5 clips; pendiente: clips de jefe final y niveles de noche; grabaciones con el juego en inglés.
