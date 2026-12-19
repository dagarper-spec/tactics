// Habilidades y kits de cada unidad. Datos puros.
// kind: dmg | heal | bless | taunt | mix (daña a enemigos y cura a aliados).
// shape: single | burst (3x3) | cross (5) | line (recta desde el lanzador) | around (4 vecinas) | self.
// cd = turnos propios de recarga. stat: phys (AT/DF) o mag (MG/RS).
window.TT = window.TT || {};
(function () {
  var S = TT.Skills = {
    // Guerrero
    slash:   { name: 'Tajo',            type: 'slash',  stat: 'phys', pot: 1.0, range: 1, melee: true },
    shield:  { name: 'Golpe de escudo', type: 'blunt',  stat: 'phys', pot: 1.2, range: 1, melee: true, cd: 2 },
    taunt:   { name: 'Provocar',        kind: 'taunt',  shape: 'self', radius: 3, turns: 2, cd: 3 },
    whirl:   { name: 'Remolino',        type: 'slash',  stat: 'phys', pot: 0.9, range: 1, melee: true, shape: 'around', cd: 3 },
    // Arquero
    shot:    { name: 'Disparo',         type: 'pierce', stat: 'phys', pot: 1.0, range: 4 },
    aimed:   { name: 'Tiro certero',    type: 'pierce', stat: 'phys', pot: 1.4, range: 5, cd: 2 },
    rain:    { name: 'Lluvia de flechas', type: 'pierce', stat: 'phys', pot: 0.8, range: 4, shape: 'cross', cd: 4 },
    retreat: { name: 'Retirada',        type: 'pierce', stat: 'phys', pot: 0.8, range: 4, cd: 3, retreat: 2 },
    // Mago
    flame:   { name: 'Llama',           type: 'fire',   stat: 'mag',  pot: 1.0, range: 3 },
    fireball:{ name: 'Bola de fuego',   type: 'fire',   stat: 'mag',  pot: 1.2, range: 3, shape: 'burst', cd: 3 },
    icelance:{ name: 'Lanza de hielo',  type: 'ice',    stat: 'mag',  pot: 1.3, range: 3, shape: 'line', cd: 2 },
    frost:   { name: 'Escarcha',        type: 'ice',    stat: 'mag',  pot: 0.9, range: 3, shape: 'burst', cd: 4, slow: true },
    // Clérigo
    ray:     { name: 'Rayo',            type: 'light',  stat: 'mag',  pot: 0.7, range: 3 },
    heal:    { name: 'Curar',           kind: 'heal',   stat: 'mag',  pot: 1.4, range: 3 },
    bless:   { name: 'Bendición',       kind: 'bless',  range: 3, cd: 3 },
    holy:    { name: 'Luz sagrada',     kind: 'mix',    type: 'light', stat: 'mag', pot: 0.8, range: 3, shape: 'burst', cd: 4 },
    // Consumibles (de la run; daño/curación fija, no se potencian)
    potion:  { name: 'Poción',          kind: 'heal',  flat: 45, range: 2, item: 'potion' },
    elixir:  { name: 'Elixir de vida',  kind: 'revive', range: 2, item: 'elixir' },
    bomb:    { name: 'Explosivo',       type: 'fire',   stat: 'phys', flat: 40, range: 3, shape: 'burst', item: 'bomb' },
    // Enemigos
    stab:    { name: 'Lanzada',         type: 'pierce', stat: 'phys', pot: 1.0, range: 1, melee: true },
    bolt:    { name: 'Virote',          type: 'pierce', stat: 'phys', pot: 1.0, range: 4 },
    dark:    { name: 'Fuego oscuro',    type: 'fire',   stat: 'mag',  pot: 1.0, range: 3 },
    blaze:   { name: 'Llamarada',       type: 'fire',   stat: 'mag',  pot: 0.8, range: 3, shape: 'burst', cd: 3 },
    cleave:  { name: 'Hachazo',         type: 'slash',  stat: 'phys', pot: 1.0, range: 1, melee: true },
    // Ejército orco
    chop:    { name: 'Hachazo',         type: 'slash',  stat: 'phys', pot: 1.0, range: 1, melee: true },
    warcut:  { name: 'Tajo de guerra',  type: 'slash',  stat: 'phys', pot: 1.2, range: 1, melee: true },
    bonecut: { name: 'Tajo del Rey Huesudo', type: 'slash', stat: 'phys', pot: 1.4, range: 1, melee: true },
    bonerain: { name: 'Lluvia de flechas de hueso', type: 'pierce', stat: 'phys', pot: 0.85, range: 5, shape: 'burst', cd: 3 },
    gorthcut: { name: 'Tajo demoledor', type: 'slash', stat: 'phys', pot: 1.4, range: 1, melee: true },
    gorthrain: { name: 'Lluvia de flechas ardientes', type: 'fire', stat: 'phys', pot: 0.85, range: 5, shape: 'burst', cd: 3 },
    arrow:   { name: 'Disparo de arco', type: 'pierce', stat: 'phys', pot: 1.0, range: 4 },
    curse:   { name: 'Maldición de fuego', type: 'fire', stat: 'mag', pot: 1.0, range: 3 },
    // Ejército de esqueletos
    rustcut: { name: 'Tajo oxidado',    type: 'slash',  stat: 'phys', pot: 1.0, range: 1, melee: true },
    doomcut: { name: 'Tajo del condenado', type: 'slash', stat: 'phys', pot: 1.2, range: 1, melee: true },
    bonearrow: { name: 'Flecha de hueso', type: 'pierce', stat: 'phys', pot: 1.0, range: 4 },
    bonespear: { name: 'Lanzas de hueso', type: 'pierce', stat: 'mag', pot: 1.0, range: 4 },
    // Ejército espectral
    ghostcut:   { name: 'Tajo espectral', type: 'slash', stat: 'phys', pot: 1.0, range: 1, melee: true },
    knightcut:  { name: 'Tajo del caballero', type: 'slash', stat: 'phys', pot: 1.2, range: 1, melee: true },
    ghostarrow: { name: 'Flecha fantasma', type: 'pierce', stat: 'phys', pot: 1.0, range: 4 },
    kingcut:    { name: 'Golpe del cetro', type: 'blunt', stat: 'phys', pot: 1.1, range: 1, melee: true },
    soulwail:   { name: 'Lamento de las almas', type: 'ice', stat: 'mag', pot: 0.9, range: 5, shape: 'burst', cd: 3 },
    wail:       { name: 'Aullido espectral', type: 'ice', stat: 'mag', pot: 1.0, range: 4 },
    // Ejército de gólems de arena
    golemcut:   { name: 'Tajo de arenisca', type: 'slash', stat: 'phys', pot: 1.0, range: 1, melee: true },
    bandaxe:    { name: 'Hachazo del bandido', type: 'slash', stat: 'phys', pot: 1.3, range: 1, melee: true },
    knives:     { name: 'Lluvia de cuchillos', type: 'pierce', stat: 'phys', pot: 0.8, range: 4, shape: 'cross', cd: 3 },
    ashbolt:    { name: 'Bola de ceniza', type: 'fire', stat: 'mag', pot: 1.1, range: 4 },
    ashstorm:   { name: 'Tormenta de ceniza', type: 'fire', stat: 'mag', pot: 0.9, range: 5, shape: 'burst', cd: 3 },
    titanhammer: { name: 'Puño del Coloso', type: 'blunt', stat: 'phys', pot: 1.4, range: 1, melee: true },
    quake:      { name: 'Temblor', type: 'blunt', stat: 'phys', pot: 0.85, range: 1, melee: true, shape: 'around', cd: 3 },
    dunehammer: { name: 'Martillo de duna', type: 'blunt', stat: 'phys', pot: 1.25, range: 1, melee: true },
    sanddart:   { name: 'Dardo de arena', type: 'pierce', stat: 'phys', pot: 1.0, range: 4 },
    sandstorm:  { name: 'Tormenta de arena', type: 'blunt', stat: 'mag', pot: 1.0, range: 4 }
  };
  Object.keys(S).forEach(function (id) {       // valores por defecto
    var s = S[id];
    s.id = id; s.kind = s.kind || 'dmg'; s.shape = s.shape || 'single'; s.cd = s.cd || 0; s.len = s.len || 3;
  });

  TT.Cons = { potion: { name: 'Poción', price: 25, desc: 'Cura 45 PV a un aliado cercano.' }, bomb: { name: 'Explosivo', price: 35, desc: 'Daño de fuego 40 en área 3×3.' }, elixir: { name: 'Elixir de vida', price: 160, desc: 'Revive a un aliado caído con la mitad de su vida.' } };

  // El primero de cada kit es el ataque básico.
  TT.Kit = {
    warrior:  ['slash', 'shield', 'taunt', 'whirl'],
    archer:   ['shot', 'aimed', 'rain', 'retreat'],
    mage:     ['flame', 'fireball', 'icelance', 'frost'],
    cleric:   ['ray', 'heal', 'bless', 'holy'],
    soldier:  ['stab'],
    crossbow: ['bolt'],
    sorcerer: ['dark', 'blaze'],
    captain:  ['cleave'],
    orcsoldier: ['chop'],
    orccaptain: ['warcut'],
    orcarcher:  ['arrow'],
    orcboss:    ['gorthcut', 'gorthrain'],
    skelboss:   ['bonecut', 'bonerain'],
    orcshaman:  ['curse', 'blaze'],
    skelsoldier: ['rustcut'],
    skelcaptain: ['doomcut'],
    skelarcher:  ['bonearrow'],
    skelmage:    ['bonespear'],
    ghostsoldier: ['ghostcut'],
    ghostcaptain: ['knightcut'],
    ghostarcher:  ['ghostarrow'],
    ghostmage:    ['wail'],
    ghostboss:    ['kingcut', 'soulwail'],
    golemsoldier: ['golemcut'],
    golemcaptain: ['dunehammer'],
    golemboss:    ['titanhammer', 'quake'],
    banditboss:   ['bandaxe', 'knives'],
    malakor:      ['ashbolt', 'ashstorm'],
    golemarcher:  ['sanddart'],
    golemmage:    ['sandstorm']
  };
  TT.Basic = {};
  Object.keys(TT.Kit).forEach(function (t) { TT.Basic[t] = TT.Kit[t][0]; });
})();
// FIN DE ARCHIVO
