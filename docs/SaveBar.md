---
category: Patterns
---

# SaveBar

The bar that appears above the dock when a screen has unsaved changes: the count ("1 change", "3 changes"), an undo button in the Missed colour that discards them, and Save. It renders nothing at zero, so a screen never shows a Save button with nothing to save. It is a status region, so the count is read out as it changes. The screen keeps the count; the bar only shows it.

```tsx
<SaveBar changes={1} onDiscard={putBack} onSave={save} />
```

```tsx
<SaveBar changes={2} saveLabel="Publish" onDiscard={putBack} onSave={publish} />
```

```tsx
<SaveBar
  changes={1}
  saving={false}
  message="Something went wrong on our side and nothing was saved. Try again in a minute."
  onDiscard={putBack}
  onSave={save}
/>
```

`saving` disables both buttons until the save answers. `message` is why the last save did not go through; the count stays, because nothing was saved.
