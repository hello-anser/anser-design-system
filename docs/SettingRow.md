---
category: Layout
---

# SettingRow

A setting's row, as the Settings and Call settings boards draw them: the `title` (15px at 600) over an optional `note` (13px in the secondary colour, wrapping) on the left, then on the right an optional read-only `state` (13px, secondary, right-aligned, at most half the row, wrapping before the words do) and an optional control passed as children (a `Switch`, a `Button`, a link), which never shrinks. The default `line` tone is at least 52px tall with a 1px line under it. `tone="inset"` is the row inside Record calls' well (padding 14px 16px, top-aligned); `tone="plain"` is the Always on and On the way cards' row, words with no line, and `lead` puts a mark before the words, the Always on tick on a 32px tile. Every colour is a token; every other attribute (`id`, `data-…`) goes on the row.

Hold `inset` and `plain` rows in a `SettingList` of the same tone: a list, one row an item; `inset` draws the raised well with a line between rows, `plain` spaces rows 16px apart.

```tsx
<SettingRow title="Two-step sign-in" note="A code from your authenticator app every time you sign in.">
  <Switch aria-label="Two-step sign-in" checked />
</SettingRow>
<SettingRow title="Sean Doyle" note="sean@doyleplumbing.co.uk" state="Owner" />
```

```tsx
<SettingList tone="inset">
  <SettingRow tone="inset" title="Callers are told at the start" note="“This call is recorded.” is said in every greeting while recording is on.">
    <Switch locked />
  </SettingRow>
  <SettingRow tone="inset" title="Delete it if a caller objects">
    <Switch aria-label="Delete it if a caller objects" />
  </SettingRow>
</SettingList>
```

```tsx
<SettingList tone="plain">
  <SettingRow tone="plain" lead={<Icon name="check" />} title="Safety checks" note="Every call is watched so it stays professional." />
  <SettingRow tone="plain" lead={<Icon name="check" />} title="Sticks to what you told it" note="It never makes up a price, a promise or a fact." />
</SettingList>
```
