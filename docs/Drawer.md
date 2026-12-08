---
category: Overlay
---

# Drawer

A side sheet from the right edge over a scrim, 520px wide (the whole screen on a phone): a heading and one sentence, a close button, the fields, and Cancel and Save at the foot. It opens from a row that has several settings behind it; a single question is a `Modal`. Rendered in place, with no portal, and it renders nothing while `open` is false.

```tsx
<Drawer
  open={open}
  onClose={() => setOpen(false)}
  title="Angry caller"
  description="How your receptionist handles a caller who is angry or upset."
  footer={
    <>
      <Button variant="neutral" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="primary" type="submit" form="angry-caller">Save</Button>
    </>
  }
>
  <Switch label="Rule active" checked={false} />
</Drawer>
```
