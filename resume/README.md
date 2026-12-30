# Personal Resume & Bio-Data Website

A clean, responsive, multi-page **Personal Resume and Bio-Data Website** built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for a Computer Science and Engineering college programming assignment.

No frameworks (React, Angular, Vue, Bootstrap, etc.) or backend servers are required.

## Live Website & Repository

- **Repository URL:** `https://github.com/pratheekshahc-tech/personal-resume-website`
- **Live GitHub Pages URL:** `https://pratheekshahc-tech.github.io/personal-resume-website/`

## Pages Included

1. **`index.html` — Home Page**
   - Hero introduction, subtitle, academic summary, profile image placeholder, action buttons (*View My Resume*, *View My Bio-Data*), technical interests grid, core skills snapshot, and shared footer.
2. **`resume.html` — Resume Page**
   - Formatted resume featuring Personal Details, Career Objective, Educational Qualification, Technical Skills, Areas of Interest, editable placeholders for Projects and Certifications, Declaration with automatic current date via JavaScript, and a **Download / Print Resume** button styled with `@media print` for clean A4 PDF output.
3. **`biodata.html` — Bio-Data Page**
   - Structured HTML `<table>` layout containing academic/contact details, editable placeholders for missing personal information (Date of Birth, Gender, Nationality, Languages Known, Hobbies, Permanent Address), a print button, and a Declaration section with automatic date.
4. **`contact.html` — Contact Page**
   - Contact details with editable LinkedIn and GitHub placeholders, plus an accessible contact form (`Name`, `Email`, `Subject`, `Message`) with client-side JavaScript validation. Because this is a static website, it does not send emails automatically; after successful validation it displays a confirmation notice and offers an optional `mailto:` button.

## Project Structure

```text
YashuWeb/
├── .github/
│   └── workflows/
│       └── pages.yml        # Deploys ./resume directly to GitHub Pages
└── resume/
    ├── index.html
    ├── resume.html
    ├── biodata.html
    ├── contact.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── assets/
    │   └── profile-placeholder.png
    └── README.md
```

## JavaScript Features

- Responsive navigation bar (native Popover API with automatic fallback and `ResizeObserver` layout detection).
- Automatic current date (`en-IN` format) on declarations and current copyright year in the footer.
- Browser print / Save-as-PDF support via `window.print()`.
- Accessible client-side contact form validation (required fields, trimmed text checks, email format validation, `:user-invalid` feedback, ARIA sync, and polite live-region announcements).
- Smooth scroll-to-top button.

## How to Edit Your Personal Details

1. **Profile Photo:** Replace `assets/profile-placeholder.png` with your own square portrait photo using the exact same filename (`profile-placeholder.png`).
2. **Graduation Year, Projects & Certifications:** Open `resume.html` and replace the bracketed placeholders (`[Add graduation year when provided]`, `[Project Title]`, `[Certification Name]`).
3. **Bio-Data Fields:** Open `biodata.html` and fill in the bracketed placeholders for Date of Birth, Gender, Nationality, Languages Known, Hobbies, and Permanent Address.
4. **LinkedIn & GitHub Links:** Open `contact.html` and replace `[Add LinkedIn profile URL]` and `[Add GitHub profile URL]` with real `<a>` links when ready.
5. **Email / Name / College Details:** Search for `yashaswinihc@gmail.com` or `Yashaswini H C` across the four HTML files and `js/script.js` to keep them in sync.

## Running Locally

Simply double-click `index.html` to open it in any modern browser — no local server or build step is needed.

## Deploying to GitHub Pages

1. Create a new **public** repository on GitHub named **`personal-resume-website`** (leave *Add a README file* unchecked).
2. In your project folder (`c:\Users\Pratheeksha H C\Downloads\YashuWeb`), run:
   ```powershell
   git remote add origin https://github.com/pratheekshahc-tech/personal-resume-website.git
   git push -u origin main
   ```
3. On GitHub, open your repository and go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
   The included `.github/workflows/pages.yml` workflow publishes the `./resume` folder directly to the site root.
5. Wait 1–2 minutes and open:
   `https://pratheekshahc-tech.github.io/personal-resume-website/`
6. Test all four pages (`index.html`, `resume.html`, `biodata.html`, `contact.html`) on desktop and mobile.
