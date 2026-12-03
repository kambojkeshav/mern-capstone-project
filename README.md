# CampusConnect — College Event Management Portal

CampusConnect is a responsive, front-end college capstone project built with **HTML, CSS, and vanilla JavaScript**. It helps students discover campus events, filter by category, register, and manage their registrations in a simple dashboard.

## Features

- Responsive layout for desktop, tablet, and mobile.
- Forest-green, lime, and warm-cream design inspired by the supplied visual reference.
- Hero carousel that advances every 3 seconds, with clickable slide dots and pause-on-hover/focus.
- Event cards with categories, dates, locations, and registration buttons.
- Live event search and category filters (Cultural, Sports, Workshop, Technology).
- Registration form with browser validation and duplicate registration prevention per email/event.
- Student dashboard with registration counts and cancel-registration controls.
- Contact form validation and local demo message storage.
- Accessible labels, keyboard focus styles, and Escape/backdrop support for closing the registration dialog.
- No build step or package installation required.

## Run locally

1. Download or clone this repository.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a modern browser.

You can also use VS Code with the **Live Server** extension and choose **Open with Live Server**.

## Push to GitHub

Open a terminal in this project folder and run:

```bash
git init
git add .
git commit -m "Prepare CampusConnect project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/CampusConnect.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL. If the repository already exists locally, do not run `git init` again; use `git status` and add/commit the changes instead.

## Deploy with GitHub Pages

1. Push the project to GitHub.
2. Open the repository **Settings → Pages**.
3. Under the build/deployment source, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish the site.

Because `index.html` is in the repository root, no framework build command is needed.

## Important project scope

This is a **front-end demo**, not a production backend:

- Registrations and contact messages are stored in the current browser's `localStorage`. They do not sync between students or devices.
- The contact form does not send email.
- Event data is currently maintained in `script.js`; it is sample data and can be edited there.
- Images, Google Fonts, and Font Awesome are loaded from external CDNs/Unsplash, so those assets require an internet connection.
- For a real college deployment, add a backend/database, authentication, server-side validation, and an email service before collecting real student information.

## Project files

- `index.html` — page structure and content.
- `style.css` — layout, responsive styles, and theme.
- `script.js` — event data, search/filter logic, registration flow, dashboard, contact form, and hero carousel.
- `.gitignore` — ignores common local/editor files.

## License

MIT. See `LICENSE`.
