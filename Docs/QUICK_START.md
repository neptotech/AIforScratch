# JS2Scratch Quick Start - Error-Free Build

## ⚡ Fast Track: Create Working Project in 5 Minutes

### Step 1: Create Folders
```bash
mkdir my-project && cd my-project
mkdir lib src
mkdir assets\stage\backdrops assets\stage\sound
mkdir assets\Sprite1\costumes assets\Sprite1\sound
```

### Step 2: Create Files with Exact Content Below

#### `project.d.json`
```json
{
  "sprites": ["Sprite1"]
}
```

#### `Berry.toml`
```toml
[package]
name = 'my-project'
type = 'project'
```

#### `src/Sprite1.js`
```js
looks.say("Hello World!");
```

#### `assets/Sprite1/sprite.json`
```json
{
  "x": 0,
  "y": 0,
  "size": 100,
  "direction": 90,
  "volume": 100,
  "visible": true,
  "currentCostume": 0,
  "layerOrder": 1,
  "privateVariables": [],
  "privateLists": []
}
```

#### `assets/Sprite1/costumes/costumes.json`
```json
[
  {
    "name": "costume1",
    "file": "costume1.svg"
  }
]
```

#### `assets/Sprite1/costumes/costume1.svg`
```xml
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" fill="#4C97FF"/>
</svg>
```

#### `assets/Sprite1/sound/sound.json`
```json
[]
```

#### `assets/stage/stage.json`
```json
{
  "volume": 100,
  "currentCostume": 0,
  "globalVariables": [],
  "globalLists": {}
}
```

#### `assets/stage/backdrops/backdrops.json`
```json
[
  {
    "name": "backdrop1",
    "file": "backdrop1.svg"
  }
]
```

#### `assets/stage/backdrops/backdrop1.svg`
```xml
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="480" height="360" fill="#FFFFFF"/>
</svg>
```

#### `assets/stage/sound/sound.json`
```json
[]
```

### Step 3: Build
```bash
berry build
```

✅ Success! Find your `.sb3` file in `target/my-project.sb3`

---

## 🚨 Critical Requirements Checklist

| Item | Status | Notes |
|------|--------|-------|
| `lib/` folder exists | ✓ REQUIRED | Can be empty |
| `src/Sprite1.js` exists | ✓ REQUIRED | Must have code |
| `project.d.json` exists | ✓ REQUIRED | Must list sprites |
| `Berry.toml` exists | ✓ REQUIRED | Must have `[package]` |
| All 8 JSON files exist | ✓ REQUIRED | Valid JSON required |
| All 2 SVG files exist | ✓ REQUIRED | Valid SVG required |
| Sprite name matches | ✓ REQUIRED | Case-sensitive! |
| `layerOrder` = 1+ | ✓ REQUIRED | Not 0 for sprites |
| JSON is valid | ✓ REQUIRED | No trailing commas |
| SVG has viewBox | ✓ REQUIRED | viewBox attribute |

---

## 🐛 Error Prevention

### If you get "Missing lib/"
```bash
mkdir lib
```

### If you get "JSON error"
- Check for trailing commas: `"field": value,` ❌
- Use double quotes: `"key"` ✓ (not `'key'`)
- Match all `{` with `}`
- Match all `[` with `]`
- Use validator: https://jsonlint.com/

### If you get "Missing SVG"
- Check `costumes.json` file name matches actual file
- Check `backdrops.json` file name matches actual file
- File names are case-sensitive!

### If you get "SVG error"
- Has `xmlns="http://www.w3.org/2000/svg"`? ✓
- Has `viewBox="0 0 100 100"` or `"0 0 480 360"`? ✓
- Has visual element like `<circle>` or `<rect>`? ✓
- Is valid XML? Test at https://www.w3.org/SVG/validator

---

## 📝 File Count Summary
- **1** `project.d.json` ← root
- **1** `Berry.toml` ← root
- **1** `Sprite1.js` ← src/
- **1** `sprite.json` ← assets/Sprite1/
- **1** `costumes.json` ← assets/Sprite1/costumes/
- **1** `costume1.svg` ← assets/Sprite1/costumes/
- **1** `sound.json` ← assets/Sprite1/sound/
- **1** `stage.json` ← assets/stage/
- **1** `backdrops.json` ← assets/stage/backdrops/
- **1** `backdrop1.svg` ← assets/stage/backdrops/
- **1** `sound.json` ← assets/stage/sound/

**Total: 11 files + lib/ folder = Error-free build!**

---

## 🔗 Resources
- Full Guide: See `JS2SCRATCH_GUIDE.md`
- Error Solutions: Section "Common Build Errors & Solutions"
- SVG Help: Section "Asset Requirements & Guidelines"
- File Checklist: Section "File Checklist for New Project"

---

*Created: April 8, 2026*
*Purpose: Zero-error first-time build experience*
