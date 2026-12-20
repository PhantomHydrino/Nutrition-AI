import React, { useEffect, useRef, useState } from 'react';

// GTA IV-style loading screen: one big fruit at a time on its own flat,
// muted color field, halftone + grain texture, thick outline, slow pan,
// crossfade between slides. Random start, shuffled order. No text.

type Slide = { code: string; bg: string; dot: string };

const twemoji = (code: string) => `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`;

const SLIDES: Slide[] = [
  { code: '1f34e', bg: '#8a1f1f', dot: '#5e1212' }, // apple
  { code: '1f34c', bg: '#b8962e', dot: '#8a6f1c' }, // banana
  { code: '1f347', bg: '#4b2c5e', dot: '#33193f' }, // grapes
  { code: '1f349', bg: '#2f6b4b', dot: '#1d4a32' }, // watermelon
  { code: '1f34a', bg: '#c2601a', dot: '#8f420c' }, // orange
  { code: '1f353', bg: '#a02a3d', dot: '#721a29' }, // strawberry
  { code: '1f34d', bg: '#a88a2a', dot: '#7a6215' }, // pineapple
  { code: '1f351', bg: '#c07a5c', dot: '#935539' }, // peach
  { code: '1f352', bg: '#5f1020', dot: '#3f0914' }, // cherries
  { code: '1f95d', bg: '#5d7a2e', dot: '#3f5719' }, // kiwi
];

const SLIDE_MS = 3600;

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")";

const OUTLINE = [
  'drop-shadow(5px 0 0 #0a0a0a)',
  'drop-shadow(-5px 0 0 #0a0a0a)',
  'drop-shadow(0 5px 0 #0a0a0a)',
  'drop-shadow(0 -5px 0 #0a0a0a)',
  'drop-shadow(14px 16px 0 rgba(0,0,0,0.35))',
].join(' ');

// Fisher-Yates shuffle of slide indexes
const shuffled = (): number[] => {
  const a = SLIDES.map((_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

type Props = {
  show: boolean;
};

const GtaLoading: React.FC<Props> = ({ show }) => {
  // queue = fruits still to come in this shuffled round
  const queue = useRef<number[]>([]);
  const [index, setIndex] = useState<number>(() =>
    Math.floor(Math.random() * SLIDES.length)
  );
  const [prev, setPrev] = useState<number | null>(null);

  // pick the next fruit; reshuffle when the round is used up (never repeat back-to-back)
  const nextFruit = (current: number): number => {
    if (queue.current.length === 0) {
      const q = shuffled();
      if (q[0] === current) {
        const swap = 1 + Math.floor(Math.random() * (q.length - 1));
        [q[0], q[swap]] = [q[swap], q[0]];
      }
      queue.current = q;
    }
    return queue.current.shift() as number;
  };

  // advance while visible
  useEffect(() => {
    if (!show) return;
    const id = setInterval(() => {
      setIndex((cur) => {
        const next = nextFruit(cur);
        setPrev(cur);
        return next;
      });
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [show]);

  // after the fade-out finishes, pick a fresh random start for next time
  useEffect(() => {
    if (show) return;
    const t = setTimeout(() => {
      const q = shuffled();
      const start = q.shift() as number;
      queue.current = q;
      setPrev(null);
      setIndex(start);
    }, 700);
    return () => clearTimeout(t);
  }, [show]);

  useEffect(() => {
    SLIDES.forEach((s) => {
      const img = new Image();
      img.src = twemoji(s.code);
    });
  }, []);

  return (
    <>
      <div
        className="gta-loading"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9000,
          background: '#000',
          opacity: show ? 1 : 0,
          pointerEvents: show ? 'auto' : 'none',
          transition: 'opacity 500ms ease-in-out',
          overflow: 'hidden',
        }}
      >
        {SLIDES.map((s, i) => {
          const active = i === index;
          const leaving = i === prev && !active;
          return (
            <div
              key={i}
              className={`gta-slide${active ? ' active' : ''}${leaving ? ' leaving' : ''}`}
              style={{
                position: 'absolute',
                inset: 0,
                background: s.bg,
                opacity: active ? 1 : 0,
                transition: 'opacity 900ms ease-in-out',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `radial-gradient(${s.dot} 28%, transparent 30%)`,
                  backgroundSize: '14px 14px',
                  opacity: 0.55,
                  WebkitMaskImage:
                    'radial-gradient(ellipse at center, transparent 20%, #000 90%)',
                  maskImage:
                    'radial-gradient(ellipse at center, transparent 20%, #000 90%)',
                }}
              />
              <img
                className="gta-fruit"
                src={twemoji(s.code)}
                alt=""
                draggable={false}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 'min(70vh, 70vw)',
                  height: 'min(70vh, 70vw)',
                  filter: OUTLINE,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  boxShadow: 'inset 0 0 160px 40px rgba(0,0,0,0.55)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          );
        })}

        <div
          className="gta-grain"
          style={{
            position: 'absolute',
            inset: '-50%',
            backgroundImage: GRAIN,
            opacity: 0.14,
            mixBlendMode: 'overlay',
            pointerEvents: 'none',
          }}
        />
      </div>

      <style>{`
        .gta-fruit { transform: translate(-50%, -50%); }
        .gta-slide.active .gta-fruit,
        .gta-slide.leaving .gta-fruit {
          animation: gta-pan ${SLIDE_MS + 1200}ms linear forwards;
        }
        @keyframes gta-pan {
          from { transform: translate(-62%, -50%) rotate(-6deg) scale(1);    }
          to   { transform: translate(-38%, -52%) rotate(5deg)  scale(1.12); }
        }
        @keyframes gta-grain {
          0%   { transform: translate(0, 0); }
          25%  { transform: translate(-3%, 2%); }
          50%  { transform: translate(2%, -3%); }
          75%  { transform: translate(-2%, -1%); }
          100% { transform: translate(0, 0); }
        }
        .gta-grain { animation: gta-grain 0.6s steps(4) infinite; }
      `}</style>
    </>
  );
};

export default GtaLoading;