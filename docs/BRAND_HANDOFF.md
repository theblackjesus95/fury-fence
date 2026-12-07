# Fury Fence branding review
Base: b6d6fb98bb569239eca8bb5c3dc1935b026271c3, existing modernization draft.

- Chris chose the second logo: round terminal posts and black/red FURY FENCE LTD lettering.
- The original PNG is retained in the private handoff. The approved responsive WebP copies in site/brand/ are used without recompression for the header and footer. A simple F mark is used for the small browser icon.
- The existing redesign's project photographs, services, quote flow, URL structure and Railway backend are unchanged. No leads were sent. No domain, mail, account, or production settings were modified.
- Review builds: use Node 22+, npm ci, npm run build -- --preview, and npm test. The local preview blocks live API access. Chris approved the redesign with the new logo and form layout for production on December 7, 2026.
- Handoff review: check the header at phone and desktop widths and confirm the logo is readable. Existing estimate-submission smoke test uses a mock backend only.

## December 7 · Contact and estimate layout revision

- Both forms now have a 960px centered column, shorter intro, larger inputs and labels, and single-column fields on small phones. Phone and email help sits below the form, not alongside it.
- The input names, required fields, estimate measurements, submit behavior and backend routes are unchanged. The offline review cannot submit a request.
