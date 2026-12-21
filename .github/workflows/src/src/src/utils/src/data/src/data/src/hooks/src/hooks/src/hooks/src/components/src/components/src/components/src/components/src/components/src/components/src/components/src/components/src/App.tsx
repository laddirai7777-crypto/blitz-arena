import React, { useCallback, useState } from 'react';
import { ScreenName, RunResult } from './types';
import { WEAPONS } from './data/weapons';
import { useLocalProgress } from './hooks/useLocalProgress';
import { ConsentGate } from './components/ConsentGate';
import { HomeMenu } from './components/HomeMenu';
import { Arsenal } from './components/Arsenal';
import { GameView } from './components/GameView';
import { ResultsScreen } from './components/ResultsScreen';

document.documentElement.lang = 'pa';

export const App = () => {
    const { progress, updateProgress } = useLocalProgress();
    const [screen, setScreen] = useState<ScreenName>(progress.consentGiven ? 'home' : 'gate');
    const [useCameraPreferred, setUseCameraPreferred] = useState(true);
    const [lastResult, setLastResult] = useState<RunResult | null>(null);
    const [preRunBestWave, setPreRunBestWave] = useState(0);

    const handleAccept = useCallback(() => {
        updateProgress((p) => ({ ...p, consentGiven: true }));
        setScreen('home');
    }, [updateProgress]);

    const handleToggleMotionAim = useCallback(
        (v: boolean) => {
            updateProgress((p) => ({ ...p, motionAimEnabled: v }));
        },
        [updateProgress]
    );

    const handleSelectWeapon = useCallback(
        (id: string) => {
            updateProgress((p) => ({ ...p, selectedWeaponId: id }));
        },
        [updateProgress]
    );

    const handleBuyWeapon = useCallback(
        (id: string) => {
            const weapon = WEAPONS.find((w) => w.id === id);
            if (!weapon) return;
            updateProgress((p) => {
                if (p.unlockedWeaponIds.includes(id) || p.currency < weapon.price) return p;
                return {
                    ...p,
                    currency: p.currency - weapon.price,
                    unlockedWeaponIds: [...p.unlockedWeaponIds, id],
                };
            });
        },
        [updateProgress]
    );

    const handleUpgradeWeapon = useCallback(
        (id: string) => {
            const weapon = WEAPONS.find((w) => w.id === id);
            if (!weapon) return;
            updateProgress((p) => {
                const level = p.upgrades[id] || 0;
                const cost = Math.round((weapon.price || 100) * 0.4 * (level + 1));
                if (level >= 3 || p.currency < cost) return p;
                return {
                    ...p,
                    currency: p.currency - cost,
                    upgrades: { ...p.upgrades, [id]: level + 1 },
                };
            });
        },
        [updateProgress]
    );

    const handlePlay = useCallback(() => {
        setPreRunBestWave(progress.bestWave);
        setScreen('game');
    }, [progress.bestWave]);

    const handleExitGame = useCallback(
        (result: RunResult) => {
            setLastResult(result);
            updateProgress((p) => ({
                ...p,
                currency: p.currency + result.currencyEarned,
                bestWave: Math.max(p.bestWave, result.waveReached),
            }));
            setScreen('results');
        },
        [updateProgress]
    );

    const selectedWeapon = WEAPONS.find((w) => w.id === progress.selectedWeaponId) || WEAPONS[0];
    const selectedWeaponLevel = progress.upgrades[selectedWeapon.id] || 0;

    if (screen === 'gate') {
        return <ConsentGate onAccept={handleAccept} />;
    }

    if (screen === 'arsenal') {
        return (
            <Arsenal
                progress={progress}
                onBack={() => setScreen('home')}
                onBuy={handleBuyWeapon}
                onUpgrade={handleUpgradeWeapon}
            />
        );
    }

    if (screen === 'game') {
        return (
            <GameView
                weapon={selectedWeapon}
                weaponLevel={selectedWeaponLevel}
                useCamera={useCameraPreferred}
                motionAimEnabled={progress.motionAimEnabled}
                onExit={handleExitGame}
            />
        );
    }

    if (screen === 'results' && lastResult) {
        return (
            <ResultsScreen
                result={lastResult}
                bestWave={preRunBestWave}
                onRetry={handlePlay}
                onHome={() => setScreen('home')}
            />
        );
    }

    return (
        <HomeMenu
            progress={progress}
            useCameraPreferred={useCameraPreferred}
            onToggleCamera={setUseCameraPreferred}
            onToggleMotionAim={handleToggleMotionAim}
            onSelectWeapon={handleSelectWeapon}
            onPlay={handlePlay}
            onOpenArsenal={() => setScreen('arsenal')}
        />
    );
};

export default App;
