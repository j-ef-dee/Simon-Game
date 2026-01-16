
var buttonColours = ["red", "blue", "green", "yellow"]; // game colour array

var gamePattern = [];
var userClickedPattern = [];

var started = false;
var level = 0;

// this function is used to initialize or "start" a game when a user presses a key for the first time
$(document).keydown(function() {
  if (!started) {
    $("#level-title").text("Level " + level);
    nextSequence();
    started = true;
  }
});


// this function captures the user's choice, provides sensory feedback (sound and animation), and then checks if they made the right move.
$(".btn").click(function() {

  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  playSound(userChosenColour);
  animatePress(userChosenColour);

  checkAnswer(userClickedPattern.length-1);
});


// this function checks if the user entered sequence in the game is in correct order with the random computer generated game pattern
function checkAnswer(currentLevel) {

    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
      if (userClickedPattern.length === gamePattern.length){
        setTimeout(function () {
          nextSequence();
        }, 1000);
      }
    } else {
      playSound("wrong");
      $("body").addClass("game-over");
      $("#level-title").text("Game Over, Press Any Key to Restart");

      setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);

      startOver();
    }
}

// this function generates the next sequence of the game
function nextSequence() {
  userClickedPattern = [];
  level++;
  $("#level-title").text("Level " + level);
  var randomNumber = Math.floor(Math.random() * 4); // random number generator generates random sequence
  var randomChosenColour = buttonColours[randomNumber]; // random color generator 
  gamePattern.push(randomChosenColour);

  // Animate button function using fadeIn and fadeOut
  $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);
}


// adds the CSS class ".pressed" to buttons when clicked
function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}


// this function triggers different sounds for each button 
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}


// this function starts the game over
function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}
