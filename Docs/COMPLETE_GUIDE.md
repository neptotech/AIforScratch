# JS2Scratch Complete Guide

A comprehensive guide to building Scratch projects using JavaScript with the JS2Scratch tool pre cloned by user manually(this .md itself is lying inside js2scratch near their useless readme).

---

## Table of Contents
1. [Setup & Project Creation](#setup--project-creation)
2. [Project Structure](#project-structure)
3. [File Organization](#file-organization)
4. [JavaScript Syntax Rules](#javascript-syntax-rules)
5. [Complete Block Reference](#complete-block-reference)
6. [Variables & Lists](#variables--lists)
7. [Control Flow](#control-flow)
8. [Functions & Async](#functions--async)
9. [Building & Running](#building--running)
10. [Common Build Errors & Solutions](#common-build-errors--solutions)
11. [Asset Requirements & Guidelines](#asset-requirements--guidelines)
12. [Common Patterns & Examples](#common-patterns--examples)
13. [File Checklist for New Project](#file-checklist-for-new-project)
14. [Debugging Tips](#debugging-tips)

---

## Setup & Project Creation

### Initial Installation
```bash
# One-time setup after cloning JS2Scratch
npm run setup
```

### Create a New Project
```bash
# Create a new project in a specific location
berry new my-project ./

# Or initialize in current directory
berry init
```

### Available Commands
```bash
berry build              # Build project to .sb3 file
berry run               # Build and open in TurboWarp
berry add [lib@version] # Add dependencies
berry remove [lib]      # Remove dependencies
berry update            # Update dependencies in Berry.toml
berry -v                # Check berry version
```

---

## Project Structure

A typical JS2Scratch project looks like this:

```
my-project/
├── src/                      # JavaScript source files
│   ├── Sprite1.js           # Code for Sprite1
│   ├── Sprite2.js           # Code for Sprite2
│   └── MySprite/            # Multiple files for one sprite
│       ├── main.js
│       ├── helpers.js
│       └── events.js
├── assets/                  # Sprites & stage assets
│   ├── Sprite1/             # Assets for Sprite1
│   │   ├── sprite.json      # Sprite properties (x, y, size, direction, etc.)
│   │   ├── costumes/        # Costumes folder
│   │   │   ├── costumes.json
│   │   │   ├── default.svg
│   │   │   └── costume2.svg
│   │   └── sound/           # Sounds folder
│   │       └── sound.json
│   └── stage/               # REQUIRED: Stage/background assets
│       ├── stage.json       # Stage properties
│       ├── backdrops/       # Backdrops folder
│       │   ├── backdrops.json
│       │   └── backdrop.svg
│       └── sound/
│           └── sound.json
├── lib/                     # External libraries (if using packages)
├── target/                  # Output directory (auto-generated)
│   └── my-project.sb3       # Final Scratch file
├── Berry.toml               # Project configuration
└── project.d.json           # Project metadata (sprite list)
```

---

## File Organization

### ⚠️ CRITICAL: Complete Directory Structure
**The build will fail if any of these directories or files are missing:**

```
my-project/
├── lib/                                    # REQUIRED (can be empty)
├── src/
│   ├── Sprite1.js                         # Or Sprite1/ folder
│   └── Sprite2.js
├── assets/
│   ├── Sprite1/
│   │   ├── sprite.json                    # REQUIRED
│   │   ├── costumes/                      # REQUIRED
│   │   │   ├── costumes.json              # REQUIRED (even if empty)
│   │   │   └── costume1.svg               # REQUIRED (minimum 1 .svg)
│   │   └── sound/                         # REQUIRED
│   │       └── sound.json                 # REQUIRED (even if empty)
│   ├── Sprite2/
│   │   ├── sprite.json                    # REQUIRED
│   │   ├── costumes/
│   │   │   ├── costumes.json              # REQUIRED
│   │   │   └── costume1.svg               # REQUIRED
│   │   └── sound/
│   │       └── sound.json                 # REQUIRED
│   └── stage/                             # REQUIRED
│       ├── stage.json                     # REQUIRED
│       ├── backdrops/                     # REQUIRED
│       │   ├── backdrops.json             # REQUIRED (even if empty)
│       │   └── backdrop1.svg              # REQUIRED (minimum 1 .svg)
│       └── sound/                         # REQUIRED
│           └── sound.json                 # REQUIRED
├── Berry.toml                             # REQUIRED
└── project.d.json                         # REQUIRED
```

### 1. **project.d.json** - Project Metadata (REQUIRED)
**File location**: `project.d.json` (root directory)

Defines which sprites exist in your project:
```json
{
  "sprites": ["Sprite1", "Sprite2", "Sprite3"]
}
```

**Rules:**
- Must list ALL sprites that have a `src/SpriteX.js` file or `src/SpriteX/` folder
- Stage is NOT included in sprites list
- Sprite names must match folder/file names exactly (case-sensitive)

### 2. **Berry.toml** - Configuration (REQUIRED)
**File location**: `Berry.toml` (root directory)

```toml
[package]
name = 'my-project'
type = 'project'

[dependencies]
# Add any libraries here (usually empty for simple projects)
```

**Rules:**
- Project name can contain lowercase letters, numbers, and hyphens
- Do NOT use spaces in project name

### 3. **lib/** - External Libraries (REQUIRED - can be empty)
**Directory**: `lib/` (root)

- This directory MUST exist, even if empty
- Used for external library dependencies
- Usually left empty for simple projects

### 4. **src/** - JavaScript Code Files
- **Single file per sprite**: `src/Sprite1.js` → Sprite1
- **Folder per sprite**: `src/Sprite1/main.js` → Sprite1
  - All `.js` files in `Sprite1/` folder become one sprite
  - Subfolders prefixed with `&` create separate sprites: `&Utils/` → Utils sprite

### 5. **assets/Sprite1/sprite.json** - Sprite Properties (REQUIRED)
**File location**: `assets/SpriteX/sprite.json` for each sprite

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

**CRITICAL Rules**: 
- `layerOrder` MUST be `>= 1` for regular sprites
- Only Stage has `layerOrder: 0`
- `currentCostume` starts at `0` (first costume)
- All fields are required

### 6. **assets/stage/stage.json** - Stage Properties (REQUIRED)
**File location**: `assets/stage/stage.json`

```json
{
  "volume": 100,
  "currentCostume": 0,
  "globalVariables": [],
  "globalLists": {}
}
```

**Rules:**
- No `layerOrder` field for stage
- All fields are required

### 7. **assets/SpriteX/costumes/costumes.json** (REQUIRED)
**File location**: `assets/SpriteX/costumes/costumes.json`

```json
[
  {
    "name": "costume1",
    "file": "costume1.svg"
  },
  {
    "name": "costume2",
    "file": "costume2.svg"
  }
]
```

**CRITICAL Rules:**
- File MUST exist (even if empty: `[]`)
- MUST reference at least one `.svg` file
- The `.svg` file MUST exist in the same directory
- Names and file references are case-sensitive
- Only `.svg` files supported (not `.png`, `.jpg`, etc.)

### 8. **assets/stage/backdrops/backdrops.json** (REQUIRED)
**File location**: `assets/stage/backdrops/backdrops.json`

```json
[
  {
    "name": "backdrop1",
    "file": "backdrop1.svg"
  }
]
```

**CRITICAL Rules:**
- File MUST exist (even if empty: `[]`)
- MUST reference at least one `.svg` file
- The `.svg` file MUST exist in the same directory

### 9. **SVG Image Files** (REQUIRED)
**Locations**: 
- `assets/SpriteX/costumes/*.svg` (for sprites)
- `assets/stage/backdrops/*.svg` (for stage)

**Minimum Valid SVG** (sprite costume):
```svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" fill="#4C97FF"/>
</svg>
```

**Minimum Valid SVG** (stage backdrop):
```svg
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="480" height="360" fill="#FFFFFF"/>
</svg>
```

**Rules:**
- File must be valid SVG XML
- Sprite SVG: Use `100x100` viewBox
- Stage SVG: Use `480x360` viewBox (Scratch default)
- Must have at least one visual element (rect, circle, path, etc.)
- At least ONE SVG file required per costumes/backdrops folder

### 10. **assets/SpriteX/sound/sound.json** (REQUIRED)
**File location**: `assets/SpriteX/sound/sound.json`

```json
[]
```

**Rules:**
- File MUST exist, even if project has no sounds
- Can be empty `[]` or contain sound definitions
- Current implementation: leave as empty array

---

## JavaScript Syntax Rules
# Screen
- Note that the stage is -240 to 240 in x. -180 to 180 in y. 
- So bottom means y about -160. top means about 160 left means about -220 etc.
### Variable Declaration & Scope

```js
// Global variable (accessible everywhere)
let x = 5;

// Local/private variable (only in current sprite)
let _l_test = 10;

// Explicitly global (same as 'let x')
let _g_test = 15;

// Cloud variable (disabled, converts to global)
let _c_test = 20;
```

**⚠️ Important**: 
- Current JSTOSCRATCH don't seem to support let a=value; definition inside loops like while etc. better to define variables in start and just set a=value with no let in loop.
- Cannot have a variable and list with same name
- Cannot have cloud, global, and local with same name
- Cannot use any other js stuff, only those documented here can be used.
- No type conversion etc to be used unless documented here.

### Operators

All standard operators work:
```js
x = 5;
x += 3;    // x = 8
x -= 2;    // x = 6
x *= 2;    // x = 12
x /= 3;    // x = 4
x++;       // x = 5
x--;       // x = 4
```
NOTE: `x % 5` dont work use `math.mod()` as documented
### Logical Expressions

**Must follow Scratch's strict rules**:
- Operators: `&&` (and), `||` (or), `!` (not)
- Each side of operator can be: boolean, comparison, logical operator

```js
// ✅ Valid
5 < 2 && true
x == 3 || y > 5
!(x == 0)

// ❌ Invalid
5 && 3                    // Numbers alone
!("hello")               // Not with string
5 + 1 && true           // Math expression on left
```

---

## Complete Block Reference

### **Motion Blocks**

**Movements:**
```js
motion.move(steps: number);                    // Move forward
motion.turnRight(degrees: number);             // Turn clockwise
motion.turnLeft(degrees: number);              // Turn counter-clockwise
motion.gotoXY(X: number, Y: number);          // Go to coordinates
motion.goto(object: string);                   // Go to sprite/mouse
motion.glide(time: number, X: number, Y: number);
motion.glideTo(time: number, object: string);
motion.bounceOnEdge();                         // Bounce off stage edge
```

**Direction & Rotation:**
```js
motion.point(direction: number);               // Point in direction (0-360)
motion.pointTowards(object: string);           // Point towards sprite/mouse
motion.setRotationStyle(value: string);        // "all around", "left-right", "don't rotate"
```

**Position Changes:**
```js
motion.changeX(value: number);
motion.setX(value: number);
motion.changeY(value: number);
motion.setY(value: number);
```

**Read-Only (Returns values):**
```js
let currentX = motion.x();        // Current X position
let currentY = motion.y();        // Current Y position
let direction = motion.direction();
```

---

### **Looks Blocks**

**Say/Think:**
```js
looks.say(message: string);
looks.sayForSeconds(message: string, time: number);
looks.think(message: string);
looks.thinkForSecs(message: string, time: number);
```
Note: say/think block message just keeps showing,avoid it. Even say/thinkforseconds message would be annoying dont use it in games unless required. also use separate sprite to say the message not same sprite in games. 
**Costumes:**
```js
looks.switchCostumeTo(costume: string);  // Name or "costume1"
looks.nextCostume();
looks.previousCostume();
```

**Backdrops (Stage only):**
```js
looks.switchBackdropTo(backdrop: string);
looks.switchBackdropToAndWait(backdrop: string);
looks.nextBackdrop();
looks.previousBackdrop();
```

**Size & Effects:**
```js
looks.setSizeTo(value: number);        // Percent (100 = normal)
looks.changeSizeBy(factor: number);
looks.changeGraphicEffect(type?: string, value?: number);
looks.setGraphicEffect(type: string, value: number);
// Effect types: "color", "fisheye", "whirl", "pixelate", "mosaic", "brightness", "ghost"
```

**Visibility & Layers:**
```js
looks.show();
looks.hide();
looks.setLayer(layer: number);         // 0 = back, higher = front
looks.changeLayer(amount: number);
```
Note: hide hides sprite fully not just looks. understand it..
**Read-Only:**
```js
let size = looks.size();
let costumeNum = looks.costumeIndex();
let costumeName = looks.costumeName();
let backdropNum = looks.backdropIndex();
let backdropName = looks.backdropName();
```

---

### **Sound Blocks**

```js
sound.playSound(sound: string);        // Play without waiting
sound.playSoundUntilDone(sound: string); // Play and wait
sound.stopAllSounds();
sound.changeVolume(value: number);
sound.setVolume(value: number);        // 0-100
sound.changeEffect(type: string, value: number);
sound.setEffect(type: string, value: number);
sound.clearEffects();

// Read-Only
let vol = sound.volume();
```

---

### **Control Blocks**

```js
control.wait(length: number);                    // Wait in seconds
control.waitUntil(expression: string);          // Wait until condition
control.stop(type: string);                      // "all", "this script", "other scripts"
control.clone();                                 // Clone this sprite
control.deleteClone();                           // Delete this clone
control.heartbeat(length: number);              // Repeat with interval
```

---

### **Sensing Blocks**

```js
sensing.ask(question: string);                  // Show input dialog
sensing.touching(object: string);               // Check if touching sprite/edge
sensing.touchingColor(hex: string);             // Check if touching color
sensing.distanceTo(object: string);             // Distance to sprite/mouse
sensing.resetTimer();
sensing.setDragMode(type: string);              // "draggable" or "not draggable"
sensing.mouseDown();                            // Check if mouse pressed
sensing.keyDown(key: string);                   // Check if key pressed
/*
sensing.keyDown('a'); for single character use only ''
sensing.keyDown("left arrow") for string use ""
Supports a-z , 0-9, space,any,left/right/up/down arrow
*/

sensing.itemOfObject(a: string, b: string);

// Read-Only
let answer = sensing.answer();                  // Last answer from ask(); Dont use any wrapper around it like type conversion etc.
let mouseX = sensing.mouseX();
let mouseY = sensing.mouseY();
let loudness = sensing.loudness();
let timer = sensing.timer();
let days = sensing.daysSince2000();
let username = sensing.username();
```

---

### **Broadcast Blocks**

```js
broadcast.fire(name: string);      // Send broadcast (don't wait)
broadcast.fireYield(name: string); // Send and wait for response

// To receive: Add event trigger (automatic when broadcast received)
```

---

### **Math Blocks**

```js
math.random(min: number, max: number);
math.round(value: number);
math.mod(value: number,value: number);                // Remainder after division
math.pow(base: number, exponent: number);
math.pi();                              // Returns π value

// Operations
math.operation("abs", value);           // Absolute value
math.operation("floor", value);         // Round down
math.operation("ceiling", value);       // Round up
math.operation("sqrt", value);          // Square root
math.operation("sin", value);           // Sine
math.operation("cos", value);           // Cosine
math.operation("tan", value);           // Tangent
math.operation("asin", value);          // Inverse sine
math.operation("atan", value);          // Inverse tangent
math.operation("log", value);           // Logarithm
math.operation("e ^", value);           // e to power
math.operation("10 ^", value);          // 10 to power
```

---

### **String Blocks**

```js
operation.join(str1: string, str2: string, ...);  // Concatenate
operation.getLengthOfString(string: string);
operation.getLetterOfString(index: number, string: string);
operation.stringContains(stringA: string, stringB: string);
```

---

### **Variable Blocks**

```js
// Show/hide variable display on stage
variable.show(name: string);
variable.hide(name: string);
```

---

### **List Blocks**

```js
// Create list
list.newList(name: string, content: any[], isPrivate: boolean);

// Modify
list.push(list: string, value: any);          // Add to end
list.pop(list: string);                        // Remove last
list.shift(list: string);                      // Remove first
list.insert(list: string, index: number, value: any);
list.deleteIndex(list: string, index: number);
list.replace(list: string, index: number, value: any);
list.clear(list: string);

// Read
list.getItem(list: string, index: number);
list.getItemIndex(list: string, value: any);
list.length(list: string);
list.contains(list: string, value: any);

// Display
list.show(list: string);
list.hide(list: string);
```

---

### **Pen Blocks**

```js
pen.clear();                              // Clear all drawings
pen.stamp();                              // Stamp sprite on canvas
pen.down();                               // Put pen down
pen.up();                                 // Lift pen up
pen.setSize(size: number);
pen.changeSize(factor: number);
pen.setColor(hex: string);                // e.g., "#FF0000"
pen.setEffect(type: string, factor: number);
pen.changeEffect(type: string, factor: number);
```

---

### **Method/Class Blocks**

```js
method.set(class: string, instance: string, property: string, value: any);
method.get(class: string, instance: string, property: string);
method.destroy(class: string, instance: string);
method.cleanup(class: string);            // Delete all instances
method.instancesOf(class: string);        // Count instances
```

---

### **Utility**

```js
util.getReturnAddress(functionName: string);
```

---

## Variables & Lists

### Global Variables
```js
let score = 0;
score += 10;

// Display on stage
variable.show("score");
variable.hide("score");
```

### Private/Local Variables
```js
let _l_localVar = 5;  // Private to this sprite
```

### Global (Explicit)
```js
let _g_globalVar = 10;  // Accessible to all sprites
```

### Lists
```js
list.newList("myList", [1, 2, 3], false);  // Global list

// Add items
list.push("myList", 99);
list.insert("myList", 0, "first");

// Access items
let item = list.getItem("myList", 0);
let length = list.length("myList");
let exists = list.contains("myList", 99);

// Remove items
list.pop("myList");           // Remove last
list.shift("myList");         // Remove first
list.deleteIndex("myList", 0);
list.clear("myList");

// Display
list.show("myList");
list.hide("myList");
```

---

## Control Flow

### If Statements
```js
if (x < 5) {
    looks.say("x is small");
} else if (x < 10) {
    looks.say("x is medium");
} else {
    looks.say("x is large");
}
```

### While Loops
```js
while (x < 10) {
    x += 1;
}

// Forever loop
while (true) {
    motion.move(5);
}
```

### For Loops
```js
let i = 0;
for (i; i < 10) {  // Defaults to i++
    looks.say(i);
}
```

### Switch Statements
```js
// Compiled to if statements (break is optional)
switch(costume) {
    case "red":
        looks.switchCostumeTo("red");
        break;
    case "blue":
    case "purple":
        looks.switchCostumeTo("blue");
        break;
}
```

---

## Functions & Async

### Basic Functions
```js
// Define
function greet(name) {
    looks.say("Hello, " + name);
}

// Call
greet("Alice");
```

**⚠️ Important**: Must pass exact number of arguments

### Turbo Functions
Run without screen refresh:
```js
function turbo_fastLoop() {
    for (let i = 0; i < 1000; i++) {
        // This runs very fast
    }
}

turbo_fastLoop();
```

### Async Functions
```js
async function myAsync() {
    looks.say("Starting");
    control.wait(2);
    looks.say("Done");
}

// Call async function (runs in background)
myAsync();

// Wait for async to finish
async function main() {
    await myAsync();
    looks.say("Now it's done");
}

main();
```

---

## Building & Running

### ⚠️ CRITICAL: Pre-Build Checklist (DO THIS FIRST!)

**BEFORE running `berry build`, verify ALL of these:**

#### 1. Directory Structure Exists
```bash
# Verify all required directories exist:
✓ lib/
✓ src/
✓ assets/stage/backdrops/
✓ assets/stage/sound/
✓ assets/[SpriteX]/costumes/
✓ assets/[SpriteX]/sound/
```

#### 2. All Required JSON Files Exist
**EXACT file names required (case-sensitive):**
```
project.d.json                           # Root
Berry.toml                               # Root
assets/stage/stage.json                  # Stage config
assets/stage/backdrops/backdrops.json    # Stage backdrops list
assets/stage/sound/sound.json            # Stage sounds (empty OK)
assets/[SpriteX]/sprite.json             # Each sprite config
assets/[SpriteX]/costumes/costumes.json  # Each sprite costumes list
assets/[SpriteX]/sound/sound.json        # Each sprite sounds (empty OK)
```

#### 3. Validate JSON Files (BEFORE building)
**Use this simple check:** https://jsonlint.com/

Copy content of EACH `.json` file and paste into JSONLint. If it shows errors, FIX THEM FIRST.

**Common JSON errors to check:**
- ❌ Trailing commas: `{"a": 1,}` → ✅ `{"a": 1}`
- ❌ Single quotes: `{'a': 1}` → ✅ `{"a": 1}`
- ❌ Unquoted keys: `{a: 1}` → ✅ `{"a": 1}`
- ❌ Missing brackets/braces

#### 4. Verify SVG Files Exist & Are Valid
**For each `.svg` referenced in JSON:**
```bash
# These MUST exist:
assets/stage/backdrops/[name].svg       # Referenced in backdrops.json
assets/[SpriteX]/costumes/[name].svg    # Referenced in costumes.json
```

**Quick SVG validation:**
- Open `.svg` file in browser - should display something
- Or use: https://www.w3.org/SVG/validator

**Common SVG errors:**
- ❌ Missing `xmlns="http://www.w3.org/2000/svg"`
- ❌ Missing `viewBox` attribute
- ❌ No visual elements inside `<svg>`
- ❌ Unclosed tags: `<rect>` → `<rect/>`

#### 5. Sprite Names Match EXACTLY
**CASE-SENSITIVE matching required:**

Check `project.d.json`:
```json
{"sprites": ["Basket", "Apple"]}
```

Must have:
- ✓ `src/Basket.js` OR `src/Basket/` folder
- ✓ `src/Apple.js` OR `src/Apple/` folder
- ✓ `assets/Basket/` directory
- ✓ `assets/Apple/` directory

**WRONG names cause build failure:**
- `project.d.json` says `["Basket"]` but folder is `basket/` → ❌ FAIL
- `project.d.json` says `["Apple"]` but file is `apple.js` → ❌ FAIL

#### 6. Verify sprite.json Settings
**CRITICAL fields in each `assets/[SpriteX]/sprite.json`:**
```json
{
  "layerOrder": 1,        // ⚠️ MUST be >= 1 for sprites (NOT 0)
  "x": 0,                 // ✓ Can be any number
  "y": 0,                 // ✓ Can be any number  
  "size": 100,            // ✓ Can be any number
  "direction": 90,        // ✓ Can be any number
  "volume": 100,          // ✓ 0-100
  "visible": true,        // ✓ true or false
  "currentCostume": 0,    // ✓ Must start at 0
  "privateVariables": [], // ✓ Can be empty
  "privateLists": []      // ✓ Can be empty
}
```

**Stage `stage.json` is DIFFERENT:**
```json
{
  "volume": 100,
  "currentCostume": 0,
  "globalVariables": [],  // List of global var names
  "globalLists": {}       // Object of list names
}
```
⚠️ **Stage has NO `layerOrder` field!**

#### 7. Empty JSON Arrays/Objects
**These MUST exist even if empty:**
```json
// assets/[SpriteX]/sound/sound.json
[]

// assets/stage/sound/sound.json
[]

// assets/stage/backdrops/backdrops.json - can be empty
[]

// assets/[SpriteX]/costumes/costumes.json - must reference at least 1 SVG
[
  {
    "name": "costume1",
    "file": "costume1.svg"
  }
]
```

#### 8. SVG Content References
**In `costumes.json`:**
```json
[
  {
    "name": "basket",        // ✓ Any name
    "file": "basket.svg"     // ⚠️ MUST match actual filename exactly
  }
]
```
If JSON says `"file": "basket.svg"`, the file **MUST** be named exactly `basket.svg` (case-sensitive on all systems).

#### 9. Costume & Backdrop Counts
**Rules:**
- ✓ Can have 1 costume/backdrop → works fine
- ✓ Can have 10+ costumes/backdrops → works fine
- ❌ Cannot have 0 costumes → will fail
- ❌ JSON lists costume but file missing → will fail

**Example valid setup:**
```
assets/Sprite1/costumes/
├── costumes.json (references costume1.svg)
└── costume1.svg ✓

assets/stage/backdrops/
├── backdrops.json (references sky.svg)
└── sky.svg ✓
```

### ✅ Quick Pre-Build Validation Script

Run this BEFORE `berry build`:

```bash
# Linux/Mac
echo "Checking project structure..."
[ -d "lib" ] && echo "✓ lib/" || echo "❌ Missing lib/"
[ -d "src" ] && echo "✓ src/" || echo "❌ Missing src/"
[ -d "assets/stage" ] && echo "✓ assets/stage/" || echo "❌ Missing assets/stage/"
[ -f "project.d.json" ] && echo "✓ project.d.json" || echo "❌ Missing project.d.json"
[ -f "Berry.toml" ] && echo "✓ Berry.toml" || echo "❌ Missing Berry.toml"

echo "Checking for orphaned sprites..."
grep "sprites" project.d.json

# Windows PowerShell
echo "Checking project structure..."
Test-Path "lib" -PathType Container && Write-Host "✓ lib/" || Write-Host "❌ Missing lib/"
Test-Path "src" -PathType Container && Write-Host "✓ src/" || Write-Host "❌ Missing src/"
Test-Path "assets/stage" -PathType Container && Write-Host "✓ assets/stage/" || Write-Host "❌ Missing assets/stage/"
Test-Path "project.d.json" -PathType Leaf && Write-Host "✓ project.d.json" || Write-Host "❌ Missing project.d.json"
Test-Path "Berry.toml" -PathType Leaf && Write-Host "✓ Berry.toml" || Write-Host "❌ Missing Berry.toml"
```

### Build Commands
```bash
# Build to .sb3 file
berry build

# Build and run in TurboWarp
berry run
```

### Output Location
```
project/target/project.sb3    # Final Scratch file
project/target/project/       # Uncompressed version
```

### Build Optimization
Add to commands for optimized build:
```bash
berry build --optimize
berry run --optimize
```

### ✅ What Successful Build Looks Like
```
Building [project-name]
Finished [project-name] [unoptimized] in X.XXs
```

### ❌ If Build Fails
1. Read error message carefully - it tells you exactly what's wrong
2. Check the filename/path in error message
3. Verify that file exists
4. Check for typos in names (case-sensitive!)
5. Validate JSON files at https://jsonlint.com/
6. Validate SVG files at https://www.w3.org/SVG/validator

---

## Critical SB3 Format Requirements

### ⚠️ CRITICAL: Stage Must Be First in Targets Array

**The #1 reason projects fail validation on scratch.mit.edu:**

When you upload your `.sb3` file to scratch.mit.edu, Scratch validates the file structure. One critical requirement:

```
targets[0] MUST be the Stage sprite with:
  - name: "Stage" (exact string, case-sensitive)
  - isStage: true
```

**If this is wrong, you get:**
```
"validationError": "Could not parse as a valid SB2 or SB3 project"
"message": "should be equal to one of the allowed values",
".targets[0].name": "should be equal to one of the allowed values: ['Stage']"
```

### Why This Happens

The Berry compiler adds sprites to the targets array in dictionary iteration order. If the Stage sprite is defined last in your assets, it ends up at `targets[2]` or `targets[3]` instead of `targets[0]`.

### How It's Fixed (Automatic)

The Berry source code has been fixed (in `src/cli/berryProject.ts`) to automatically reorder sprites so Stage is always first:

```typescript
// Ensure stage is first in targets array (required by Scratch SB3 format)
let stageSprite = physicalSprites.find(s => s.isStage);
let otherSprites = physicalSprites.filter(s => !s.isStage);
let orderedSprites = stageSprite ? [stageSprite, ...otherSprites] : physicalSprites;

let project: Project = {
  targets: orderedSprites,
  // ... rest of project
```

### How to Verify It's Correct

After building, extract and check your `.sb3` file:

```bash
# Extract the SB3 (it's a ZIP file)
tar -xf your-project.sb3

# Check the first target
# On Windows PowerShell:
(Get-Content project.json | ConvertFrom-Json).targets[0] | Select-Object name, isStage

# Should output:
# name  isStage
# ----  -------
# Stage    True
```

### Validation on scratch.mit.edu

Once your project builds successfully with the fixed Berry compiler, it will pass validation on scratch.mit.edu:
- ✅ Upload works
- ✅ No "targets[0]" errors
- ✅ Project appears in your Scratch studio

---

## Common Build Errors & Solutions

### ❌ Error: "no such file or directory, stat 'E:\path\lib'"
**Cause**: Missing `lib/` directory

**Solution**: Create empty `lib/` directory in project root
```bash
mkdir lib
```

---

### ❌ Error: "Cannot read properties of undefined (reading 'forEach')"
**Cause**: Missing or malformed JSON files in assets

**Solution**: Ensure these files exist and contain valid JSON:
- `assets/SpriteX/costumes/costumes.json` → `[{...}]` or `[]`
- `assets/SpriteX/sound/sound.json` → `[]`
- `assets/stage/backdrops/backdrops.json` → `[{...}]` or `[]`
- `assets/stage/sound/sound.json` → `[]`

**Verify JSON is valid**: Use online JSON validator or check for:
- Matching `{` and `}`
- Matching `[` and `]`
- Proper comma placement
- No trailing commas

---

### ❌ Error: "no such file or directory, copyfile '...svg'"
**Cause**: SVG costume/backdrop files referenced in JSON but don't exist

**Solution**: Create SVG files that are referenced in `.json` files

If `costumes.json` says:
```json
[{"name": "costume1", "file": "costume1.svg"}]
```

Then file `assets/SpriteX/costumes/costume1.svg` MUST exist.

**Minimal SVG creation** (for sprites):
```bash
# Create minimum costume SVG
# assets/SpriteX/costumes/costume1.svg
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" fill="#4C97FF"/>
</svg>
```

**Minimal SVG creation** (for stage):
```bash
# Create minimum backdrop SVG
# assets/stage/backdrops/backdrop1.svg
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="480" height="360" fill="#FFFFFF"/>
</svg>
```

---

### ❌ Error: Sprite doesn't compile or appears missing
**Cause**: Sprite name in `project.d.json` doesn't match folder/file name

**Solution**: Ensure exact match:
```json
// project.d.json
{
  "sprites": ["Sprite1", "Sprite2"]
}
```

Must have:
- `src/Sprite1.js` OR `src/Sprite1/` folder
- `src/Sprite2.js` OR `src/Sprite2/` folder
- `assets/Sprite1/` directory
- `assets/Sprite2/` directory

Names are **case-sensitive**: `Sprite1` ≠ `sprite1` ≠ `SPRITE1`

---

### ❌ Error: "layerOrder" problems
**Cause**: Incorrect layerOrder in `sprite.json`

**Solution**: Use these rules:
```json
// For Stage:
{
  "layerOrder": 0
}

// For regular sprites:
{
  "layerOrder": 1   // Can be 1, 2, 3, ... (higher = on top)
}
```

- Stage MUST have `0`
- All other sprites MUST have `>= 1`
- Higher numbers appear in front of lower numbers

---

### ✅ Step-by-Step Project Setup (No Errors)

1. **Create project folder**:
   ```bash
   mkdir my-project
   cd my-project
   ```

2. **Create all required directories**:
   ```bash
   mkdir lib
   mkdir src
   mkdir assets\stage\backdrops
   mkdir assets\stage\sound
   mkdir assets\Sprite1\costumes
   mkdir assets\Sprite1\sound
   ```

3. **Create `project.d.json`**:
   ```json
   {
     "sprites": ["Sprite1"]
   }
   ```

4. **Create `Berry.toml`**:
   ```toml
   [package]
   name = 'my-project'
   type = 'project'
   ```

5. **Create `src/Sprite1.js`**:
   ```js
   looks.say("Hello!");
   ```

6. **Create `assets/Sprite1/sprite.json`**:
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

7. **Create `assets/Sprite1/costumes/costumes.json`**:
   ```json
   [
     {
       "name": "costume1",
       "file": "costume1.svg"
     }
   ]
   ```

8. **Create `assets/Sprite1/costumes/costume1.svg`**:
   ```xml
   <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
     <circle cx="50" cy="50" r="40" fill="#4C97FF"/>
   </svg>
   ```

9. **Create `assets/Sprite1/sound/sound.json`**:
   ```json
   []
   ```

10. **Create `assets/stage/stage.json`**:
    ```json
    {
      "volume": 100,
      "currentCostume": 0,
      "globalVariables": [],
      "globalLists": {}
    }
    ```

11. **Create `assets/stage/backdrops/backdrops.json`**:
    ```json
    [
      {
        "name": "backdrop1",
        "file": "backdrop1.svg"
      }
    ]
    ```

12. **Create `assets/stage/backdrops/backdrop1.svg`**:
    ```xml
    <svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="360" fill="#FFFFFF"/>
    </svg>
    ```

13. **Create `assets/stage/sound/sound.json`**:
    ```json
    []
    ```

14. **Build**:
    ```bash
    berry build
    ```

✅ This will create `target/my-project.sb3` with no errors!

---

## Common Patterns & Examples

### Example 1: Random Movement
```js
// assets/Sprite1/sprite.json: set layerOrder to 1

while (true) {
    let randomX = math.random(-240, 240);
    let randomY = math.random(-180, 180);
    motion.gotoXY(randomX, randomY);
    control.wait(1);
}
```

### Example 2: Click to Follow
```js
while (true) {
    if (sensing.mouseDown()) {
        motion.gotoXY(sensing.mouseX(), sensing.mouseY());
    }
}
```

### Example 3: Count Down Timer
```js
let timer = 10;

while (timer > 0) {
    looks.say(timer);
    timer -= 1;
    control.wait(1);
}

looks.say("Done!");
```

### Example 4: Simple Game Score
```js
let score = 0;
variable.show("score");

while (true) {
    if (sensing.keyDown("space")) {
        score += 10;
        control.wait(0.1);
    }
}
```

### Example 5: Color Detection
```js
while (true) {
    if (sensing.touchingColor("#FF0000")) {
        looks.say("Touching red!");
    }
}
```

### Example 6: Clone Spawner
```js
let count = 0;

while (true) {
    if (sensing.keyDown("c")) {
        control.clone();
        count += 1;
        control.wait(0.5);
    }
    
    if (count > 10) {
        control.deleteClone();
        count -= 1;
    }
}
```

### Example 7: Animation Loop
```js
while (true) {
    looks.nextCostume();
    control.wait(0.1);
}
```

### Example 8: Sound Effects
```js
if (sensing.keyDown("space")) {
    sound.playSoundUntilDone("pop");
    motion.move(10);
}
```

### Example 9: Broadcast Communication
```js
// Sprite 1: Fire broadcast
if (sensing.keyDown("space")) {
    broadcast.fire("jump");
}

// Sprite 2: Receive broadcast (automatic)
// Add on broadcast "jump" trigger
looks.say("I received jump!");
motion.move(20);
```

### Example 10: Multiple Sprites
```js
// src/project.d.json
{
  "sprites": ["Player", "Enemy", "Ball"]
}

// src/Player.js
motion.gotoXY(sensing.mouseX(), sensing.mouseY());

// src/Enemy.js
while (true) {
    motion.gotoXY(motion.x() + 5, motion.y());
}

// src/Ball.js
while (true) {
    motion.move(5);
    if (motion.x() > 240) motion.turnLeft(180);
    if (motion.x() < -240) motion.turnLeft(180);
}
```

---

## Asset Requirements & Guidelines

### SVG File Requirements

**All costumes and backdrops MUST be valid SVG files**

#### Minimal Working SVG (Sprite Costume)
```xml
<svg viewBox="-50 -50 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="0" cy="0" r="40" fill="#4C97FF"/>
</svg>
```

⚠️ **BEST PRACTICE - Centering Sprites**: Unless your project requires a specific sprite position, **always center sprite costumes**.
- **Wrong**: `viewBox="0 0 100 100"` → sprite appears offset
- **Correct**: `viewBox="-50 -50 100 100"` → sprite is centered at (0, 0)

For any sprite costume:
- Use viewBox `"-50 -50 100 100"` (centers the 100×100 sprite)
- Use (0, 0) as the center point for all elements
- This ensures sprites are visually centered when placed in your project
- Default: If no specific position is required, sprites should be centered for consistency and proper visual alignment

#### Minimal Working SVG (Stage Backdrop)
```xml
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="480" height="360" fill="#FFFFFF"/>
</svg>
```

#### Key SVG Requirements
1. **Namespace**: `xmlns="http://www.w3.org/2000/svg"` (required)
2. **ViewBox**: 
   - Sprites: `viewBox="0 0 100 100"`
   - Stage: `viewBox="0 0 480 360"`
3. **Content**: At least one shape element:
   - `<rect>` - rectangle
   - `<circle>` - circle
   - `<ellipse>` - ellipse
   - `<line>` - line
   - `<path>` - complex path
   - `<polygon>` - polygon
   - `<text>` - text (optional)
4. **Colors**: Use hex format `#RRGGBB` or named colors
5. **No external files**: Inline all data, no `<image>` references to external URLs

#### Common SVG Elements

**Circle** (sprite costume):
```xml
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" fill="#FF0000" stroke="#000000" stroke-width="2"/>
</svg>
```

**Rectangle** (stage backdrop - CENTERED):
```xml
<svg viewBox="-240 -180 480 360" xmlns="http://www.w3.org/2000/svg">
  <rect x="-240" y="-180" width="480" height="360" fill="#87CEEB"/>
</svg>
```

⚠️ **IMPORTANT - Centering Backdrops**: Scratch uses a **centered coordinate system** where (0, 0) is at the center of the stage, not the top-left. 
- **Wrong**: `viewBox="0 0 480 360"` → backdrop appears shifted to the top-left
- **Correct**: `viewBox="-240 -180 480 360"` → backdrop is perfectly centered

For any stage backdrop:
- Change viewBox from `"0 0 480 360"` to `"-240 -180 480 360"`
- Update rect coordinates: `x="-240" y="-180"`
- This centers the backdrop so it displays correctly in Scratch

**Text** (label):
```xml
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <text x="50" y="50" text-anchor="middle" font-size="20" fill="#000000">Sprite</text>
</svg>
```

**Complex Shape** (star):
```xml
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <polygon points="50,10 61,40 90,40 67,60 78,90 50,70 22,90 33,60 10,40 39,40" 
           fill="#FFD700" stroke="#000000" stroke-width="1"/>
</svg>
```

### JSON File Validation

All `.json` files must be valid JSON. **Common mistakes**:

❌ **Trailing comma** (INVALID):
```json
{
  "name": "test",
  "value": 5,
}
```

✅ **Correct**:
```json
{
  "name": "test",
  "value": 5
}
```

❌ **Single quotes** (INVALID):
```json
{ 'name': 'test' }
```

✅ **Double quotes** (CORRECT):
```json
{ "name": "test" }
```

❌ **Unquoted keys** (INVALID):
```json
{ name: "test" }
```

✅ **Quoted keys** (CORRECT):
```json
{ "name": "test" }
```

### Validating Before Build

1. **JSON Validation**: Copy your JSON content to https://jsonlint.com/
2. **SVG Validation**: Use https://www.w3.org/SVG/validator or open in browser
3. **File Existence**: Run `ls` or `dir` to confirm all files are present
4. **Case Sensitivity**: On Windows, names must match exactly even though Windows ignores case

---

## Debugging Tips

### Common Errors

**1. "Cannot find sprite"**
- Check `project.d.json` - sprite name must be listed
- Check folder/file name in `src/` matches exactly

**2. "Unknown function"**
- Function name might be misspelled
- Check correct block reference above
- Ensure correct number of arguments

**3. "Invalid logical expression"**
- Cannot use 3+ conditions without proper grouping
- Use `&&` or `||` between simple conditions only
- Invalid: `a && b && c` - use `(a && b) || c` or nest properly

**4. "Variable/List already exists"**
- Cannot name variable and list the same
- Cannot have both `_l_test` and `_g_test` as `test`

**5. "LayerOrder error"**
- Sprites need `layerOrder >= 1`
- Only Stage has `layerOrder: 0`
- Check `sprite.json` files

### Testing

```bash
# Always test after making changes
berry build

# Check for errors in build output
# The error messages will tell you exactly what's wrong
```

---

## Quick Reference Cheat Sheet

| Task | Code |
|------|------|
| Move forward | `motion.move(steps)` |
| Turn | `motion.turnRight(degrees)` |
| Go to position | `motion.gotoXY(x, y)` |
| Say something | `looks.say(text)` |
| Change costume | `looks.switchCostumeTo(name)` |
| Wait | `control.wait(seconds)` |
| Random number | `math.random(min, max)` |
| Check key press | `sensing.keyDown(key)` |
| Play sound | `sound.playSound(name)` |
| Create list | `list.newList(name, [], false)` |
| Add to list | `list.push(name, value)` |
| Get from list | `list.getItem(name, index)` |
| Forever loop | `while (true) { }` |
| If statement | `if (condition) { }` |
| Define function | `function name() { }` |

---

## File Checklist for New Project

### Pre-Build Verification Checklist

Run this checklist BEFORE building to avoid errors:

#### Root Directory
- [ ] `project.d.json` exists (lists all sprites)
- [ ] `Berry.toml` exists (has project name)
- [ ] `lib/` directory exists (can be empty)
- [ ] `src/` directory exists

#### Source Code (`src/`)
- [ ] Each sprite has `SpriteX.js` file OR `SpriteX/` folder with `.js` files
- [ ] Sprite names in `src/` match names in `project.d.json` (case-sensitive)

#### Stage Assets (`assets/stage/`)
- [ ] `stage.json` exists and is valid JSON
- [ ] `backdrops/` directory exists
- [ ] `backdrops/backdrops.json` exists and is valid JSON
- [ ] At least one `.svg` file in `backdrops/` (referenced in `.json`)
- [ ] `sound/` directory exists
- [ ] `sound/sound.json` exists (can be empty `[]`)

#### Sprite Assets (`assets/SpriteX/` for each sprite)
- [ ] `sprite.json` exists and is valid JSON
  - [ ] `layerOrder` is `>= 1` (not 0)
  - [ ] All required fields present
- [ ] `costumes/` directory exists
- [ ] `costumes/costumes.json` exists and is valid JSON
- [ ] At least one `.svg` file in `costumes/` (referenced in `.json`)
- [ ] `sound/` directory exists
- [ ] `sound/sound.json` exists (can be empty `[]`)

#### File Format Validation
- [ ] All `.json` files have valid JSON syntax
  - Use: https://jsonlint.com/ to validate
  - Check for: matching braces, trailing commas, proper quotes
- [ ] All `.svg` files contain valid SVG XML
  - Must have: `<svg>` opening and closing tags
  - Must have: `viewBox` attribute
  - Must have: at least one visual element

#### Filename Matching
- [ ] Names in `costumes.json` match actual `.svg` filenames (case-sensitive)
- [ ] Names in `backdrops.json` match actual `.svg` filenames (case-sensitive)
- [ ] Sprite names in `project.d.json` match folder names in `src/` and `assets/`

### Quick Check Command
```bash
# List files to verify structure
# Linux/Mac:
find my-project -type f | sort

# Windows PowerShell:
Get-ChildItem my-project -Recurse | ForEach-Object { $_.FullName }
```

Should show all required files listed above.

---

**Last Updated**: April 8, 2026  
**JS2Scratch Version**: Compatible with npm setup
