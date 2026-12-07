---
category: Patterns
---

# StateCard

A screen's empty or failed state, as the canvas's States board draws it: an icon, a title, one sentence and up to two actions. `empty` is the grey card lifted by the system's one shadow (a border in dark), with its icon in a 48px tile. `failed` is outlined in the danger colour and says what failed in words after a dot, never by colour alone. More than two actions throws: a state card asks for one thing, two at most.

```tsx
<StateCard
  variant="empty"
  icon={<PhoneIcon />}
  title="No calls yet"
  actions={<Button variant="primary">Ring your number</Button>}
>
  Nothing has come in since you switched on. Ring your own number to check it is forwarding.
</StateCard>
```

```tsx
<StateCard
  variant="failed"
  status="Handover failed"
  title="We could not reach you"
  actions={[
    <Button key="check" variant="neutral">Check the number</Button>,
    <a key="call" href="/app/calls">See the call</a>,
  ]}
>
  We could not reach you at 07700 900461, so the caller was told you would ring back. Check the number on your handover settings.
</StateCard>
```
