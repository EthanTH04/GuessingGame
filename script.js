function startGame() {
    let rand = Math.floor(Math.random() * 10) + 1;
    let maxAttempts = 3;

    for (let curAttempt = 1; curAttempt <= maxAttempts; curAttempt++) {
        let guess = Number(prompt((maxAttempts - curAttempt) + " Attempts Left: "));
        if (guess === rand) {
            alert("YOU WIN!!!!!!!!!");
            return;
        } else if (guess > rand) {
            alert("Too high!");
        } else {
            alert("Too low!");
        }
    }
    alert("GAME OVER. YOU HAVE USED ALL OF YOUR ATTEMPTS. The answer was: " + rand + ".");
}