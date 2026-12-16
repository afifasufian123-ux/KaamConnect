# KaamConnect — Faisalabad Local Services Marketplace

A frontend-only academic demonstration project built with HTML5, CSS3 and Vanilla JavaScript (DHTML concepts).

## Run locally
1. Extract the ZIP folder.
2. Open the `KaamConnect` folder in Visual Studio Code.
3. Install the **Live Server** extension if needed.
4. Right-click `index.html` and select **Open with Live Server**.
5. The site should open at a local address such as `http://127.0.0.1:5500`.

You can also open `index.html` directly in a browser, but Live Server is recommended.

## Features
- Eight separate pages.
- Shared responsive navigation and footer.
- Service category navigation.
- Provider directory with text search and locality filter.
- Provider profile details.
- Provider registration form.
- Booking request form.
- Contact inquiry form.
- LocalStorage persistence for demo providers, bookings, reviews and contact inquiries.
- Client-side validation.

## Data and database note
This project uses **browser LocalStorage** as a simple client-side persistence demonstration. It is not a relational database, does not use SQL, and does not provide server-side storage. Data is saved only in the browser and device where the site is used. Clearing browser storage removes the saved demo records.

If the instructor requires an actual database, confirm the requirement before claiming that LocalStorage is a database.

## Sample data
Provider names, phone numbers, ratings and testimonials are fictional demonstration data. They are not verified real service providers.

## Technology clarification
- HTML creates page structure.
- CSS styles the pages and makes layouts responsive.
- JavaScript adds dynamic behavior.
- DHTML is a term for dynamically changing webpage content using HTML, CSS and JavaScript; it is not a separate programming language.
- Python is not included because this version has no backend requirement.

## Folder structure
- `index.html`, `services.html`, `providers.html`, `provider-details.html`, `booking.html`, `register.html`, `about.html`, `contact.html`
- `css/style.css`, `css/responsive.css`
- `js/main.js`, `js/providers.js`, `js/forms.js`, `js/database.js`
- `documentation/` contains project documentation starter notes.

## GitHub Pages
This is a static frontend site and can be published with GitHub Pages:
1. Create a GitHub repository.
2. Upload the project files (keep `index.html` in the repository root).
3. Open repository Settings → Pages.
4. Choose deploy from branch, select `main` and `/root`, then save.
5. Wait for the published URL to appear.

GitHub Pages hosts the static frontend only. Browser LocalStorage remains local to each visitor's browser; it does not create a shared online database.
