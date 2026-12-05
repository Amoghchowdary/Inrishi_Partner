# INRISHI Partner V89

Production frontend for `https://partner.inrishi.in/`.

## V89 design direction
The public Partner Network now shares INRISHI V89's storytelling-first identity. The homepage anchors on **“The Art of Storytelling.”**, removes extra hero labels/chips, uses the validated V89 hero visual, and preserves a composed full-screen desktop/tablet hero. Stacking begins only at the small mobile breakpoint.

## Preserved Partner operations
This package keeps the V88 Partner production contracts for registration, mandatory login OTP, recovery OTP, Partner Portal access, lead creation, payment recording, lead conversion, earnings visibility, and encrypted Partner ↔ Admin chat. Backend remains Apps Script V65.

## Production checks
```bash
npm install
npm run verify:v89-story
npm run verify:v89-portal
npm run typecheck
npm run build
```

## Deployment
GitHub Pages workflow targets `partner.inrishi.in` and uses Partner GTM `GTM-NH8FPTZF`.
