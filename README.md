# FITZONE

A responsive, customer-facing gym website built with plain HTML, CSS, and vanilla JavaScript. No framework, Node.js, build step, or payment processing is used.

## Project files

- `index.html` — page structure and content
- `css/style.css` — brand styling, layout, and responsive breakpoints
- `js/script.js` — mobile navigation, active section state, dialogs, forms, and back-to-top control
- `assets/` — reserved folders for local images, icons, and logo files

## Run locally

1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser. Alternatively, use the VS Code Live Server extension if installed.
3. Images and web fonts currently load from Unsplash and Google Fonts, so those need an internet connection.

There is no package installation or build command.

## Before publishing

This is a customizable business concept. Replace all unconfirmed information before launch:

- Confirm the business address, phone, email, operating hours, and social links.
- Confirm actual facility and program availability.
- Replace trainer sample names, descriptions, and photos with approved, accurate content. Do not publish unverified qualifications.
- Replace the sample FITZONE message with genuine, permissioned customer testimonials—or remove the section.
- Confirm membership prices, duration, terms, and benefits.
- Add reviewed Privacy Policy and Terms and Conditions text.
- Replace the `.example` email address.
- Confirm you have rights to publish all photographs. Current Unsplash image URLs are demonstration imagery and require internet access.

## Forms and payments

The contact and membership inquiry forms validate entered fields in the browser only. They do not transmit or store information. To receive messages, connect a real email service or backend and review privacy requirements. No payment processing is implemented.

## Deploy with GitHub and Vercel

### Upload to GitHub

1. Create a new, empty repository on GitHub.
2. Open the project folder in VS Code and open **Terminal → New Terminal**.
3. Run these commands, replacing the remote URL with your repository URL:

   ```powershell
   git init
   git add .
   git commit -m "Create FITZONE gym website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

### Deploy to Vercel

1. Create or sign in to a Vercel account.
2. Choose **Add New → Project** and connect your GitHub account.
3. Import the FITZONE repository.
4. Vercel can deploy this static site without a build command. If configuration fields are shown, leave the build command empty and set the output directory to `.` (the project root).
5. Deploy and open the production URL to test navigation, forms, and mobile layout.
6. Later, commit and push changes to the connected GitHub branch; Vercel will redeploy automatically.

## License and assets

Use your own branding, copy, and properly licensed imagery when publishing commercially. Check the applicable image and font licenses before launch.
