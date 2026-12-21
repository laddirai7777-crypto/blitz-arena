import { EnemyTypeDef } from '../types';
import { ENEMY_TYPES, BOSS_TYPES } from '../data/enemies';

export const DYNAMIC_TYPES: Record<string, EnemyTypeDef> = {};

[...ENEMY_TYPES, ...BOSS_TYPES].forEach((t) => {
    DYNAMIC_TYPES[t.id] = t;
});

export function registerDynamicType(type: EnemyTypeDef) {
    DYNAMIC_TYPES[type.id] = type;
}

export function getDynamicType(id: string): EnemyTypeDef | null {
    return DYNAMIC_TYPES[id] || null;
}

export function angleDiff(a: number, b: number) {
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
}
