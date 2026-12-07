---
category: Data display
---

# StepList

Steps to a goal, as the canvas's Getting live board draws them: one framed list of rows, each a 32px mark (its number, or a green tick once done), its title and note, and its action at the end. The next step is washed blue; a step the screen ticks by itself shows a spinner beside its words. Which step is done is the screen's to say from a real read, never the list's. On a phone the action drops under the words.

```tsx
<StepList
  label="Steps to get live"
  steps={[
    { id: 'knowledge', title: 'Check what it knows', note: 'We read doyleplumbing.co.uk and filled in your services, area and hours.', status: 'done' },
    { id: 'divert', title: 'Divert your phone', note: 'Dial one short code from your mobile.', status: 'next', action: <Button size="sm">See the code</Button> },
    { id: 'ring', title: 'Ring it', note: 'Call your own number from another phone. We tick this off ourselves when your receptionist answers.', status: 'waiting', action: 'Waiting for your call' },
  ]}
/>
```
