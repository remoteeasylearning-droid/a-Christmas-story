import React from 'react';
import workshopBackdrop from '../assets/images/workshop_backdrop_1797963343259.jpg';

interface SnowflakeSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  variant: 'star' | 'flake' | 'dot';
}

const SNOWFLAKES: SnowflakeSpec[] = [
  { id: 1, left: '4%', size: 14, duration: '19s', delay: '-2s', drift: '28px', opacity: 0.45, variant: 'flake' },
  { id: 2, left: '11%', size: 7, duration: '15s', delay: '-7s', drift: '-22px', opacity: 0.55, variant: 'dot' },
  { id: 3, left: '19%', size: 11, duration: '22s', delay: '-11s', drift: '36px', opacity: 0.42, variant: 'star' },
  { id: 4, left: '28%', size: 16, duration: '25s', delay: '-4s', drift: '-18px', opacity: 0.32, variant: 'flake' },
  { id: 5, left: '37%', size: 6, duration: '17s', delay: '-14s', drift: '24px', opacity: 0.48, variant: 'dot' },
  { id: 6, left: '46%', size: 12, duration: '23s', delay: '-9s', drift: '-30px', opacity: 0.36, variant: 'star' },
  { id: 7, left: '55%', size: 8, duration: '16s', delay: '-3s', drift: '18px', opacity: 0.5, variant: 'dot' },
  { id: 8, left: '64%', size: 15, duration: '21s', delay: '-13s', drift: '-26px', opacity: 0.38, variant: 'flake' },
  { id: 9, left: '73%', size: 10, duration: '18s', delay: '-6s', drift: '32px', opacity: 0.46, variant: 'star' },
  { id: 10, left: '82%', size: 14, duration: '24s', delay: '-16s', drift: '-24px', opacity: 0.35, variant: 'flake' },
  { id: 11, left: '90%', size: 7, duration: '14s', delay: '-1s', drift: '16px', opacity: 0.52, variant: 'dot' },
  { id: 12, left: '96%', size: 12, duration: '20s', delay: '-8s', drift: '-20px', opacity: 0.4, variant: 'star' },
  { id: 13, left: '23%', size: 6, duration: '20s', delay: '-18s', drift: '20px', opacity: 0.4, variant: 'dot' },
  { id: 14, left: '78%', size: 9, duration: '26s', delay: '-12s', drift: '-18px', opacity: 0.38, variant: 'dot' },
];

const LIGHT_COLORS = ['#F4C95D', '#FBE2A0', '#E88C7B', '#6EBEC6', '#F4C95D'];

const FAIRY_BULBS = Array.from({ length: 17 }, (_, i) => ({
  id: i,
  leftPct: (i / 16) * 100,
  dip: Math.sin((i / 16) * Math.PI * 2) * 10 + (i % 2 === 0 ? 6 : 14),
  color: LIGHT_COLORS[i % LIGHT_COLORS.length],
  duration: `${2.8 + (i % 4) * 0.6}s`,
  delay: `${(i % 5) * 0.45}s`,
}));

export function AmbientBackdrop() {
  return (
    <div className="no-print pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle watercolor workshop framing around the outer viewport */}
      <div className="absolute inset-0">
        <img
          src={workshopBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-[0.38] backdrop-radial-mask"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(251,247,240,0.88) 0%, rgba(251,247,240,0.68) 54%, rgba(251,247,240,0.42) 100%)',
          }}
        />
      </div>

      {/* Delicate top fairy lights garland */}
      <div className="absolute inset-x-0 top-0 h-14 overflow-hidden">
        <svg
          className="h-12 w-full"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 8 Q 180 34 360 12 T 720 14 T 1080 12 T 1440 10"
            stroke="rgba(92, 75, 62, 0.25)"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
        {FAIRY_BULBS.map((bulb) => (
          <div
            key={bulb.id}
            className="absolute top-0 hidden sm:flex flex-col items-center"
            style={{
              left: `${bulb.leftPct}%`,
              transform: `translate(-50%, ${bulb.dip}px)`,
            }}
          >
            <span className="h-2 w-1 rounded-t-sm bg-[#6E5C4D]/60" />
            <span
              className="fairy-bulb h-3 w-2.5 rounded-full"
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 0 10px 2px ${bulb.color}99`,
                animationDuration: bulb.duration,
                animationDelay: bulb.delay,
              }}
            />
          </div>
        ))}
      </div>

      {/* Gentle falling snowflakes & golden stars */}
      {SNOWFLAKES.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={
            {
              left: flake.left,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--snow-drift': flake.drift,
              '--snow-opacity': flake.opacity,
            } as React.CSSProperties
          }
        >
          {flake.variant === 'flake' && (
            <svg
              width={flake.size}
              height={flake.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B6B73"
              strokeOpacity="0.45"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          )}
          {flake.variant === 'star' && (
            <svg
              width={flake.size}
              height={flake.size}
              viewBox="0 0 24 24"
              fill="#C48F2D"
              fillOpacity="0.52"
            >
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>
          )}
          {flake.variant === 'dot' && (
            <div
              className="rounded-full"
              style={{
                width: flake.size,
                height: flake.size,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(27,107,115,0.22)',
                boxShadow: '0 0 6px rgba(255,255,255,0.9)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
