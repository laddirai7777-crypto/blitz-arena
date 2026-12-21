import React, { useState } from 'react';

interface ConsentGateProps {
    onAccept: () => void;
}

export function ConsentGate({ onAccept }: ConsentGateProps) {
    const [ageConfirmed, setAgeConfirmed] = useState(false);
    const [safetyConfirmed, setSafetyConfirmed] = useState(false);

    const canProceed = ageConfirmed && safetyConfirmed;

    return (
        <div
            style={{
                minHeight: '100vh',
                background: '#0f172a',
                color: '#f1f5f9',
                padding: '28px 20px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                fontFamily: 'system-ui, sans-serif',
            }}
        >
            <div>
                <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>BLITZ ARENA</h1>
                <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 6 }}>
                    ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਗੱਲਾਂ ਪੜ੍ਹੋ ਤੇ ਮੰਨੋ।
                </p>
            </div>

            <section
                style={{
                    background: 'rgba(239,68,68,0.08)',
                    border: '1px solid rgba(239,68,68,0.35)',
                    borderRadius: 10,
                    padding: 14,
                }}
            >
                <h2 style={{ fontSize: 15, margin: '0 0 8px', color: '#fca5a5' }}>ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ</h2>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: '#e2e8f0' }}>
                    <li>ਇਹ ਖੇਡ ਸਿਰਫ਼ 18 ਸਾਲ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਲੋਕਾਂ ਲਈ ਹੈ।</li>
                    <li>ਖੇਡਦੇ ਵੇਲੇ ਆਪਣੀ ਥਾਂ ਤੇ ਖੜ੍ਹੇ ਰਹੋ — ਸਿਰਫ਼ ਘੁੰਮੋ, ਤੁਰੋ ਜਾਂ ਦੌੜੋ ਨਾ।</li>
                    <li>ਪੌੜੀਆਂ, ਟ੍ਰੈਫ਼ਿਕ ਜਾਂ ਭੀੜ ਵਾਲੀ ਥਾਂ ਤੇ ਕਦੇ ਨਾ ਖੇਡੋ।</li>
                    <li>ਤੇਜ਼ ਰੋਸ਼ਨੀ/ਪ੍ਰਭਾਵਾਂ ਨਾਲ ਚੱਕਰ ਜਾਂ ਮਿਰਗੀ ਵਰਗੀ ਸਮੱਸਿਆ ਹੋ ਸਕਦੀ, ਜੇ ਅਜਿਹਾ ਇਤਿਹਾਸ ਹੈ ਤਾਂ ਨਾ ਖੇਡੋ।</li>
                </ul>
            </section>

            <section
                style={{
                    background: 'rgba(37,99,235,0.08)',
                    border: '1px solid rgba(37,99,235,0.3)',
                    borderRadius: 10,
                    padding: 14,
                }}
            >
                <h2 style={{ fontSize: 15, margin: '0 0 8px', color: '#93c5fd' }}>ਕੈਮਰਾ ਇਜਾਜ਼ਤ</h2>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: '#e2e8f0', margin: 0 }}>
                    ਕੈਮਰਾ ਸਿਰਫ਼ ਇਸ ਖੇਡ ਦੌਰਾਨ, ਤੁਹਾਡੇ ਫ਼ੋਨ ਤੇ ਹੀ, ਲਾਈਵ ਤਸਵੀਰ ਵਿਖਾਉਣ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਕੋਈ ਵੀ ਵੀਡੀਓ
                    ਸੇਵ, ਭੇਜੀ ਜਾਂ ਕਿਤੇ ਹੋਰ ਵਰਤੀ ਨਹੀਂ ਜਾਂਦੀ। ਕੈਮਰਾ ਨਾ ਮਿਲਣ ਤੇ ਖੇਡ ਵਰਚੁਅਲ ਅਖਾੜੇ ਚ ਵੀ ਚੱਲ ਸਕਦੀ ਹੈ।
                </p>
            </section>

            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, cursor: 'pointer' }}>
                <input
                    type="checkbox"
                    checked={ageConfirmed}
                    onChange={(e) => setAgeConfirmed(e.target.checked)}
                    style={{ marginTop: 3, width: 18, height: 18 }}
                />
                <span>ਮੈਂ ਪੁਸ਼ਟੀ ਕਰਦਾ/ਕਰਦੀ ਹਾਂ ਕਿ ਮੇਰੀ ਉਮਰ 18 ਸਾਲ ਜਾਂ ਵੱਧ ਹੈ।</span>
            </label>

            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, cursor: 'pointer' }}>
                <input
                    type="checkbox"
                    checked={safetyConfirmed}
                    onChange={(e) => setSafetyConfirmed(e.target.checked)}
                    style={{ marginTop: 3, width: 18, height: 18 }}
                />
                <span>ਮੈਂ ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀਆਂ ਪੜ੍ਹ ਲਈਆਂ ਹਨ ਤੇ ਇੱਕ ਸੁਰੱਖਿਅਤ, ਸਾਫ਼ ਜਗ੍ਹਾ ਤੇ ਖੇਡਾਂਗਾ/ਖੇਡਾਂਗੀ।</span>
            </label>

            <button
                disabled={!canProceed}
                onClick={onAccept}
                style={{
                    marginTop: 'auto',
                    padding: '14px 0',
                    borderRadius: 10,
                    border: 'none',
                    fontSize: 16,
                    fontWeight: 700,
                    background: canProceed ? '#dc2626' : '#334155',
                    color: canProceed ? '#fff' : '#94a3b8',
                }}
            >
                ਅੱਗੇ ਵਧੋ
            </button>
        </div>
    );
}
