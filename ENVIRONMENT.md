Setup Formspree to receive contact form messages by email:

1. Create a Formspree form at https://formspree.io/ and note the form ID (e.g. `f/xyz123`).
2. In your project root create a `.env` file with the following content:

VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId

3. Restart the dev server (Vite) so `import.meta.env` picks up the new variable.

Alternative: Use EmailJS or a small serverless function (Netlify Functions, Vercel Serverless) to forward messages to your email if you prefer not to use Formspree.
