const orbs = [
  { top: '8%', left: '5%', size: 'w-32 h-32', color: 'bg-game-pink/25', delay: '0s', duration: '7s' },
  { top: '20%', right: '8%', size: 'w-40 h-40', color: 'bg-game-lilac/22', delay: '1.2s', duration: '8s' },
  { top: '55%', left: '3%', size: 'w-28 h-28', color: 'bg-game-blue/20', delay: '0.5s', duration: '6s' },
  { bottom: '18%', right: '6%', size: 'w-44 h-44', color: 'bg-game-purple/18', delay: '1.8s', duration: '9s' },
  { top: '42%', left: '48%', size: 'w-36 h-36', color: 'bg-game-mint/10', delay: '2.4s', duration: '10s' },
];

const sparkles = [
  { top: '14%', left: '78%', size: 'w-2 h-2', delay: '0.3s' },
  { top: '28%', left: '22%', size: 'w-1.5 h-1.5', delay: '1.1s' },
  { top: '52%', left: '88%', size: 'w-2.5 h-2.5', delay: '0.7s' },
  { top: '68%', left: '12%', size: 'w-2 h-2', delay: '1.6s' },
  { top: '82%', left: '62%', size: 'w-1.5 h-1.5', delay: '0.2s' },
  { top: '36%', left: '58%', size: 'w-2 h-2', delay: '2s' },
];

const stickers = [
  { top: '12%', right: '18%', rotate: '12deg', label: '✿' },
  { top: '72%', left: '28%', rotate: '-8deg', label: '♡' },
  { bottom: '22%', right: '28%', rotate: '6deg', label: '★' },
];

const arcLines = (
  <svg className="desktop-wallpaper__arcs" viewBox="0 0 1440 800" fill="none" preserveAspectRatio="xMidYMid slice">
    {[...Array(28)].map((_, i) => (
      <path
        key={i}
        d={`M${1440 - 70 * i},800 A${1100 + 70 * i},${1100 + 70 * i} 0 0,0 1440,0`}
        stroke="#ffd8ea"
        strokeWidth="1"
        opacity={0.12 + (i % 3) * 0.02}
      />
    ))}
  </svg>
);

const DesktopWallpaper = () => (
  <div className="desktop-wallpaper" aria-hidden="true">
    <div className="desktop-wallpaper__gradient" />
    <div className="desktop-wallpaper__grid" />
    <div className="desktop-wallpaper__vignette" />
    {arcLines}
    <div className="desktop-wallpaper__floats">
      {orbs.map((b, i) => (
        <div
          key={`orb-${i}`}
          className={`desktop-wallpaper__orb absolute rounded-full blur-3xl animate-floaty ${b.size} ${b.color}`}
          style={{
            top: b.top,
            left: b.left,
            right: b.right,
            bottom: b.bottom,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}
      {sparkles.map((s, i) => (
        <div
          key={`sparkle-${i}`}
          className={`desktop-wallpaper__sparkle absolute rounded-full animate-twinkle ${s.size}`}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}
      {stickers.map((s, i) => (
        <span
          key={`sticker-${i}`}
          className="desktop-wallpaper__sticker absolute font-display select-none animate-bob"
          style={{ top: s.top, left: s.left, right: s.right, bottom: s.bottom, rotate: s.rotate, animationDelay: `${i * 0.7}s` }}
        >
          {s.label}
        </span>
      ))}
    </div>
  </div>
);

export default DesktopWallpaper;
