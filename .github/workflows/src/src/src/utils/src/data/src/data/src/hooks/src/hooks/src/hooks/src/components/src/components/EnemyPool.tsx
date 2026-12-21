import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LiveEnemy } from '../types';
import { getDynamicType } from '../utils/dynamicTypes';

export const MAX_SLOTS = 12;

interface EnemyPoolProps {
    enemiesRef: React.MutableRefObject<LiveEnemy[]>;
    onBreach: (damage: number, wasBoss: boolean) => void;
    onBossHealthChange: (pct: number | null, name: string | null) => void;
    difficultyRef: React.MutableRefObject<number>;
    pausedRef: React.MutableRefObject<boolean>;
}

export function EnemyPool({ enemiesRef, onBreach, onBossHealthChange, difficultyRef, pausedRef }: EnemyPoolProps) {
    const groupRefs = useRef<(THREE.Group | null)[]>(new Array(MAX_SLOTS).fill(null));
    const meshRefs = useRef<(THREE.Mesh | null)[]>(new Array(MAX_SLOTS).fill(null));
    const lastBossReport = useRef(0);

    useFrame((_, delta) => {
        if (pausedRef.current) return;
        const dt = Math.min(delta, 0.05);
        const list = enemiesRef.current;

        for (let i = list.length - 1; i >= 0; i--) {
            const e = list[i];
            const type = getDynamicType(e.typeId);
            const speed = type ? type.closeSpeed : 0.5;
            e.distance -= speed * dt * difficultyRef.current;
            if (e.distance <= 1.1) {
                onBreach(type ? type.damage : 8, !!type?.isBoss);
                list.splice(i, 1);
            }
        }

        for (let s = 0; s < MAX_SLOTS; s++) {
            const grp = groupRefs.current[s];
            const mesh = meshRefs.current[s];
            if (!grp || !mesh) continue;
            const e = list[s];
            if (!e) {
                grp.visible = false;
                continue;
            }
            grp.visible = true;
            const x = Math.sin(e.yaw) * e.distance;
            const z = -Math.cos(e.yaw) * e.distance;
            const y = Math.sin(e.pitch) * e.distance * 0.4;
            grp.position.set(x, y, z);
            const type = getDynamicType(e.typeId);
            const scale = type ? type.size : 1;
            grp.scale.setScalar(scale);
            const mat = mesh.material as THREE.MeshStandardMaterial;
            const color = type ? type.color : '#f87171';
            mat.color.set(color);
            mat.emissive.set(color);
            const dmgPct = type ? e.health / Math.max(1, e.maxHealth) : 1;
            mat.opacity = 0.55 + 0.45 * dmgPct;
            mesh.rotation.y += dt * 0.6;
        }

        const bossEnemy = list.find((e) => getDynamicType(e.typeId)?.isBoss);
        const now = performance.now();
        if (now - lastBossReport.current > 150) {
            lastBossReport.current = now;
            if (bossEnemy) {
                const type = getDynamicType(bossEnemy.typeId);
                onBossHealthChange(bossEnemy.health / Math.max(1, bossEnemy.maxHealth), type?.name || null);
            } else {
                onBossHealthChange(null, null);
            }
        }
    });

    return (
        <group>
            {new Array(MAX_SLOTS).fill(0).map((_, i) => (
                <group
                    key={i}
                    ref={(g) => {
                        groupRefs.current[i] = g;
                    }}
                    visible={false}
                >
                    <mesh
                        ref={(m) => {
                            meshRefs.current[i] = m;
                        }}
                    >
                        <icosahedronGeometry args={[0.6, 0]} />
                        <meshStandardMaterial
                            color="#f87171"
                            emissive="#7f1d1d"
                            emissiveIntensity={0.5}
                            transparent
                            opacity={1}
                        />
                    </mesh>
                </group>
            ))}
        </group>
    );
}
