---
title: "Wenzhounese Input Method and Language Technology"
collection: portfolio
permalink: /portfolio/wenzhounese-input-method
date: 2025-01-01
---

## From a sound to a keystroke

A reader who knows how to say a word still needs to know what to type. In the [Rui’anese spelling guide](https://github.com/Ztang-Yit-Xiaang/Ruianese_Typing_Method#pinyin-policy), IPA `o` maps to `o`, while `ɔ` maps to `oe`. The keyboard distinguishes these sounds and accepts tone numbers from 1 to 8. Try the word for “person” below.

## Where dictionary entries come from

The [IPA recognition workflow](https://github.com/Ztang-Yit-Xiaang/Ruianese_Typing_Method/pull/2) separates reading a printed symbol from choosing how to spell it on a keyboard. The review step checks the initial, final and tone. Rime fields are then derived from those labels. A spelling correction can be made without changing what the source says.

The [Wenzhounese extension](https://github.com/Ztang-Yit-Xiaang/rime-wenzhounese-ruian-extension) builds on the existing Wenzhounese Rime project. It supports fuzzy spelling, pronunciation lookup and switching between traditional and simplified characters.

## Try the implemented keyboard

[Open the browser typing demo and installation guide](https://ztang-yit-xiaang.github.io/Ruianese_Typing_Method/). The public project includes Rime layouts with optional tone input. In the browser demo, typing `ssang` offers 人.

![Actual Ruianese browser demo: ssang offers 人](/images/ruianese-typing-demo.png)

Screenshot captured from the actual project website; this is not a mockup.
