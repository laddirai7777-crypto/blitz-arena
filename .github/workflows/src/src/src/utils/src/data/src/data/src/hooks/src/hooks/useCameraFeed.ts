import { useEffect, useRef, useState } from 'react';

export type CameraStatus = 'idle' | 'requesting' | 'active' | 'denied' | 'unavailable';

export function useCameraFeed(shouldStart: boolean) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [status, setStatus] = useState<CameraStatus>('idle');
    const streamRef = useRef<MediaStream | null>(null);

    useEffect(() => {
        if (!shouldStart) return;
        let cancelled = false;

        async function start() {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                setStatus('unavailable');
                return;
            }
            setStatus('requesting');
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' },
                    audio: false,
                });
                if (cancelled) {
                    stream.getTracks().forEach((t) => t.stop());
                    return;
                }
                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    await videoRef.current.play().catch(() => undefined);
                }
                setStatus('active');
            } catch {
                if (!cancelled) setStatus('denied');
            }
        }

        start();

        return () => {
            cancelled = true;
            if (streamRef.current) {
                streamRef.current.getTracks().forEach((t) => t.stop());
                streamRef.current = null;
            }
        };
    }, [shouldStart]);

    return { videoRef, status };
}
