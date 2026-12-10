import type { HTMLAttributes } from 'react';

export interface LineChartPoint {
  /** The caption under the point, kept to a letter or two: "M", "T", "05". */
  label: string;
  /** The count the point stands at. Negative values are drawn at zero. */
  value: number;
  /**
   * The point's own words, shown above it on hover and on keyboard focus and
   * read out when it is focused: "3 calls · Tue 4 Nov".
   */
  tip: string;
}

export interface LineChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Points in display order, oldest first. */
  data: LineChartPoint[];
  /**
   * Index of the one point that matters (today): its dot is drawn solid in
   * Anser Blue and larger, the others hollow, and its label in bold.
   */
  highlight?: number;
  /** Pixel height of the plot (the labels sit below it). Default 172. */
  height?: number;
  /**
   * The chart in one sentence, the name a screen reader gives it: "Calls a
   * day for the last 14 days. Lowest 0, highest 8, today 5, total 64."
   */
  summary: string;
}

/** Room above the top tick, so the top dot and its tip stay inside the card. */
const TOP_ROOM = 30;
/** Five ticks, 0 first. */
const TICKS = 5;

/** Whole-number ticks from 0 to a top at least the largest value, in four equal steps. */
function lineChartTicks(max: number): number[] {
  const step = Math.max(1, Math.ceil(Math.max(0, max) / (TICKS - 1)));
  return Array.from({ length: TICKS }, (_, i) => i * step);
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Calls over days, as the Home board draws them: a five-tick y-axis with a
 * hairline rule per tick, a smoothed line in Anser Blue with a light fill
 * under it, a dot per point and a short label under each. Each dot can be
 * hovered or tabbed to, and shows its own `tip`; `highlight` marks the one
 * point that matters, solid blue where the rest are hollow. The chart is an
 * image to a screen reader, named by `summary`. Server-rendered SVG and CSS,
 * colours from the semantic tokens only.
 */
export function LineChart({ data, highlight, height = 172, summary, className, style, ...rest }: LineChartProps) {
  const values = data.map((d) => (Number.isFinite(d.value) ? Math.max(0, d.value) : 0));
  const ticks = lineChartTicks(values.reduce((m, v) => (v > m ? v : m), 0));
  const top = ticks[ticks.length - 1];
  const span = Math.max(1, height - TOP_ROOM);
  const yOf = (v: number) => round(height - (v / top) * span);
  const count = data.length;
  const xPct = (i: number) => round(((i + 0.5) / count) * 100);

  // The drawing's own coordinates: 100 units a point across, pixels down.
  const pts = values.map((v, i) => ({ x: (i + 0.5) * 100, y: yOf(v) }));
  let line = '';
  let area = '';
  if (pts.length > 0) {
    line = `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i += 1) {
      const a = pts[i - 1];
      const b = pts[i];
      line += ` C${a.x + 50} ${a.y} ${b.x - 50} ${b.y} ${b.x} ${b.y}`;
    }
    area = `${line} L${pts[pts.length - 1].x} ${height} L${pts[0].x} ${height} Z`;
  }

  return (
    <div
      className={['anser-line-chart', className].filter(Boolean).join(' ')}
      style={{ ...style, gridTemplateColumns: `${String(top).length}ch minmax(0, 1fr)` }}
      {...rest}
    >
      <div className="anser-line-chart__y" aria-hidden="true" style={{ height }}>
        {ticks.map((t) => (
          <span key={t} className="anser-line-chart__tick" style={{ top: yOf(t) }}>
            {t}
          </span>
        ))}
      </div>
      <div className="anser-line-chart__plot" style={{ height }}>
        {ticks.map((t) => (
          <div key={t} className="anser-line-chart__rule" aria-hidden="true" style={{ top: Math.round(yOf(t)) }} />
        ))}
        <svg
          className="anser-line-chart__drawing"
          role="img"
          aria-label={summary}
          viewBox={`0 0 ${Math.max(1, count) * 100} ${height}`}
          preserveAspectRatio="none"
          style={{ height }}
        >
          {area !== '' && <path className="anser-line-chart__area" d={area} />}
          {line !== '' && <path className="anser-line-chart__line" d={line} vectorEffect="non-scaling-stroke" />}
        </svg>
        {data.map((d, i) => (
          <span
            key={`${d.label}-${i}`}
            className={[
              'anser-line-chart__point',
              i === highlight && 'anser-line-chart__point--highlight',
              i < 2 && 'anser-line-chart__point--start',
              i > count - 3 && i >= 2 && 'anser-line-chart__point--end',
            ]
              .filter(Boolean)
              .join(' ')}
            tabIndex={0}
            role="img"
            aria-label={d.tip}
            style={{ left: `${xPct(i)}%`, top: yOf(values[i]) }}
          >
            <svg className="anser-line-chart__dot" viewBox="0 0 20 20" aria-hidden="true">
              <title>{d.tip}</title>
              <circle cx="10" cy="10" r={i === highlight ? 7 : 5} />
            </svg>
            <span className="anser-line-chart__tip" aria-hidden="true">
              {d.tip}
            </span>
          </span>
        ))}
      </div>
      <div aria-hidden="true" />
      <div
        className="anser-line-chart__x"
        aria-hidden="true"
        style={{ gridTemplateColumns: `repeat(${Math.max(1, count)}, minmax(0, 1fr))` }}
      >
        {data.map((d, i) => (
          <span
            key={`${d.label}-${i}`}
            className={['anser-line-chart__label', i === highlight && 'anser-line-chart__label--highlight']
              .filter(Boolean)
              .join(' ')}
          >
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
