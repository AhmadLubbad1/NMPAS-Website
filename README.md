# NMPAS — Academic Project Showcase

A standalone static project website and interactive adaptation of the original NMPAS interface. No Python server, Tailscale, external API, trained-model binary, or original private invitation is required.

## Preview
Extract the archive and open `index.html` in a browser. For hosting, upload the extracted files and folders (not the ZIP) to the root of a dedicated repository. On GitHub Pages, use **Settings → Pages → Deploy from a branch → main → / (root)**. GitHub Free supports Pages for public repositories; keep the staging repository private until publication permissions have been obtained. No video is required.

## Demonstration scope
- 168 synthetic demo records and 157 abnormal predictions precomputed using the original Random Forest model and synthetic input file. The browser does not execute the model or write any history.
- Original custom held-out evaluation metrics. Benchmark performance is summarized on the project website; raw external datasets are not included.
- ICMP chart and sample statistics are illustrative only. The connection-test button displays example results from a captured original session; no network measurements are performed.
- Interface navigation, device filtering, themes, Pingy and model visualizations are intended to operate locally in the browser. Administrative actions are disabled; service worker registration is disabled for this static adaptation.
- Original screenshots are included for review. University logos appearing in captured screenshots and team attribution require appropriate publication permission. No original poster or private QR is included.

## Verification status
Static file references and JavaScript syntax checked. Model inference was run to generate the bundled predictions. Browser execution could not be verified in the authoring environment because the browser blocked local navigation (ERR_BLOCKED_BY_ADMINISTRATOR). Review visually on desktop and mobile before publishing.

The source code of the full application remains in its separate repository. No open-source license is granted by this package. Confirm team, university, and applicable third-party permissions before publishing any assets or code.
