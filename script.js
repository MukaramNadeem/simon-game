var level = 0;
gamePattern = [];
// Generate a random number.// Choose random color & created an array that stores the pattern of random chosen color.
function nextSequence() {
  var randomNumber = Math.random() * 4;
  randomNumber = Math.floor(randomNumber);

  //
  buttonColours = ["red", "blue", "green", "yellow"];
  randomChosenColour = buttonColours[randomNumber];

  gamePattern.push(randomChosenColour);
  // console.log("gamePattern[]=" + gamePattern);

  $("#" + randomChosenColour)
    .animate({ opacity: 0.2 })
    .animate({ opacity: 1 });
  playSound(randomChosenColour);

  level++;
  $("#level-title").text("Level " + level);
  userClickedPattern = [];

}

// make the button animate and play sound that was choosen randomly on any keypress at start.
// Created an array that stores userClickedPattern and play sound on click.
userClickedPattern = [];

$(".btn").on("click", function () {
  userChosenColour = this.id;
  userClickedPattern.push(userChosenColour);
  // console.log("userClickedPattern[]=" + userClickedPattern);
  playSound(userChosenColour);
  animatePress(userChosenColour);
  checkAnswer(userClickedPattern.length-1);
  
});

// function to play sound.
function playSound(name) {
  var audio = new Audio("./sounds/" + name + ".mp3");
  audio.play();
}
// function to animate.
function animatePress(currentColor) {
  $("." + currentColor).addClass("pressed"); // adds the pressesd class from css and then remove it after 100ms.
  setTimeout(function () {
    $("." + currentColor).removeClass("pressed");
  }, 100);
}
//starts the nextSequence function on only one keypress at start.
$(document).one("keypress", function () {
  nextSequence();
});

//function to check answers.
function checkAnswer(currentLevel) {
  //Check if the user's most recent click matches the game pattern.
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    // If the click is correct, we then check if they have finished the sequence.

    //Check if the user's pattern length is the same as the game's pattern length.
    if (userClickedPattern.length === gamePattern.length) {
      // If they match, the user has successfully completed the level's sequence.
      // Then call nextSequence() after a short delay.
      setTimeout(function () {
        nextSequence();
      }, 1000);
    }
  } else {
    // If the click was incorrect (the 'if' statement was false), the game is over.
    // console.log("wrong");

    // Play the "wrong" sound.
    playSound("wrong");

    // Apply the "game-over" style to the body and remove it after 200 milliseconds.
    $("body").addClass("game-over");
    setTimeout(function () {
      $("body").removeClass("game-over");
    }, 200);

    // Update the h1 title to show the game is over.
    $("#level-title").text("Game Over, Press Any Key to Restart");

    // Call the gameOver() function to reset the game values.
    gameOver();
  }
}


function gameOver(){
  level = 0;
  gamePattern = [];
}
