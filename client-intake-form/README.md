# SafeX Solutions — Week 2 Client Intake & Lead Form

A responsive, accessible multi-step lead intake form upgraded from the Week 1 SafeX internship module.

## Week 2 Features

- Real backend submission through **Formspree**
- Three-step flow: Contact → Service → Message
- Progress indicator with percentage
- Client-side validation and accessible inline errors
- Honeypot spam protection
- Successful submission confirmation screen
- Responsive mobile-first layout
- SafeX branding with logo placeholder, dark/neon visual system and clean typography
- Semantic HTML, keyboard focus states and reduced-motion support
- SEO meta description and mobile viewport configuration

The original Week 1 form already used semantic HTML, custom CSS and Vanilla JavaScript validation, including `aria-describedby`, live errors and programmatic focus. This Week 2 version keeps that foundation and adds the backend/multi-step/business requirements.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Formspree
- Git / GitHub
- Vercel or Netlify for deployment
- Chrome Lighthouse for audits

## Setup

1. Create a free Formspree account and create a new form.
2. Copy the Formspree endpoint, for example `https://formspree.io/f/your-id`.
3. Open `script.js`.
4. Replace:

   `const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';`

   with your real Formspree endpoint.
5. Open `index.html` using VS Code Live Server or deploy the folder to Vercel/Netlify.

## Test Locally

No npm installation is required.

- Open the project in VS Code.
- Start Live Server, or open `index.html` in a modern browser.
- Test empty fields and invalid email values.
- Move through all three steps.
- Submit a valid request after configuring Formspree.
- Confirm the submission appears in the Formspree dashboard/email notification.
- Test the honeypot by populating the hidden `website` field manually; the submission should be ignored.

## Email Confirmation

Formspree can send submission notifications. A branded automatic confirmation/reply to the client depends on the Formspree plan/features available to the account. If the internship requires a direct autoresponse email, enable Formspree's autoresponder for the configured form and set the email field as the reply-to/contact field.

## Deployment

### Vercel

Import the GitHub repository into Vercel and deploy the project as a static site.

### Netlify

Drag the `client-intake-form` folder into Netlify Drop, or connect the GitHub repository.

Before deployment, make sure the real Formspree endpoint is present in `script.js`.

## Lighthouse QA

Run Chrome DevTools → Lighthouse against the deployed URL in both mobile and desktop modes.

Target:

- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

Do not claim the target is achieved until Lighthouse has actually been run on the final deployed build.

## Browser QA Checklist

- Chrome: multi-step navigation, validation, submission, responsive layout
- Firefox: form controls, focus states, submission
- Mobile Safari: viewport, tap targets, select/textarea behavior and submission

## Project Structure

```text
client-intake-form/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Business Asset

The Week 2 deliverable also includes an outreach email, LinkedIn announcement and 60–90 second demo script that SafeX can reuse for client acquisition.
