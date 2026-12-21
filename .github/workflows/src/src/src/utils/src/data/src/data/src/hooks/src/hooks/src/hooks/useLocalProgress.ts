import { useCallback, useEffect, useState } from 'react';
import { PlayerProgress } from '../types';
import { WEAPONS } from '../data/weapons';

const STORAGE_KEY = 'blitz-arena-progress-v1';

function defaultProgress(): PlayerProgress {
    return {
        currency: 0,
        bestWave: 0,
        unlockedWeaponIds: [WEAPONS[0].id],
        upgrades: {},
        selectedWeaponId: WEAPONS[0].id,
        consentGiven: false,
        motionAimEnabled: false,
    };
}

export function useLocalProgress() {
    const [progress, setProgress] = useState<PlayerProgress>(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultProgress();
            const parsed = JSON.parse(raw);
            return { ...defaultProgress(), ...parsed };
        } catch {
            return defaultProgress();
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        } catch {
            // ignore storage failures (private mode, quota)
        }
    }, [progress]);

    const updateProgress = useCallback((updater: (prev: PlayerProgress) => PlayerProgress) => {
        setProgress((prev) => updater(prev));
    }, []);

    return { progress, updateProgress, setProgress };
}
