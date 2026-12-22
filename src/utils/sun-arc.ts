/**
 * Geometria łuku drogi słońca wspólna dla hero, wyróżnika i nagłówków podstron.
 * Łuk to górna połowa elipsy o środku (cx, cy); t = 0 to wschód (lewy koniec), t = 1 to zachód.
 */
export interface SunArc {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

export function sunPoint(arc: SunArc, t: number): { x: number; y: number } {
  const clamped = Math.min(1, Math.max(0, t));
  const angle = Math.PI * (1 - clamped);
  return { x: arc.cx + arc.rx * Math.cos(angle), y: arc.cy - arc.ry * Math.sin(angle) };
}

export function arcPath(arc: SunArc): string {
  return `M ${arc.cx - arc.rx} ${arc.cy} A ${arc.rx} ${arc.ry} 0 0 1 ${arc.cx + arc.rx} ${arc.cy}`;
}

/** Odcinek łuku od wschodu do pozycji t, do pokazania przebytej drogi słońca. */
export function arcPathTo(arc: SunArc, t: number): string {
  const end = sunPoint(arc, t);
  return `M ${arc.cx - arc.rx} ${arc.cy} A ${arc.rx} ${arc.ry} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}
