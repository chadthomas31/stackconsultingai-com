# stackconsultingai.com: tracking and SEO setup
Updated 2026-12-02. No secrets in this file; keys live in Vercel and Bitwarden.

## Google Analytics 4
- Account "Stack Consulting AI" (a415675828), signed in as chad@stackconsultingai.com (Chrome authuser=2).
- Property 563487202, measurement ID G-K0SQK9DXZP.
- Code: app/layout.tsx (gtag), lib/analytics-client.ts (trackEvent sends gtag('event') with transport_type beacon), components/ConversionTracker.tsx.
- Events sent: phone_click, book_consultation_click, sms_click, email_click, contact_cta_click, ai_audit_request_click.
- Key events: phone_click and book_consultation_click confirmed arriving in Realtime 2026-12-02. TODO: star them in Admin > Data display > Events once they appear in Recent events (about 24h).
- Booking link: Google Calendar appointment page https://calendar.app.google/ETg6rLgxWWS855y9A (replaced Cal.com; CT 130 now unused).
- Testing note: Privoxy on the Mac blocks Google collection. Test from a phone and watch Reports > Realtime.

## Google Search Console
- Domain property sc-domain:stackconsultingai.com, owner chad@stackconsultingai.com.

## OpenSEO (self-hosted, https://seo.stackconsultingai.com)
- Project "Stack Consulting AI": 72771df5-5a85-4724-8371-ff09f2a5ad8c. Search Console and GA4 bound.
- SEO audit report (2026-12-02): https://seo.stackconsultingai.com/p/72771df5-5a85-4724-8371-ff09f2a5ad8c/reports

## Audit findings (2026-12-01/02)
1. Seven money pages were "unknown to Google": /services/ai-consulting-orange-county, -irvine, -newport-beach, -san-clemente, /services, /ai-receptionist, /services/ai-receptionist-for-hvac (plus business-automation-orange-county). OC and Irvine pages rewritten (PR #7). TODO (Chad): request indexing in Search Console for the rest and re-request OC and Irvine.
2. /services/ai-receptionist-orange-county: indexed, about 969 impressions, 0 clicks, avg position 13.8; #6 live for "ai receptionist orange county". Expanded via PR #7.
3. Costa Mesa page works (#4 live for "ai consultant costa mesa"); leave alone, use as the model.
4. Newport Beach page still about 90% the same text as Costa Mesa. TODO: rewrite.
5. Maintenance later: 29 long meta descriptions, 21 long titles, 11 duplicate H1s on stack-report posts, sitemap lastmod all April.
- Re-check indexing and rankings around 2026-12-16.

## Related merged work
PR #7 (city rewrites, analytics fix, hero fix, business email), PR #8 (Google Calendar booking), PR #9 (phone bottom-sheet call menu).
