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
      label="Cover they chose"
      columns={3}
      defaultValue="boiler"
      options={[
        { label: 'Basic', value: 'basic', price: '£8 a month', lines: ['One boiler service a year', 'Phone help'] },
        { label: 'Boiler', value: 'boiler', price: '£14 a month', lines: ['One boiler service a year', 'Breakdown visits', 'Parts and labour'] },
        { label: 'Home', value: 'home', price: 'From £22 a month', lines: ['Boiler, plumbing and drains', 'Breakdown visits', 'Parts and labour'] },
      ]}
    />
  </div>
);
