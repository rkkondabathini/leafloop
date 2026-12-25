# LEAFLOOP

Three static websites (HTML, CSS, JavaScript; no build step).

| Folder | Site |
|---|---|
| `leafloop/` | Project showcase for the integrated hydroponic lettuce facility |
| `leafloop-setup/` | Book a hydroponic farm setup and staff training |
| `leafloop-fresh/` | Lettuce shop |

## Run locally

Run each in its own terminal from the repo root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 -d leafloop
python3 -m http.server 8001 --bind 127.0.0.1 -d leafloop-setup
python3 -m http.server 8002 --bind 127.0.0.1 -d leafloop-fresh
```

## Demo limitations

- Bookings and orders are saved only in the visitor's browser. There is no backend or payment.
- Prices, products, packages, delivery areas and calculator defaults are samples.
- Contact details and grower stories are empty; add them at the top of `leafloop-setup/main.js`.

## Presentations

Open `presentations/index.html` in a browser. Each deck has 18 slides and works offline.

Keys: arrows or space to move, `F` full screen, `N` speaker notes, `G` overview, `R` scroll view. To save as PDF, print from the browser.
