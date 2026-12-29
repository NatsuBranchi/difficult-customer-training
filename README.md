# Difficult Customer Training

A playable exercise for people who deal with the public. You stand at a shop's collection desk, three difficult customers arrive, and you choose every sentence. Their anger rises or falls, and at the end you see which words helped, which ones made it worse and what to say instead.

![The first customer: a father collecting a cot, four possible answers and an anger meter](media/first-customer.jpg)

**[Play it in your browser](https://natsubranchi.github.io/difficult-customer-training/app/)**. It has sound, some shouting and one spoken threat. Nobody is hurt, and you can leave at any time.

## Why it is useful

Without practice, the first difficult customer is a real one. Here someone new can get it wrong, see the effect of their words and try again before meeting anybody.

**All four answers sound reasonable.** That is the point: what calms one person provokes another who is already shouting. The third customer teaches something different, when to stop talking and leave.

## Play it

Or download it and open `app/index.html`. Nothing to install, no network needed.

- `?customer=1`, `2` or `3` opens one customer directly
- `?lang=it` plays the Italian version

## Test it

Node 20 or later, a few seconds:

```sh
node --test
```

The tests walk every path of every conversation. They check that each one ends, that the right words calm the person down, that guessing rarely works, and that the right answer never gives itself away by its length. One more test checks that the Italian version changes the words and never the scores.

## Where things are

| Part | File |
|---|---|
| Conversations, rules and sources | `app/talk.js` |
| Italian words | `app/it.js` |
| Screens and sound | `app/ui.js`, `app/style.css`, `app/sound.js` |

## How it was made

The situations draw on surveys and interviews with shop workers, and the advice on guidance from the UK Health and Safety Executive; the sources are listed at the end of `app/talk.js`. Fixed rules decide every reaction and no text is generated while you play. Calm and anger are design choices, not measurements.

People, shop and orders are fictional. The pictures were generated on my own computer with FLUX.1 schnell, and only the face changes between moods. Font: Red Hat Display, SIL Open Font License. I designed the scenario and the rules, and built it with Claude Code.

Code: [MIT](LICENSE). Pictures, texts and fonts have different terms: see [ASSETS.md](ASSETS.md).
