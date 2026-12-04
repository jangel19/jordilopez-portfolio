const W = 1600;
const H = 900;
const LINES = 14;

// Stacked contour lines built from summed sine waves, generated once.
const paths = Array.from({ length: LINES }, (_, i) => {
  const base = 60 + i * 62;
  const points = [];
  for (let x = 0; x <= W; x += 20) {
    const y =
      base +
      Math.sin(x * 0.004 + i * 0.7) * 46 +
      Math.sin(x * 0.011 + i * 1.9) * 18 +
      Math.cos(x * 0.0021 + i * 0.35) * 30;
    points.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  return points.join(' ');
});

const Topography = () => {
  return (
    <div className="topography" aria-hidden="true">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
        ))}
      </svg>
    </div>
  );
};

export default Topography;
