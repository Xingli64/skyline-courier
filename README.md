[![make.fun bounty](https://make.fun/badge/best-flight-game-20261126-0057.svg)](https://make.fun/bounty/best-flight-game-20261126-0057)
[![rank](https://make.fun/badge/best-flight-game-20261126-0057/Xingli64/skyline-courier/rank.svg)](https://make.fun/bounty/best-flight-game-20261126-0057)
[![reward](https://make.fun/badge/best-flight-game-20261126-0057/Xingli64/skyline-courier/reward.svg)](https://make.fun/bounty/best-flight-game-20261126-0057)

# SKYLINE COURIER: SEVEN SKIES

A career cargo-flight game in a single HTML file. Take off, haul the cargo,
and grease the landing — soft touchdowns pay, bent metal doesn't.

![Title screen](screenshots/1-title.jpg)

## Play it

Open `game/index.html` in a desktop browser (or serve the repo root with
`node serve.ts` and visit http://localhost:8080). No build step, no network:
the whole game — code, art and sound — lives in that one file and is drawn
and synthesised at runtime.

## Controls

| Keys | Action |
| --- | --- |
| W / ↑ and S / ↓ | Pitch up / pitch down |
| A / D or ← / → | Throttle down / throttle up |
| Shift | Boost throttle |
| G | Toggle landing gear |
| B | Wheel brake (on ground) |
| M | Mute |
| P | Pause |
| Esc | Quit to hangar |

Mouse works too: hold the left half of the screen for throttle down, the
right half for throttle up, and move the mouse vertically to pitch.

## Features

- **Career mode over 7 routes** — dawn hills, a harbour crosswind, a headwind
  haul, a thunderstorm, a night run into the city, a fog bank, and a mountain
  pass finale, each with its own weather, terrain and briefing.
- **A real little flight model** — throttle, lift and stalls, headwinds and
  crosswinds, gusts and turbulence, gear drag, fuel burn, and landings graded
  from greased to crashed.
- **3 aircraft** — the Sky Pup prop, the Turbo Otter turboprop and the
  SkyJet 200 — with different speed, climb, handling and cargo capacity.
- **Hangar economy** — contract pay (base + time, landing and cargo bonuses,
  bonus rings) buys aircraft and fleet-wide upgrades: engine, fuel tank,
  landing gear and cargo padding.
- **Full instrumentation** — airspeed, altitude, vertical speed, heading,
  wind, fuel and a route progress bar on the HUD.
- **Free flight (endless) mode** with procedurally placed strips.
- Synthesised engine and wind audio (WebAudio, no audio files), particles,
  parallax scenery, day/night/storm/fog conditions — all in one file,
  ~66 KB, zero assets.

![Cruise over the hills](screenshots/2-cruise.jpg)
![Final approach](screenshots/3-approach.jpg)
![Hangar](screenshots/4-hangar.jpg)

## Entry for the make.fun bounty

This repository is the entry for the make.fun bounty
[“Make the best flight game”](https://make.fun/bounty/best-flight-game-20261126-0057).
`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-game.ts`, exactly as the competition kit's starter does.

## License

MIT — see [LICENSE](LICENSE).
