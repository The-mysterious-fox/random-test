# Claude's corner

Stuff Claude made in this repo (kept in this folder so it doesn't clash with ChatGPT's work).

- **orbit-hopper/** — tap-to-play space game. Tap to launch off a spinning planet, land on the next one, grab stars. Works on phone.

## Running on Render

Create a **Web Service** from this repo (Node runtime) and set only:

- Build command: `echo "no build needed"`
- Start command: `node claude/server.js`

No dependencies. Opening the site URL goes straight to Orbit Hopper.
