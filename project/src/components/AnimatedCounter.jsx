import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';
import useInView from '@/hooks/useInView';

// Animated number counter that runs once when scrolled into view.
export default function AnimatedCounter({ value, suffix = '', duration = 1.5 }) {
  const [ref, inView] = useInView({ once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
