---
category: Data display
---

# DefinitionList

A definition list, as the boards draw a screen's facts (Home's plan, How it books, a call, a caller): a `dl` of `Definition`s on a two-column grid, each `label` in the secondary colour and its value, the children, in the ink (words, a link, a `Badge`, any node; `tabular` for figures that line up). The label column is as wide as the longest label (`auto 1fr`) unless `labelWidth` fixes it (`120px 1fr`, in pixels or any length); `fit="value"` is the value-first form (`1fr auto`), the values in a column at the right and each label kept on its line. `size` is 15 by default, or 13, or 17 (the value at 16px and its label at 14.5px); pairs are 10px apart (`rowGap={8}` on request) with 16px between a label and its value (`columnGap={12}`). Each `Definition` is a `dt` and a `dd` straight in the list, so every label lines up in one column. Every colour is a token; other attributes go on the list, or on a `Definition`'s value.

```tsx
<DefinitionList rowGap={8}>
  <Definition label="Extra minutes">On. 100 more at £29 if you run out, so it never stops answering</Definition>
  <Definition label="Lines">1 call at a time</Definition>
</DefinitionList>
```

```tsx
<DefinitionList labelWidth={120} size={17}>
  <Definition label="Reason">No hot water, boiler locked out with an F1 code</Definition>
  <Definition label="Address">14 Alcester Road, B13</Definition>
  <Definition label="Number" tabular>07700 900461</Definition>
</DefinitionList>
```

```tsx
<DefinitionList fit="value">
  <Definition label="Notice needed">2 hours</Definition>
  <Definition label="Gap between jobs">30 minutes</Definition>
  <Definition label="Furthest ahead">4 weeks</Definition>
</DefinitionList>
```
