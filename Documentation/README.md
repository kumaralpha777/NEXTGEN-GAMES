# NEXTGEN GAMES - Collection Documentation

This folder holds documentation that applies to the whole collection.

- Collection overview and rules: [`../README.md`](../README.md)
- Game 01 docs: [`../01-Ultimate-Open-World-Car-Life/Documentation/`](../01-Ultimate-Open-World-Car-Life/Documentation/)
  - `BUILD_INSTRUCTIONS.md` - tools, import, test, debug/release Android export, signing
  - `TESTING_REPORT.md` - automated test results, what was and was not verified
  - `RELEASE_NOTES.md` - v1.0.0 notes, APK facts, checksums, download link
  - `GAMEPLAY_GUIDE.md` - cars, missions, world, settings, save

## Conventions

- Each game folder is a self-contained Godot project with its own `README.md`.
- Build output and APKs are never committed; only source, assets, docs and the
  download link text file.
- Signing keys, passwords and tokens never go into the repository.
- Shared material goes to `Shared-Assets/` or `Common-Systems/`, not into a
  single game folder.
