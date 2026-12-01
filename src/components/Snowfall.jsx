const flakeCount = 28;
const flakes = Array.from({ length: flakeCount }, (_, index) => {
  // Stagger both position and phase so flakes are already falling at first paint.
  const duration = 11 + (index * 7 % 13);
  return {
    '--snow-x': `${(index * 37 + 9) % 101}%`,
    '--snow-size': `${2 + (index * 11 % 7)}px`,
    '--snow-drift': `${(index * 19 % 83) - 41}px`,
    '--snow-duration': `${duration}s`,
    '--snow-delay': `${-duration * (index * 9 % flakeCount) / flakeCount}s`,
    '--snow-opacity': 0.45 + (index * 3 % 8) * 0.07,
  };
});

export default function Snowfall() {
  return <div className="snowfall" aria-hidden="true">
    {flakes.map((style) => <span className="snowflake" key={style['--snow-x']} style={style} />)}
  </div>;
}
