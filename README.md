# Graduation Invitation Website

A responsive graduation invitation for Đinh Thành Trí: interactive envelope opening, countdown, calendar with the date circled, add-to-calendar button, parking guide, photo gallery and email RSVP.

## Files
- `index.html` - page content
- `style.css` - design
- `script.js` - envelope, countdown, calendar, RSVP
- `assets/` - put your photos here
- `.nojekyll` - tells GitHub Pages to serve the files as they are

## Run locally
Open `index.html` in a browser (or use VS Code + Live Server).

## Personalize
- Text, date, venue, parking: edit `index.html`.
- RSVP email: edit `RSVP_EMAIL` at the top of `script.js`.
- Event date/time for the countdown: edit `EVENT_START` in `script.js`.
- Photos: see `assets/README.txt`.

## Publish with GitHub Pages
1. Create a new public repository on GitHub.
2. Click **Add file → Upload files** and drag in everything inside this folder (including the `assets` folder and `.nojekyll`), then **Commit changes**.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Wait 1-2 minutes. Your URL will be `https://<username>.github.io/<repository-name>/`.

## Notes
- RSVP opens the visitor's email app (`mailto:`). For a database-backed form, connect Formspree or Google Forms.
- Google Fonts needs an internet connection.
- Use photos you own or have permission to publish.
