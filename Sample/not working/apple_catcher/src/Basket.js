// Basket sprite - moves left/right and catches apples
// Manages game state: score, misses, and game over when 3 apples missed

// Initialize global variables at game start
score = 0;
misses = 0;

// Show score and misses on stage
variable.show("score");
variable.show("misses");

// Initialize basket at bottom center
motion.gotoXY(0, -150);

// Main game loop
let gameActive = true;

while (gameActive) {
    // Move basket left/right with arrow keys
    if (sensing.keyDown("left arrow")) {
        motion.changeX(-12);
    }
    if (sensing.keyDown("right arrow")) {
        motion.changeX(12);
    }
    
    // Keep basket within stage bounds (left: -200, right: 200)
    if (motion.x() < -200) {
        motion.setX(-200);
    }
    if (motion.x() > 200) {
        motion.setX(200);
    }
    
    // Check if game is over (3 misses reached)
    if (misses >= 3) {
        gameActive = false;
    }
    
    // Small delay for smooth movement
    control.wait(0.02);
}

// Game Over - stop all activity
control.stop("all");
