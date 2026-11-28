# Fish Studio – Pimpri Chinchwad Science Park

Visitors scan a QR code, enter their name, add shapes and colours to a fish, and the drawing appears on the big screen for 10 seconds.

## Folder structure
```
fish-game/
├── index.html            Visitor page 1: ask name (saved to Firebase)
├── draw.html             Visitor page 2: add shapes, then colours, then send
├── screen.html           Big screen page (open full-screen on the display)
├── qr.html               Printable QR code page
├── css/
│   ├── common.css        Ocean background, bubbles, buttons, transitions
│   ├── index.css  draw.css  screen.css
├── js/
│   ├── firebase-config.js   ← PUT YOUR FIREBASE KEYS HERE
│   ├── firebase.js          All database code
│   ├── effects.js           Bubbles, confetti, page transitions
│   ├── index.js  draw.js  screen.js
├── firebase/firestore.rules  Database security rules
└── firebase.json             Hosting settings
```

## Free setup (about 10 minutes, no credit card)
1. Go to https://console.firebase.google.com → **Add project** (stay on the free Spark plan).
2. **Build → Firestore Database → Create database** (production mode, choose a region such as asia-south1).
3. Open the **Rules** tab, paste the contents of `firebase/firestore.rules`, click **Publish**.
4. **Project settings → Your apps → Web (</>)** → register app → copy the config into `js/firebase-config.js`.
5. Host it free with Firebase Hosting:
   ```
   npm install -g firebase-tools
   firebase login
   firebase init hosting   (choose your project, public folder ".", do NOT overwrite files)
   firebase deploy
   ```
   You get a link like `https://your-project.web.app`.
6. Open `https://your-project.web.app/qr.html`, print the QR code and place it at the science park.
7. On the big screen computer, open `https://your-project.web.app/screen.html` and press F11 for full-screen.

## See visitor records
Firebase Console → Firestore → collection **visitors** (names + time) and **drawings**.

## Change the 10 seconds
`js/screen.js` → `SHOW_MS`. Also change `10s` in `css/screen.css` (`.timer .fg` animation).

## Notes
- Free Spark plan limits are generous (about 50,000 reads and 20,000 writes per day), enough for a busy day.
- Test locally with `npx serve .` (pages must be served over http, not opened as a file).
