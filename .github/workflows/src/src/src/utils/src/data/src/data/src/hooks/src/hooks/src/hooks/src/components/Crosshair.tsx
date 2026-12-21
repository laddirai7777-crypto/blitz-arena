import React from 'react';

export function Crosshair({ reloading }: { reloading: boolean }) {
    return (
        <div
            style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 52,
                height: 52,
                pointerEvents: 'none',
            }}
        >
            <svg width="52" height="52" viewBox="0 0 52 52">
                <circle
                    cx="26"
                    cy="26"
                    r="16"
                    fill="none"
                    stroke={reloading ? '#f59e0b' : '#f8fafc'}
                    strokeWidth="2"
                    opacity="0.85"
                />
                <line x1="26" y1="2" x2="26" y2="14" stroke="#f8fafc" strokeWidth="2.5" />
                <line x1="26" y1="38" x2="26" y2="50" stroke="#f8fafc" strokeWidth="2.5" />
                <line x1="2" y1="26" x2="14" y2="26" stroke="#f8fafc" strokeWidth="2.5" />
                <line x1="38" y1="26" x2="50" y2="26" stroke="#f8fafc" strokeWidth="2.5" />
            </svg>
        </div>
    );
}
