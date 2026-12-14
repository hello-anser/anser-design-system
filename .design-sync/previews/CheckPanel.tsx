import { CheckPanel } from '@anser/ui';

export const Waiting = () => (
  <div style={{ maxWidth: 520 }}>
    <CheckPanel mark="waiting" title="Waiting for your test call">
      <span>Ring your own number, 0121 496 0456, from another phone. Let it ring until your receptionist answers.</span>
    </CheckPanel>
  </div>
);

export const Answered = () => (
  <div style={{ maxWidth: 520 }}>
    <CheckPanel
      mark="done"
      title="Your receptionist answered"
      action={<a className="anser-btn anser-btn--neutral anser-btn--sm" href="#call">Listen to that call</a>}
    >
      <span>It answered a call to your Anser number at 10:42 today. If you rang your own number from another phone, your divert is working.</span>
    </CheckPanel>
  </div>
);

export const NoCallYet = () => (
  <div style={{ maxWidth: 520 }}>
    <CheckPanel
      mark="late"
      title="No call has reached Anser yet"
      action={<a className="anser-btn anser-btn--neutral anser-btn--sm" href="#help">Get help</a>}
    >
      <span>Three things to try:</span>
      <ul>
        <li>Did your phone say the divert is on? If not, dial the code again.</li>
        <li>Ring from a different phone, not the one you diverted.</li>
        <li>On a landline or an office phone system, your provider sets the divert.</li>
      </ul>
      <span>Ring your own number from another phone. This turns green by itself when your receptionist answers.</span>
    </CheckPanel>
  </div>
);
