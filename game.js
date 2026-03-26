
var buttonColors = ['red', 'blue', 'green', 'yellow']; 
var gamePattern = []; 

var userClickedPattern = []; 

var isFirstKeyPress = false; 

var level = 0; 

// ********************************************************************************************************
// game sequence
function nextSequence() {
    userClickedPattern = []; 
    level++; 
    $('#level-title').text('Level ' + level);

    var randomNumber = Math.floor(Math.random() * 4); 
    var randomChosenColor = buttonColors[randomNumber]; 
    gamePattern.push(randomChosenColor); 
    console.log(gamePattern);
    

    
    
    $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor); 
    
}

// ********************************************************************************************************

function checkAnswer(currentLevel) {
    if (userClickedPattern[currentLevel - 1] === gamePattern[currentLevel - 1]) {
        console.log('success');
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function () {
                nextSequence()
            }, 1000); 
        }

    } else {
        console.log('wrong');
        playSound('wrong')
        $('body').addClass('game-over'); 
        setTimeout(function () {
            $('body').removeClass('game-over')
        }, 200)
        $('#level-title').text('Game Over, Press Any Key to Restart'); 
        startOver(); 
    }
}
// ********************************************************************************************************
// Restart the game

function startOver() {
    level = 0;
    gamePattern = []; 
    isFirstKeyPress = false; 
}

// ********************************************************************************************************
// user click & sequence
$('.btn').click(function() {
    var userChosenColour = $(this).attr('id'); 
    userClickedPattern.push(userChosenColour); 
    console.log(userClickedPattern);

    var numberOfArray = userClickedPattern.length; 
    // currentLevel = numberOfArray
    

    playSound(userChosenColour); 
    animatePress(userChosenColour); 
    checkAnswer(numberOfArray); 
    
})

// ********************************************************************************************************
// user keypress
$(document).keydown(function() {
    
    if (!isFirstKeyPress) {
        $('#level-title').text('Level ' + level); 
        nextSequence(); 
        isFirstKeyPress = true; 
    } 
})

// ********************************************************************************************************
// component for sound
function playSound(name) {
    var audio = new Audio('sounds/' + name + '.mp3');
    audio.play(); 
    
}

// ********************************************************************************************************
// component for animation
function animatePress(currentColor) {
    $('#' + currentColor).addClass('pressed'); 
    setTimeout(function () {
        $('#' + currentColor).removeClass('pressed')
    }, 100)
}

// ********************************************************************************************************
