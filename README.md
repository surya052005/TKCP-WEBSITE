# Tirupur Kalaimagal College of Pharmacy — React Website

## Run this project
1. Install Node.js (LTS) if it is not already installed.
2. Open this project folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install` once.
5. Run `npm run dev`.
6. Ctrl + click the local URL shown in terminal (usually http://localhost:5173).

## Main files
- `src/App.jsx` — page routes
- `src/components/Navbar.jsx` — logo and navigation
- `src/components/Footer.jsx` — common footer
- `src/pages/` — Home, About, Course, Gallery, Contact pages
- `src/styles.css` — all website styling
- `src/assets/college-logo.jpeg` — the logo supplied for this project

## Image editing
The image URLs used in the pages are the image links supplied in the college content. If an image does not load, download the relevant image from the college's official website and place it in `src/assets`. Then change that page's image `src` to `/src/assets/your-image-name.jpg` (Vite public-folder alternative: place it in `public/images` and use `/images/your-image-name.jpg`).

## Important
The enquiry form is currently a front-end design only. It does not send messages to the college. Connect it to the college's email/backend only after the client provides the required service.
