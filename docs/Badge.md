---
category: Data display
---

# Badge

A label that only tells you something. It never has an outline, so it is never mistaken for a button. Each tone means one thing:

| Tone        | For                                                   |
| ----------- | ----------------------------------------------------- |
| `booked`    | A booking made                                        |
| `answered`  | A question answered                                   |
| `missed`    | A call missed                                         |
| `quiet`     | Handed over, message taken, coming soon (the default) |
| `needs-you` | The one thing the owner has to do                     |

`dot` adds a leading 7px dot in the label's own colour, for lists of calls.

`size="sm"` is the compact pill (`2px 10px`, no fixed height) for a label that sits on a line of text, such as a fact that needs the owner; the default is the 28px pill.

```tsx
<Badge tone="booked" dot>Booked, Wed 8:30am</Badge>
<Badge tone="answered" dot>Question answered</Badge>
<Badge tone="quiet" dot>Handed over</Badge>
<Badge tone="needs-you">Needs you</Badge>
<Badge tone="needs-you" size="sm">Needs you</Badge>
```

The tones before BO-784 (`neutral`, `steel`, `green`, `red`, `amber`, `navy`) still work, and render as `quiet`, `quiet`, `booked`, `missed`, `answered` and `needs-you`. Write new code with the new names. All native `<span>` props pass through.
