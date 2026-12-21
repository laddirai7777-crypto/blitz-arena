import React from 'react';
import { PlayerProgress } from '../types';
import { WEAPONS, getWeaponStats, upgradeCost } from '../data/weapons';

interface ArsenalProps {
    progress: PlayerProgress;
    onBack: () => void;
    onBuy: (id: string) => void;
    onUpgrade: (id: string) => void;
}

export function Arsenal({ progress, onBack, onBuy, onUpgrade }: ArsenalProps) {
    return (
        <div
            style={{
                minHeight: '100vh',
                background: '#0f172a',
                color: '#f1f5f9',
                padding: '22px 16px 30px',
                fontFamily: 'system-ui, sans-serif',
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h1 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>ਹਥਿਆਰ-ਘਰ</h1>
                <button
                    onClick={onBack}
                    style={{
                        background: '#1e293b',
                        border: '1px solid #334155',
                        color: '#f1f5f9',
                        borderRadius: 8,
                        padding: '6px 12px',
                        fontSize: 13,
                    }}
                >
                    ਵਾਪਸ
                </button>
            </div>
            <div style={{ fontSize: 13, color: '#facc15', marginBottom: 14 }}>ਸਿੱਕੇ: {progress.currency}</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {WEAPONS.map((w) => {
                    const unlocked = progress.unlockedWeaponIds.includes(w.id);
                    const level = progress.upgrades[w.id] || 0;
                    const stats = getWeaponStats(w, level);
                    const cost = upgradeCost(w, level);
                    return (
                        <div
                            key={w.id}
                            style={{
                                background: '#111827',
                                border: '1px solid #1f2937',
                                borderRadius: 12,
                                padding: 14,
                            }}
                        >
                            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                <div style={{ width: 40, height: 40, borderRadius: 9, background: w.tint }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700 }}>{w.name}</div>
                                    <div style={{ fontSize: 12, color: '#94a3b8' }}>{w.tagline}</div>
                                </div>
                                {unlocked && (
                                    <div style={{ fontSize: 12, color: '#4ade80' }}>
                                        ਪੱਧਰ {level}/3
                                    </div>
                                )}
                            </div>

                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3, 1fr)',
                                    gap: 6,
                                    fontSize: 11,
                                    color: '#cbd5e1',
                                    margin: '10px 0',
                                }}
                            >
                                <div>ਨੁਕਸਾਨ: {stats.damage}</div>
                                <div>ਗੋਲੀਆਂ: {stats.ammoCapacity}</div>
                                <div>ਫ਼ਾਇਰ: {stats.fireRateMs}ms</div>
                            </div>

                            {!unlocked ? (
                                <button
                                    disabled={progress.currency < w.price}
                                    onClick={() => onBuy(w.id)}
                                    style={{
                                        width: '100%',
                                        padding: '9px 0',
                                        borderRadius: 8,
                                        border: 'none',
                                        fontSize: 13,
                                        fontWeight: 700,
                                        background: progress.currency >= w.price ? '#2563eb' : '#334155',
                                        color: '#fff',
                                    }}
                                >
                                    ਖਰੀਦੋ — {w.price} ਸਿੱਕੇ
                                </button>
                            ) : cost !== null ? (
                                <button
                                    disabled={progress.currency < cost}
                                    onClick={() => onUpgrade(w.id)}
                                    style={{
                                        width: '100%',
                                        padding: '9px 0',
                                        borderRadius: 8,
                                        border: 'none',
                                        fontSize: 13,
                                        fontWeight: 700,
                                        background: progress.currency >= cost ? '#16a34a' : '#334155',
                                        color: '#fff',
                                    }}
                                >
                                    ਅਪਗ੍ਰੇਡ — {cost} ਸਿੱਕੇ
                                </button>
                            ) : (
                                <div style={{ textAlign: 'center', fontSize: 12, color: '#4ade80' }}>
                                    ਵੱਧ ਤੋਂ ਵੱਧ ਪੱਧਰ
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
