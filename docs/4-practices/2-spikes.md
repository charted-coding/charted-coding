---
title: Spikes
image: /img/social/practices/spikes.png
---

Sometimes we do not know enough to write a [design doc](/practices/design-doc). A library we'll be using is new to us, or we cannot tell which of two designs will hold.

So we spike first. A spike is throwaway code that answers a question.

- **One question**: "Can this library stream the response?" beats "Let's see how it goes."
- **A timebox**: when the time is up, we stop and share what we learned.
- **Never merged**: we keep the lessons, not the code.

Agents make spikes nearly free. An agent can spike for us, or try three routes side by side. What comes out is a short research note, and it feeds the design doc.

A spike is not a proof of concept. Most of the time, it is just a script that does something and measures the behavior, like making real calls to a backend to find its real limitations, or any discrepancy with its documentation. It is interesting to see how often we discover undocumented limits in the services and tools we use.
