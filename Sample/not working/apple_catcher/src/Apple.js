// Apple sprite - falls from top and checks for catching/missing
// Uses global score and misses variables

while (true) {
    // Spawn apple at random x position at top
    let spawnX = math.random(-220, 220);
    motion.gotoXY(spawnX, 160);
    
    // Fall down until caught or missed
    let falling = true;
    while (falling) {
        motion.changeY(-8);
        control.wait(0.05);
        
        // Check if touching basket
        if (sensing.touching("Basket")) {
            // Apple caught - increment score
            score = score + 10;
            broadcast.fire("appleCaught");
            falling = false;
        }
        
        // Check if below stage (missed)
        if (motion.y() < -180) {
            // Apple missed - increment misses
            misses = misses + 1;
            broadcast.fire("appleMissed");
            falling = false;
        }
    }
    
    // Small delay before next apple
    control.wait(0.5);
}
