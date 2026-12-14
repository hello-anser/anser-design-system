---
category: Data display
---

# Avatar

A person's initials in a circle on the sunken surface, as the AdminTeam board draws each member of the team: 36px by default, the letters at 13px and 600 in the words colour. It is hidden from a screen reader, so always set the person's name beside it. The caller works out the initials.

```tsx
<span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
  <Avatar initials="SD" />
  <strong>Sean Doyle</strong>
</span>
```

```tsx
<Avatar initials="AA" size={44} />
```
