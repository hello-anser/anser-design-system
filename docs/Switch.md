---
category: Forms
---

# Switch

On/off toggle, rendered as a real `<button role="switch">` — no hidden checkbox. On is Anser Blue with an ink knob; off is a Steel outline. The press is 44px tall. One switch everywhere.

```tsx
<Switch defaultChecked label="Answer out-of-hours calls" />
<Switch label="Text the caller a booking confirmation" />
```

Controlled use pairs `checked` with `onChange`; the switch still renders fine without a handler.

```tsx
<Switch
  checked={smsConfirmations}
  onChange={setSmsConfirmations}
  label="Send SMS confirmations"
/>
```

`disabled` greys the whole control, label included. Without `label`, pass `aria-label` so the switch keeps an accessible name. Other native `<button>` props pass through (`id`, `aria-describedby`, …).

A setting the owner cannot change gets `locked`: a lock and the words in place of the switch, never a greyed switch. The words are "Always on" unless `lockedLabel` says otherwise.

```tsx
<Switch locked label="Say it is an AI receptionist when asked" />
<Switch locked lockedLabel="Always off" label="Read card numbers back" />
```
