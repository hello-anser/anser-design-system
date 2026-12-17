import type { CSSProperties } from 'react';
import { VoiceCard } from '@anser/ui';

const column: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 520 };
const grid: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, maxWidth: 760 };

export const OnTheCard = () => (
  <div style={column}>
    <VoiceCard name="Jacqueline" note="American, female, Young, Cartesia" chosen />
    <VoiceCard name="Willa" note="British, female, Middle Aged, Cartesia" />
    <VoiceCard name="Adam" note="British, male, Middle Aged, Cartesia" />
  </div>
);

export const InTheLibrary = () => (
  <div style={grid}>
    <VoiceCard name="Jacqueline" age="Young" note="American, female, Cartesia" />
    <VoiceCard name="Willa" age="Middle Aged" note="British, female, Cartesia" chosen />
    <VoiceCard name="Adam" age="Middle Aged" note="British, male, Cartesia" playing />
    <VoiceCard name="Adrian" note="British, male, ElevenLabs" />
  </div>
);

export const NoSample = () => (
  <div style={column}>
    <VoiceCard name="Cleo" note="American, female, Cartesia" sample={false} />
  </div>
);
