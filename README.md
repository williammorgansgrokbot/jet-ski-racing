# Jet Ski Racing

A 3D arcade jet ski racer that runs in the browser as one standalone `index.html` (Three.js). On Android Chrome it can be installed as a full-screen landscape web app (PWA) and will work offline after the first load. On iPhone, Add to Home Screen still opens it full screen; regular Safari play is unchanged.

**Play:** https://williammorgansgrokbot.github.io/jet-ski-racing/

- 3 tracks (Tropical Lagoon, Canyon River, Sunset Harbor), 3 laps against 5 CPU riders, buoy gates, ramps and flip tricks.
- Touch, keyboard and gamepad controls.
- Online head-to-head: up to 6 players in one room, CPUs fill the empty spots.

## Controls
| | Keyboard | Touch | Controller (Bluetooth, standard mapping) |
|---|---|---|---|
| Steer | Arrows / WASD | Left pad | Left stick (analog) or D-pad |
| Gas | Up / W | GAS | RT / R2 or A / Cross |
| Boost + flip | Space / Shift | BOOST | RB / R1 or X / Square |
| Pause | P / Esc | Pause button | Start / Options |
| Menus | Arrows + Enter | Tap | D-pad / stick, A confirm, B back |

Pair a Bluetooth controller with your device, open the page, press any button. Works with Xbox, PlayStation, 8BitDo and Switch Pro pads in Chrome, Edge and Safari.

## Install (Android)
Open the page in Chrome, then Install app / Add to Home Screen. The first load is about 12 MB (the whole game is one HTML file) and is cached for offline play. iPhone: use Share → Add to Home Screen; the game still plays in Safari as before.

## Online races (up to 6 players)
1. Track select → **Online** → enter your name → **Host Online**. You get a 4-letter room code.
2. Friends open the game, tap **Online**, type the code and **Join** (up to 5 others). Everyone taps **Ready!**
3. The host picks the track and laps (1–5) and taps **Start Race**. Empty spots race as CPUs; if someone drops out mid-race a CPU takes over their ski.
4. Results show all 6 riders on every screen. **Rematch** goes back to the lobby with the same room.

Connections are peer-to-peer (WebRTC via PeerJS and its free public signalling server), so online play needs an internet connection even when the game itself is installed. When two phones can't reach each other directly (common even on the same home Wi-Fi), the game falls back to free TURN relays (freeturn.net and turn.evan-brass.net, including TLS on port 443). The host should keep the game open on screen while friends join.

If joining fails, the small grey line under the message shows where it stopped (e.g. "Waiting for the host to answer (try 3; you h2 s1 r1 · host h2 s1 r0)": h/s/r = direct, router and relay paths found). Single-player works offline as before.
