---
category: Forms
---

# VoiceCard

One voice to choose, as the Receptionist board's voice rows and the Voice library board's cards draw it: a 44px round ink play button, the voice's `name` at 14.5px/600 with its `age` beside it at 13px, a 13px `note` under them, and Choose as a link-blue underlined word in a 44px target. The `chosen` card is washed blue with a 2px Blue deep outline and says its `chosenLabel` ("In use" by default) where Choose stood. With `sample` false the play button is left out and `noSampleLabel` ("No sample") stands in its place; while `playing` the button draws a stop square and is named Stop. The card keeps no state: `onPlay` and `onChoose` are the caller's, and so is which card is chosen. Every colour is a token; every other attribute goes on the card.

Use it in a list or a grid of voices the owner listens to and picks one from. A choice of a few plain words is an `OptionCardGroup`.

```tsx
<VoiceCard name="Jacqueline" note="American, female, Young, Cartesia" chosen onPlay={toggle} />
<VoiceCard name="Willa" age="Middle Aged" note="British, female, Cartesia" onPlay={toggle} onChoose={() => choose('cartesia-Willa')} chooseLabel="Choose Willa, Cartesia" />
<VoiceCard name="Cleo" note="American, female, Cartesia" sample={false} onChoose={() => choose('cartesia-Cleo')} />
```
