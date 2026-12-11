import type { ReactNode } from 'react';

export type BadgeTone =
  | 'indigo'
  | 'blue'
  | 'lavender'
  | 'mint'
  | 'amber'
  | 'rose'
  | 'cyan'
  | 'neutral';

/**
 * Generates a smooth, symmetric Material 3 Expressive scalloped / cookie SVG path
 * centered at (50, 50) in a 100x100 viewBox. Pure math ensures identical SSR and
 * client markup for zero hydration mismatches.
 */
function buildScallopPath(lobes: number, outerRadius: number, innerRadius: number): string {
  const totalExtrema = lobes * 2;
  const step = (Math.PI * 2) / totalExtrema;
  const handleScale = (4 / 3) * Math.tan(step / 4) * 1.08;
  const cx = 50;
  const cy = 50;

  const pointAt = (index: number) => {
    const angle = index * step - Math.PI / 2;
    const radius = index % 2 === 0 ? outerRadius : innerRadius;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      tx: -Math.sin(angle),
      ty: Math.cos(angle),
      h: radius * handleScale,
    };
  };

  const first = pointAt(0);
  const segments: string[] = [`M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`];

  for (let i = 0; i < totalExtrema; i += 1) {
    const curr = pointAt(i);
    const next = pointAt((i + 1) % totalExtrema);
    const c1x = curr.x + curr.tx * curr.h;
    const c1y = curr.y + curr.ty * curr.h;
    const c2x = next.x - next.tx * next.h;
    const c2y = next.y - next.ty * next.h;
    segments.push(
      `C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${next.x.toFixed(2)} ${next.y.toFixed(2)}`,
    );
  }

  segments.push('Z');
  return segments.join(' ');
}

const SCALLOP_8_PATH = buildScallopPath(8, 48.2, 41.2);
const SCALLOP_10_PATH = buildScallopPath(10, 48.0, 42.4);

interface ScallopBadgeProps {
  tone?: BadgeTone;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  lobes?: 8 | 10;
  outlined?: boolean;
  className?: string;
  children: ReactNode;
}

export function ScallopBadge({
  tone = 'blue',
  size = 'md',
  lobes = 8,
  outlined = false,
  className = '',
  children,
}: ScallopBadgeProps) {
  const path = lobes === 10 ? SCALLOP_10_PATH : SCALLOP_8_PATH;

  return (
    <span
      className={`scallop-badge scallop-size-${size} scallop-tone-${tone}${outlined ? ' scallop-outlined' : ''}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <svg
        className="scallop-shape"
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        aria-hidden="true"
        focusable="false"
      >
        <path d={path} />
      </svg>
      <span className="scallop-content">{children}</span>
    </span>
  );
}
