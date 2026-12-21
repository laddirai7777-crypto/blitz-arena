import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useCameraFeed } from '../hooks/useCameraFeed';
import { useAimControl } from '../hooks/useAimControl';
import { WeaponDef, LiveEnemy, RunResult } from '../types';
import { getWeaponStats } from '../data/weapons';
import { getBossForWave, getWaveEnemyCount, pickEnemyTypeForWave } from '../data/enemies';
import { angleDiff, getDynamicType, registerDynamicType } from '../utils/dynamicTypes';
import { EnemyPool, MAX_SLOTS } from './EnemyPool';
import { Crosshair } from './Crosshair';
import { GameHud } from './GameHud';

const SPAWN_YAW_RANGE = Math.PI * 0.72;

interface GameViewProps {
    weapon: WeaponDef;
    weaponLevel: number;
    useCamera: boolean;
    motionAimEnabled: boolean;
    onExit: (result: RunResult) => void;
}

function CameraRig({ aimRef }: { aimRef: React.MutableRefObject<{ yaw: number; pitch: number }> }) {
    const { camera } = useThree();
    useEffect(() => {
        camera.rotation.order = 'YXZ';
    }, [camera]);
    useFrame(() => {
        camera.rotation.y = aimRef.current.yaw;
        camera.rotation.x = aimRef.current.pitch;
    });
    return null;
}

function GameLoop({ onTick }: { onTick: (dt: number) => void }) {
    useFrame((_, delta) => onTick(Math.min(delta, 0.05)));
    return null;
}

export function GameView({ weapon, weaponLevel, useCamera, motionAimEnabled, onExit }: GameViewProps) {
    const { videoRef, status: cameraStatus } = useCameraFeed(useCamera);
    const { aimRef, motionStatus, requestMotionPermission, dragHandlers } = useAimControl(motionAimEnabled);

    const stats = useMemo(() => getWeaponStats(weapon, weaponLevel), [weapon, weaponLevel]);

    const [health, setHealth] = useState(100);
    const [wave, setWave] = useState(1);
    const [ammo, setAmmo] = useState(stats.ammoCapacity);
    const [reloading, setReloading] = useState(false);
    const [kills, setKills] = useState(0);
    const [runCurrency, setRunCurrency] = useState(0);
    const [bossHud, setBossHud] = useState<{ pct: number; name: string } | null>(null);
    const [waveMessage, setWaveMessage] = useState<string | null>('ਲਹਿਰ 1 ਸ਼ੁਰੂ');
    const [specialWarning, setSpecialWarning] = useState<string | null>(null);

    const enemiesRef = useRef<LiveEnemy[]>([]);
    const nextId = useRef(1);
    const spawnedThisWave = useRef(0);
    const waveTargetCount = useRef(getWaveEnemyCount(1));
    const spawnCooldown = useRef(0.6);
    const isBossWaveRef = useRef(false);
    const bossAliveRef = useRef(false);
    const waveTransitioning = useRef(false);
    const difficultyRef = useRef(1);
    const firingRef = useRef(false);
    const lastShotAt = useRef(0);
    const reloadingRef = useRef(false);
    const ammoRef = useRef(stats.ammoCapacity);
    const gameOverRef = useRef(false);
    const pausedRef = useRef(false);
    const waveRef = useRef(1);
    const killsRef = useRef(0);
    const runCurrencyRef = useRef(0);
    const bossTypeIdRef = useRef<string | null>(null);
    const bossSpecialRef = useRef<{ cooldown: number; telegraphing: boolean; telegraphRemaining: number } | null>(
        null
    );

    useEffect(() => {
        ammoRef.current = ammo;
    }, [ammo]);
    useEffect(() => {
        reloadingRef.current = reloading;
    }, [reloading]);
    useEffect(() => {
        waveRef.current = wave;
    }, [wave]);
    useEffect(() => {
        killsRef.current = kills;
    }, [kills]);
    useEffect(() => {
        runCurrencyRef.current = runCurrency;
    }, [runCurrency]);

    const endRun = useCallback(
        (survived: boolean) => {
            if (gameOverRef.current) return;
            gameOverRef.current = true;
            pausedRef.current = true;
            onExit({
                waveReached: waveRef.current,
                kills: killsRef.current,
                currencyEarned: runCurrencyRef.current,
                survived,
            });
        },
        [onExit]
    );

    const handleBreach = useCallback(
        (dmg: number, wasBoss: boolean) => {
            if (wasBoss) {
                bossAliveRef.current = false;
                bossTypeIdRef.current = null;
                bossSpecialRef.current = null;
                setSpecialWarning(null);
            }
            setHealth((h) => {
                const next = Math.max(0, h - dmg);
                if (next <= 0) {
                    setTimeout(() => endRun(false), 40);
                }
                return next;
            });
        },
        [endRun]
    );

    const handleBossHealthChange = useCallback((pct: number | null, name: string | null) => {
        setBossHud(pct !== null && name ? { pct, name } : null);
    }, []);

    function triggerReload() {
        setReloading(true);
        reloadingRef.current = true;
        setTimeout(() => {
            setReloading(false);
            reloadingRef.current = false;
            setAmmo(stats.ammoCapacity);
            ammoRef.current = stats.ammoCapacity;
        }, stats.reloadMs);
    }

    function fireShot() {
        const next = Math.max(0, ammoRef.current - 1);
        ammoRef.current = next;
        setAmmo(next);
        if (next <= 0) triggerReload();

        const list = enemiesRef.current;
        let bestIdx = -1;
        let bestScore = Infinity;
        for (let i = 0; i < list.length; i++) {
            const e = list[i];
            const type = getDynamicType(e.typeId);
            const size = type ? type.size : 1;
            const dYaw = angleDiff(e.yaw, aimRef.current.yaw);
            const dPitch = e.pitch - aimRef.current.pitch;
            const thresholdYaw = (size * 1.6) / Math.max(1.4, e.distance);
            const thresholdPitch = thresholdYaw * 0.85;
            if (Math.abs(dYaw) < thresholdYaw && Math.abs(dPitch) < thresholdPitch) {
                const score = Math.abs(dYaw) + Math.abs(dPitch);
                if (score < bestScore) {
                    bestScore = score;
                    bestIdx = i;
                }
            }
        }
        if (bestIdx >= 0) {
            const e = list[bestIdx];
            e.health -= stats.damage;
            if (e.health <= 0) {
                const type = getDynamicType(e.typeId);
                list.splice(bestIdx, 1);
                setKills((k) => k + 1);
                setRunCurrency((c) => c + (type?.reward || 10));
                if (type?.isBoss) {
                    bossAliveRef.current = false;
                    bossTypeIdRef.current = null;
                    bossSpecialRef.current = null;
                    setSpecialWarning(null);
                }
            }
        }
    }

    function spawnEnemy() {
        const curWave = waveRef.current;
        const isBoss = isBossWaveRef.current && !bossAliveRef.current && spawnedThisWave.current === 0;
        const type = isBoss ? getBossForWave(curWave) : pickEnemyTypeForWave(curWave);
        registerDynamicType(type);
        if (isBoss) {
            bossAliveRef.current = true;
            bossTypeIdRef.current = type.id;
            bossSpecialRef.current = type.specialAttack
                ? { cooldown: type.specialAttack.intervalSec, telegraphing: false, telegraphRemaining: 0 }
                : null;
        }
        const e: LiveEnemy = {
            instanceId: nextId.current++,
            typeId: type.id,
            yaw: (Math.random() * 2 - 1) * SPAWN_YAW_RANGE,
            pitch: (Math.random() * 2 - 1) * 0.16,
            distance: isBoss ? 17 : 9 + Math.random() * 5,
            health: type.health,
            maxHealth: type.health,
            attackTimer: 0,
        };
        enemiesRef.current.push(e);
        spawnedThisWave.current += 1;
    }

    function startNextWave() {
        const next = waveRef.current + 1;
        waveRef.current = next;
        setWave(next);
        spawnedThisWave.current = 0;
        const bossWave = next % 5 === 0;
        isBossWaveRef.current = bossWave;
        bossAliveRef.current = false;
        waveTargetCount.current = bossWave ? 1 : getWaveEnemyCount(next);
        difficultyRef.current = 1 + next * 0.045;
        spawnCooldown.current = 0.3;
        waveTransitioning.current = false;
        setWaveMessage(bossWave ? 'ਬੌਸ ਆ ਰਿਹਾ ਹੈ!' : `ਲਹਿਰ ${next}`);
        setTimeout(() => setWaveMessage(null), 1700);
    }

    const handleTick = useCallback((dt: number) => {
        if (gameOverRef.current) return;

        if (!waveTransitioning.current) {
            spawnCooldown.current -= dt;
            const stillToSpawn = spawnedThisWave.current < waveTargetCount.current;
            if (stillToSpawn && spawnCooldown.current <= 0 && enemiesRef.current.length < MAX_SLOTS) {
                spawnEnemy();
                spawnCooldown.current = isBossWaveRef.current ? 0 : 0.85 + Math.random() * 0.55;
            }
            const waveClear = spawnedThisWave.current >= waveTargetCount.current && enemiesRef.current.length === 0;
            if (waveClear) {
                waveTransitioning.current = true;
                setTimeout(() => startNextWave(), 1500);
            }
        }

        if (bossAliveRef.current && bossSpecialRef.current && bossTypeIdRef.current) {
            const bossType = getDynamicType(bossTypeIdRef.current);
            const atk = bossType?.specialAttack;
            const spec = bossSpecialRef.current;
            if (atk) {
                if (!spec.telegraphing) {
                    spec.cooldown -= dt;
                    if (spec.cooldown <= 0) {
                        spec.telegraphing = true;
                        spec.telegraphRemaining = atk.telegraphSec;
                        setSpecialWarning(atk.name);
                    }
                } else {
                    spec.telegraphRemaining -= dt;
                    if (spec.telegraphRemaining <= 0) {
                        spec.telegraphing = false;
                        spec.cooldown = atk.intervalSec;
                        setSpecialWarning(null);
                        setHealth((h) => {
                            const next = Math.max(0, h - atk.damage);
                            if (next <= 0) {
                                setTimeout(() => endRun(false), 40);
                            }
                            return next;
                        });
                    }
                }
            }
        }

        if (firingRef.current) {
            const now = performance.now();
            if (!reloadingRef.current && ammoRef.current > 0 && now - lastShotAt.current >= stats.fireRateMs) {
                lastShotAt.current = now;
                fireShot();
            } else if (!reloadingRef.current && ammoRef.current <= 0) {
                triggerReload();
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stats, endRun]);

    useEffect(() => {
        setWaveMessage('ਲਹਿਰ 1 ਸ਼ੁਰੂ');
        const t = setTimeout(() => setWaveMessage(null), 1700);
        return () => clearTimeout(t);
    }, []);

    return (
        <div
            style={{ position: 'fixed', inset: 0, background: '#0f172a', overflow: 'hidden', touchAction: 'none' }}
            onPointerDown={dragHandlers.onPointerDown}
            onPointerMove={dragHandlers.onPointerMove}
            onPointerUp={dragHandlers.onPointerUp}
        >
            {useCamera && (
                <video
                    ref={videoRef}
                    playsInline
                    muted
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        opacity: cameraStatus === 'active' ? 1 : 0,
                    }}
                />
            )}

            <div style={{ position: 'absolute', inset: 0 }}>
                <Canvas
                    gl={{ alpha: true }}
                    camera={{ fov: 62, position: [0, 0, 0] }}
                    style={{ background: 'transparent' }}
                >
                    <ambientLight intensity={0.9} />
                    <pointLight position={[0, 4, 2]} intensity={0.6} />
                    {!(useCamera && cameraStatus === 'active') && <color attach="background" args={['#0b1222']} />}
                    {!(useCamera && cameraStatus === 'active') && (
                        <mesh position={[0, -1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                            <circleGeometry args={[20, 32]} />
                            <meshStandardMaterial color="#1e293b" />
                        </mesh>
                    )}
                    <CameraRig aimRef={aimRef} />
                    <EnemyPool
                        enemiesRef={enemiesRef}
                        onBreach={handleBreach}
                        onBossHealthChange={handleBossHealthChange}
                        difficultyRef={difficultyRef}
                        pausedRef={pausedRef}
                    />
                    <GameLoop onTick={handleTick} />
                </Canvas>
            </div>

            <Crosshair reloading={reloading} />

            <GameHud
                health={health}
                ammo={ammo}
                ammoCapacity={stats.ammoCapacity}
                reloading={reloading}
                wave={wave}
                runCurrency={runCurrency}
                weaponName={weapon.name}
                waveMessage={waveMessage}
                bossHud={bossHud}
                specialWarning={specialWarning}
                motionAimEnabled={motionAimEnabled}
                motionStatus={motionStatus}
                onRequestMotion={requestMotionPermission}
                cameraStatus={cameraStatus}
                onExit={() => endRun(false)}
                onFireStart={() => {
                    firingRef.current = true;
                }}
                onFireEnd={() => {
                    firingRef.current = false;
                }}
            />
        </div>
    );
}
