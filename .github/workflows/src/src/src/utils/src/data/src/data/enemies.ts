import { EnemyTypeDef } from '../types';

export const ENEMY_TYPES: EnemyTypeDef[] = [
    { id: 'scout', name: 'ਸਕਾਊਟ ਡਰੋਨ', health: 30, closeSpeed: 0.7, damage: 6, color: '#38bdf8', size: 0.9, reward: 15 },
    { id: 'striker', name: 'ਸਟ੍ਰਾਈਕਰ ਡਰੋਨ', health: 55, closeSpeed: 1.1, damage: 10, color: '#f97316', size: 1.0, reward: 25 },
    { id: 'juggernaut', name: 'ਜਗਰਨਾਟ ਡਰੋਨ', health: 140, closeSpeed: 0.45, damage: 16, color: '#a855f7', size: 1.5, reward: 45 },
];

export const BOSS_TYPES: EnemyTypeDef[] = [
    { id: 'vanguard', name: 'ਵੈਨਗਾਰਡ', health: 500, closeSpeed: 0.4, damage: 22, color: '#dc2626', size: 2.4, isBoss: true, reward: 220, specialAttack: { name: 'ਸ਼ੌਕਵੇਵ ਵਾਲੀ', intervalSec: 8, telegraphSec: 1.5, damage: 12 } },
    { id: 'hydra-prime', name: 'ਹਾਈਡਰਾ ਪ੍ਰਾਈਮ', health: 900, closeSpeed: 0.5, damage: 28, color: '#be185d', size: 2.8, isBoss: true, reward: 380, specialAttack: { name: 'ਟਵਿਨ ਬੈਰਾਜ', intervalSec: 7, telegraphSec: 1.3, damage: 16 } },
    { id: 'overlord', name: 'ਓਵਰਲਾਰਡ', health: 1500, closeSpeed: 0.55, damage: 35, color: '#7c2d12', size: 3.3, isBoss: true, reward: 600, specialAttack: { name: 'ਸੀਜ ਕੈਨਨ', intervalSec: 9, telegraphSec: 1.8, damage: 22 } },
    { id: 'ravager', name: 'ਰੈਵੇਜਰ', health: 2200, closeSpeed: 0.55, damage: 40, color: '#0f766e', size: 3.6, isBoss: true, reward: 850, specialAttack: { name: 'ਫਲੈਕ ਸਟਾਰਮ', intervalSec: 6.5, telegraphSec: 1.4, damage: 26 } },
    { id: 'nullstorm', name: 'ਨਲਸਟਾਰਮ', health: 3200, closeSpeed: 0.6, damage: 46, color: '#581c87', size: 3.9, isBoss: true, reward: 1200, specialAttack: { name: 'ਵੋਇਡ ਪਲਸ', intervalSec: 7.5, telegraphSec: 1.6, damage: 32 } },
    { id: 'dreadnought', name: 'ਡ੍ਰੈੱਡਨੌਟ', health: 4500, closeSpeed: 0.65, damage: 55, color: '#111827', size: 4.4, isBoss: true, reward: 1700, specialAttack: { name: 'ਓਰਬਿਟਲ ਸਟ੍ਰਾਈਕ', intervalSec: 8.5, telegraphSec: 2, damage: 40 } },
];

export function getBossForWave(wave: number): EnemyTypeDef {
    const bossIndex = Math.min(BOSS_TYPES.length - 1, Math.floor(wave / 5) - 1);
    const base = BOSS_TYPES[Math.max(0, bossIndex)];
    const scaleTier = Math.max(0, Math.floor(wave / 5) - (BOSS_TYPES.length - 1) - 1);
    const scale = 1 + scaleTier * 0.35;
    return {
        ...base,
        health: Math.round(base.health * scale),
        damage: Math.round(base.damage * (1 + scaleTier * 0.2)),
        reward: Math.round(base.reward * (1 + scaleTier * 0.25)),
        specialAttack: base.specialAttack ? { ...base.specialAttack, damage: Math.round(base.specialAttack.damage * (1 + scaleTier * 0.2)) } : undefined,
    };
}

export function getWaveEnemyCount(wave: number) {
    return Math.min(10, 3 + Math.floor(wave * 0.8));
}

export function pickEnemyTypeForWave(wave: number): EnemyTypeDef {
    const roll = Math.random();
    if (wave >= 3 && roll < 0.22) return ENEMY_TYPES[2];
    if (wave >= 2 && roll < 0.55) return ENEMY_TYPES[1];
    return ENEMY_TYPES[0];
}
