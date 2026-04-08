# 🚀 JS2Scratch New Project - PROMPT TEMPLATE

**Copy this entire prompt and fill in the [BRACKETED] sections, then give it to Claude (or use yourself)**

---

## Prompt Template

```
I need to create a JS2Scratch project called "[PROJECT_NAME]" with the following:

SPRITES & CODE:
- Sprite: [SPRITE_NAME] - Does: [BRIEF_DESCRIPTION]
  Code should: [WHAT IT DOES - e.g., "move around, say hello"]
  
[REPEAT FOR EACH SPRITE]

VISUAL STYLE:
- Sprite appearance: [e.g., "blue circle", "cat character"]
- Stage background: [e.g., "white background", "blue sky"]
- Number of costumes per sprite: [e.g., 1, 2, or more]

REQUIREMENTS:
✓ Create complete error-free project structure
✓ All files with correct content (no placeholders)
✓ Valid JSON and SVG files
✓ Ready to build with: berry build
✓ No corrections needed

USE THIS:
1. Create all required directories
2. Create all required .json files (use SETUP_CHECKLIST.md)
3. Create all .svg files with visual elements
4. Create all .js code files
5. Generate .sb3 file with: berry build

REFERENCE: Use /Docs/SETUP_CHECKLIST.md for file templates and structure.
```

---

## Example - Fill It In

### Bad (vague):
```
Create a Scratch game.
```

### Good (specific):
```
I need to create a JS2Scratch project called "NumberGuesser" with the following:

SPRITES & CODE:
- Sprite: Guesser - Says instructions and reveals guessed numbers
  Code should: ask user for number, perform 5 operations, reveal original

VISUAL STYLE:
- Sprite appearance: blue circle
- Stage background: white
- Number of costumes per sprite: 1 each

REQUIREMENTS:
✓ Create complete error-free project structure
✓ All files with correct content (no placeholders)
✓ Valid JSON and SVG files
✓ Ready to build with: berry build
✓ No corrections needed

USE THIS:
1. Create all required directories
2. Create all required .json files (use SETUP_CHECKLIST.md)
3. Create all .svg files with visual elements
4. Create all .js code files
5. Generate .sb3 file with: berry build

REFERENCE: Use /Docs/SETUP_CHECKLIST.md for file templates and structure.
```

---

## Quick Tips for Better Results

### For Simple Projects (1 sprite)
- Keep code simple in main .js file
- Use basic SVG (circle or rectangle)
- Focus on one feature (say, move, detect, etc.)

### For Complex Projects (3+ sprites)
- Specify what each sprite does
- List interactions between sprites
- Reference COMPLETE_GUIDE.md sections needed

### Always Include
- Project name [EXACT_NAME]
- Each sprite name [EXACT]
- What code should do
- Visual description
- Number of sprites

### Avoid Ambiguity
❌ "Make a game" → ✓ "Make a project where sprite moves when key is pressed"
❌ "Add sprite" → ✓ "Add Sprite named Player that says 'Hello'"
❌ "Make it look nice" → ✓ "Use blue circle as sprite, white background"

---

## Files This Creates

When you use this template, you get:
✓ Complete project directory structure
✓ All required .json files (valid)
✓ All required .svg files (visual)
✓ All .js code files (working)
✓ Ready-to-build project (.sb3 generation)
✓ Zero errors on first build

---

## Where to Find Everything

- **Setup Checklist**: `SETUP_CHECKLIST.md` (file templates, required structure)
- **Quick Start**: `QUICK_START.md` (5-min example)
- **Complete Guide**: `COMPLETE_GUIDE.md` (detailed reference)

---

## Start Your Project Now

1. Copy the template above
2. Fill in the [BRACKETED] sections
3. Give it to Claude with: "Build this JS2Scratch project"
4. Get a complete, error-free project
5. Run: `berry build`
6. Success! 🎉
