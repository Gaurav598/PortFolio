import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-64px' }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  intro,
  align = 'left',
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
  align?: 'left' | 'split';
}) {
  return (
    <div className={`section-heading ${align === 'split' ? 'section-heading-split' : ''}`}>
      <div className="section-heading-main">
        <div className="section-eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          <span className="eyebrow-label">{label}</span>
        </div>
        <h2>{title}</h2>
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export function SpotlightPanel({
  children,
  className = '',
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty('--mx');
    event.currentTarget.style.removeProperty('--my');
  };

  return (
    <div
      className={`spotlight-panel ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </div>
  );
}

function useMagneticMotion(strength = 0.22) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, springX, springY, onPointerMove, onPointerLeave };
}

export function MagneticAnchor({
  children,
  className = '',
  strength = 0.2,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { strength?: number }) {
  const { ref, springX, springY, onPointerMove, onPointerLeave } = useMagneticMotion(strength);
  return (
    <motion.div
      ref={ref}
      className="magnetic-wrap"
      style={{ x: springX, y: springY }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <a className={className} {...props}>
        {children}
      </a>
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.2,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { strength?: number }) {
  const { ref, springX, springY, onPointerMove, onPointerLeave } = useMagneticMotion(strength);
  return (
    <motion.div
      ref={ref}
      className="magnetic-wrap"
      style={{ x: springX, y: springY }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <button type={type} className={className} {...props}>
        {children}
      </button>
    </motion.div>
  );
}
