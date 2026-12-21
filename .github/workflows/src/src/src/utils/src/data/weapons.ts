import { WeaponDef } from '../types';

export const WEAPONS: WeaponDef[] = [
    { id: 'vortex', name: 'ਵੌਰਟੈਕਸ ਬਲਾਸਟਰ', tagline: 'ਸ਼ੁਰੂਆਤੀ ਹਥਿਆਰ, ਭਰੋਸੇਮੰਦ', baseDamage: 10, fireRateMs: 400, ammoCapacity: 12, reloadMs: 1200, price: 0, tint: '#64748b' },
    { id: 'pulse', name: 'ਪਲਸ ਕਾਰਬਾਈਨ', tagline: 'ਸੰਤੁਲਿਤ ਤਾਕਤ ਤੇ ਰਫ਼ਤਾਰ', baseDamage: 16, fireRateMs: 300, ammoCapacity: 20, reloadMs: 1500, price: 150, tint: '#2563eb' },
    { id: 'razor', name: 'ਰੇਜ਼ਰ SMG', tagline: 'ਤੇਜ਼ ਫ਼ਾਇਰ, ਘੱਟ ਨੁਕਸਾਨ', baseDamage: 12, fireRateMs: 150, ammoCapacity: 30, reloadMs: 1800, price: 300, tint: '#0891b2' },
    { id: 'thunder', name: 'ਥੰਡਰ ਸ਼ਾਟਗਨ', tagline: 'ਨੇੜਿਓਂ ਭਾਰੀ ਸੱਟ', baseDamage: 40, fireRateMs: 700, ammoCapacity: 6, reloadMs: 2000, price: 450, tint: '#b45309' },
    { id: 'venom', name: 'ਵੈਨਮ ਸਨਾਈਪਰ', tagline: 'ਇੱਕ ਸ਼ਾਟ, ਵੱਡਾ ਨੁਕਸਾਨ', baseDamage: 80, fireRateMs: 1200, ammoCapacity: 5, reloadMs: 2200, price: 600, tint: '#15803d' },
    { id: 'inferno', name: 'ਇਨਫ਼ਰਨੋ ਆਟੋ-ਰਾਈਫ਼ਲ', tagline: 'ਲਗਾਤਾਰ ਦਬਾਅ', baseDamage: 18, fireRateMs: 180, ammoCapacity: 35, reloadMs: 2000, price: 800, tint: '#c2410c' },
    { id: 'specter', name: 'ਸਪੈਕਟਰ ਰੇਲਗਨ', tagline: 'ਸਕਿੰਟਾਂ ਚ ਤਬਾਹੀ', baseDamage: 120, fireRateMs: 1600, ammoCapacity: 3, reloadMs: 2600, price: 1000, tint: '#7c3aed' },
    { id: 'havoc', name: 'ਹੈਵਕ ਲਾਂਚਰ', tagline: 'ਧਮਾਕੇਦਾਰ ਨੁਕਸਾਨ', baseDamage: 150, fireRateMs: 1800, ammoCapacity: 4, reloadMs: 2800, price: 1300, tint: '#be123c' },
    { id: 'omega', name: 'ਓਮੇਗਾ ਕੈਨਨ', tagline: 'ਭਾਰੀ-ਤੋਂ-ਭਾਰੀ ਹਥਿਆਰ', baseDamage: 220, fireRateMs: 2000, ammoCapacity: 2, reloadMs: 3000, price: 1700, tint: '#4c1d95' },
    { id: 'doom', name: 'ਡੂਮ ਮਿਨੀਗਨ', tagline: 'ਗੋਲੀਆਂ ਦੀ ਬੌਛਾਰ', baseDamage: 25, fireRateMs: 90, ammoCapacity: 60, reloadMs: 3500, price: 2200, tint: '#1e293b' },
    { id: 'storm', name: 'ਸਟਾਰਮ ਬਰਸਟ', tagline: 'ਲਗਾਤਾਰ ਤੂਫ਼ਾਨੀ ਗੋਲਾਬਾਰੀ', baseDamage: 30, fireRateMs: 110, ammoCapacity: 45, reloadMs: 2400, price: 1900, tint: '#0ea5e9' },
    { id: 'shadowblade', name: 'ਸ਼ੈਡੋ ਬਲੇਡ ਗਨ', tagline: 'ਚੁੱਪ-ਚਾਪ, ਡੂੰਘੀ ਸੱਟ', baseDamage: 95, fireRateMs: 500, ammoCapacity: 8, reloadMs: 1900, price: 1500, tint: '#1f2937' },
    { id: 'crisisreaper', name: 'ਕ੍ਰਾਈਸਿਸ ਰਿਪਰ', tagline: 'ਸੰਤੁਲਿਤ, ਘਾਤਕ', baseDamage: 55, fireRateMs: 260, ammoCapacity: 25, reloadMs: 2100, price: 2000, tint: '#991b1b' },
    { id: 'titan', name: 'ਟਾਈਟਨ ਕੈਨਨ', tagline: 'ਭਾਰੀ-ਭਰਕਮ ਤਬਾਹੀ', baseDamage: 280, fireRateMs: 2200, ammoCapacity: 2, reloadMs: 3200, price: 2700, tint: '#374151' },
    { id: 'apocalypse', name: 'ਅਪੋਕਲਿਪਸ ਰਾਕਟ', tagline: 'ਇੱਕ ਧਮਾਕਾ, ਸਭ ਖ਼ਤਮ', baseDamage: 320, fireRateMs: 2600, ammoCapacity: 2, reloadMs: 3600, price: 3200, tint: '#9a3412' },
    { id: 'eternaldoom', name: 'ਈਟਰਨਲ ਡੂਮ', tagline: 'ਅੰਤਮ ਹਥਿਆਰ — ਕਦੇ ਨਾ ਰੁਕਣ ਵਾਲਾ', baseDamage: 40, fireRateMs: 70, ammoCapacity: 80, reloadMs: 4000, price: 3800, tint: '#450a0a' },
];

export function getWeaponStats(weapon: WeaponDef, level: number) {
    const dmgMult = 1 + 0.25 * level;
    const fireRateMult = Math.max(0.55, 1 - 0.08 * level);
    const ammoMult = 1 + 0.2 * level;
    return {
        damage: Math.round(weapon.baseDamage * dmgMult),
        fireRateMs: Math.round(weapon.fireRateMs * fireRateMult),
        ammoCapacity: Math.round(weapon.ammoCapacity * ammoMult),
        reloadMs: weapon.reloadMs,
    };
}

export function upgradeCost(weapon: WeaponDef, currentLevel: number) {
    if (currentLevel >= 3) return null;
    return Math.round((weapon.price || 100) * 0.4 * (currentLevel + 1));
}
