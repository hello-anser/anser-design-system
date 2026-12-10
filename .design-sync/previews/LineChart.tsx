import { LineChart } from '@anser/ui';

const COUNTS = [4, 6, 5, 7, 3, 2, 1, 6, 8, 5, 6, 4, 0, 5];
const DAYS = ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'];

export const CallsLastFortnight = () => (
  <div style={{ maxWidth: 720 }}>
    <LineChart
      data={COUNTS.map((n, i) => ({
        label: DAYS[i].charAt(0),
        value: n,
        tip: `${n} ${n === 1 ? 'call' : 'calls'} · ${DAYS[i]} ${5 + i} Nov`,
      }))}
      highlight={COUNTS.length - 1}
      summary="Calls a day for the last 14 days. Lowest 0, highest 8, today 5, total 62."
    />
  </div>
);

export const OnAPhone = () => (
  <div style={{ maxWidth: 340 }}>
    <LineChart
      height={140}
      data={COUNTS.map((n, i) => ({
        label: DAYS[i].charAt(0),
        value: n,
        tip: `${n} ${n === 1 ? 'call' : 'calls'} · ${DAYS[i]} ${5 + i} Nov`,
      }))}
      highlight={COUNTS.length - 1}
      summary="Calls a day for the last 14 days. Lowest 0, highest 8, today 5, total 62."
    />
  </div>
);
