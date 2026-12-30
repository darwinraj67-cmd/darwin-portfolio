import React from 'react';

const SPARKLES = [
    { left: '5%', size: 4, duration: '9.5s', delay: '0s', tone: 'gold', opacity: 0.6 },
    { left: '11%', size: 3, duration: '12s', delay: '-3s', tone: 'silver', opacity: 0.45 },
    { left: '17%', size: 5, duration: '10.5s', delay: '-5s', tone: 'violet', opacity: 0.5 },
    { left: '23%', size: 4, duration: '13s', delay: '-1.5s', tone: 'gold', opacity: 0.55 },
    { left: '30%', size: 3, duration: '11s', delay: '-7s', tone: 'cyan', opacity: 0.4 },
    { left: '36%', size: 5, duration: '14s', delay: '-4s', tone: 'gold', opacity: 0.5 },
    { left: '43%', size: 3, duration: '9s', delay: '-6s', tone: 'silver', opacity: 0.45 },
    { left: '49%', size: 4, duration: '12.5s', delay: '-2s', tone: 'gold', opacity: 0.6 },
    { left: '55%', size: 5, duration: '10s', delay: '-8s', tone: 'violet', opacity: 0.45 },
    { left: '62%', size: 3, duration: '13.5s', delay: '-3.5s', tone: 'gold', opacity: 0.5 },
    { left: '68%', size: 4, duration: '11.5s', delay: '-5.5s', tone: 'cyan', opacity: 0.45 },
    { left: '74%', size: 5, duration: '14.5s', delay: '-1s', tone: 'gold', opacity: 0.55 },
    { left: '81%', size: 3, duration: '9.8s', delay: '-6.5s', tone: 'silver', opacity: 0.5 },
    { left: '87%', size: 4, duration: '12.2s', delay: '-4.2s', tone: 'gold', opacity: 0.6 },
    { left: '93%', size: 5, duration: '11.2s', delay: '-7.5s', tone: 'violet', opacity: 0.45 },
];

const SHIMMER_TONES = ['gold', 'silver', 'violet', 'cyan'];

/**
 * Ambient champagne-gold confetti sparkles and gala shimmer bar for the New Year 2027 theme.
 */
const NewYearEffects = () => {
    return (
        <>
            <div className="ny-shimmer-bar" aria-hidden="true">
                {Array.from({ length: 26 }).map((_, idx) => (
                    <span
                        key={idx}
                        className={`ny-spark ny-spark--${SHIMMER_TONES[idx % SHIMMER_TONES.length]}`}
                        style={{ animationDelay: `${(idx % 5) * 0.35}s` }}
                    />
                ))}
            </div>

            <div className="ny-confetti-layer" aria-hidden="true">
                {SPARKLES.map((item, idx) => (
                    <span
                        key={idx}
                        className={`ny-particle ny-particle--${item.tone}`}
                        style={{
                            left: item.left,
                            width: `${item.size}px`,
                            height: `${item.size}px`,
                            opacity: item.opacity,
                            animationDuration: item.duration,
                            animationDelay: item.delay,
                        }}
                    />
                ))}
            </div>
        </>
    );
};

export default NewYearEffects;
