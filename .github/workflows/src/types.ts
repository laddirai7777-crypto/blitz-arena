export type ScreenName = 'gate' | 'home' | 'arsenal' | 'game' | 'results';

export interface WeaponDef {
    id: string;
    name: string;
    tagline: string;
    baseDamage: number;
    fireRateMs: number;
    ammoCapacity: number;
    reloadMs: number;
    price: number;
    tint: string;
}

export interface BossSpecialAttack {
    name: string;
    intervalSec: number;
    telegraphSec: number;
    damage: number;
}

export interface EnemyTypeDef {
    id: string;
    name: string;
    health: number;
    closeSpeed: number;
    damage: number;
    color: string;
    size: number;
    isBoss?: boolean;
    reward: number;
    specialAttack?: BossSpecialAttack;
}

export interface PlayerProgress {
    currency: number;
    bestWave: number;
    unlockedWeaponIds: string[];
    upgrades: Record<string, number>;
    selectedWeaponId: string;
    consentGiven: boolean;
    motionAimEnabled: boolean;
}

export interface LiveEnemy {
    instanceId: number;
    typeId: string;
    yaw: number;
    pitch: number;
    distance: number;
    health: number;
    maxHealth: number;
    attackTimer: number;
    specialCooldown?: number;
    specialTelegraphRemaining?: number;
}

export interface RunResult {
    waveReached: number;
    kills: number;
    currencyEarned: number;
    survived: boolean;
}
