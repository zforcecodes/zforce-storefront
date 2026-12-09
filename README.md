# Zforce storefront

A lightweight, static storefront preview for Zforce Premium Balls, focused on leather-ball cricket.

## Run locally

From the project folder, run:

```powershell
python -m http.server 8000 --directory zforce-storefront
```

Then open `http://localhost:8000/`.

## Before publishing

- Add the actual ball models, specifications, availability, and prices when ready.
- WhatsApp enquiries are linked to `+91 80985 89020`; email enquiries go to `zforcesportz@gmail.com`.
- This static preview does not accept or process orders or payments.
- Publish the contents of `zforce-storefront` as the root of a GitHub Pages repository. The purchased domain is `zforcesportz.in` and is recorded in `CNAME`; configure its DNS records and GitHub Pages custom-domain settings before launch.

The supplied Zforce logo is available as transparent black (`assets/zforce-logo.png`) and gold (`assets/zforce-logo-gold.png`) PNGs. The ball illustrations use the centered gold badge and curved side stitching. The page uses externally hosted photography, so those images require an internet connection.
