import { Button, StepList } from '@anser/ui';

export const GettingLive = () => (
  <div style={{ width: 720 }}>
    <StepList
      label="Steps to get live"
      steps={[
        { id: 'knowledge', title: 'Check what it knows', note: 'We read doyleplumbing.co.uk and filled in your services, area and hours.', status: 'done' },
        { id: 'calendar', title: 'Connect your calendar', note: 'Google Calendar. It books straight in and emails the caller the invite.', status: 'done' },
        { id: 'divert', title: 'Divert your phone', note: 'Dial one short code from your mobile.', status: 'next', action: <Button size="sm">See the code</Button> },
        { id: 'ring', title: 'Ring it', note: 'Call your own number from another phone. We tick this off ourselves when your receptionist answers.', status: 'waiting', action: 'Waiting for your call' },
      ]}
    />
  </div>
);
export const NothingDoneYet = () => (
  <div style={{ width: 720 }}>
    <StepList
      label="Steps to get live"
      steps={[
        { id: 'knowledge', title: 'Check what it knows', note: 'Read what your receptionist will tell callers.', status: 'next', action: <Button size="sm">Check it</Button> },
        { id: 'plan', title: 'Choose your plan', note: 'Set up how you pay before the line goes live.', status: 'todo', action: <a href="#billing">Choose a plan</a> },
      ]}
    />
  </div>
);
