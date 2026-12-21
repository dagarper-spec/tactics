// Números de equilibrio: todo lo ajustable vive aquí. Sin dependencias.
window.TT = window.TT || {};
TT.Bal = {
  heightDmg: 0.10,      // +/-10 % de daño por nivel de diferencia (la desventaja resta)
  heightRange: 1,       // +1 de alcance por nivel de ventaja (solo ataques a distancia)
  back: 1.3,            // espalda
  flank: 1.15,          // flanco
  brk: 1.5,             // objetivo roto
  boostPer: 0.30,       // por punto de Potenciar
  boostMax: 3,          // máximo de puntos acumulables
  cap: 3.5,             // tope del multiplicador total
  minDmg: 1,
  friendlyFire: false,  // el área no daña a aliados (Hito 4); cambiable
  // Ritmo de la run (ajustado con tools/sim.js): fuerza de los enemigos, EXP por batalla y EXP necesaria por nivel.
  enemyBase: 0.5, enemyFloor: 0.04, perHero: 0.15, orcMul: 1, skelMul: 1, lvOff: { forest: -0.15, road2: 0.22, grave: 0.35, cavern: 0.62, tower: 0.3 },   // lvOff = fuerza extra de los enemigos por nivel de la run
  perLv: 0.02, lvRef: 2,   // los enemigos siguen el nivel medio del grupo: +perLv de fuerza por cada nivel por encima de lvRef (así no se vuelve trivial al subir)
  charge: 1.5,          // Orco: multiplicador de daño si se mueve 3+ casillas antes de golpear
  diffOff: { easy: -0.12, normal: 0, hard: 0.2 }, diffRew: { easy: 1, normal: 1, hard: 1.25 },   // dificultad elegible: fuerza extra de enemigos y multiplicador de oro/EXP
  bossHp: 1.25, bossAt: 1.1,
  xpBase: 20, xpFloor: 4, xpElite: 60, needBase: 15, needLv: 35
};

TT.TypeNames = { slash: 'Tajo', blunt: 'Contundente', pierce: 'Perforante', fire: 'Fuego', ice: 'Hielo', light: 'Luz' };
// FIN DE ARCHIVO
