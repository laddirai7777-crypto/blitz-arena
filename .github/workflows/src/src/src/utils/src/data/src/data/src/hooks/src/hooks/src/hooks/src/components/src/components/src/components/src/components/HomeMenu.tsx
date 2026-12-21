import React, { useState } from 'react';
import { PlayerProgress } from '../types';
import { WEAPONS } from '../data/weapons';

interface HomeMenuProps {
    progress: PlayerProgress;
    useCameraPreferred: boolean;
    onToggleCamera: (v: boolean) => void;
    onToggleMotionAim: (v: boolean) => void;
    onSelectWeapon: (id: string) => void;
    onPlay: () => void;
    onOpenArsenal: () => void;
}

export function HomeMenu({
    progress,
    useCameraPreferred,
    onToggleCamera,
    onToggleMotionAim,
    onSelectWeapon,
    onPlay,
    onOpenArsenal,
}: HomeMenuProps) {
    const selected = WEAPONS.find((w) => w.id === progress.selectedWeaponId) || WEAPONS[0];
    const unlocked = WEAPONS.filter((w) => progress.unlockedWeaponIds.includes(w.id));

    return (
        <div
            style={{
                minHeight: '100vh',
                background: '#0f172a',
                color: '#f1f5f9',
                padding: '26px 18px 30px',
                fontFamily: 'system-ui, sans-serif',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
            }}
        >
            <div>
                <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>BLITZ ARENA</h1>
                <p style={{ fontSize: 13, color: '#94a3b8', margin: '6px 0 0' }}>
                    ਸਭ ਤੋਂ ਬਿਹਤਰ ਲਹਿਰ: <strong style={{ color: '#facc15' }}>{progress.bestWave}</strong> · ਸਿੱਕੇ:{' '}
                    <strong style={{ color: '#facc15' }}>{progress.currency}</strong>
                </p>
            </div>

            <div
                style={{
                    background: '#111827',
                    border: '1px solid #1f2937',
                    borderRadius: 12,
                    padding: 16,
                }}
            >
                <div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 8 }}>ਚੁਣਿਆ ਹਥਿਆਰ</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: 10,
                            background: selected.tint,
                        }}
                    />
                    <div>
                        <div style={{ fontWeight: 700 }}>{selected.name}</div>
                        <div style={{ fontSize: 12, color: '#94a3b8' }}>{selected.tagline}</div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                    {unlocked.map((w) => (
                        <button
                            key={w.id}
                            onClick={() => onSelectWeapon(w.id)}
                            style={{
                                padding: '6px 10px',
                                borderRadius: 8,
                                fontSize: 12,
                                border: w.id === selected.id ? '2px solid #f8fafc' : '1px solid #334155',
                                background: w.id === selected.id ? w.tint : '#1e293b',
                                color: '#f1f5f9',
                            }}
                        >
                            {w.name}
                        </button>
                    ))}
                </div>

                <button
                    onClick={onOpenArsenal}
                    style={{
                        marginTop: 12,
                        width: '100%',
                        padding: '10px 0',
                        borderRadius: 8,
                        border: '1px solid #334155',
                        background: '#1e293b',
                        color: '#f1f5f9',
                        fontSize: 13,
                    }}
                >
                    ਹਥਿਆਰ-ਘਰ ਖੋਲ੍ਹੋ (ਨਵੇਂ ਹਥਿਆਰ ਤੇ ਅਪਗ੍ਰੇਡ)
                </button>
            </div>

            <div
                style={{
                    background: '#111827',
                    border: '1px solid #1f2937',
                    borderRadius: 12,
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                }}
            >
                <div style={{ fontSize: 13, color: '#94a3b8' }}>ਸੈਟਿੰਗ</div>
                <ToggleRow
                    label="ਕੈਮਰਾ AR ਮੋਡ ਵਰਤੋ"
                    sub="ਬੰਦ ਕਰਨ ਤੇ ਵਰਚੁਅਲ ਅਖਾੜਾ ਵਰਤਿਆ ਜਾਵੇਗਾ"
                    value={useCameraPreferred}
                    onChange={onToggleCamera}
                />
                <ToggleRow
                    label="ਮੋਸ਼ਨ ਏਮ (ਪ੍ਰਯੋਗਾਤਮਕ)"
                    sub="ਫ਼ੋਨ ਘੁਮਾ ਕੇ ਏਮ ਕਰੋ, ਨਹੀਂ ਤਾਂ ਉਂਗਲ ਨਾਲ ਘਸੀਟੋ"
                    value={progress.motionAimEnabled}
                    onChange={onToggleMotionAim}
                />
            </div>

            <button
                onClick={onPlay}
                style={{
                    marginTop: 'auto',
                    padding: '16px 0',
                    borderRadius: 12,
                    border: 'none',
                    fontSize: 18,
                    fontWeight: 800,
                    background: '#dc2626',
                    color: '#fff',
                }}
            >
                ਲੜਾਈ ਸ਼ੁਰੂ ਕਰੋ
            </button>
        </div>
    );
}

function ToggleRow({
    label,
    sub,
    value,
    onChange,
}: {
    label: string;
    sub: string;
    value: boolean;
    onChange: (v: boolean) => void;
}) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <div>
                <div style={{ fontSize: 14 }}>{label}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{sub}</div>
            </div>
            <button
                onClick={() => onChange(!value)}
                style={{
                    width: 46,
                    height: 26,
                    borderRadius: 13,
                    border: 'none',
                    background: value ? '#22c55e' : '#334155',
                    position: 'relative',
                    flexShrink: 0,
                }}
                aria-label={label}
            >
                <span
                    style={{
                        position: 'absolute',
                        top: 3,
                        left: value ? 23 : 3,
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: '#fff',
                        transition: 'left 0.15s',
                    }}
                />
            </button>
        </div>
    );
}
