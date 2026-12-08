---
category: Navigation
---

# Tabs

A row of tabs that are links, each its own address (`?tab=answers`), so a tab can be bookmarked and works with no JavaScript. The current tab is ink with a 2px Anser Blue mark under it, the others grey. A count, when given, follows the words as "(4)".

```tsx
<Tabs label="Knowledge">
  <Tab href="?tab=questions" current count={4}>Questions to answer</Tab>
  <Tab href="?tab=answers" count={12}>Your answers</Tab>
  <Tab href="?tab=details">Business details</Tab>
  <Tab href="?tab=sources">Where it came from</Tab>
</Tabs>
```
