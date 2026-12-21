import { useCallback, useEffect, useRef, useState } from 'react';

export type MotionStatus = 'idle' | 'requesting' | 'granted' | 'denied' | 'unsupported';

export interface AimRef {
    yaw: number;
    pitch: number;
}

const YAW_LIMIT = Math.PI * 0.62;
const PITCH_LIMIT = 0.55;
const DRAG_SENSITIVITY = 0.0032;

export function useAimControl(motionEnabled: boolean) {
    const aimRef = useRef<AimRef>({ yaw: 0, pitch: 0 });
    const [motionStatus, setMotionStatus] = useState<MotionStatus>('idle');
    const dragState = useRef<{ active: boolean; lastX: number; lastY: number }>({
        active: false,
        lastX: 0,
        lastY: 0,
    });
    const motionBase = useRef<{ alpha: number; beta: number } | null>(null);

    const clamp = (v: number, limit: number) => Math.max(-limit, Math.min(limit, v));

    const onPointerDown = useCallback((e: React.PointerEvent) => {
        if (motionEnabled && motionStatus === 'granted') return;
        dragState.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    }, [motionEnabled, motionStatus]);

    const onPointerMove = useCallback((e: React.PointerEvent) => {
        if (!dragState.current.active) return;
        const dx = e.clientX - dragState.current.lastX;
        const dy = e.clientY - dragState.current.lastY;
        dragState.current.lastX = e.clientX;
        dragState.current.lastY = e.clientY;
        aimRef.current.yaw = clamp(aimRef.current.yaw - dx * DRAG_SENSITIVITY, YAW_LIMIT);
        aimRef.current.pitch = clamp(aimRef.current.pitch - dy * DRAG_SENSITIVITY, PITCH_LIMIT);
    }, []);

    const onPointerUp = useCallback(() => {
        dragState.current.active = false;
    }, []);

    const requestMotionPermission = useCallback(async () => {
        const DOE: any = (window as any).DeviceOrientationEvent;
        if (!DOE) {
            setMotionStatus('unsupported');
            return;
        }
        setMotionStatus('requesting');
        try {
            if (typeof DOE.requestPermission === 'function') {
                const result = await DOE.requestPermission();
                setMotionStatus(result === 'granted' ? 'granted' : 'denied');
            } else {
                setMotionStatus('granted');
            }
        } catch {
            setMotionStatus('denied');
        }
    }, []);

    useEffect(() => {
        if (!motionEnabled || motionStatus !== 'granted') return;

        const handler = (ev: DeviceOrientationEvent) => {
            if (ev.alpha === null || ev.beta === null) return;
            if (!motionBase.current) {
                motionBase.current = { alpha: ev.alpha, beta: ev.beta };
            }
            const dAlpha = normalizeAngleDeg(ev.alpha - motionBase.current.alpha);
            const dBeta = ev.beta - motionBase.current.beta;
            aimRef.current.yaw = clamp((-dAlpha * Math.PI) / 180, YAW_LIMIT);
            aimRef.current.pitch = clamp((dBeta * Math.PI) / 180, PITCH_LIMIT);
        };

        window.addEventListener('deviceorientation', handler);
        return () => window.removeEventListener('deviceorientation', handler);
    }, [motionEnabled, motionStatus]);

    return {
        aimRef,
        motionStatus,
        requestMotionPermission,
        dragHandlers: { onPointerDown, onPointerMove, onPointerUp },
    };
}

function normalizeAngleDeg(angle: number) {
    let a = angle;
    while (a > 180) a -= 360;
    while (a < -180) a += 360;
    return a;
}
