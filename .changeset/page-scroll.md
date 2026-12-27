---
"@throwbackui/react": patch
---

The page scrolls on when the pointer is over a Prompt Input, Scroll Area, Message Scroller, Command or Sidebar that can't scroll any further. These boxes stopped it before, in Chrome even when they had nothing to scroll. For a chat that fills the screen, `overscroll-contain` on MessageScrollerViewport brings the old behavior back.
