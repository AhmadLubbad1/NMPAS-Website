# NMPAS · Network Monitoring and Performance Analysis System

**King Saud University · College of Applied Computer Sciences · 2026**

A device can reply to a ping while a user struggles to load a page. We built NMPAS to help operators check connectivity, review network performance records and see the measurements behind an alert.

[Project website](https://ahmadlubbad1.github.io/NMPAS-Website/) · [Interactive demo](https://ahmadlubbad1.github.io/NMPAS-Website/demo/) · [Poster (PDF)](assets/nmpas-public-poster.pdf)

![Network overview from the original NMPAS application](assets/overview-dark.webp)

## Try the case from our poster

1. Replay the 55-second trace for simulated Device 06 on the homepage.
2. Select **55 s** and **Inspect record**. Throughput fell to **5.84 Mbps**, below the **9.28 Mbps** fifth percentile for normal training readings.
3. Compare the model prediction with the reference label and review the nine measurements. At **25 s** the model predicted normal even though throughput fell further. A single threshold cannot reproduce the classifier.
4. In **Alert center**, filter by device and predicted class. **Model laboratory** shows the separate held-out evaluation.

## Two independent workflows

- **Monitoring.** In the original application, the host sent ICMP probes to two fixed public targets. A separate browser check timed HTTPS requests to the project server through Tailscale Funnel. This measured response time, not download speed.
- **Analysis.** A Random Forest classified prepared or compatible uploaded records. Alerts paired abnormal predictions with confidence and up to four deviations from the normal training range. The live probes did not feed the classifier.

The original system used Python, scikit-learn, SQLite and a web dashboard. This repository hosts the static visitor experience. It replays **168 synthetic examples** with **157 abnormal predictions**, displays illustrative ICMP samples and shows an example HTTPS result. The browser runs no model, sends no probes and accepts no uploads. Theme and Pingy preferences stay in the browser.

## Evaluation

Random Forest performance on separate held-out tests.

| Dataset | Test records | Accuracy | Macro F1 | Abnormal recall |
| --- | ---: | ---: | ---: | ---: |
| Synthetic scenarios | 840 | 99.64% | 99.64% | 99.86% |
| CICIDS2017 subset | 11,881 | 80.94% | 80.34% | 62.72% |
| NSL-KDD filtered | 21,884 | 77.62% | 77.48% | 62.13% |

The synthetic experiment used seven classes and held out entire episodes. The two traffic benchmarks used binary labels. The model identified about 62% of abnormal benchmark records, which limits how far we can generalize from the simulated result.

## People

**Project team** · Ahmad Saleem Lubbad, Hisham Mousa Alkathiri, Yazeed Muter Alshammari, Abdullah Khaled Alshathry and Rakan Abdulaziz Almutairi.

**Supervisor** · Prof. Awais Mahmood

This edition of our team project is maintained by [Ahmad Saleem Lubbad](https://github.com/AhmadLubbad1) and builds on [Hisham Mousa Alkathiri’s original visitor website](https://github.com/HishamAlk/NMPAS-Website). This edition adds an interactive poster trace, direct links to record details, prediction filters and mobile navigation.

## Run locally

Open `index.html` or run `python -m http.server 8000 --bind 127.0.0.1` at the repository root and visit [localhost](http://127.0.0.1:8000/). No dependencies or build step are required. The GitHub Pages source is the root of `main`.

No open-source license is granted by this package.
