# TabUV privacy guide

## Control and scope

Iride is an illustration. You choose an experiment and press **Start experiment** or **Check states** before TabUV reads that experiment’s signals. Opening the guide, the technical notes, the product directory, the quiz or a simulation does not run an experiment. The stylesheet respects your reduced-motion setting throughout the interface.

TabUV uses no analytics, accounts, profile IDs, cookies or result persistence. It does not construct an identifier from different experiments. Results, predictions and quiz answers live only in the current page’s memory. **Reset** clears them and stops the current experiment. Reloading starts an empty session. A tab suspended or discarded by the browser can lose an experiment.

## What an experiment retains

- Visibility keeps a short sequence for the current page, at most three states per trial. A second sequence is retained only for an intentional comparison. The app does not inspect history or other tabs.
- Viewport width and the reported color preference use first and last readings. The appearance switch changes TabUV itself. Language, time zone and motion each use one value.
- The permission check queries status for camera, microphone, location, notifications and clipboard reading where supported. The app never requests the resource, reads the clipboard or invokes a permission prompt. Files and screen sharing remain unchecked examples. A denial may reflect a browser policy. Status availability varies by context. [MDN explains permission queries](https://developer.mozilla.org/en-US/docs/Web/API/Permissions/query).
- The interaction area counts clicks, scroll events and touch contacts. A single tap can count both as a contact and a click. No coordinates, paths, timestamps or typed content are retained.

Leaving a running test stops listeners. Late permission replies are ignored after a reset or cancellation. The app keeps the latest completed result for each exercise until replaced or cleared. If you share your screen or screenshots, other people may be able to read those results.

## Network and hosting

The production app loads its own static assets and sends no experiment results to a server. It loads no remote font, analytics script or external image. Its production policy blocks network connections from application scripts. The browser may cache static files normally. The single-file edition includes everything needed to run offline.

The provider of a hosted copy receives ordinary web requests when you load it. For instance, [GitHub Pages logs and retains visitors’ IP addresses for security](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). Opening an external reference is an explicit action that contacts another site. These references use no referrer and open separately. For offline use open the standalone `TabUV.html` without following external links.

Opening the UV Suite menu works offline. Choosing another tool follows a fixed link to GitHub Pages in a new tab. Your browser contacts the destination host without sending a referrer, your input or your results.

## Check for yourself

Open the production app in an isolated browser profile, open the Network panel and wait for the page to finish loading. Clear the panel, disconnect the network and try the eight experiments, including simulations. No new application requests are required. Inspect cookies, local storage and session storage before and after **Reset**. To verify offline reopening, close the tab and open the downloaded standalone file again.

