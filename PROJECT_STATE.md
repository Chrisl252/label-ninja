# Label Ninja current state

- 2026-12-31 HOMEPAGE ADS UNBLOCKED LIVE (Worker 267535d8-f0f1-4af6-bd02-0cdb21fa28d0; rollback = c4622861): the strict CSP on / blocked Adsterra since the ads were added 12-19. public/_headers opens / and /index.html; src/static.js now sets STRICT_CSP on /account and /reset, which are served from / and would inherit the open one. Judge Social Bar impressions 2027-01-14 (baseline 230 imps / $4.32 for 12-17..12-30).
- 2026-12-30 CONVERTER ON 3 MORE GUIDES LIVE (Worker fff07491-6d21-49c2-adeb-0f3ab0b0cdc0; rollback = b2ed757d): eBay, UPS and USPS label guides now have the 4x6 converter at the top (same URLs, new titles). Tested with the built-in sample only, not real carrier labels. Baseline 28d to 12-28: eBay 176 impr/2 clicks pos 10.7, UPS 83/0 pos 12.6, USPS 47/0 pos 15.3. Judge 2027-01-13. crop-shipping-label-to-4x6 and poshmark-mercari guides still have duplicated body/main tags.
- 2026-12-27 COMBINE LABELS PAGE LIVE (commit 34e7079, Worker b2ed757d-6995-455b-a013-adcbd4ec6e2e; rollback = 7f3424f2): /combine-shipping-labels. Crop fix: label-sized pages are kept whole (pagesize.js). Not tested with real marketplace labels; a borderless label on a letter page can still crop too tight.
- 2026-12-27 AMAZON RETURN TOOL LIVE (commit 5a9daa5, Worker 7f3424f2-0bf0-45f2-850b-7471ddf13ae6; rollback = d9227558): /guides/print-amazon-return-label-4x6 now has the 4x6 converter at the top (same URL). Not tested with a real Amazon return PDF. Next: split FNSKU sheets, Vinted/Depop. Re-check GA4/GSC ~2027-01-10. The older app.js + filename.js changes were committed in 34e7079.
- 2026-11-13 CONVERT3 LIVE (branch lane/convert3-20261112, commit b6c4b5f, Worker 454acdb3-c739-40d4-a599-2caa7b4c95e3; rollback = 9163d9f8): two new guides, /guides/whatnot-label-stock and /guides/whatnot-sorting-labels-not-printing, every Whatnot fact sourced from help.whatnot.com (read via the public help-center JSON API, the HTML pages 403 to fetchers). Label size guide now has the confirmed path Shipments > Sidebar > Default Label Options plus regenerate steps; FAQ + FAQPage JSON-LD on the size guide, printers guide and both new guides; /whatnot-labels no longer says Sorting Labels is a beta (Whatnot dropped that wording). Sitemap 13 URLs. npm test, affiliates release gate, wrangler dry-run green; production canary not run. The two "export job ... failed (Error)" lines in npm test are intentional fault-injection in scripts/test-launch.mjs, not a bug. Re-read GSC around 12-10.
- 2026-11-12 CONVERT PASS LIVE (commit 654077c, Worker 9163d9f8-373b-4146-b025-225276b38ab4; rollback = previous version 93a5522): query-matched titles/H1/meta on 4 pages, no new pages. Whatnot guide is now "How to Change Whatnot Label Size to 4x6 (Fix Tiny Labels)" with the answer first (URL unchanged); /whatnot-labels, /shipping-label-to-4x6 and the printers guide titles lead with the search phrase, all under 60 chars; hub anchors + sitemap lastmod updated. npm test + affiliates release gate green. Re-read GSC around 12-10. Master is NOT an ancestor of this lane, so it was not fast-forwarded.

- 2026-11-02 LOOSE ENDS CLOSED: (1) lane pushed to origin (05658ab..7dd3c9c), tree clean. (2) Adsterra loader v2 was already committed in b268885 (the 10-25 "uncommitted" line below is stale). (3) Worker tail VERIFIED: `wrangler tail label-ninja` caught 6/6 probe requests, all outcome ok, 0 exceptions (/, guide, converter, /api/health 200; unknown paths 404 as designed). (4) design/redesign-20261005/ + scratch/ are gitignored local-only. Still open: the SEO_STRATEGY.md briefs (next = Whatnot label stock guide) and a CTR rewrite of the Whatnot guide title (482 impr / 1 click in 28d); both need a Ready Check before going live.

- 2026-10-30 GA4 G-PCRCH56PCP in code: gtag snippet in all 12 public/*.html heads; strict CSP paths in public/_headers extended (GTM script-src, google-analytics img/connect); contract test allows the gtag src; Worker 91515030-0c0b-4d57-ba4a-2e14a6574bd6. Ads unchanged.

- 2026-10-26 TASTE REDESIGN LIVE (Worker 09afc04c-ad89-4f81-a048-1238a5785a26; rollback b7eb4353-a631-45b0-b0b1-b88cdea0dafc; CSS backup backups/css-bak-20261026-taste). CSS-only restyle on the same stack: cool paper palette + black printer-cavity hero, Barlow Condensed caps + Plex (JetBrains Mono dropped), no dashed rules/shadows, new flat favicon/icons (label with orange slash), Zebra LP 2824 photo (CC BY-SA, credited on page). Inspector home 10 FAIL/8 WARN -> 5/6. Cache-bust ?v=taste-20261026a. npm test green. No content/route/ads/pricing change.

- 2026-10-25 ADS: `public/js/adsterra.js` = loader v2 (Popunder once/24h) on the content pages that already carried the tag (privacy/terms/whatnot/shipping-label); home/studio/account still ad-free by design. Deployed; uncommitted in this lane.

- 2026-11-30 FLEET COMMITTED, NOT DEPLOYED: commit 0672bb4 on lane/site-improve-20261004-labelninja (10 new guides, sitemap, GA4 analytics.js, adsterra.js popunder uncapped). Held because wrangler would also ship uncommitted co-worker files public/js/label-crop/app.js, filename.js and public/aded326480f512fa39e6190f2edebe04.txt. Deploy from lane-seo-20261126 once those are committed or accepted: npm run deploy. Rollback = previous Worker version via wrangler versions list.

## Start here (2026-10-05, Packing Bench live; Worker tail unverified)

- LIVE: Packing Bench commit 2d78018eff0890e4622b6382536296b4a251d8d8, Worker b7eb4353-a631-45b0-b0b1-b88cdea0dafc, on https://label-ninja.com and www. Approved release 2d78018 is synced to origin/lane/site-improve-20261004-labelninja (github-source-push.log); no master push/merge/PR.
- Canonical source: C:\Code\label-ninja.com\lane-site-improve-20261004; branch lane/site-improve-20261004-labelninja. Release checkout: backups/packing-release-20261005/release-checkout (detached, clean).
- Chris approved the exact v2 deploy/site registration and then explicitly authorized “No” for the audience declaration covering all three listed properties. Associates confirm succeeded; reloaded saved list includes all three in store discountd0247-20. Config websiteListed:true; eleven-link release gate passed.
- Release input preserves all 120 protected frozen rows; config/affiliates.json is the sole approved metadata exception. Source and isolated release hashes match; raw frozen bytes preserved.
- Deploy exit 0: 96 assets (83 uploaded / 13 existing), 977.15 KiB / gzip 244.57 KiB, startup 22ms; DB/ASSETS/APP_ORIGIN, existing apex/www and */15 cleanup schedule.
- Live verification passes: 101 GET checks / 96 served asset SHA-256 matches, 15 launch checks and 31 route GET checks. Two deployment-control files are local-only hashes.
- Production canary passes 17 checks: register/sign-in, replay, exact 3/200-page 288x432pt PDFs, synthetic project lifecycle and sign-out; no payment/email or customer-account change.
- Synthetic footprint: ln-release+20261005225131@bisket.com; two expiring PDFs remain, its one project deleted, final sign-out. Do not expose generated credentials.
- Live Chrome: desktop 1902 x 902 has correct versioned entry, no overflow/runtime errors; phone 390 x 844 home/editor/converter each has one H1/no overflow. Corrected stock names, fanfold filter 3/6 → reset 6 and Rollo two-printer comparison pass. live-browser-final.json records runtimeLogEntries:[]; normal viewport restored and reviewed public home left visible. Owner session/content unchanged.
- Recovery: rollback Worker 1f8eb5e4-8713-47ca-bbbd-579f3d62a450; immediate pre-deploy D1 bookmark 00000bf1-00000000-000050fb-4443b3e89188447ff7bd7b371a8e9d1f supersedes earlier bef bookmark. No pending/applied migration for this release; preserve newer data on rollback.
- Everything stays free; studio exports need a free account, cropper stays local, ads OFF. Physical print/scan acceptance and recovery-email/capacity checks remain unperformed product limits.
- Worker traffic is 100% (deployments-after.log; deployment 2026-10-05T22:50:45.722Z). Tail UNVERIFIED: no event sample; correction rejected by automatic review under one-attempt boundary rule. No retry; optional follow-up requires authority. Next separate brick: SEO content; seven briefs remain unpublished.

Canonical receipt: DEPLOYMENT_PACKING_2D78018.md. Raw evidence: backups/packing-release-20261005/. Module map: ARCHITECTURE.md; procedures: RUNBOOKS.md.

## History

### Earlier October 5 direction-review snapshot (superseded by approved implementation)

- Active source: C:\Code\label-ninja.com\lane-site-improve-20261004, branch lane/site-improve-20261004-labelninja, base 379fb71; uncommitted candidate changes. Former label-ninja checkout was deleted by Chris October 1; preserve lane-free-20261001 and its unrelated dirty PROJECT_STATE.md.
- Chris requested a full tool-first redesign. His attached brief explicitly gates implementation on approval of 2–3 directions. Audit and Packing Bench / Cut Line / Dispatch Desk mockups are in design/redesign-20261005/; review board http://127.0.0.1:8809/index.html, opened in Chrome. Packing Bench recommended; direction NOT approved.
- All 87 public assets still match the frozen affiliate candidate. No production source, output, URL or affiliate-config change in this design slice. 24 mockup shots cover desktop/mobile and light/dark; ten live baseline shots and ten-page source SEO metadata saved. Default-state text contrast and mockup interaction/viewport checks passed; Lighthouse/full WCAG/output acceptance remain unmeasured.
- Product remains free; studio export needs a free account; cropper is local/no account. Ads OFF. No API, auth, export, database schema, CSP or payment changes in this brick.
- Chris authorized appropriate affiliate links and new-page ideas October 5. Local candidate: six existing printer links tagged + five supply links, same-section disclosures and privacy/terms updates. Manufacturer support links stay ordinary.
- Amazon tag discountd0247-20 verified in signed-in Chrome October 5. Label Ninja is NOT listed in that selected store's website list. No account changes made; registration and deployment require approval.
- npm test passes (builders, DOM contract, 52 launch, 129 Whatnot, 79 routing, affiliate audit 11 links); cropper 23 tests pass. HTTP gate passes with local DB healthy and security headers. Worker dry run passes with DB/ASSETS. Release affiliate gate intentionally fails on missing site registration.
- Chrome: tagged anchors/disclosures checked; home, Whatnot and converter fit a 355 CSS-pixel phone viewport without page overflow. Supply-checklist hash opens guides and its heading clears sticky navigation. Existing reset view renders with a fake local token; no reset submitted.
- Exact preview: http://127.0.0.1:8797/#best-label-printers (local Wrangler PID 2704, local D1 migrations only). Backups/logs and frozen public asset hashes: backups/affiliate-20261005/. Temporary Wrangler registry is kept there to avoid sandbox writes to shared user config.
- Next Chris action: choose the redesign direction; agent then implements reviewable slices from the attached brief. Associates registration and final-candidate deployment remain separate pending approvals; no account change, push or deploy yet.
- New page briefs: SEO_STRATEGY.md lists seven; start with Whatnot label stock, then native Sorting Labels not printing. Briefs are not public URLs or sitemap entries.
- GSC September 6–October 3: 14 clicks/221 impressions, Whatnot tool 7/94. Guides hub/eBay/Amazon return guides unknown to Google; improve discovery before broad shipping expansion. Traffic is not affiliate purchase evidence.
- Last recorded v2 release October 1: source ab63404, Worker 1f8eb5e4-8713-47ca-bbbd-579f3d62a450. Re-read actual Cloudflare version before release; older paid receipts below are historical.
- Real article paths are static HTML assets. Add only SPA deep links (/account,/reset) to SPA_PATHS.

Module map: ARCHITECTURE.md. Procedures: RUNBOOKS.md. Evidence: LAUNCH_READINESS.md. Backlog: BACKLOG.md.

### Previous start here (2026-09-06; deployment evidence Sep 7 UTC)

- LIVE: approved upgrade-flow repair ceb6a67b6dfa8fe3634b53fa0d1fbfe7d091c877, Worker eacac403-fbac-4484-bd6f-24398f2232cf, on label-ninja.com and www. Receipt: DEPLOYMENT_UPGRADE_CEB6A67.md.
- Preserves the already-live Whatnot feature from 79842db. Paywall opens pricing in the same document; return restores the same tool and draft; pricing shows actual allowance and focuses the offer on deliberate entry.
- Both domains: all 41 public file hashes match approved source; route/header/DB/offer gates pass. Live synthetic account/PDF/project canary passes 17/17; sanitized health/pricing tail: two ok outcomes, zero exceptions.
- Live browser: SHIP-21 through SHIP-75 on 3x2 stock survives pricing -> return; 55 labels / 1 PDF batch, no warnings/errors. No mutation of the owner's account.
- Offer unchanged: 10 PDF batches TOTAL, then $9.99 USD/month. Production pricing remains configured:false, mode:test; --require-live-billing correctly fails. Payment/recovery setup is the next revenue brick.
- Release gate: 61 builders, DOM contract, 60 launch, 87 Whatnot and 25 upgrade checks pass. Earlier local runtime, real D1/PDF/quota integration and phone UI checks passed. No post-approval product edits.
- Clean isolated release: backups/release-upgrade-20260907. Exact reviewed bytes retained across Git newline normalization. Worker bundle 995.30 KiB / gzip 248.99 KiB; startup 31 ms; existing DB/ASSETS/APP_ORIGIN and cleanup schedule.
- Rollback target: Whatnot Worker 99bd8c27-c9e0-479d-b418-08727ff37aa3. Pre-release D1 bookmark: 00000072-00000000-000050df-86835d5328f34df70c38e7fd61fec466. No migrations pending or applied.
- Canary footprint: ln-release+20260907053132@bisket.com, two expiring PDFs, 8 batches remaining; its synthetic project deleted. No payment/email or customer record change.
- No provider credentials, pricing, hosting plan, DNS or GitHub push changed. Saved projects remain necessary for durable drafts across full reload/external checkout.
- Earlier Stripe handoff records an owner identity/payout task and exposed test key; this release did not recheck the dashboard. Do not ask for the previously nonexistent credential file or copy old keys.
- Other paid-launch gates: recovery delivery, real checkout/webhook/portal lifecycle, key rotation, operations/capacity, terms review and physical Rollo/tiny-stock acceptance.
- Preserve prior release worktrees, DEPLOYMENT_WHATNOT_79842db.md, public/_preview-tools.html and unrelated scratch files. Canonical source remains C:\Code\label-ninja.

## 2026-10-30 privacy fix
/privacy: removed AdSense statements, added GA disclosure + Adsterra popunder wording. Worker f59b0703.
