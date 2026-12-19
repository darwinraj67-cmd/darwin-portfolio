import React from 'react';

const SNOWFLAKES = [
    { left: '4%', size: 4, duration: '11s', delay: '0s', opacity: 0.45 },
    { left: '9%', size: 6, duration: '14s', delay: '-4s', opacity: 0.35 },
    { left: '14%', size: 3, duration: '10s', delay: '-2s', opacity: 0.55 },
    { left: '20%', size: 5, duration: '13s', delay: '-7s', opacity: 0.4 },
    { left: '26%', size: 4, duration: '15s', delay: '-5s', opacity: 0.3 },
    { left: '32%', size: 6, duration: '12s', delay: '-1s', opacity: 0.5 },
    { left: '38%', size: 3, duration: '9.5s', delay: '-6s', opacity: 0.45 },
    { left: '44%', size: 5, duration: '14.5s', delay: '-3s', opacity: 0.35 },
    { left: '50%', size: 4, duration: '11.5s', delay: '-8s', opacity: 0.5 },
    { left: '56%', size: 6, duration: '13.5s', delay: '-2.5s', opacity: 0.4 },
    { left: '62%', size: 3, duration: '10.5s', delay: '-5.5s', opacity: 0.55 },
    { left: '68%', size: 5, duration: '15.5s', delay: '-1.5s', opacity: 0.35 },
    { left: '74%', size: 4, duration: '12.5s', delay: '-9s', opacity: 0.45 },
    { left: '80%', size: 6, duration: '11s', delay: '-3.5s', opacity: 0.4 },
    { left: '86%', size: 3, duration: '14s', delay: '-7.5s', opacity: 0.5 },
    { left: '91%', size: 5, duration: '10s', delay: '-4.5s', opacity: 0.45 },
    { left: '96%', size: 4, duration: '13s', delay: '-6.5s', opacity: 0.35 },
];

const BULBS = ['red', 'gold', 'green', 'ice'];

/**
 * Ambient snowfall and navbar fairy-lights overlay for the Christmas theme.
 */
const ChristmasEffects = () => {
    return (
        <>
            <div className="xmas-lights-bar" aria-hidden="true">
                {Array.from({ length: 28 }).map((_, idx) => (
                    <span
                        key={idx}
                        className={`xmas-bulb xmas-bulb--${BULBS[idx % BULBS.length]}`}
                        style={{ animationDelay: `${(idx % 4) * 0.45}s` }}
                    />
                ))}
            </div>

            <div className="xmas-snow-layer" aria-hidden="true">
                {SNOWFLAKES.map((flake, idx) => (
                    <span
                        key={idx}
                        className="xmas-snowflake"
                        style={{
                            left: flake.left,
                            width: `${flake.size}px`,
                            height: `${flake.size}px`,
                            opacity: flake.opacity,
                            animationDuration: flake.duration,
                            animationDelay: flake.delay,
                        }}
                    />
                ))}
            </div>
        </>
    );
};

export default ChristmasEffects;
