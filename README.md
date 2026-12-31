# NEXTGEN GAMES

Future Of Games. A collection of original, premium-quality games.

## Games

| # | Folder | Title | Engine | Platform | Status |
|---|--------|-------|--------|----------|--------|
| 01 | `01-Ultimate-Open-World-Car-Life/` | Ultimate Open World Car Life | Godot 4.8 (GL Compatibility) | Android (landscape) | v1.0.0 - Playable, APK built |

Future games get their own numbered folder (`02-...`, `03-...`). Folders are only created when development of a game starts.

## Repository Layout

```
NEXTGEN-GAMES/
├── 01-Ultimate-Open-World-Car-Life/   Game 01 (self-contained Godot project)
├── Shared-Assets/                     Assets reused by several games (planned)
├── Common-Systems/                    Shared design docs / scripts (planned)
├── Documentation/                     Collection-wide documentation
└── README.md                          This file (master index)
```

## Rules

1. Every game lives in its own numbered folder and never mixes files with another game.
2. A new game folder is created only when work on that game begins.
3. Reusable assets and shared systems stay outside the game folders.
4. Each game folder has its own `README.md`, `Documentation/` and build instructions.
5. Signing keys, tokens and build caches are never committed.

## Game 01 - Ultimate Open World Car Life

Open world 3D driving and car-life game for Android. See
[`01-Ultimate-Open-World-Car-Life/README.md`](01-Ultimate-Open-World-Car-Life/README.md)
for features, controls, build steps and the APK download link.

- Release APK v1.0.0 (GoFile.io): https://gofile.io/d/k5wEJ21W
- Automated test: 99 passed, 0 failed (headless)
- Not verified on a real device (no display / GPU / phone in the build environment)
