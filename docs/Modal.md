---
category: Overlay
---

# Modal

Centered dialog over a dark scrim, rendered in place — no portal, so it drops into any tree and shows statically from `open`. It is the canvas's dialog (`NumberModals`, `VoiceLibrary`): 32px of padding and 20px between its head, body and footer, a 24px `title` at the page's heading size, an optional `lede` under it (14.5px, secondary, 6px under the title) and, when `onClose` is given, a 44px Close button beside the title (an X at 20px, named by `closeLabel`, "Close" by default). The body is 14.5px; the footer's buttons sit 12px apart. One decision per modal: a `title` that asks the question, a short body, and a `footer` with a ghost dismiss beside the single action that answers it. The Close button, a click on the scrim and Escape call `onClose`; a dialog with no `onClose` draws no Close button and Escape does nothing. When `open` is false it renders nothing.

While open it holds the keyboard and the page: focus moves to the panel as it opens (the panel is focusable but not in the Tab order, so a control the caller focuses itself keeps focus), Tab from the last control goes to the first and Shift+Tab from the first to the last, focus that lands outside it comes back, the page behind does not scroll, and when it closes focus goes back to what had it before. With two open, only the newer answers Tab and Escape, and the page scrolls again only once both are closed. Don't add focus or Escape handling of your own around it. The logic is exported as pure functions (`modalTabTarget`, `modalClosesOnEscape`, `createModalStack`) for tests that run no DOM, and the hold itself as `holdOverlay`, which `Drawer` shares (through `holdOverlayWhileShown`, which holds only while the panel is drawn), with the same stack of open overlays (BO-987). `Modal` ships as a client component (`'use client'`), so a server component can draw it; it can pass no `onClose` from there.

```tsx
<Modal
  open={confirming}
  onClose={() => setConfirming(false)}
  title="Delete phone number?"
  width={400}
  footer={
    <>
      <Button variant="ghost" onClick={() => setConfirming(false)}>Cancel</Button>
      <Button variant="danger" onClick={deleteNumber}>Delete number</Button>
    </>
  }
>
  Callers dialling 0161 496 0724 will no longer reach Anser, and forwarding
  from your existing line stops immediately.
</Modal>
```

```tsx
<Modal
  open={choosing}
  onClose={() => setChoosing(false)}
  title="Choose a voice"
  lede="256 voices. Press play to hear a voice, then choose it."
  width={760}
  footer={<Button variant="primary">Use this voice</Button>}
>
  {/* the search, the filters and the voices */}
</Modal>
```

```tsx
<Modal
  open={editing}
  onClose={() => setEditing(false)}
  title="Reschedule booking"
  width={440}
  footer={
    <>
      <Button variant="ghost">Cancel</Button>
      <Button variant="neutral">Save changes</Button>
    </>
  }
>
  <div style={{ display: 'grid', gap: 14 }}>
    <Input label="Customer" defaultValue="Mrs Patel — leaking radiator" />
    <Input label="New time" mono defaultValue="Tue 14 Jul, 09:30" />
  </div>
</Modal>
```

`width` sets the dialog width in pixels (default 520, the canvas's) and is capped to the viewport. The dialog is the canvas's panel: no border, 20px corners, its surface and soft shadow from `--a-dialog-surface` and `--a-dialog-shadow` (white with `0 8px 24px` at 16% in light; ink-raised with a Mist-dark edge in dark, where no board draws a dialog and a shadow would not read), its body words in `--a-text-secondary`. Nested Inputs and Buttons sit on it as they do on any card.
