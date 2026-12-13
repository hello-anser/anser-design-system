import { OptionCard, OptionCardGroup } from '@anser/ui';

export const AnswerWhen = () => (
  <div style={{ maxWidth: 440 }}>
    <OptionCardGroup
      label="When Anser answers"
      defaultValue="no-answer"
      options={[
        { label: 'After no answer', value: 'no-answer' },
        { label: 'Every call', value: 'every-call' },
      ]}
    />
  </div>
);

export const WithNotes = () => (
  <div style={{ maxWidth: 440 }}>
    <OptionCardGroup
      label="What Anser does with a hold-up"
      columns={1}
      defaultValue="message"
      options={[
        { label: 'Take a message', value: 'message', note: 'You get the details by text and email.' },
        { label: 'Try again in a minute', value: 'retry', note: 'Anser rings you back first.' },
      ]}
    />
  </div>
);

export const OnItsOwn = () => (
  <div style={{ display: 'flex', gap: 8 }}>
    <OptionCard label="Chosen" checked />
    <OptionCard label="Not chosen" />
  </div>
);

export const WithPriceAndLines = () => (
  <div style={{ maxWidth: 720 }}>
    <OptionCardGroup
      label="Plan they bought"
      columns={3}
      options={[
        { label: 'Solo', value: 'solo', price: '£119 a month', lines: ['500 minutes', '1 call at a time', '1 phone number'] },
        { label: 'Team', value: 'team', price: '£359 a month', lines: ['1,800 minutes', '3 calls at a time', '3 phone numbers'] },
        { label: 'Scale', value: 'scale', price: 'From £599 a month', lines: ['from 3,000 minutes', 'calls at once: custom', 'phone numbers: custom'] },
      ]}
    />
  </div>
);
