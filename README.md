# Jeyapritha. S — Full Stack Developer Portfolio

A modern, responsive, animated personal portfolio website built using pure **HTML5**, **CSS3**, and **Vanilla JavaScript**—designed for **Full Stack Developer** internship and entry-level opportunities.

## Tech Stack

- **HTML5** (Semantic structure, SEO & Open Graph metadata, ARIA accessibility)
- **CSS3** (Custom properties, Flexbox/Grid, mobile-first media queries, lightweight animations, `prefers-reduced-motion`)
- **Vanilla JavaScript (ES6+)** (Navigation drawer, active section spy, typing animation, scroll reveal, back-to-top, form validation, and HTTP submission)
- **Zero external frameworks or libraries**

## Folder Structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── about-placeholder.svg
│   │   ├── profile-placeholder.svg
│   │   ├── project-1-placeholder.svg
│   │   └── project-2-placeholder.svg
│   └── icons/
│       ├── c.svg
│       ├── css.svg
│       ├── favicon.svg
│       ├── git.svg
│       ├── github.svg
│       ├── html.svg
│       ├── java.svg
│       ├── javascript.svg
│       ├── mysql.svg
│       └── python.svg
├── resume/
│   └── resume.pdf
└── README.md
```

## How to Run Locally

Because the site uses standard static files (`index.html`, `css/style.css`, `js/script.js`), you can run it locally in two ways:

1. **Using a local HTTP server (Recommended):**
   ```powershell
   cd C:\Users\Admin\.gemini\antigravity\scratch\portfolio
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

2. **Direct file preview:**
   Double-click `index.html` or open it in any modern browser. *(Note: testing contact form HTTP submissions works best over `http://localhost`.)*

## Customization Checklist

Update the remaining placeholders in `index.html` and replace placeholder assets:

1. **Profile & About Photos:** Replace `assets/images/profile-placeholder.svg` and `assets/images/about-placeholder.svg` with your real photos (and update the `src` paths in `index.html`).
2. **Academic Details (`#education`):** Replace `[Current Academic Year]`, `[Expected Graduation Year]`, and relevant coursework. *(Availability is already updated in About Me and Hero.)*
3. **Projects (`#projects`):** Update the project descriptions, replace `assets/images/project-1-placeholder.svg` / `project-2-placeholder.svg` with real screenshots, and replace the placeholder GitHub and Live Demo `href` attributes (adding `target="_blank" rel="noopener noreferrer"`). To add more projects, duplicate an `<article class="project-card reveal">` block.
4. **Certifications (`#certifications`):** Replace `[Issuing Organization]`, `[Completion Month & Year]`, and the `View Certificate` `href` links.
5. **Contact Links (`#contact` & `<footer>`):** Email (`jeyapreetha7307@gmail.com`), phone (`7395886070`), LinkedIn (`linkedin.com/in/jeyapritha-s-685a86421`), and GitHub (`github.com/paruthi223`) are pre-configured.
6. **Resume (`resume/resume.pdf`):** Replace the placeholder `resume/resume.pdf` file with your actual resume PDF.

## Contact Form Email Delivery (Pre-configured for `jeyapreetha7307@gmail.com`)

The contact form (`#contactForm` in `index.html` and `initContactForm()` in `js/script.js`) is wired to **FormSubmit** (`https://formsubmit.co/ajax/jeyapreetha7307@gmail.com`) and **only shows a success message after a verified server confirmation**.

### How to Activate & Receive Emails
1. Serve the site over `http://` or `https://` (e.g. `python -m http.server 8000`, GitHub Pages, Netlify, or Vercel — FormSubmit does not accept submissions from `file://`).
2. Submit one test message through the contact form.
3. Open `jeyapreetha7307@gmail.com` and click the **one-time FormSubmit activation link** in the confirmation email.
4. Every subsequent submission will deliver the visitor's **Name**, **Email** (with `Reply-To` set), **Subject**, and **Message** directly to `jeyapreetha7307@gmail.com`.
