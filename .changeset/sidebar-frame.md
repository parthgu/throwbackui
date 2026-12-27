---
"@throwbackui/react": patch
---

To keep a Sidebar inside a part of the page, use `transform-gpu` on the provider instead of `contain-layout`. In Safari, its rows didn't react to the pointer after the page had scrolled. A Sidebar that is as tall as the window isn't affected.
