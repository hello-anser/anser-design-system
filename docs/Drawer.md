---
category: Overlay
---

# Drawer

A side sheet from the right edge over a scrim, 520px wide (the whole screen on a phone): a heading and one sentence, a close button, the fields, and Cancel and Save at the foot. It opens from a row that has several settings behind it; a single question is a `Modal`. Rendered in place, with no portal, and it renders nothing while `open` is false.

While it is open it holds the keyboard and the page as `Modal` does: focus moves to the panel as it opens, Tab and Shift+Tab stay inside it, Escape calls `onClose` (as the close button and a click on the scrim do), the page behind does not scroll, and focus goes back to the row or button that opened it. A dialog opened over a drawer answers the keys first, and the page scrolls again only once both have closed. The hold is taken while the panel is drawn, so a drawer kept mounted open inside a wrapper the page hides until a button is pressed holds nothing while it is hidden.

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
