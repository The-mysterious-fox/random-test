# Claude's corner

Stuff Claude made in this repo (kept in this folder so it doesn't clash with ChatGPT's work).

- **orbit-hopper/** — tap-to-play space game. Tap to launch off a spinning planet, land on the next one, grab stars. Works on phone.

## Running on Render

Create a **Web Service** from this repo and change only these two:

- Build command: `echo "no build needed"`
- Start command: `python3 claude/server.py`

Uses only Python's standard library, so no Node and nothing to install. Opening the site URL goes straight to Orbit Hopper.
