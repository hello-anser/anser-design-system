import type { HTMLAttributes } from 'react';

export interface VoiceCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The voice's name, 14.5px and 600, e.g. "Willa". */
  name: string;
  /** Beside the name at 13px in the secondary colour, e.g. "Middle Aged". */
  age?: string;
  /** A 13px line under the name in the secondary colour, e.g. "British, female, Cartesia". */
  note?: string;
  /**
   * Whether this is the chosen voice: washed blue with a 2px Blue deep
   * outline, and `chosenLabel` in place of Choose.
   */
  chosen?: boolean;
  /** The words where Choose stands on the chosen card. "In use" by default. */
  chosenLabel?: string;
  /** Called when Choose is pressed. */
  onChoose?: () => void;
  /** Choose's accessible name, when the name alone is not enough. `Choose <name>` by default. */
  chooseLabel?: string;
  /**
   * Whether there is a sample to hear. With none, the round play button is
   * left out and `noSampleLabel` stands in its place. True by default.
   */
  sample?: boolean;
  /** The words in the play button's place when there is no sample. "No sample" by default. */
  noSampleLabel?: string;
  /** Whether the sample is playing: the button shows a stop square and is named Stop. */
  playing?: boolean;
  /** Called when the play button is pressed, to start or stop the sample. */
  onPlay?: () => void;
  /** The play button's accessible name. `Play <name>`, or `Stop <name>` while playing, by default. */
  playLabel?: string;
}

/**
 * One voice to choose, as the Receptionist and Voice library boards draw it:
 * a round ink play button, the name with its age beside it, a note under
 * them, and Choose as a link-blue word, or "In use" on the chosen card,
 * which is washed blue with a Blue deep outline. Every colour is a token.
 */
export function VoiceCard({
  name,
  age,
  note,
  chosen = false,
  chosenLabel = 'In use',
  onChoose,
  chooseLabel,
  sample = true,
  noSampleLabel = 'No sample',
  playing = false,
  onPlay,
  playLabel,
  className,
  ...rest
}: VoiceCardProps) {
  return (
    <div
      className={['anser-voice-card', chosen ? 'anser-voice-card--chosen' : undefined, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {sample ? (
        <button
          type="button"
          className="anser-voice-card__play"
          aria-label={playLabel ?? `${playing ? 'Stop' : 'Play'} ${name}`}
          onClick={onPlay}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M6 6h12v12H6z' : 'M7 4l13 8-13 8z'} />
          </svg>
        </button>
      ) : (
        <span className="anser-voice-card__no-sample">{noSampleLabel}</span>
      )}
      <span className="anser-voice-card__words">
        <span className="anser-voice-card__title">
          <span className="anser-voice-card__name">{name}</span>
          {age != null && age !== '' && <span className="anser-voice-card__age">{age}</span>}
        </span>
        {note != null && note !== '' && <span className="anser-voice-card__note">{note}</span>}
      </span>
      {chosen ? (
        <span className="anser-voice-card__chosen">{chosenLabel}</span>
      ) : (
        <button
          type="button"
          className="anser-voice-card__choose"
          aria-label={chooseLabel ?? `Choose ${name}`}
          onClick={onChoose}
        >
          Choose
        </button>
      )}
    </div>
  );
}
