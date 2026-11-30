# Take Care IT Support Website

A responsive React and Vite website for Take Care IT Support, built for IT support and infrastructure enquiries in Coimbatore.

## Stack

- React 19
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React

## Local development

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Business configuration

Update public business details in `src/config/businessConfig.js`:

- Primary and secondary phone numbers
- WhatsApp number (include the country code, for example `919876543210`)
- Email address
- Website domain
- Working hours
- Google Maps URL
- Instagram, Facebook and LinkedIn URLs

Do not publish personal phone numbers until the business owner confirms them. Empty phone, WhatsApp and social values are intentionally hidden until configured.

## Netlify deployment

### GitHub integration

1. Push this project to a GitHub repository.
2. Create a new Netlify site and choose **Add new project → Import an existing project**.
3. Select the repository.
4. Netlify uses `netlify.toml` with the build command `npm run build` and publish directory `dist`.
5. Deploy the site.

### Drag-and-drop

1. Run `npm run build`.
2. Upload the generated `dist` folder in the Netlify dashboard.

The included redirect sends every route to `index.html`, enabling direct navigation and page refreshes.

## Netlify Forms

The contact form is configured with Netlify Forms:

- Form name: `it-support-enquiry`
- In Netlify, open **Forms** after the first production deployment.
- Submit a test entry once so Netlify registers and records the form.
- The form is protected by a hidden honeypot field.

For production domains, update the website URL in `businessConfig.js`, `index.html`, `public/robots.txt`, `public/sitemap.xml`, and structured data as needed.

## Remaining setup

- Confirm and add public phone numbers.
- Confirm and add the WhatsApp number.
- Confirm the public email address if different from the placeholder.
- Add real social profile URLs.
- Replace placeholder team avatars with approved photos.
- Replace the placeholder website domain and canonical URLs after purchasing the domain.
