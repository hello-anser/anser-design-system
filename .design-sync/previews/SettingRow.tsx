import type { CSSProperties } from 'react';
import { Badge, Button, Icon, Select, SettingList, SettingRow, Switch } from '@anser/ui';

const card: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  padding: 24,
  borderRadius: 'var(--anser-radius-lg)',
  boxShadow: 'inset 0 0 0 1px var(--a-border)',
};

const grey: CSSProperties = { ...card, background: 'var(--a-surface-raised)', boxShadow: 'none' };

export const SigningIn = () => (
  <div style={card}>
    <SettingRow title="sean@doyleplumbing.co.uk" note="Password set 3 weeks ago.">
      <Button variant="ghost">Change password</Button>
    </SettingRow>
    <SettingRow title="Two-step sign-in" note="A code from your authenticator app every time you sign in.">
      <Switch aria-label="Two-step sign-in" defaultChecked />
    </SettingRow>
  </div>
);

export const ReadOnlyState = () => (
  <div style={card}>
    <SettingRow title="Sean Doyle (you)" note="sean@doyleplumbing.co.uk" state="Owner" />
    <SettingRow title="accounts@doyleplumbing.co.uk" state="Monthly invoice" />
  </div>
);

export const RecordCallsWell = () => (
  <div style={card}>
    <SettingList tone="inset">
      <SettingRow
        tone="inset"
        title="Callers are told at the start"
        note="“This call is recorded.” is said in every greeting while recording is on. The law requires it."
      >
        <Switch locked />
      </SettingRow>
      <SettingRow tone="inset" title="Delete it if a caller objects">
        <Switch aria-label="Delete it if a caller objects" defaultChecked />
      </SettingRow>
    </SettingList>
  </div>
);

export const AlwaysOn = () => (
  <div style={grey}>
    <SettingList tone="plain">
      <SettingRow
        tone="plain"
        lead={<Icon name="check" />}
        title="Safety checks"
        note="Every call is watched for violence, sexual content, harassment and hate speech, so it stays professional."
      />
      <SettingRow tone="plain" lead={<Icon name="check" />} title="Sticks to what you told it" note="It never makes up a price, a promise or a fact." />
    </SettingList>
  </div>
);

const flushCard: CSSProperties = { ...card, padding: 0, overflow: 'hidden' };

export const RulesRows = () => (
  <div style={flushCard}>
    <SettingRow
      tone="flush"
      title={<label htmlFor="preview-style">How it speaks</label>}
      note="The tone of voice it uses with your callers."
    >
      <Select
        id="preview-style"
        style={{ width: 264 }}
        options={[
          { value: 'default', label: "Anser's usual tone" },
          { value: 'friendly', label: 'Professional and friendly' },
        ]}
      />
    </SettingRow>
    <SettingRow
      tone="flush"
      title="Angry callers"
      note="It stays calm, says sorry once and offers a callback."
      state={<Badge tone="booked">On</Badge>}
      aria-haspopup="dialog"
      onClick={() => {}}
    />
    <SettingRow tone="flush" title="Sales calls" note="It takes a message and ends the call politely." state={<Badge tone="quiet">Off</Badge>} />
  </div>
);

export const OnTheWay = () => (
  <div style={grey}>
    <SettingList tone="plain" spacing="tight">
      <SettingRow tone="plain" title="Pass a call to any number you name" note="Beyond handing over to you." />
      <SettingRow tone="plain" title="Press keypad digits during a call" note="For example, to get through another company's phone menu." />
    </SettingList>
  </div>
);
