# Common-Systems

Reserved for code and design notes shared by more than one NEXTGEN GAMES title.

Currently (Game 01) the reusable patterns live inside
`01-Ultimate-Open-World-Car-Life/Scripts/` as standalone GDScript files that do
not depend on game-specific data and can be moved here when Game 02 starts:

- `AutoLoad/BackManager.gd` - Android Back handling with debounce and double-back exit
- `AutoLoad/AudioManager.gd` - bus setup and volume control
- `UI/UIKit.gd` - shared dark neon theme, button styles, rounded panels

Nothing is shared yet; this folder is intentionally empty until a second game needs it.
