# Apple Catcher Game

A fun JavaScript-to-Scratch game where you catch falling apples with a basket!

## Game Rules

- **Objective**: Catch as many apples as possible with the basket
- **Controls**: 
  - **Left Arrow**: Move basket left
  - **Right Arrow**: Move basket right
- **Scoring**: +10 points for each apple caught
- **Game Over**: The game ends when 3 apples are missed (fall below the stage)

## Features

- **Falling Apples**: Apples spawn at random positions at the top of the screen and fall down
- **Interactive Basket**: Control the basket with arrow keys to catch apples
- **Score Tracking**: Watch your score increase as you catch apples
- **Miss Counter**: Track how many apples you've missed
- **Blue Sky Background**: Pleasant sky-colored stage backdrop
- **Collision Detection**: Accurate detection of apple-basket collisions

## Game Mechanics

1. The basket starts in the center of the screen at the bottom
2. Apples fall from the top at random horizontal positions
3. Use arrow keys to position the basket under falling apples
4. When the basket touches an apple, the apple is caught and your score increases by 10
5. If an apple falls below the stage without being caught, it counts as a miss
6. After 3 misses, the game ends
7. The game displays real-time score and miss counter on the stage

## How to Play

1. Click "Green Flag" to start the game
2. Use left and right arrow keys to move the basket
3. Try to catch as many apples as possible before reaching 3 misses
4. Challenge yourself to get the highest score!

## Built With

- **JS2Scratch**: JavaScript to Scratch compiler
- **Scratch 3.0**: Final gameplay environment
- **Berry Build System**: Project compilation

## File Structure

```
apple_catcher/
├── src/
│   ├── Apple.js          # Apple falling logic
│   └── Basket.js         # Basket movement and game control
├── assets/
│   ├── stage/            # Stage background
│   ├── Apple/            # Apple sprite assets
│   └── Basket/           # Basket sprite assets
├── Berry.toml            # Project configuration
└── project.d.json        # Sprite definitions
```

## Enjoy!

Happy catching! 🍎🧺
