# JS2Scratch - Setup Checklist

**Before Building**: Verify your project has all these REQUIRED files/folders

## ✅ Required Directory Structure

```
my-project/
├── lib/                           ← MUST EXIST (can be empty)
├── src/
│   └── Sprite1.js                 ← Your code here
├── assets/
│   ├── Sprite1/
│   │   ├── sprite.json            ← REQUIRED (use template below)
│   │   ├── costumes/
│   │   │   ├── costumes.json      ← REQUIRED (min 1 entry)
│   │   │   └── costume1.svg       ← REQUIRED (visual element)
│   │   └── sound/
│   │       └── sound.json         ← REQUIRED (can be empty [])
│   └── stage/
│       ├── stage.json             ← REQUIRED (use template below)
│       ├── backdrops/
│       │   ├── backdrops.json     ← REQUIRED (min 1 entry)
│       │   └── backdrop1.svg      ← REQUIRED (visual element)
│       └── sound/
│           └── sound.json         ← REQUIRED (can be empty [])
├── Berry.toml                     ← REQUIRED (use template below)
└── project.d.json                 ← REQUIRED (use template below)
```

## ✅ Required Files

### `project.d.json` (Root)
```json
{
  "sprites": ["Sprite1"]
}
```
**Rule**: Must list all sprites that have code in `src/`

### `Berry.toml` (Root)
```toml
[package]
name = 'my-project'
type = 'project'
```

### `assets/Sprite1/sprite.json`
```json
{
  "x": 0, "y": 0, "size": 100, "direction": 90,
  "volume": 100, "visible": true, "currentCostume": 0,
  "layerOrder": 1,
  "privateVariables": [], "privateLists": []
}
```
**CRITICAL**: `layerOrder` MUST be `>= 1` for sprites (not 0)

### `assets/stage/stage.json`
```json
{
  "volume": 100, "currentCostume": 0,
  "globalVariables": [], "globalLists": {}
}
```

### `assets/Sprite1/costumes/costumes.json`
```json
[
  { "name": "costume1", "file": "costume1.svg" }
]
```
**Rule**: MUST reference actual .svg file

### `assets/stage/backdrops/backdrops.json`
```json
[
  { "name": "backdrop1", "file": "backdrop1.svg" }
]
```

### `assets/Sprite1/sound/sound.json` & `assets/stage/sound/sound.json`
```json
[]
```
**Can be empty**

### `assets/Sprite1/costumes/costume1.svg`
```xml
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" fill="#4C97FF"/>
</svg>
```

### `assets/stage/backdrops/backdrop1.svg`
```xml
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="480" height="360" fill="#FFFFFF"/>
</svg>
```

## ✅ Pre-Build Checklist

- [ ] `lib/` folder exists
- [ ] `src/Sprite1.js` exists with code
- [ ] `project.d.json` lists all sprites
- [ ] `Berry.toml` configured
- [ ] All `.json` files exist and are valid JSON
- [ ] All `.svg` files exist with visual content
- [ ] Sprite names match in all places (case-sensitive!)
- [ ] `sprite.json` has `layerOrder >= 1`
- [ ] `stage.json` has no `layerOrder` field
- [ ] All JSON referenced files exist (e.g., `costume1.svg`)

## ✅ Build Command

```bash
berry build
```

If no errors → `.sb3` file created in `target/`
