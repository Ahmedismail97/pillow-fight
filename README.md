# Pillow Fight 4.0 — live scoreboard

Live pickleball score tracker for the Pillow Fight 4.0 friendly (Dec 2026): 4 courts, 20 rounds, 80 games.

- Hosted on GitHub Pages; scores sync live through Firebase Firestore.
- Works offline once opened (service worker + Firestore offline cache); scores entered offline sync when the phone reconnects.
- Add it to your home screen for an app-like experience.

Setup: put your Firebase web config in `config.js` and publish `firestore.rules` in the Firebase console.
