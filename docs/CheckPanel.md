---
category: Patterns
---

# CheckPanel

A check that reports on its own, as the Getting live board draws the divert check while it waits: a status region (`role="status"`) on the sunken surface, 14px by 16px with a 12px radius, a mark beside a title, the words under it and at most one action. `mark` is `waiting` (the spinner), `done` (a 40px circle in the booked green with a tick in the surface colour) or `late` (a 40px circle on the missed wash with the alert in the missed text colour); the DivertHelpers board draws those two marks. The glyph is hidden from a screen reader, so the title always says what the mark shows. A list in the words is indented 18px, 4px between items. `action` takes one action; given more, in an array or in a fragment, only the first is drawn. Extra attributes, such as `data-check`, go on the root; a `role` is not among them, so the panel is always a status region, even when an untyped caller hands one in.

The two boards draw the check differently: Getting live as this compact grey panel, DivertHelpers as a white card with a line, more padding and a larger title. This component is the Getting live form, which is the one the app draws.

```tsx
<CheckPanel mark="waiting" title="Waiting for your test call" data-check="waiting">
  <span>Ring your own number from another phone. This turns green by itself when your receptionist answers.</span>
</CheckPanel>
```

```tsx
<CheckPanel
  mark="done"
  title="Your receptionist answered"
  action={<a className="anser-btn anser-btn--neutral anser-btn--sm" href="/app/calls/42">Listen to that call</a>}
>
  <span>It answered a call to your Anser number at 10:42 today.</span>
</CheckPanel>
```

```tsx
<CheckPanel mark="late" title="No call has reached Anser yet" action={<a className="anser-btn anser-btn--neutral anser-btn--sm" href="mailto:help@example.com">Get help</a>}>
  <span>Three things to try:</span>
  <ul>
    <li>Did your phone say the divert is on? If not, dial the code again.</li>
    <li>Ring from a different phone, not the one you diverted.</li>
    <li>On a landline or an office phone system, your provider sets the divert.</li>
  </ul>
</CheckPanel>
```
