# TabUV

[**Open TabUV**](https://0x0dc.github.io/tabuv/) · [Download 0.1.0](https://github.com/0x0DC/tabuv/releases/tag/v0.1.0) · [Source code](https://github.com/0x0DC/tabuv) · [Project page](https://orbitadc.it/progetti/tabuv/) · [UV Suite](https://orbitadc.it/progetti/uv-suite/)

**You can see me. What can I see about you?**

Iride, an illustrated eye, guides you through eight browser experiments. Predict what a page can see, run a test, and compare the actual signal with a possible explanation. A separate line always describes what remains unknown. Select **EN** for English or **IT** for Italian.

TabUV belongs to **UV Suite by Orbita DC**. It runs independently, with no account, backend, tracking library or dependency on another suite app.

![Iride invites you to predict which signal a tab will receive](docs/iride.png)

## Try it in a minute

1. Open TabUV and choose **Put me to the test**. Predict what a web page learns when you switch tabs.
2. Select **Start experiment**, move to another tab and return.
3. Select **Show me the evidence**. If the browser reported a full transition, select **Compare two actions**, minimize the window and restore it. On a phone you can switch apps and come back.
4. Two different actions can send the same visibility sequence. The signal cannot reveal the destination. If your browser supplies no event, select **Finish experiment** to see that outcome. **Simulation** offers a clearly marked example.

**How it works** includes a short illustrated tab switch. With reduced motion enabled, the example is static. No animation requires a camera.

## Three paths

**Explorer** lets you visit any experiment in any order. **Technical** explains the implementation and browser differences, with optional links to MDN. **Education** presents ten fictional scenarios. It scores explicit answers and counts skips separately. The score measures quiz knowledge only.

| Experiment | Observable signal | What stays unknown |
| --- | --- | --- |
| [Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) | This document becoming hidden or visible | Destination and reason |
| [Window](https://developer.mozilla.org/en-US/docs/Web/API/Window/innerWidth) | Initial and final viewport width in CSS pixels | Physical display size |
| [Theme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) | Browser color scheme preference | Lighting or time of day |
| [Language](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/language) | One language tag | Birthplace |
| [Time zone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions) | Date formatter’s zone | Physical location |
| [Motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) | Reduced-motion preference | Reason for the preference |
| [Permissions](https://developer.mozilla.org/en-US/docs/Web/API/Permissions/query) | Queryable permission states | Whether a resource is in use |
| [Interactions](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) | Counts inside a dedicated test area | Intent or actions in other apps |

The **UV Suite** menu lists all five independent tools. Opening it shares no results.

## Run locally

If you have the built **TabUV.html**, open it directly in a modern browser. This single file includes all code, styles and illustrations. You can reopen it offline. On systems with restricted local HTML support, serve the built directory over local HTTP instead.

To build from source, use Node.js 24 and npm.

```sh
npm ci
npm test
npm run build
npm run preview
```

Open the loopback address printed by Vite. The preview serves `dist/index.html` and its relative assets. The same build also creates `dist/TabUV.html`, a standalone edition with a hash-based content security policy. If hosting on a static server, copy the contents of `dist/` together and preserve the asset paths. No server API is needed. Development mode uses `npm run dev` and Vite’s local development connection.

## Verification

```sh
npm run check
npx playwright install chromium firefox webkit
npm run test:e2e
```

Run the build first. The browser suite uses a dedicated loopback preview on port 4711, with isolated browser profiles. By default macOS uses the installed Chrome channel. Set `TABUV_CHROME=chromium` to use Playwright Chromium there instead. The tests cover the single-file edition, reset during pending checks, absent API support, browser preference changes, network isolation, keyboard and touch interaction, quiz scoring and automated accessibility checks.

The visibility tests feed controlled state transitions into the browser event listener. Headless tabs may all remain visible. Synthetic events and emulated touch do not establish device behavior. To validate a specific phone or tablet, try a real tab switch, app switch, orientation change, reduced motion and keyboard navigation. Then reset halfway through a running trial and confirm that no result returns. These checks complement automated tests.

## Project structure

- `src/observations.ts` handles short-lived listeners, guarded permission checks and separate fictional data.
- `src/lessons.ts` and `src/quiz.ts` hold bilingual lesson and classroom content.
- `src/art.ts` draws Iride using original SVG shapes. The styles respect reduced motion.
- `src/content.ts` and `src/main.ts` present observations and manage the in-memory session.
- `scripts/standalone.mjs` assembles the offline file from a Vite production build.

See [Privacy](PRIVACY.md) for the observation boundaries and hosting considerations. Released under the [MIT License](LICENSE).

## UV Suite repositories

[TextUV](https://github.com/0x0DC/textuv-inspector) · [TabUV](https://github.com/0x0DC/tabuv) · [LinkUV](https://github.com/0x0DC/linkuv) · [FileUV](https://github.com/0x0DC/fileuv) · [PhotoUV](https://github.com/0x0DC/photouv)

The tools work independently. The UV Suite menu opens the other apps in new tabs without passing your input or results.
