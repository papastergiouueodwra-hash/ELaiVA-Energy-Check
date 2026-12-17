# ELåiVA Energy Check

A standalone lead-generation landing page for ELåiVA — T&S COMPANY.

## Files
- `index.html` — Greek landing page and two-step energy enquiry form
- `styles.css` — responsive visual system (soft pink, white, charcoal)
- `app.js` — form validation, navigation and reveal animations
- `privacy.html` — initial privacy information page (requires legal completion)

## Important: lead submission is not live yet
The form intentionally does **not** save leads in browser storage or pretend that a submission succeeded. Before launch:
1. Create a production backend (recommended: Supabase with a server-side Edge Function).
2. Validate and sanitize input server-side; protect the endpoint with rate limiting and spam controls.
3. Set `LEADS_API_URL` in `app.js` to the deployed endpoint.
4. Configure database access policies so public visitors can submit only through the protected endpoint and cannot read leads.
5. Complete the privacy notice with the controller's full legal details, retention period, recipients/processors and data-subject contact process. Have it reviewed for GDPR and Greek electronic-communications/marketing requirements.

Do not put Supabase service-role keys or other secrets in frontend files.

## Deploy
This is a static site and can be deployed with GitHub Pages, Vercel or Netlify. For GitHub Pages, enable Pages from the repository's `main` branch / root folder.

## Contact
info@elaiva.site
