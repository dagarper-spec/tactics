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
- SIGUE: probar 10b → **11** XP/niveles → **12** equipo/tienda/herrería.

## Pendiente del usuario
Audio: hit_light (music_victory y music_defeat ya incluidas). Sprites: NPC familiar, enemigos soldier/crossbow/captain, animaciones del hechicero. Confirmar defaults del prólogo.
