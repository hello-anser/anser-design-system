---
category: Data display
---

# FactList

A fact list, as the Knowledge board draws a business's details: a `dl` of `Fact`s, 14px apart, each 12px clear of a 1px line under it and no line under the last. A `Fact` is its `label` (13px/600, in the secondary colour) with an optional `tag` at the end of the label's line saying how the fact stands (words, such as "Fixed", are drawn as the board's plain word, 13px/600 in the secondary colour; a node, such as a `Badge` for "Needs you", is drawn as it is), the value, its children, under them (14.5px, in the ink, any node: words, chips, a number), and an optional `source` under that (13px, secondary), saying where the fact came from, 4px apart. Each fact is a `dt` and its `dd`s in a `div`, in the order label, value, tag, source, so a screen reader reads the label and the value as a pair; the layout puts the tag on the label's line. Every colour is a token; every other attribute goes on the fact or the list.

```tsx
<FactList>
  <Fact label="Service area">Leeds, Bradford, Wakefield</Fact>
  <Fact label="Opening hours" source="Not found on your website: check this">Monday to Friday, 8am to 6pm</Fact>
  <Fact label="Gas emergency" tag="Fixed" source="Set by Anser for every gas business">
    Great Britain · <span className="anser-mono">0800 111 999</span>
  </Fact>
</FactList>
```

```tsx
<FactList aria-label="Business details">
  <Fact label="Services">
    <Badge>Boiler servicing</Badge> <Badge>Leak repairs</Badge> <Badge>Bathroom refits</Badge>
  </Fact>
  <Fact label="Callout fee">£60, taken off the job if you go ahead</Fact>
</FactList>
```
