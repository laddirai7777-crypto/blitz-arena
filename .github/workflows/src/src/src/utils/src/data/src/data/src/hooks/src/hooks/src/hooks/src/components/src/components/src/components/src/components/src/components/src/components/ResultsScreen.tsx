import React from 'react';
import { RunResult } from '../types';

interface ResultsScreenProps {
    result: RunResult;
    bestWave: number;
    onRetry: () => void;
    onHome: () => void;
}

export function ResultsScreen({ result, bestWave, onRetry, onHome }: ResultsScreenProps) {
    const isNewBest = result.waveReached > bestWave;

    return (
        <div
            style={{
                minHeight: '100vh',
                background: '#0f172a',
                color: '#f1f5f9',
                padding: '40px 20px',
                fontFamily: 'system-ui, sans-serif',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
                textAlign: 'center',
            }}
        >
            <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>
                {result.survived ? 'ਵਧੀਆ ਲੜਾਈ!' : 'ਤੁਸੀਂ ਡਿੱਗ ਗਏ'}
            </h1>

            {isNewBest && (
                <div style={{ color: '#facc15', fontWeight: 700, fontSize: 14 }}>ਨਵਾਂ ਰਿਕਾਰਡ!</div>
            )}

            <div
                style={{
                    background: '#111827',
                    border: '1px solid #1f2937',
                    borderRadius: 14,
                    padding: 20,
                    width: '100%',
                    maxWidth: 320,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                }}
            >
                <StatRow label="ਪਹੁੰਚੀ ਲਹਿਰ" value={String(result.waveReached)} />
                <StatRow label="ਮਾਰੇ ਗਏ ਦੁਸ਼ਮਣ" value={String(result.kills)} />
                <StatRow label="ਕਮਾਏ ਸਿੱਕੇ" value={String(result.currencyEarned)} highlight />
            </div>

            <button
                onClick={onRetry}
                style={{
                    width: '100%',
                    maxWidth: 320,
                    padding: '14px 0',
                    borderRadius: 10,
                    border: 'none',
                    fontSize: 16,
                    fontWeight: 700,
                    background: '#dc2626',
                    color: '#fff',
                }}
            >
                ਦੁਬਾਰਾ ਲੜੋ
            </button>
            <button
                onClick={onHome}
                style={{
                    width: '100%',
                    maxWidth: 320,
                    padding: '12px 0',
                    borderRadius: 10,
                    border: '1px solid #334155',
                    fontSize: 14,
                    background: '#1e293b',
                    color: '#f1f5f9',
                }}
            >
                ਘਰ ਵਾਪਸ
            </button>
        </div>
    );
}

function StatRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span style={{ color: '#94a3b8' }}>{label}</span>
            <span style={{ fontWeight: 700, color: highlight ? '#facc15' : '#f1f5f9' }}>{value}</span>
        </div>
    );
}
