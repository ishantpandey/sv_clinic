# SV Physiotherapist

A responsive React and Vite frontend for Dr. Jai Prakash Yadav’s clinic. The site uses Tailwind CSS, Lucide icons, Framer Motion, self-hosted fonts and optimized photographs derived from the supplied image collection.

## Run locally

Use Node 22.12 or newer. Run `npm ci`, then `npm run dev`. Run `npm test` for enquiry validation tests and `npm run build` for a static production bundle in `build/`. Serve the bundle with `npm run preview`. The relative Vite base supports subdirectory hosting.

## Appointment enquiries

Selecting a treatment pre-fills the appointment form. The patient reviews the enquiry before opening SMS or a configured WhatsApp chat, then sends it using their own app. No patient information is stored by the frontend. The website does not reserve appointments or imply that a message has been delivered. Phone contact remains available without a messaging app.

## Before launch

Configure verified details in [src/clinic.js](src/clinic.js):

- Confirm the clinic’s Google Place ID and exact entrance with the clinic. Set `googlePlaceId`, `mapEmbed` (the verified Google Maps embed URL), and `googleReviews` (the actual review listing). Without these, links and the map search by clinic name and full supplied address, not by verified coordinates.
- WhatsApp chat is enabled in the appointment and contact sections. To change the destination, set `whatsapp` to the confirmed international number using digits only. Clearing it hides WhatsApp without affecting phone or SMS contact.
- Enter confirmed opening `hours`, `qualifications`, `certifications`, `specializations` and approved `social` links (`{ label, url }`). Empty fields are not advertised.
- No aggregate rating or patient quotes are published. Verify any future review count and rating against the live listing before publication.
- Confirm image rights and patient permissions. The gallery illustrates treatment and equipment; add a verified clinic-interior photograph when available.
- Test external map and review links after deployment. The existing ECR workflow is separate from the static build; use a configured static host or the existing `npm run deploy` Pages command for static publishing.
