const shapes = ['spark', 'ring', 'tile', 'dot'];

export default function MotionAccents() {
  return <div className="motion-accents" aria-hidden="true">
    {shapes.map((shape) => <span className={`motion-accent motion-accent-${shape}`} key={shape} />)}
  </div>;
}
