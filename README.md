# Simon Game

A classic Simon Says memory game built with HTML, CSS, JavaScript and jQuery. Test your memory by repeating the sequence of colored buttons that light up and play sounds.

## Description

This project is a web-based implementation of the popular Simon electronic game. The game generates a random sequence of colors and the player must repeat the sequence by clicking the corresponding buttons. As the levels progress, the sequence gets longer, challenging the player's memory skills.

## How to Play
1. Press any key to start the game.
2. After starting, the game will flash one button at a time (with its sound).
   - Only the newest color in the sequence is shown; previous colors are not replayed.
   - You need to remember the entire pattern yourself as it grows.
3. Once the flash completes, click the buttons in the full order of the sequence you
   have memorized.
4. If your input matches the sequence, the game advances to the next level and adds
   another color.
5. Making a mistake triggers the "wrong" sound, a red screen flash, and the title will
   prompt you to press any key to restart.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- jQuery 4.0.0-rc.1

## Installation and Setup

1. Clone the repository:
   ```
   git clone https://github.com/MukaramNadeem/simon-game.git
   ```
2. Navigate to the project directory:
   ```
   cd simon-game
   ```
3. Open `index.html` in your web browser.

No additional dependencies or build steps are required.

## File Structure

```
simon-game/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # Game logic
└── sounds/             # Audio files
    ├── blue.mp3
    ├── green.mp3
    ├── red.mp3
    ├── yellow.mp3
    └── wrong.mp3
```

## What I Learned

- DOM manipulation using jQuery selectors and methods
- Event handling for user interactions (clicks and keypresses)
- Managing game state with variables and arrays
- Implementing game logic including random sequence generation and answer checking
- Using the Web Audio API for sound playback
- Working with asynchronous operations using `setTimeout`
- Conditional statements and function organization

## Credit
This project was created as part of Angela Yu's "The Complete 2023 Web Development Bootcamp" course on Udemy. Special thanks to Angela Yu for the excellent tutorial and guidance.

